# Production commands

Run every command from the project root unless a step says `video/`. Replace `NN` with the two-digit episode number and `<slug>` with the script's slug. Take `<lang>`, `<voice>`, `<style>` and `<pause>` from the series format. `<lang>` is a Whisper language code, such as `en` or `id`.

## Narration

1. Generate two takes, `narration-take1.wav` and `narration-take2.wav`:

   ```bash
   node --env-file=.env tools/narrate.mjs --script scripts/epNN-<slug>.md --language <lang> --voice <voice> --style "<style>" --pause "<pause>" --out audio/epNN/narration-take1.wav
   ```

2. Measure each: `ffprobe -v error -show_entries format=duration -of csv=p=0 audio/epNN/narration-take1.wav`. Check the length against the series format.
3. Transcribe both: `tools/.venv/bin/python -I tools/transcribe.py --language <lang> --out audio/epNN audio/epNN/narration-take1.wav audio/epNN/narration-take2.wav`. Read the two `.txt` files.
4. Compare each transcript line with the script. Flag every word whose meaning changed. Keep the take with no flagged word as `narration-final.wav`.
5. For a suspect short word, cut 5 s around it from this take and from a second take. Transcribe both clips. Whisper guesses short words from context, so a single reading proves nothing.
6. Splice a clean word from another take when one take mispronounces it:

   ```bash
   ffmpeg -v error -y -i take1.wav -i take2.wav -filter_complex "[0]atrim=0:A,asetpts=N/SR/TB[a];[1]atrim=B:C,asetpts=N/SR/TB,afade=t=in:d=0.02,afade=t=out:st=D:d=0.05[b];[0]atrim=start=E,asetpts=N/SR/TB[c];[a][b][c]concat=n=3:v=0:a=1" -ar 24000 -ac 1 narration-final.wav
   ```

   `A`–`E` are seconds. `A` ends take 1 before the bad word. `B`–`C` is the clean word in take 2. `E` resumes take 1 after the bad word. `D` is the clip length minus 0.05.
7. Tell the user the timestamp of every splice and every sound word to listen to.

A failed call prints `HTTP <status>` and the error body. HTTP 429 means the free-tier quota is used up: wait, then run the same command again.

## Timing

```bash
mkdir -p video/public/epNN
cp audio/epNN/narration-final.wav video/public/epNN/narration.wav
nice -n 19 tools/.venv/bin/python -I tools/align-narration.py --language <lang> scripts/epNN-<slug>.md video/public/epNN/narration.wav video/src/episode-NN/narration-timing.json
```

Every spoken beat MUST get a start and an end. A beat without narration gets `null` for both. Whisper uses every CPU thread; pass `--threads N` to leave some free.

## Sound effects

`bash tools/make-sfx.sh video/public/epNN/sfx video/public/epNN/narration.wav [REWIND_FROM]` synthesises every effect with ffmpeg, so no third-party audio is used. The rewind effect plays the narration backwards from second `REWIND_FROM`, so each episode gets its own.

## Checks before the full render

1. Type-check: `cd video && npx tsc -p .` prints nothing.
2. Bundle once after each code change. Then render a still at 75% of every shot's span:

   ```bash
   cd video && rm -rf ../preview/epNN/bundle && npx remotion bundle src/index.ts --out-dir=../preview/epNN/bundle --log=error
   mkdir -p ../preview/epNN/stills
   nice -n 19 npx remotion still ../preview/epNN/bundle EpisodeNN ../preview/epNN/stills/f<frame>.png --frame=<frame> --gl=swangle --scale=0.5 --log=error
   ```

3. Render one shot alone through the shot lab: composition `ShotLabNN`, add `--props='{"shot":"<shot-id>"}'`. Shot lab frame 0 is the shot's first frame.
4. Tile up to eight stills into one sheet, then open the sheet:

   ```bash
   ffmpeg -v error -y -i a.png -i b.png -i c.png -i d.png -filter_complex "[0][1][2][3]xstack=inputs=4:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0" sheet.png
   ```

5. Check every still against the visual rules in the series format and the framing rules in `VIDEO-KIT.md` and `video/KIT.md`.
6. Render the half-size preview, then tile it:

   ```bash
   cd video && nice -n 19 npx remotion render src/index.ts EpisodeNN ../preview/epNN/preview.mp4 --gl=swangle --scale=0.5 --log=error
   bash tools/contact-sheet.sh preview/epNN/preview.mp4 2.5 preview/epNN/sheet.png 8x4
   ```

## Full render

```bash
cd video && nice -n 19 npx remotion render src/index.ts EpisodeNN ../output/epNN-<slug>-raw.mp4 --gl=swangle --codec=h264 --log=error
cd .. && bash tools/finish-video.sh output/epNN-<slug>-raw.mp4 output/epNN-<slug>.mp4
```

The finish step brings the audio to -14 LUFS and prints the mean and peak volume.

## Known traps

| Trap | Rule |
|------|------|
| `--scale` values such as 0.34 or 0.375 | Use `0.5` or `1`. Other values give odd frame sizes, and the render fails. |
| `pkill -f "remotion render"` | NEVER use it. The pattern matches the shell that runs it. Kill by process ID. |
| Captions run off the right edge | Keep each caption word an inline block, so lines wrap between words. |
| Reading `.env` | NEVER read it. Check the key only through a real API call. |
| The voice reads slower than the script plans | Time shots from the measured audio, never from the word count. |
| 3D shots on a machine without a GPU | Pass `--gl=swangle`, the software WebGL renderer, to every still and render. |
