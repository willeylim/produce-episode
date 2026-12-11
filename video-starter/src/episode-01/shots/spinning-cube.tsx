import { ease } from "@/motion";
import { HIGHLIGHT } from "@/overlay";
import { DURATION, cue } from "../timeline";

export const CUBE_SHOT = { start: cue(2, 0), end: DURATION };

export const SpinningCube = ({ t }: { t: number }) => (
  <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[3, 5, 4]} intensity={2} />
    <mesh position={[0, 0.9, 0]} rotation={[t * 0.6, t * 0.9, 0]} scale={ease(t, [0, 0.5], [0.2, 1])}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color={HIGHLIGHT} />
    </mesh>
  </>
);
