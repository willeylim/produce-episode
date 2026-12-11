import { ComponentType } from "react";
import { HOOK_SHOT, HookOverlay } from "./hook";
import { CUBE_SHOT, SpinningCube } from "./spinning-cube";

export type ShotProps = { t: number; time: number };

export type Shot = {
  id: string;
  start: number;
  end: number;
  Scene?: ComponentType<ShotProps>;
  Overlay?: ComponentType<ShotProps>;
};

export const SHOTS: Shot[] = [
  { id: "hook", ...HOOK_SHOT, Overlay: HookOverlay },
  { id: "cube", ...CUBE_SHOT, Scene: SpinningCube },
];

export const shotAt = (time: number) => SHOTS.find((shot) => time >= shot.start && time < shot.end) ?? SHOTS[SHOTS.length - 1];
