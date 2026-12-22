// Pen-tool curves behind the hero. Each point: x, y, handle angle (deg), handle length.
type Point = readonly [number, number, number, number];
const curves: readonly (readonly Point[])[] = [
  [
    [-80, 250, -35, 190],
    [430, 330, 40, 170],
    [900, 150, -20, 190],
    [1520, 300, 35, 190],
  ],
  [
    [-80, 640, 30, 210],
    [560, 560, -40, 190],
    [1060, 640, 25, 170],
    [1520, 470, -30, 170],
  ],
  // The "selected" one, in purple with handles. Its anchors sit in the empty
  // space beside the intro and it dips behind the cards, clear of the text.
  [
    [-60, 60, 20, 160],
    [285, 225, 62, 170],
    [720, 690, 0, 230],
    [1155, 190, -62, 170],
    [1500, 60, -20, 160],
  ],
];

const n = (v: number) => v.toFixed(1);

const draw = (points: readonly Point[]) => {
  const at = points.map(([px, py, angle, length]) => {
    const a = (angle * Math.PI) / 180;
    return { px, py, hx: Math.cos(a) * length, hy: Math.sin(a) * length };
  });
  const line = at
    .map((p, i) => {
      if (!i) return `M${n(p.px)} ${n(p.py)}`;
      const q = at[i - 1];
      return `C${n(q.px + q.hx)} ${n(q.py + q.hy)} ${n(p.px - p.hx)} ${n(p.py - p.hy)} ${n(p.px)} ${n(p.py)}`;
    })
    .join("");
  const dot = (x: number, y: number) =>
    `M${n(x - 4)} ${n(y)}a4 4 0 1 0 8 0a4 4 0 1 0-8 0`;
  const handles = at
    .map(({ px, py, hx, hy }) => {
      const [ax, ay, bx, by] = [
        px - hx / 2,
        py - hy / 2,
        px + hx / 2,
        py + hy / 2,
      ];
      return `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}${dot(ax, ay)}${dot(bx, by)}`;
    })
    .join("");
  const anchors = at
    .map(({ px, py }) => `M${n(px - 5)} ${n(py - 5)}h10v10h-10z`)
    .join("");
  return { line, handles, anchors };
};

const [a, b, selected] = curves.map(draw);
const layers = [
  { sway: "sway-a", paths: [[a.line, "stroke-foreground/20"]] },
  { sway: "sway-b", paths: [[b.line, "stroke-foreground/20"]] },
  {
    sway: "sway-c",
    paths: [
      [selected.line, "stroke-link/80"],
      [selected.handles, "stroke-link/60"],
      [selected.anchors, "fill-background stroke-link"],
    ],
  },
];

// Each curve is its own layer that only gets moved. Redrawing the paths every
// frame took over half the GPU's time.
export const PenLines = ({ paused }: { paused: boolean }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
    {layers.map(({ sway, paths }) => (
      <svg
        key={sway}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ animationPlayState: paused ? "paused" : "running" }}
        className={`${sway} absolute inset-0 size-full overflow-visible will-change-transform`}
      >
        {paths.map(([d, className]) => (
          <path
            key={className}
            d={d}
            fill="none"
            strokeWidth={1.5}
            className={className}
          />
        ))}
      </svg>
    ))}
  </div>
);
