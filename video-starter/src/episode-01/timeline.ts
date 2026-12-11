import timing from "./narration-timing.json";

export const FPS = 30;
export const LEAD = 0.15;
export const TAIL = 2.2;

type Word = { text: string; start: number; end: number };

/** A wordless stretch of `seconds` inserted into the narration at narration second `at`. */
type Break = { at: number; seconds: number };

export type NarrationPiece = { from: number; to: number; startsAt: number };

export const pauseBetween = (beatBefore: number, beatAfter: number) =>
  ((timing.beats[beatBefore - 1].end ?? 0) + (timing.beats[beatAfter - 1].start ?? 0)) / 2;

/** Listed in narration order, such as `{ at: pauseBetween(6, 7), seconds: 1.6 }` for a transition. */
export const BREAKS: Break[] = [];

export const videoTime = (narrationTime: number) =>
  narrationTime + LEAD + BREAKS.filter((pause) => narrationTime >= pause.at).reduce((sum, pause) => sum + pause.seconds, 0);

const wordOf = (beat: number, index: number): Word => timing.beats[beat - 1].words[index];

export const cue = (beat: number, index: number) => videoTime(wordOf(beat, index).start);

export const cueEnd = (beat: number, index: number) => videoTime(wordOf(beat, index).end);

export const DURATION = videoTime(timing.duration) + TAIL;

export const spokenWords = (): Word[] =>
  timing.beats.flatMap((beat) => beat.words.map((word) => ({ text: word.text, start: videoTime(word.start), end: videoTime(word.end) })));

export const narrationPieces = (): NarrationPiece[] => {
  const cuts = [0, ...BREAKS.map((pause) => pause.at), timing.duration];
  return cuts.slice(0, -1).map((from, index) => ({ from, to: cuts[index + 1], startsAt: videoTime(from) }));
};
