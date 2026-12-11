import { interpolate } from "remotion";
import { DISPLAY_FONT, HIGHLIGHT, OUTLINE } from "@/overlay";
import { cue } from "../timeline";

export const HOOK_SHOT = { start: 0, end: cue(2, 0) };

export const HookOverlay = ({ t }: { t: number }) => {
  const enter = interpolate(t, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });
  const pulse = 1 + Math.sin(t * 4) * 0.06;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: enter }}>
      <circle cx={540} cy={800} r={230 * pulse} fill={HIGHLIGHT} stroke={OUTLINE} strokeWidth={18} />
      <text x={540} y={860} textAnchor="middle" fontFamily={DISPLAY_FONT} fontSize={180} fontWeight={900} fill={OUTLINE}>
        ?
      </text>
    </svg>
  );
};
