import { useEffect, useRef } from "react";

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

const draw = (points: readonly Point[], seed: number, t: number) => {
  const at = points.map(([x, y, angle, length], i) => {
    const phase = seed * 2 + i * 1.7;
    const px = x + Math.sin(t * 0.31 + phase) * 26;
    const py = y + Math.sin(t * 0.43 + phase * 1.3) * 38;
    const a = ((angle + Math.sin(t * 0.37 + phase) * 16) * Math.PI) / 180;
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
  return [line, handles, anchors];
};

const frameAt = (t: number) => {
  const [a, b, selected] = curves.map((c, i) => draw(c, i, t));
  return [a[0], b[0], ...selected];
};

const first = frameAt(0);
const styles = [
  "stroke-foreground/20",
  "stroke-foreground/20",
  "stroke-link/80",
  "stroke-link/60",
  "fill-background stroke-link",
];

export const PenLines = ({ paused }: { paused: boolean }) => {
  const ref = useRef<SVGSVGElement>(null);
  const time = useRef(0);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || paused) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      time.current += Math.min(now - last, 50) / 1000;
      last = now;
      frameAt(time.current).forEach((d, i) =>
        svg.children[i].setAttribute("d", d),
      );
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(svg);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, [paused]);

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full will-change-transform"
    >
      {first.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          strokeWidth={1.5}
          className={styles[i]}
        />
      ))}
    </svg>
  );
};
