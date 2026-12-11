/**
 * Voices an episode script with Gemini TTS and writes the audio to a WAV file.
 *
 * Usage: node --env-file=.env narrate.mjs --script S.md --language id --voice V --out OUT.wav [--style "…"] [--pause "<short pause>"] [--model M]
 * Speaks every beat line labelled with the language code in capitals, such as `- **ID:** "…"`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { parseArgs } from "node:util";

const INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const DEFAULT_MODEL = "gemini-3.8-flash-tts";
const REQUIRED = ["script", "language", "voice", "out"];

function readOptions() {
  const { values } = parseArgs({
    options: {
      script: { type: "string" },
      language: { type: "string" },
      voice: { type: "string" },
      out: { type: "string" },
      style: { type: "string", default: "" },
      pause: { type: "string", default: "" },
      model: { type: "string", default: DEFAULT_MODEL },
    },
  });
  const missing = REQUIRED.filter((name) => !values[name]);
  if (missing.length > 0) {
    throw new Error(`Missing --${missing.join(", --")}`);
  }
  return values;
}

function narrationFromScript({ script, language, pause }) {
  const narrationLine = new RegExp(`^- \\*\\*${language.toUpperCase()}:\\*\\* "(.*)"$`);
  return readFileSync(script, "utf8")
    .split(/\r?\n/)
    .map((line) => line.match(narrationLine)?.[1])
    .filter(Boolean)
    .join(pause ? ` ${pause} ` : " ");
}

function requestBody({ text, voice, style, model }) {
  const annotations = style ? [{ type: "speech_metadata", style }] : [];
  return {
    model,
    input: [{ type: "user_input", content: [{ type: "text", text, annotations }] }],
    response_format: { type: "audio" },
    generation_config: { speech_config: [{ voice }] },
  };
}

function audioFromResponse(body) {
  const blocks = (body.steps ?? []).flatMap((step) => step.content ?? []).filter((item) => item.type === "audio");
  return blocks.at(-1)?.data;
}

async function synthesize(request) {
  const response = await fetch(INTERACTIONS_URL, {
    method: "POST",
    headers: { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "", "Content-Type": "application/json" },
    body: JSON.stringify(requestBody(request)),
  });
  const body = await response.json();
  const audio = audioFromResponse(body);
  if (!audio) {
    throw new Error(`HTTP ${response.status}: ${JSON.stringify(body.error ?? body).slice(0, 500)}`);
  }
  return Buffer.from(audio, "base64");
}

const options = readOptions();
const text = narrationFromScript(options);
if (!text) {
  throw new Error(`No "- **${options.language.toUpperCase()}:**" lines in ${options.script}`);
}
mkdirSync(dirname(options.out), { recursive: true });
writeFileSync(options.out, await synthesize({ text, voice: options.voice, style: options.style, model: options.model }));
process.stdout.write(`${options.out}: ${text.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean).length} words\n`);
