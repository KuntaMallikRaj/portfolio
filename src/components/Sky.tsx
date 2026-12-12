// Fixed backdrop behind every page: an early-morning sky with drifting clouds in the
// light theme; plain black in the dark theme. Pure CSS, no JS. Each cloud sits on its
// own layer that moves at a different speed as you scroll, for a sense of depth.

const clouds = [
  { top: "9%", left: "-6%", scale: 1.15, speed: "95s", delay: "0s", depth: 0.5 },
  { top: "34%", left: "68%", scale: 0.9, speed: "120s", delay: "-40s", depth: 0.25 },
  { top: "61%", left: "8%", scale: 0.75, speed: "110s", delay: "-70s", depth: 0.4 },
  { top: "82%", left: "58%", scale: 1, speed: "130s", delay: "-20s", depth: 0.15 },
];

const puffs = [
  { left: "0%", top: "38%", width: "46%", height: "62%" },
  { left: "24%", top: "0%", width: "44%", height: "92%" },
  { left: "52%", top: "22%", width: "48%", height: "74%" },
  { left: "8%", top: "56%", width: "86%", height: "44%" },
];

export default function Sky() {
  return (
    <div aria-hidden className="sky pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {clouds.map((c, i) => (
        <div key={i} className="cloud-layer absolute inset-0" style={{ "--depth": c.depth } as React.CSSProperties}>
          <div
            className="cloud absolute"
            style={
              {
                top: c.top,
                left: c.left,
                "--s": c.scale,
                animationDuration: c.speed,
                animationDelay: c.delay,
              } as React.CSSProperties
            }
          >
            {puffs.map((p, j) => (
              <span key={j} style={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
