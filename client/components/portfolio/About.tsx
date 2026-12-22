import { schools } from "@/data/academics";
import { siteConfig } from "@/data/config";
import { byCategory } from "@/data/work";
import { Timeline } from "./Timeline";

const jobs = [
  {
    place: "IEEE Computer Society, Southeast University Student Branch Chapter",
    role: "Graphic Designer, Creative & Media Wing (volunteering)",
    period: "Aug 2026 to now",
    text: "Event posters and special day posts.",
  },
  {
    place: "Zasim's Academic & Admission Care",
    role: "Graphic Designer",
    period: "Apr 2026 to now",
    text: "Course ads, leaflets, quiz posts and video thumbnails.",
  },
  {
    place: "Alokito Poribesh Foundation",
    role: "Graphic Designer (volunteering)",
    period: "May 2024 to now",
    text: "Awareness graphics and stories for charity campaigns.",
  },
  {
    place: "A Trip Z",
    role: "Graphic Designer",
    period: "Mar 2024 to Apr 2025",
    text: "Social posts and ads for travel campaigns.",
  },
  {
    place: "Hidayah Shop",
    role: "Graphic Designer",
    period: "Mar 2022 to Jan 2023",
    text: "Social posts, flyers, posters and product photo edits.",
  },
  {
    place: "COCOEED",
    role: "Thumbnail Designer",
    period: "Nov 2021 to May 2022",
    text: "YouTube thumbnails and video graphics.",
  },
];

const tools = [
  { label: "Photoshop", icon: "/tools/adobe-photoshop-svgrepo-com.svg" },
  { label: "Illustrator", icon: "/tools/adobe-illustrator-svgrepo-com.svg" },
  { label: "Figma", icon: "/tools/figma-svgrepo-com.svg" },
  { label: "Claude", icon: "/tools/claude.svg" },
  { label: "ChatGPT", icon: "/tools/chatgpt.svg" },
];

const photo = byCategory("about")[0];

export const About = () => (
  <section id="about" className="py-20 sm:py-28">
    <div className="wrap grid gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="md:sticky md:top-24 md:self-start">
        {photo && (
          <img
            src={photo.src}
            alt={photo.title}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            style={{ "--tilt": "-3deg" } as React.CSSProperties}
            className="print mx-auto h-auto w-full max-w-xs rounded-3xl md:max-w-none"
          />
        )}
      </div>
      <div>
        <h2 className="section-title">
          Half designer, half computer science student
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm Tanjib Ahmed (<span lang="bn">তানজিব আহমেদ</span>), a graphic
            designer in Dhaka, Bangladesh. I started in 2021 making thumbnails
            for a gaming channel, and I have been designing for shops, travel
            brands, news pages and a charity since then.
          </p>
          <p>
            I also study computer science, so I like mixing exact math with fun
            art.
          </p>
        </div>
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-quiet mt-8"
        >
          Open my CV (PDF)
        </a>
        <div className="mt-14 space-y-12">
          <div>
            <h3 className="text-2xl font-semibold">Tools I use every day</h3>
            <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-4">
              {tools.map((t) => (
                <li key={t.label} className="flex items-center gap-2.5">
                  <img
                    src={t.icon}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    className="size-7 object-contain"
                  />
                  {t.label}
                </li>
              ))}
            </ul>
          </div>
          <Timeline title="Experience" rows={jobs} />
          <Timeline title="Education" rows={schools} />
        </div>
      </div>
    </div>
  </section>
);
