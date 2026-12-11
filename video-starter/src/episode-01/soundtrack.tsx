import { Audio, Sequence, staticFile } from "remotion";
import { DURATION, FPS, cue, narrationPieces } from "./timeline";

const FOLDER = "ep01";

type Effect = { file: string; at: number; volume: number };

const EFFECTS: Effect[] = [
  { file: "pop", at: cue(1, 0), volume: 0.45 },
  { file: "whoosh", at: cue(2, 0) - 0.2, volume: 0.35 },
  { file: "ding", at: cue(2, 7), volume: 0.4 },
];

const frames = (seconds: number) => Math.round(seconds * FPS);

export const Soundtrack = () => (
  <>
    {narrationPieces().map((piece) => (
      <Sequence key={piece.from} from={frames(piece.startsAt)} durationInFrames={Math.max(1, frames(piece.to - piece.from))}>
        <Audio src={staticFile(`${FOLDER}/narration.wav`)} trimBefore={frames(piece.from)} trimAfter={frames(piece.to)} />
      </Sequence>
    ))}
    <Audio src={staticFile(`${FOLDER}/sfx/ambience.wav`)} loop volume={0.12} />
    {EFFECTS.filter((effect) => effect.at < DURATION).map((effect, index) => (
      <Sequence key={index} from={Math.max(0, frames(effect.at))} durationInFrames={frames(3)}>
        <Audio src={staticFile(`${FOLDER}/sfx/${effect.file}.wav`)} volume={effect.volume} />
      </Sequence>
    ))}
  </>
);
