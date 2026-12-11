# Video kit

The Remotion project is `video/`. It renders 1080×1920 at 30 fps from one 3D canvas per frame, with 2D overlays on top.

## Folders

| Folder | Holds |
|--------|-------|
| `src/street/` | The shared 3D kit: road, ruko, scenery, motorbike, car, person, name tag, stage and camera. |
| `src/street/avenue/` | The avenue world: planted median with one gap, a side street on the east, a `KANTOR` ruko. |
| `src/overlay/` | The shared 2D layer: captions, headline, impact burst, rewind look, speed lines, stat card. |
| `src/motion/` | Shared easing, indicator blink, camera shake, story clocks and travel by speed. |
| `src/episode-NN/` | One episode: timing, shots, sets, 2D screens, soundtrack, composition. |
| `public/epNN/` | The episode's narration, and its sound effects in `sfx/`. Episode 1 keeps its effects in `public/sfx/`. |

Import across folders through `@/`, such as `@/street` or `@/episode-02/timeline`. NEVER import with three or more `../`. Reuse another episode's pieces only through its front door, such as `@/episode-01/set`.

## Start a new episode

1. Copy these episode-03 files into `src/episode-NN/`: `timeline.ts`, `shot-clock.ts`, `episode.tsx`, `soundtrack.tsx`, `shot-lab.tsx`, `shots/index.ts`.
2. DO NOT copy shots, sets or screens. Write new ones in `shots/wrong-way/`, `shots/right-way/`, `set/` and `screens/`.
3. Rename the composition components to `EpisodeNN` and `ShotLabNN`. Change the hook lines to the script's on-screen hook.
4. In `timeline.ts`, set `CUT` to the pause around the rewind beat: `pauseBetween(<beat before>, <beat after>)`.
5. In `shot-clock.ts`, set the rewind stops to this episode's shot IDs. Jump over any overlay-only shot.
6. In `soundtrack.tsx`, point every file at `epNN/narration.wav` and `epNN/sfx/<name>.wav`. Rewrite the effect list for this episode's shots.
7. Register `EpisodeNN` and `ShotLabNN` in `src/Root.tsx`.

## Shot contract

- Each shot file exports its span as `{ start, end }` in video seconds. Build both ends from `cue(beat, wordIndex)`.
- `wordIndex` counts from 0 inside the beat's word list in `narration-timing.json`.
- A shot has a `Scene` (3D), an `Overlay` (2D), or both. Each takes `t`, the seconds since the shot starts, and `time`, the video time.
- The registry in `shots/index.ts` lists shots in playback order. The spans MUST cover the whole video without gaps.
- Hide overlays during the rewind. The episode composition already does this.

## One clock per incident

Drive every shot of an incident from one story clock, a function from video time to story seconds. Each shot then shows the same moment from its own camera, and the rewind replays the incident backwards. Slow the clock down while the narration explains, and run it at real speed or faster for the action.

- Build the clock with `storyClock` from `[video second, story second]` keys placed on `cue()` times. Outside the keys it runs at real speed.
- Move each vehicle by speed. `travelled` takes `[story second, m/s]` knots and returns the metres covered. Speed changes in a straight line between knots, so braking and pulling away look real.
- Find the story second when a gap reaches a set distance with `solve`, such as the second a scooter is 5 m past a parked truck. The gap function MUST change sign inside the search range.
- Return a `RoadPose` (x, z, heading) from every pose function.
- Use `inWindows` for flags that switch on and off over story-second windows, such as brake lights.

## Timing

- Video time is narration time plus a 0.15 s lead. After the cut, it adds the 1.6 s rewind.
- The video ends 2.2 s after the narration.
- Re-running the alignment re-times every shot. NEVER type a timestamp by hand.

## Street world

| Fact | Value |
|------|-------|
| Traffic | Keeps left. Northbound is x < 0, southbound is x > 0. |
| Carriageway | x from -7 to 7. Median from -0.6 to 0.6. |
| Lanes | Northbound kerb side -4.95, fast -2.15. Southbound fast 2.15, kerb side 4.95. |
| Gap between kerb and traffic | x = -6.42. |
| Facades | x = ±10.5. |
| Headings | North 0 (forward is -z), south π, east -π/2, west π/2. |

Episode 1 places: minimarket z = 0, ruko exit z = 22, gang z = 40. The avenue places: median gap and side street at z = -45.2, `KANTOR` at z = -52.1.

A new road shape MUST get its own world folder in the street kit. NEVER change the numbers that an earlier episode uses.

## Framing

- The portrait frame is narrow. Its horizontal half-angle is about 0.56 of the vertical one.
- Aim the camera target at the viewer's vehicle. Two subjects far apart sideways do not fit together.
- Keep the viewer's vehicle and its tag out of the caption band, y 1150–1330. Keep both above the bottom 320 px.
- A dashcam inside a car hides the road for about 3 m beyond the bumper. Place anything on the road further out.
- A camera at the same z as a vehicle in the line shows that vehicle huge in the foreground.
- At 10 m, a 40° portrait lens shows only about 2 m to each side. Keep cars and their tags 12 m or more from the camera.
- The road ends at z = 90 and z = -220. Keep 120 m of road in front of every camera. Shift each shot's cast and camera along z by `anchorShift(storyZ, worldZ)`, which puts the cast member at `storyZ` on world z `worldZ`.
- Median trees and poles block cameras placed over the median. Put the camera above a lane.

## Building blocks

| Need | Use |
|------|-----|
| Camera, sun, shadows, fog | `Stage` with `camera` (position, target, fov, roll), `focus` and `world` |
| A different world | `world={<AvenueWorld />}`, or `world={null}` for an indoor room |
| Scooter and rider | `Motorbike` with a look: body, jacket, helmet, head turn, headlight, mirrors, signal, blink, bag, riderless |
| Car | `Car` with kind (sedan, mpv, hatch), paint, brake, headlights, indicator signal and blink, folded mirror, driver head turn. `headlampSpots` gives the lamp positions for a headlight flash |
| Person | `Person` with police, peci or hijab headwear, vest, raised arm, hand to mouth, phone, baton, notepad, kneel |
| Floating label | `NameTag`: yellow tag, white bubble with red text, or green `go` tag |
| Simple shapes | `Block`, `Rod`, `Ball`, `Limb`, `Panel` |
| Easing, indicator blink, camera shake | `ease`, `easeVec`, `blink`, `shake` from `@/motion` |
| Story clock, travel by speed, gap timing, cast shift | `storyClock`, `travelled`, `speedAt`, `solve`, `inWindows`, `anchorShift` and the `Knot` and `RoadPose` types from `@/motion` |
| Spoken captions | `Captions`, three words at a time, at y = 1150 |
| Hook text | `Headline` |
| Crash word, speed, numbers | `ImpactBurst` (word size fits its length), `SpeedLines`, `StatCard` |

## Code rules

The project hooks block a write that breaks these rules.

- A function body has at most 20 statements.
- A function takes at most 3 positional parameters. Pass an object for more.
- A file has at most 10 top-level declarations with behaviour.
- A folder holds at most 12 files. Split into subfolders, each with an `index.ts` front door.
- A comment is one sentence at most. No debug output.
- Write code with the file tools only, never with shell redirection.
