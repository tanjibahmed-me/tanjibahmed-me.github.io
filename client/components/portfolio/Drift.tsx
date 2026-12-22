import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 28; // px per second
const HOLD = 2500; // ms to wait after someone scrolls by hand

/**
 * A row that drifts by itself but can also be swiped, scrolled or tabbed through.
 * `children` draws one copy of the row. One copy fewer than `copies` must be
 * wider than the screen, or the loop shows a gap.
 */
export const Drift = ({
  label,
  reverse,
  paused,
  copies = 2,
  children,
}: {
  label: string;
  reverse?: boolean;
  paused: boolean;
  copies?: number;
  children: (copy: number) => ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pausedNow = useRef(paused);
  pausedNow.current = paused;

  useEffect(() => {
    const el = ref.current;
    const inner = track.current;
    if (!el || !inner) return;
    // Every copy looks the same, so jumping by one copy is invisible.
    // Measured on resize only: reading it every frame would force a layout.
    let loop = inner.getBoundingClientRect().width / copies;
    let pos = reverse ? loop : 0;
    let speed = 0;
    let rest = 0;
    let last = 0;
    let holdUntil = 0;
    let hovered = false;
    let frame = 0;
    let left = 0;
    el.scrollLeft = pos;

    const hold = () => (holdUntil = performance.now() + HOLD);
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const focused = el.querySelector(":focus-visible");
      const byHand = focused || now < holdUntil;
      const target =
        byHand || hovered || pausedNow.current ? 0 : reverse ? -SPEED : SPEED;
      // Ease in and out instead of stopping dead.
      speed = byHand ? 0 : speed + (target - speed) * Math.min(1, dt * 5);
      if (!target && Math.abs(speed) < 0.5) {
        speed = 0;
        // A flick can keep gliding longer than HOLD: wait until it settles.
        if (byHand && el.scrollLeft !== left) hold();
        left = el.scrollLeft;
        pos = left + rest;
      } else {
        pos += speed * dt;
        if (pos >= loop) pos -= loop;
        if (pos <= 0) pos += loop;
        // scrollLeft snaps to whole pixels, so a transform carries the rest.
        el.scrollLeft = Math.floor(pos);
        rest = pos - Math.floor(pos);
        inner.style.transform = `translate3d(${-rest}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    const resized = new ResizeObserver(([entry]) => {
      loop = entry.contentRect.width / copies;
    });
    resized.observe(inner);

    const enter = (e: PointerEvent) => (hovered = e.pointerType === "mouse");
    const leave = () => (hovered = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", hold, { passive: true });
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchmove", hold, { passive: true });
    el.addEventListener("touchend", hold, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", hold);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchmove", hold);
      el.removeEventListener("touchend", hold);
    };
  }, [reverse, copies]);

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className="no-scrollbar overflow-x-auto py-6"
    >
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: copies }, (_, copy) => children(copy))}
      </div>
    </div>
  );
};
