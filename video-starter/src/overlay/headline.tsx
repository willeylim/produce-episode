import { interpolate } from "remotion";
import { DISPLAY_FONT, HIGHLIGHT, OUTLINE } from "./typeface";

type HeadlineProps = { lines: string[]; time: number; start: number; end: number };

const Line = ({ text, highlighted, delay, local }: { text: string; highlighted: boolean; delay: number; local: number }) => {
  const slam = interpolate(local - delay, [0, 0.16], [1.35, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shown = local >= delay ? 1 : 0;
  return (
    <div style={{ opacity: shown, transform: `scale(${slam})`, margin: "10px 0" }}>
      <span style={{ display: "inline-block", padding: "10px 30px 16px", borderRadius: 22, background: highlighted ? HIGHLIGHT : OUTLINE, color: highlighted ? OUTLINE : "#ffffff", fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 62, letterSpacing: 1, whiteSpace: "nowrap", boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
        {text}
      </span>
    </div>
  );
};

export const Headline = ({ lines, time, start, end }: HeadlineProps) => {
  if (time < start || time > end) {
    return null;
  }
  const local = time - start;
  const fade = interpolate(time, [end - 0.25, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 190, left: 40, right: 40, textAlign: "center", opacity: fade }}>
      {lines.map((text, index) => (
        <Line key={text} text={text} highlighted={index === lines.length - 1} delay={index * 0.35} local={local} />
      ))}
    </div>
  );
};
