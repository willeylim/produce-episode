import { interpolate } from "remotion";
import { DISPLAY_FONT, HIGHLIGHT, OUTLINE } from "./typeface";

type StatCardProps = { label: string; value: string; footnote?: string; t: number; footnoteAt?: number };

export const StatCard = ({ label, value, footnote, t, footnoteAt = Infinity }: StatCardProps) => {
  const enter = interpolate(t, [0, 0.2], [0, 1], { extrapolateRight: "clamp" });
  const note = Number.isFinite(footnoteAt) ? interpolate(t, [footnoteAt, footnoteAt + 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <div style={{ position: "absolute", top: 260, left: 90, right: 150, transform: `translateY(${(1 - enter) * -60}px) rotate(-2deg)`, opacity: enter }}>
      <div style={{ background: "#ffffff", border: `10px solid ${OUTLINE}`, borderRadius: 34, padding: "26px 30px 30px", textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 52, color: "#d62828" }}>{label}</div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 104, color: OUTLINE, lineHeight: 1.05 }}>{value}</div>
      </div>
      {footnote ? (
        <div style={{ marginTop: 18, textAlign: "center", opacity: note, transform: `scale(${0.8 + note * 0.2})` }}>
          <span style={{ display: "inline-block", background: HIGHLIGHT, border: `8px solid ${OUTLINE}`, borderRadius: 24, padding: "8px 26px", fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 60, color: OUTLINE }}>{footnote}</span>
        </div>
      ) : null}
    </div>
  );
};
