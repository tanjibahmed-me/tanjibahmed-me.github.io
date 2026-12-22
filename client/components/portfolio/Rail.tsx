import type { Work } from "@/data/work";
import { Drift } from "./Drift";

/** A drifting row of pictures that open full size. */
export const Rail = ({
  items,
  label,
  reverse,
  paused,
  itemClass,
  tilts = [0],
  sizes,
  onOpen,
}: {
  items: Work[];
  label: string;
  reverse?: boolean;
  paused: boolean;
  itemClass: string;
  tilts?: number[];
  sizes: string;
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
            srcSet={`${work.small} ${work.smallWidth}w, ${work.src} ${work.width}w`}
            sizes={sizes}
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
