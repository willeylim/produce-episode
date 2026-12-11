import { interpolate } from "remotion";
import { DISPLAY_FONT, HIGHLIGHT, OUTLINE } from "./typeface";

export type TimedWord = { text: string; start: number; end: number };

type Chunk = { words: TimedWord[]; start: number; end: number };

const MAX_WORDS = 3;
const HOLD = 0.35;

const endsPhrase = (word: TimedWord) => /[.,?!]$/.test(word.text);

const chunkWords = (words: TimedWord[]): Chunk[] => {
  const groups: TimedWord[][] = [[]];
  words.forEach((word) => {
    const current = groups[groups.length - 1];
    current.push(word);
    if (current.length >= MAX_WORDS || endsPhrase(word)) {
      groups.push([]);
    }
  });
  const filled = groups.filter((group) => group.length > 0);
  return filled.map((group, index) => ({
    words: group,
    start: group[0].start,
    end: Math.min(group[group.length - 1].end + HOLD, filled[index + 1]?.[0].start ?? Infinity),
  }));
};

const CaptionWord = ({ word, time }: { word: TimedWord; time: number }) => (
  <span style={{ display: "inline-block", color: time >= word.start ? (time < word.end + 0.05 ? HIGHLIGHT : "#ffffff") : "rgba(255,255,255,0.92)", margin: "0 12px" }}>
    {word.text.replace(/[.,]$/, "")}
  </span>
);

export const Captions = ({ words, time, top = 1150 }: { words: TimedWord[]; time: number; top?: number }) => {
  const chunk = chunkWords(words).find((candidate) => time >= candidate.start && time < candidate.end);
  if (!chunk) {
    return null;
  }
  const pop = interpolate(time - chunk.start, [0, 0.12], [0.82, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top, left: 70, right: 150, textAlign: "center", transform: `scale(${pop})` }}>
      <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 84, lineHeight: 1.12, textTransform: "uppercase", WebkitTextStroke: `14px ${OUTLINE}`, paintOrder: "stroke fill", textShadow: "0 8px 18px rgba(0,0,0,0.45)" }}>
        {chunk.words.map((word, index) => (
          <CaptionWord key={index} word={word} time={time} />
        ))}
      </div>
    </div>
  );
};
