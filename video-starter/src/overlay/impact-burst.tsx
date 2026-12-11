import { interpolate } from "remotion";
import { DISPLAY_FONT, HIGHLIGHT, OUTLINE } from "./typeface";

const starPoints = (spikes: number, outer: number, inner: number) =>
  Array.from({ length: spikes * 2 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner * (0.85 + ((index * 37) % 10) / 40);
    const angle = (Math.PI * index) / spikes;
    return `${540 + Math.cos(angle) * radius},${760 + Math.sin(angle) * radius}`;
  }).join(" ");

export const ImpactBurst = ({ t, word }: { t: number; word: string }) => {
  const flash = interpolate(t, [0, 0.14], [0.95, 0], { extrapolateRight: "clamp" });
  const grow = interpolate(t, [0, 0.12, 0.3], [0.3, 1.12, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, transform: `scale(${grow})`, transformOrigin: "540px 760px" }}>
        <polygon points={starPoints(14, 470, 250)} fill="#e63946" stroke={OUTLINE} strokeWidth={14} />
        <polygon points={starPoints(14, 360, 190)} fill={HIGHLIGHT} />
        <text x={540} y={812} textAnchor="middle" fontFamily={DISPLAY_FONT} fontWeight={900} fontSize={Math.min(190, Math.round(1250 / word.length))} fill="#ffffff" stroke={OUTLINE} strokeWidth={16} paintOrder="stroke" transform="rotate(-8 540 760)">
          {word}
        </text>
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "#ffffff", opacity: flash }} />
    </div>
  );
};
