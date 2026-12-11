const STREAKS = Array.from({ length: 26 }, (_, index) => ({
  angle: (index * 137.5) % 360,
  length: 260 + ((index * 53) % 220),
  phase: (index * 0.37) % 1,
}));

export const SpeedLines = ({ t, strength }: { t: number; strength: number }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: strength }}>
    {STREAKS.map((streak, index) => {
      const travel = ((t * 1.6 + streak.phase) % 1) * 700 + 520;
      const radians = (streak.angle * Math.PI) / 180;
      const x1 = 540 + Math.cos(radians) * travel;
      const y1 = 900 + Math.sin(radians) * travel;
      return <line key={index} x1={x1} y1={y1} x2={x1 + Math.cos(radians) * streak.length} y2={y1 + Math.sin(radians) * streak.length} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />;
    })}
  </svg>
);
