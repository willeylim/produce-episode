---
name: produce-episode
description: Produces one episode of the Indonesian road-habit explainer series as a narrated, watermark-free 9:16 3D animation built only with free tools. Each episode shows a real riding or driving habit going wrong, rewinds, then shows the right way. Use when the user asks for a new episode, names a motorbike or car habit to cover, sends a road photo for an episode, approves an episode script, or asks to re-voice, re-time or re-render an episode.
model: opus
---

# Produce Episode

Turn one real road habit, on a motorbike or in a car, into a finished video in `output/`.

> **HARD GATE** — NEVER start narration or visuals before the user approves the script in this conversation.
>
> **HARD GATE** — NEVER speak a number, fine or legal claim unless the script's legal basis quotes its source.
>
> **HARD GATE** — NEVER ship narration where Whisper hears a word with a changed or rude meaning. Re-take or splice first.
>
> **HARD GATE** — NEVER read, print or echo `GEMINI_API_KEY`. Load it only through `node --env-file=.env`.

## Inputs

- The habit, in the user's words.
- A road photo or description of how riders or drivers really do it. Ask for one when it is missing.
- The episode number and a short slug, such as `ep07-ngetem-di-bahu`.

## Workflow

Copy this checklist into the reply and tick it off.

- [ ] 1. **Scene.** Restate the habit as people really do it: motorbike or car, how many vehicles, where on the road, what time.
- [ ] 2. **Script.** Write `scripts/epNN-<slug>.md` per `scripts/00-series-format.md`.
- [ ] 3. **Approval.** Show the user the English lines and the open guesses. STOP until the user approves.
- [ ] 4. **Narration.** Generate it, measure it, transcribe it. Compare every line with the script.
- [ ] 5. **Timing.** Align every script word to the narration audio.
- [ ] 6. **Build.** Start the episode folder from episode 3, per [VIDEO-KIT.md](VIDEO-KIT.md). Register the composition.
- [ ] 7. **Check.** Type-check. Render a still at each shot's key moment. Read every still.
- [ ] 8. **Preview.** Render at half scale. Read a contact sheet. Fix, then check again.
- [ ] 9. **Render.** Render full size. Normalise loudness into `output/epNN-<slug>.mp4`.
- [ ] 10. **Report.** Give the path, the length, the spots to listen to and the open pre-publish checks.

Commands for steps 4–9 live in [PRODUCTION.md](PRODUCTION.md). The video project layout lives in [VIDEO-KIT.md](VIDEO-KIT.md).

## Script rules

- MUST follow every rule in `scripts/00-series-format.md`.
- MUST lay the script out like the episode 1 script: numbered beats, each with ID, EN and Visual lines.
- MUST keep 150–190 spoken words.
- MUST quote each legal article verbatim from `references/law/uu22-2009.txt`, the full text of UU 22/2009.
- MUST mark any price or local fact without a source as a guess for the user to confirm.
- DO NOT reuse a curiosity question, crash word or closing line from an earlier episode.

## Narration rules

- ALWAYS use the voice, style and pause settings in `scripts/00-series-format.md`.
- ALWAYS transcribe the narration with Whisper and compare it line by line with the script.
- ALWAYS check every sound word, such as a crash word, in the transcript.
- NEVER trust one Whisper reading of a short word. Test the same clip from another take.

## Visual rules

- MUST keep traffic on the left in every shot.
- MUST tag the viewer's motorbike or car with the `KAMU` name tag in street shots.
- MUST keep all text clear of the app buttons on the right and the post caption below.
- MUST read every still and contact sheet before rendering full size.
- NEVER show a real brand, shop name or number plate.

## Completion

The episode is done when the final file exists, plays at 1080×1920, and its loudness is normalised.

→ verify: `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 output/epNN-<slug>.mp4` prints `1080,1920`.
