import { cardSet, type Work } from "@/data/work";
import { Drift } from "./Drift";

/** A drifting row of pictures that open full size. */
export const Rail = ({
  items,
  label,
  reverse,
  paused,
  itemClass,
  tilts = [0],
  heights: [desktop, phone],
  onOpen,
}: {
  items: Work[];
  label: string;
  reverse?: boolean;
  paused: boolean;
  itemClass: string;
  tilts?: number[];
  /** Card height in px on wide screens and phones; must match itemClass. */
  heights: [number, number];
  onOpen: (index: number) => void;
}) => (
  <Drift label={label} reverse={reverse} paused={paused}>
    {(copy) =>
      items.map((work, i) => (
        <button
          key={`${copy}-${work.key}`}
          type="button"
          onClick={() => onOpen(i)}
          aria-label={`View ${work.title}`}
          aria-hidden={copy === 1 || undefined}
          tabIndex={copy === 1 ? -1 : undefined}
          className={`print mr-4 shrink-0 overflow-hidden border bg-card sm:mr-6 ${itemClass}`}
          style={
            {
              "--tilt": `${tilts[i % tilts.length]}deg`,
              aspectRatio: `${work.width} / ${work.height}`,
            } as React.CSSProperties
          }
        >
          <img
            src={work.small}
            srcSet={`${cardSet(work)}, ${work.src} ${work.width}w`}
            // 240 keeps phones off the full-size files, which cost them memory.
            sizes={`(min-width: 640px) ${Math.round((desktop * work.width) / work.height)}px, ${Math.min(240, Math.round((phone * work.width) / work.height))}px`}
            alt={work.title}
            width={work.width}
            height={work.height}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </button>
      ))
    }
  </Drift>
);
