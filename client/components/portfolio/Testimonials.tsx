import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/data/config";
import { Drift } from "./Drift";

export const Testimonials = () => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  return (
    <section id="testimonials" className="overflow-clip py-10 sm:py-12">
      <div className="wrap flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold sm:text-3xl">What people say</h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the reviews" : "Pause the reviews"}
          className="grid size-11 place-items-center rounded-full bg-secondary transition-colors hover:bg-foreground/15 active:bg-foreground/20"
        >
          {paused ? (
            <Play aria-hidden className="size-4" />
          ) : (
            <Pause aria-hidden className="size-4" />
          )}
        </button>
      </div>
      <Drift label="Reviews" paused={paused} copies={4}>
        {(copy) =>
          siteConfig.testimonials.map((t) => (
            <figure
              key={`${copy}-${t.id}`}
              aria-hidden={copy > 0 || undefined}
              className="mr-4 flex w-[min(82vw,26rem)] shrink-0 flex-col justify-between gap-5 rounded-3xl bg-card p-6 sm:mr-5 sm:p-7"
            >
              <blockquote className="font-display text-lg font-medium leading-snug sm:text-xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="text-sm">
                <span className="font-medium">{t.author}</span>
                <span className="block text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          ))
        }
      </Drift>
    </section>
  );
};
