import { Easing, interpolate } from "remotion";

export { inWindows, solve, speedAt, storyClock, travelled } from "./travel";
export type { Knot } from "./travel";

export type Vec3 = [number, number, number];

const SMOOTH = Easing.inOut(Easing.cubic);

export const ease = (t: number, span: [number, number], range: [number, number]) =>
  interpolate(t, span, range, { easing: SMOOTH, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const easeVec = (t: number, span: [number, number], range: [Vec3, Vec3]): Vec3 => [
  ease(t, span, [range[0][0], range[1][0]]),
  ease(t, span, [range[0][1], range[1][1]]),
  ease(t, span, [range[0][2], range[1][2]]),
];

export const blink = (t: number) => Math.floor(t * 2.6) % 2 === 0;

export const shake = (t: number, strength: number) => Math.sin(t * 61) * Math.cos(t * 37) * strength;
