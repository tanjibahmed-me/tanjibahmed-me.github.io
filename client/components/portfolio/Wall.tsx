import { useEffect, useRef, useState } from "react";
import { rise } from "@/lib/rise";
import { fullRows } from "@/lib/rows";
import { cardSet, type Work } from "@/data/work";

const tilts = [-1.5, 1, 2, -1, 0.5, -2];

/** A slightly crooked wall of pictures where every row ends at the same edge. */
export const Wall = ({
  items,
  onOpen,
}: {
  items: Work[];
  onOpen: (index: number) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(() => setWidth(el.clientWidth));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const phone = width < 600;
  const sizes = fullRows(
    items.map((w) => w.width / w.height),
    width,
    phone ? 12 : 20,
    phone ? 130 : 240,
  );
  let start = 0;
  const rows = sizes.map((size) => {
    const from = start;
    start += size;
    const works = items.slice(from, start);
    const ratios = works.reduce((sum, w) => sum + w.width / w.height, 0);
    return { from, works, height: width / ratios };
  });

  return (
    <div className="wrap mt-6 max-w-7xl">
      <div ref={ref} className="space-y-3 sm:space-y-5">
        {rows.map(({ from, works, height }) => (
          <div key={from} className="flex items-start gap-3 sm:gap-5">
            {works.map((work, i) => (
              <button
                key={work.key}
                ref={rise}
                type="button"
                onClick={() => onOpen(from + i)}
                aria-label={`View ${work.title}`}
                className="print rise min-w-0 overflow-hidden rounded-xl border bg-card sm:rounded-2xl"
                style={
                  {
                    "--tilt": `${tilts[(from + i) % tilts.length]}deg`,
                    // Growing by ratio gives every picture in a row one height.
                    flex: `${work.width / work.height} 1 0%`,
                    aspectRatio: `${work.width} / ${work.height}`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={work.small}
                  srcSet={cardSet(work)}
                  sizes={`${Math.round((height * work.width) / work.height)}px`}
                  alt={work.title}
                  width={work.width}
                  height={work.height}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
