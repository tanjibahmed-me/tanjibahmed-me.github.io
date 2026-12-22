import { useEffect, useRef, useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/data/config";
import { byCategory, cardSet, type Work } from "@/data/work";
import { shuffle } from "@/lib/shuffle";
import { PenLines } from "./PenLines";

// Negative y lets the outer cards sit beside the intro text on wide screens.
// Position in % of the desk, width in % (desktop), tilt in degrees.
// `phone` cards are the ones that still fit on a narrow desk.
const layout = [
  {
    from: "socials",
    x: 1,
    y: -14,
    w: 19,
    tilt: -9,
    phone: "left-[-6%] top-[2%] w-[42%]",
  },
  { from: "other", x: 82, y: -20, w: 17, tilt: 11 },
  {
    from: "thumbnails",
    x: 7,
    y: 38,
    w: 31,
    tilt: 5,
    phone: "left-[2%] top-[50%] w-[62%]",
  },
  { from: "logos", x: 21, y: 0, w: 16, tilt: 7 },
  {
    from: "socials",
    x: 58,
    y: 1,
    w: 19,
    tilt: -5,
    phone: "left-[62%] top-[0%] w-[42%]",
  },
  {
    from: "other",
    x: 76,
    y: 28,
    w: 21,
    tilt: 6,
    phone: "left-[60%] top-[48%] w-[44%]",
  },
  {
    from: "logos",
    x: 38,
    y: 8,
    w: 20,
    tilt: -3,
    phone: "left-[29%] top-[12%] w-[40%]",
  },
  {
    from: "thumbnails",
    x: 45,
    y: 48,
    w: 31,
    tilt: -7,
  },
] as const;

// Only shapes that fit the spots: squares, and 16:9 or so for thumbnails.
const fits = ({ category, width, height }: Work) =>
  category === "thumbnails"
    ? width / height > 1.6 && width / height < 1.8
    : Math.abs(width / height - 1) < 0.02;

/** A new hand of designs, no piece twice. */
const deal = () => {
  const piles = {
    logos: shuffle(byCategory("logos").filter(fits)),
    thumbnails: shuffle(byCategory("thumbnails").filter(fits)),
    socials: shuffle(byCategory("socials").filter(fits)),
    other: shuffle(byCategory("other").filter(fits)),
  };
  return layout.flatMap((spot) => {
    const work = piles[spot.from].pop();
    return work
      ? [{ ...spot, phone: "phone" in spot ? spot.phone : null, work }]
      : [];
  });
};

type Spot = ReturnType<typeof deal>[number];

const Card = ({
  spot,
  index,
  desk,
  still,
  onMoved,
}: {
  spot: Spot;
  index: number;
  desk: React.RefObject<HTMLElement>;
  still: boolean;
  onMoved: () => void;
}) => {
  const { work } = spot;
  const [lifted, setLifted] = useState(0);
  const controls = useDragControls();
  return (
    <div
      className={`deal absolute md:left-[--x] md:top-[--y] md:block md:w-[--w] ${spot.phone ?? "hidden"}`}
      style={
        {
          "--x": `${spot.x}%`,
          "--y": `${spot.y}%`,
          "--w": `${spot.w}%`,
          // First value: being dealt. Second: bobbing, each card at its own pace.
          animationDelay: `${index * 70}ms, ${index * -1.3}s`,
          animationDuration: `1s, ${4 + (index % 3) * 0.7}s`,
          animationPlayState: `running, ${still ? "paused" : "running"}`,
          zIndex: lifted || index,
        } as React.CSSProperties
      }
    >
      <motion.div
        drag
        // A finger always scrolls the page. The built-in listener would block that.
        dragListener={false}
        dragControls={controls}
        onPointerDown={(e) => e.pointerType !== "touch" && controls.start(e)}
        dragConstraints={desk}
        dragElastic={0.15}
        dragTransition={{ power: 0.15, timeConstant: 160 }}
        style={{ rotate: spot.tilt }}
        whileHover={{ scale: 1.03 }}
        whileDrag={{ scale: 1.06, rotate: 0 }}
        onDragStart={() => {
          setLifted(Date.now() % 1e8);
          onMoved();
        }}
        className="cursor-grab select-none overflow-hidden rounded-2xl border bg-card shadow-xl shadow-black/15 active:cursor-grabbing lg:rounded-3xl"
      >
        <img
          src={work.small}
          srcSet={cardSet(work)}
          sizes={`(min-width: 1280px) ${spot.w * 12.8}px, (min-width: 768px) ${spot.w}vw, ${spot.from === "thumbnails" ? 62 : 44}vw`}
          alt={work.title}
          width={work.width}
          height={work.height}
          draggable={false}
          className="block h-auto w-full select-none"
        />
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  const desk = useRef<HTMLElement>(null);
  const [messy, setMessy] = useState(false);
  const [round, setRound] = useState(0);
  const [still, setStill] = useState(true);

  // Dealt after load: the prerendered page is the same for everyone.
  const [hand, setHand] = useState<Spot[]>([]);

  useEffect(() => {
    setHand(deal());
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStill(false);
    // Without a working GPU the lines slow the page down, so they stop there.
    let frame = 0;
    const gaps: number[] = [];
    const watch = (last: number) => (now: number) => {
      gaps.push(now - last);
      if (gaps.length < 40) frame = requestAnimationFrame(watch(now));
      else if (gaps.sort((a, b) => a - b)[20] > 25) setStill(true);
    };
    const settled = setTimeout(() => {
      frame = requestAnimationFrame(watch(performance.now()));
    }, 2000);
    return () => {
      clearTimeout(settled);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={desk}
      className="relative isolate overflow-hidden pt-12 sm:pt-16"
    >
      <PenLines paused={still} />
      <div className="wrap text-center">
        <h1 className="text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-[0.95]">
          Tanjib Ahmed
          <span className="block text-muted-foreground">Graphic Designer</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {siteConfig.heroSubtitle}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#work" className="btn btn-primary">
            See my work
          </a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-quiet"
          >
            Message me on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-10 aspect-[10/11] w-full max-w-7xl sm:aspect-[4/3] md:mt-36 md:aspect-[9/4] lg:mt-10">
        {hand.map((spot, i) => (
          <Card
            key={`${spot.work.key}-${round}`}
            spot={spot}
            index={i}
            desk={desk}
            still={still}
            onMoved={() => setMessy(true)}
          />
        ))}
      </div>

      <div className="flex min-h-16 flex-wrap items-center justify-center gap-x-2 px-5 pb-4 text-sm text-muted-foreground">
        {messy ? (
          <button
            type="button"
            onClick={() => {
              setMessy(false);
              setRound(round + 1);
            }}
            className="btn btn-quiet min-h-11 text-foreground"
          >
            Tidy up
          </button>
        ) : (
          <p className="hidden [@media(any-pointer:fine)]:block">
            Go on, drag them around.
          </p>
        )}
        <button
          type="button"
          onClick={() => setStill(!still)}
          aria-label={still ? "Play the motion" : "Pause the motion"}
          className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10 hover:text-foreground active:bg-foreground/15"
        >
          {still ? (
            <Play aria-hidden className="size-4" />
          ) : (
            <Pause aria-hidden className="size-4" />
          )}
        </button>
      </div>
    </section>
  );
};
