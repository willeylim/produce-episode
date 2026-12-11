const VOICES_URL = "https://generativelanguage.googleapis.com/v1beta/voices";

function voiceLine(voice) {
  return `${voice.id ?? voice.name} | ${voice.display_name ?? voice.displayName ?? ""} | ${voice.gender ?? ""} | ${voice.description ?? ""}`;
}

async function listVoices(search) {
  const url = `${VOICES_URL}?search=${encodeURIComponent(search)}&page_size=200`;
  const response = await fetch(url, { headers: { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" } });
  const body = await response.json();
  return { status: response.status, body };
}

const { status, body } = await listVoices(process.argv[2] ?? "");
const voices = body.voices ?? [];
const lines = status === 200 ? voices.map(voiceLine) : [JSON.stringify(body.error ?? body)];
process.stdout.write(`HTTP ${status}, ${voices.length} voices\n${lines.join("\n")}\n`);
