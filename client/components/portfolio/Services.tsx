import { cardSet, pick } from "@/data/work";
import { rise } from "@/lib/rise";

// The two services with the most work behind them get the big cards.
const services = [
  {
    title: "Social media posts",
    text: "Posts and ads for Facebook and Instagram, sized and ready to publish.",
    art: pick(
      "socials/hidayah-shop-2025-semibold.jpg",
      "socials/sahabi.png",
      "socials/new year 2025 copy.jpg",
    ),
    className: "md:col-span-7",
  },
  {
    title: "Logos and brand identity",
    text: "A logo, its colours and the rules for using it, in Bangla or English.",
    art: pick("logos/tudum-01.jpg", "logos/coco logo text firy.jpg"),
    className: "md:col-span-5",
  },
  {
    title: "YouTube thumbnails",
    text: "Bold thumbnails and stream screens for gaming channels.",
    art: pick("thumbnails/overwatch-2-reaper copy.jpg"),
    className: "md:col-span-4",
  },
  {
    title: "Print and merch",
    text: "Flyers, business cards, signboards, jerseys and T-shirts.",
    art: pick("other/bt102.jpg"),
    className: "md:col-span-4",
  },
  {
    title: "Web and app graphics",
    text: "Screens, banners and images for websites and apps.",
    art: pick("other/oter-app.jpg"),
    className: "md:col-span-4",
  },
];

const tilts = [-6, 4, -3];

export const Services = () => (
  <section id="services" className="py-20 sm:py-28">
    <div className="wrap">
      <h2 className="section-title max-w-2xl">What I can make for you</h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        I work from Dhaka and take graphic design projects from anywhere in
        Bangladesh or abroad.
      </p>
      <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-12 md:gap-5">
        {services.map((s) => (
          <article
            key={s.title}
            ref={rise}
            className={`rise flex flex-col overflow-hidden rounded-[2rem] bg-card ${s.className}`}
          >
            <div className="p-7 sm:p-8">
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </div>
            <div className="mt-auto flex h-52 justify-center px-6 sm:h-60">
              {s.art.map((work, i) => (
                <img
                  key={work.key}
                  src={work.small}
                  srcSet={cardSet(work)}
                  sizes={`${Math.round((288 * work.width) / work.height)}px`}
                  alt=""
                  width={work.width}
                  height={work.height}
                  loading="lazy"
                  style={{ "--tilt": `${tilts[i]}deg` } as React.CSSProperties}
                  className={`print h-64 w-auto max-w-none rounded-2xl border object-cover sm:h-72 ${i ? "-ml-24" : ""}`}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
