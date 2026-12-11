import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOTS } from "./shots";

export const ShotLab01 = ({ shot }: { shot: string }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const entry = SHOTS.find((candidate) => candidate.id === shot) ?? SHOTS[0];
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#1d2b53, #7e2553)" }}>
      {entry.Scene ? (
        <ThreeCanvas width={width} height={height}>
          <entry.Scene t={t} time={entry.start + t} />
        </ThreeCanvas>
      ) : null}
      {entry.Overlay ? <entry.Overlay t={t} time={entry.start + t} /> : null}
    </AbsoluteFill>
  );
};
