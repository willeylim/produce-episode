# Video kit

The Remotion project is `video/`, copied from this skill's `video-starter/`. It renders 1080×1920 at 30 fps. Each frame shows one shot: an optional 3D scene on a three.js canvas, with an optional 2D overlay on top, then the shared captions and hook headline. The project's own `video/KIT.md` adds its building blocks and world facts.

## Folders

| Folder | Holds |
|--------|-------|
| `src/overlay/` | The shared 2D layer: captions, hook headline, impact burst, rewind look, speed lines, stat card, display font and colours. |
| `src/motion/` | Shared easing, blink, camera shake, story clocks and travel by speed. |
| `src/episode-NN/` | One episode: timing, shots, soundtrack, shot lab, composition. |
| `public/epNN/` | The episode's narration, and its sound effects in `sfx/`. |

Import across folders through `@/`, such as `@/overlay` or `@/motion`. NEVER import with three or more `../`. Reuse another episode's pieces only through its front door, `src/episode-NN/index.ts`.

## Start a new episode

1. Copy the previous episode folder to `src/episode-NN/`, without its `shots/` files except `shots/index.ts`. The first episode copies the starter's `episode-01`.
2. Write the shots in `shots/`, grouped in subfolders by story section once a section has three or more shots.
3. Rename the composition components to `EpisodeNN` and `ShotLabNN`. Change the hook lines to the script's on-screen hook.
4. In `timeline.ts`, list any wordless break, such as a transition between sections: `{ at: pauseBetween(<beat before>, <beat after>), seconds: <length> }`.
5. In `soundtrack.tsx`, set `FOLDER` to `epNN` and rewrite the effect list for this episode's shots.
6. Register `EpisodeNN` and `ShotLabNN` in `src/Root.tsx`.

## Placeholder narration

Render the starter before any narration exists:

```bash
mkdir -p video/public/ep01
ffmpeg -v error -y -f lavfi -i anullsrc=r=24000:cl=mono -t 6.2 video/public/ep01/narration.wav
bash tools/make-sfx.sh video/public/ep01/sfx video/public/ep01/narration.wav
cd video && npx remotion render src/index.ts Episode01 ../preview/ep01/starter.mp4 --gl=swangle --scale=0.5 --log=error
```

## Shot contract

- Each shot file exports its span as `{ start, end }` in video seconds. Build both ends from `cue(beat, wordIndex)`.
- `wordIndex` counts from 0 inside the beat's word list in `narration-timing.json`.
- A shot has a `Scene` (3D), an `Overlay` (2D), or both. Each takes `t`, the seconds since the shot starts, and `time`, the video time.
- The registry in `shots/index.ts` lists shots in playback order. The spans MUST cover the whole video without gaps.

## Timing

- Video time is narration time plus a 0.15 s lead, plus the length of every break before it.
- The narration falls silent for each break, then resumes where it stopped.
- The video ends 2.2 s after the narration.
- Re-running the alignment re-times every shot. NEVER type a timestamp by hand.

## One clock per incident

When several shots show the same moving event, drive them all from one story clock, a function from video time to story seconds. Each shot then shows the same moment from its own camera. Slow the clock down while the narration explains, and run it at real speed or faster for the action.

- Build the clock with `storyClock` from `[video second, story second]` keys placed on `cue()` times. Outside the keys it runs at real speed.
- Move each subject by speed. `travelled` takes `[story second, m/s]` knots and returns the metres covered. Speed changes in a straight line between knots, so braking and pulling away look real.
- Find the story second when a gap reaches a set distance with `solve`. The gap function MUST change sign inside the search range.
- Use `inWindows` for flags that switch on and off over story-second windows, such as a blinking light.

## Safe zone and framing

- Keep text and key subjects inside x 70–930: the platform's buttons cover the right edge.
- Keep them above the bottom 320 px: the post caption covers it.
- Captions sit at y 1150, three words at a time. Keep the main subject out of the caption band, y 1150–1330.
- The portrait frame is narrow. Its horizontal half-angle is about 0.56 of the vertical one, so aim the camera at one subject; two subjects far apart sideways do not fit together.

## Building blocks

| Need | Use |
|------|-----|
| Spoken captions | `Captions`, three words at a time, at y = 1150 |
| Hook text | `Headline` |
| Crash word, speed, numbers | `ImpactBurst` (word size fits its length), `SpeedLines`, `StatCard` |
| Transition look during a break | `RewindLook` |
| Display font and colours | `DISPLAY_FONT`, `HIGHLIGHT`, `OUTLINE` from `@/overlay` |
| Easing, blink, camera shake | `ease`, `easeVec`, `blink`, `shake` from `@/motion` |
| Story clock, travel by speed, gap timing | `storyClock`, `travelled`, `speedAt`, `solve`, `inWindows` from `@/motion` |
