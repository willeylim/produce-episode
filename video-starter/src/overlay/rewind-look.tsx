import { DISPLAY_FONT } from "./typeface";

const TRACKING_BANDS = [0.13, 0.47, 0.81];

export const RewindLook = ({ t }: { t: number }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 3px, transparent 3px, transparent 7px)" }} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(40, 70, 160, 0.18)", mixBlendMode: "screen" }} />
    {TRACKING_BANDS.map((offset) => (
      <div key={offset} style={{ position: "absolute", left: 0, right: 0, height: 46, top: `${((offset + t * 1.9) % 1) * 100}%`, background: "linear-gradient(rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))", filter: "blur(2px)" }} />
    ))}
    <div style={{ position: "absolute", top: 150, left: 70, fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 120, color: "#ffffff", textShadow: "4px 0 0 #ff2d55, -4px 0 0 #2de1ff", opacity: Math.floor(t * 6) % 2 === 0 ? 1 : 0.55 }}>
      ◀◀
    </div>
  </div>
);
