import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Captions, Headline } from "@/overlay";
import { SHOTS, shotAt } from "./shots";
import { Soundtrack } from "./soundtrack";
import { spokenWords } from "./timeline";

const WORDS = spokenWords();
const HOOK_LINES = ["ONE QUESTION.", "ONE VIDEO."];
const BACKDROP = "linear-gradient(#1d2b53, #3d3a7a 55%, #7e2553)";

export const Episode01 = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;
  const shot = shotAt(time);
  const t = time - shot.start;
  const { Scene, Overlay } = shot;
  return (
    <AbsoluteFill style={{ background: BACKDROP }}>
      {Scene ? (
        <ThreeCanvas width={width} height={height}>
          <Scene t={t} time={time} />
        </ThreeCanvas>
      ) : null}
      {Overlay ? <Overlay t={t} time={time} /> : null}
      <Headline lines={HOOK_LINES} time={time} start={0} end={SHOTS[0].end} />
      <Captions words={WORDS} time={time} />
      <Soundtrack />
    </AbsoluteFill>
  );
};
