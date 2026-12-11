---
name: produce-episode
description: Produces one episode of a narrated animated explainer series as a finished video, following the project's own series format. Runs the whole pipeline with free and local tools — script, user approval, Gemini TTS narration checked with Whisper, word-level timing, a Remotion video built shot by shot, still and preview checks, and a loudness-normalised render. Use when the user asks for a new episode or short, approves an episode script, asks to re-voice, re-time or re-render an episode, or wants to start a new narrated animation series.
model: opus
---

# Produce Episode

Turn one episode idea into a finished, narrated video in `output/`. The project supplies the series rules; this skill supplies the pipeline.

> **HARD GATE** — NEVER start narration or visuals before the user approves the script in this conversation.
>
> **HARD GATE** — NEVER speak a number, price, law or other factual claim unless the script quotes its source.
>
> **HARD GATE** — NEVER ship narration where Whisper hears a word with a changed or rude meaning. Re-take or splice first.
>
> **HARD GATE** — NEVER read, print or echo `GEMINI_API_KEY`. Load it only through `node --env-file=.env`.

## Project files

| File | Holds |
|------|-------|
| `scripts/00-series-format.md` | The series rules and production settings: what one episode is, length, narration language and voice, visual rules, fact sources. |
| `video/KIT.md` | The project's own building blocks and world facts, when it has any. |
| `scripts/epNN-<slug>.md` | One episode script. |

Read both project files before step 1. When `scripts/00-series-format.md` is missing, run Setup first.

## Setup

1. Copy this skill's `tools/` into the project's `tools/`. Create the Whisper environment: `python3 -m venv tools/.venv && tools/.venv/bin/pip install faster-whisper==1.2.1`.
2. Copy this skill's `video-starter/` to the project's `video/`. Run `npm install` inside `video/`.
3. Copy `templates/series-format.md` to `scripts/00-series-format.md`. Fill it in with the user. Find a voice with `node --env-file=.env tools/list-voices.mjs <search>`.
4. Ask the user to put `GEMINI_API_KEY=<key>` in `.env`. NEVER write or read that file yourself.
5. Render the starter once with placeholder narration, per [VIDEO-KIT.md](VIDEO-KIT.md), to prove the machine can render.

`examples/road-habits/` holds a finished series format and four episode scripts.

## Workflow

Copy this checklist into the reply and tick it off.

- [ ] 1. **Brief.** Restate the episode idea in the terms the series format asks for. Ask for any input it lists that is missing.
- [ ] 2. **Script.** Write `scripts/epNN-<slug>.md` in the layout of `templates/episode-script.md`.
- [ ] 3. **Approval.** Show the user the script, a translation when the narration language is not the user's, and the open guesses. STOP until the user approves.
- [ ] 4. **Narration.** Generate two takes, measure them, transcribe them. Compare every line with the script.
- [ ] 5. **Timing.** Align every script word to the narration audio.
- [ ] 6. **Build.** Start the episode folder per [VIDEO-KIT.md](VIDEO-KIT.md) and `video/KIT.md`. Register the composition.
- [ ] 7. **Check.** Type-check. Render a still at each shot's key moment. Read every still.
- [ ] 8. **Preview.** Render at half scale. Read a contact sheet. Fix, then check again.
- [ ] 9. **Render.** Render full size. Normalise loudness into `output/epNN-<slug>.mp4`.
- [ ] 10. **Report.** Give the path, the length, the spots to listen to and the open pre-publish checks.

Commands for steps 4–9 live in [PRODUCTION.md](PRODUCTION.md).

## Script rules

- MUST follow every rule in `scripts/00-series-format.md`.
- MUST lay the script out like `templates/episode-script.md`: beats headed `### N · Title`, each with one narration line labelled by the narration language code in capitals, such as `- **EN:** "…"`, and a `Visual` line.
- MUST keep the spoken word count inside the series format's range.
- MUST quote the source of every number, price, law or other fact in the script's Sources section, verbatim when the series format names a source text.
- MUST mark any fact without a source as a guess for the user to confirm.
- DO NOT reuse a hook, sound word or closing line from an earlier episode.

## Narration rules

- ALWAYS use the language, voice, style and pause in the series format.
- ALWAYS transcribe the narration with Whisper and compare it line by line with the script.
- ALWAYS check every sound word, such as a crash word, in the transcript.
- NEVER trust one Whisper reading of a short word. Test the same clip from another take.

## Visual rules

- MUST follow every visual rule in the series format.
- MUST keep text inside the safe zone in [VIDEO-KIT.md](VIDEO-KIT.md), clear of the platform's buttons and post caption.
- MUST read every still and contact sheet before rendering full size.
- NEVER show a real brand, logo, shop name or number plate unless the series format allows it.

## Completion

The episode is done when the final file exists, plays at the series format's frame size, and its loudness is normalised.

→ verify: `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 output/epNN-<slug>.mp4` prints the frame size, such as `1080,1920`.
