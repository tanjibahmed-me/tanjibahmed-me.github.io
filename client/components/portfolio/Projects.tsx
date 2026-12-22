import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { byCategory } from "@/data/work";
import { shuffle } from "@/lib/shuffle";
import { Wall } from "./Wall";
import { Rail } from "./Rail";
import { Lightbox, type Opened } from "./Lightbox";

const logos = byCategory("logos");
const thumbnails = byCategory("thumbnails");
const socials = byCategory("socials");
const others = byCategory("other");
const FIRST = 12;

const RowTitle = ({ children }: { children: string }) => (
  <h3 className="wrap text-2xl font-semibold sm:text-3xl">{children}</h3>
);

export const Projects = () => {
  const [paused, setPaused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [order, setOrder] = useState(others);
  const [opened, setOpened] = useState<Opened>(null);

  useEffect(() => {
    // After load, because the prerendered page is the same for everyone.
    setOrder(shuffle(others));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  return (
    <section id="work" className="overflow-clip py-20 sm:py-28">
      <div className="wrap mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
        <div>
          <h2 className="section-title">Some of my work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tap any piece to see it full size.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="btn btn-quiet"
        >
          {paused ? (
            <Play aria-hidden className="size-4" />
          ) : (
            <Pause aria-hidden className="size-4" />
          )}
          {paused ? "Play the rows" : "Pause the rows"}
        </button>
      </div>

      <div className="space-y-12 sm:space-y-20">
        <div>
          <RowTitle>Logos</RowTitle>
          <Rail
            items={logos}
            label="Logos"
            paused={paused}
            itemClass="h-40 rounded-[2rem] sm:h-60 sm:rounded-[3rem]"
            sizes="240px"
            onOpen={(index) => setOpened({ items: logos, index })}
          />
        </div>

        <div>
          <RowTitle>Thumbnails</RowTitle>
          <Rail
            items={thumbnails}
            label="Thumbnails"
            reverse
            paused={paused}
            itemClass="h-44 rounded-2xl sm:h-80 sm:rounded-3xl"
            sizes="(min-width: 640px) 570px, 240px"
            onOpen={(index) => setOpened({ items: thumbnails, index })}
          />
        </div>

        <div>
          <RowTitle>Social media posts</RowTitle>
          <Rail
            items={socials}
            label="Social media posts"
            paused={paused}
            itemClass="my-3 h-64 rounded-2xl sm:h-96 sm:rounded-3xl"
            tilts={[-2.5, 1.5, -1, 3, -2, 2]}
            sizes="(min-width: 640px) 384px, 240px"
            onOpen={(index) => setOpened({ items: socials, index })}
          />
        </div>

        <div>
          <RowTitle>Explorations and more</RowTitle>
          <Wall
            items={showAll ? order : order.slice(0, FIRST)}
            onOpen={(index) => setOpened({ items: order, index })}
          />
          {others.length > FIRST && (
            <div className="mt-10 text-center">
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll(!showAll)}
                className="btn btn-quiet"
              >
                {showAll ? "Show fewer" : `Show all ${others.length}`}
              </button>
            </div>
          )}
        </div>
      </div>

      <Lightbox opened={opened} setOpened={setOpened} />
    </section>
  );
};
