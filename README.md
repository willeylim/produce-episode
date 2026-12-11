# produce-episode

A Claude Code skill that turns an episode idea into a finished, narrated, animated vertical video. Each project defines its own series — topic, language, voice, visual rules, fact sources — in one series format file; the skill runs the same pipeline for any of them:

1. Write the script in the series format, and stop for the user's approval.
2. Voice it with Gemini TTS, two takes.
3. Transcribe both takes with Whisper and catch misheard or mispronounced words.
4. Time every script word against the audio.
5. Build the video shot by shot in Remotion, with 3D scenes, 2D overlays and word-timed captions.
6. Check stills and a half-size preview, then render full size and normalise loudness to -14 LUFS.

## Requirements

- Claude Code
- Node.js, Python 3 and ffmpeg (tested with Node 24, Python 3.12 and ffmpeg 6.1)
- A Gemini API key
- No GPU: 3D shots render with software WebGL

## Install

Clone into your personal skills folder, or into one project's:

```bash
git clone https://github.com/willeylim/produce-episode ~/.claude/skills/produce-episode
```

Then ask Claude Code, in an empty project folder, to start a new narrated series. The skill copies the tools and the video starter into the project, fills in the series format with you, and renders a test video.

## Contents

| Path | Holds |
|------|-------|
| `SKILL.md` | The workflow, gates and rules Claude follows. |
| `PRODUCTION.md` | The commands for narration, timing, sound effects, checks and rendering. |
| `VIDEO-KIT.md` | How the Remotion project is laid out and how shots, timing and framing work. |
| `tools/` | Narration, voice list, transcription, word alignment, synthesised sound effects, contact sheets, loudness finish. |
| `video-starter/` | A Remotion project with captions, hook headline, overlays, motion helpers and a two-shot example episode. |
| `templates/` | A blank series format and an example episode script. |
| `examples/road-habits/` | A finished series: an Indonesian road-safety explainer, with its format and four episode scripts. |
