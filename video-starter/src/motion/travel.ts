import { interpolate } from "remotion";

/** A `[time, value]` pair: a speed in m/s at a story second, or a story second at a video second. */
export type Knot = [number, number];

const segmentDistance = ([fromS, fromSpeed]: Knot, [toS, toSpeed]: Knot, s: number) => {
  const until = Math.min(s, toS);
  const speedThen = fromSpeed + ((toSpeed - fromSpeed) * (until - fromS)) / (toS - fromS);
  return ((fromSpeed + speedThen) / 2) * (until - fromS);
};

/** Metres covered by story second `s`, with the speed changing in a straight line between knots. */
export const travelled = (knots: Knot[], s: number) => {
  const [first] = knots;
  if (s <= first[0]) {
    return first[1] * (s - first[0]);
  }
  const last = knots[knots.length - 1];
  const covered = knots.slice(1).reduce((sum, knot, index) => (s > knots[index][0] ? sum + segmentDistance(knots[index], knot, s) : sum), 0);
  return covered + (s > last[0] ? last[1] * (s - last[0]) : 0);
};

export const speedAt = (knots: Knot[], s: number) =>
  knots.length < 2 ? knots[0][1] : interpolate(s, knots.map(([at]) => at), knots.map(([, speed]) => speed), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** The second inside `[low, high]` where `gap` crosses zero; `gap` MUST change sign across the range. */
export const solve = (gap: (s: number) => number, [low, high]: [number, number]) => {
  let [from, to] = [low, high];
  for (let step = 0; step < 60; step++) {
    const middle = (from + to) / 2;
    [from, to] = Math.sign(gap(middle)) === Math.sign(gap(from)) ? [middle, to] : [from, middle];
  }
  return (from + to) / 2;
};

/** Maps video time to story seconds through `[video second, story second]` keys, at real speed outside them. */
export const storyClock = (keys: Knot[]) => (time: number) => {
  const [first] = keys;
  const last = keys[keys.length - 1];
  if (time <= first[0]) {
    return first[1] + time - first[0];
  }
  return time >= last[0] ? last[1] + time - last[0] : interpolate(time, keys.map(([at]) => at), keys.map(([, s]) => s));
};

export const inWindows = (value: number, windows: [number, number][]) => windows.some(([from, to]) => value >= from && value < to);
