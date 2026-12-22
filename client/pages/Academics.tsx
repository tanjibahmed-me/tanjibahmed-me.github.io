import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { Timeline } from "@/components/portfolio/Timeline";
import {
  academicResume,
  academicSections,
  schools,
  type AcademicItem,
} from "@/data/academics";
import { pick } from "@/data/work";

const interests = [
  {
    title: "Routers",
    text: "I put other firmware on my own router to see what it can really do.",
  },
  {
    title: "IP configuration",
    text: "I enjoy setting up addressing and watching everything connect.",
  },
  {
    title: "Self-hosting",
    text: "I like running services myself, on my own setup.",
  },
];

const ItemCard = ({ item }: { item: AcademicItem }) => {
  const [image] = item.image ? pick(`academics/${item.image}`) : [];
  return (
    <article className="rise overflow-hidden rounded-[2rem] bg-card">
      {image && (
        <img
          src={image.src}
          alt={`Preview of ${item.title}`}
          width={image.width}
          height={image.height}
          loading="lazy"
          className="h-auto w-full border-b"
        />
      )}
      <div className="p-7 sm:p-8">
        <h3 className="text-2xl font-semibold">{item.title}</h3>
        {item.note && (
          <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
        )}
        {item.text && (
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {item.text}
          </p>
        )}
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.title}`}
            className="btn btn-quiet mt-6"
          >
            Open
          </a>
        )}
      </div>
    </article>
  );
};

export default function Academics() {
  return (
    <>
      <Navbar />
      <main id="main" className="wrap space-y-16 py-16 sm:space-y-24 sm:py-24">
        <div>
          <h1 className="text-5xl font-semibold leading-none sm:text-7xl">
            Academics
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I'm studying computer science at Southeast University and heading
            into network engineering. My academic work lives here.
          </p>
          {academicResume && (
            <a
              href={academicResume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              Open my academic resume
            </a>
          )}
        </div>

        {academicSections.length === 0 && (
          <p className="rounded-3xl bg-card p-8 text-lg leading-relaxed text-muted-foreground sm:p-12">
            Nothing here yet. I'll add network projects and certificates as I
            finish them.
          </p>
        )}
        {academicSections.map((section) => (
          <section key={section.title}>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              {section.title}
            </h2>
            <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
              {section.items.map((item) => (
                <ItemCard key={item.title} item={item} />
              ))}
            </div>
          </section>
        ))}

        <section>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            What I like about networks
          </h2>
          <dl className="mt-8 divide-y border-y">
            {interests.map((i) => (
              <div
                key={i.title}
                className="grid gap-2 py-6 md:grid-cols-2 md:items-baseline"
              >
                <dt className="font-display text-2xl font-semibold tracking-tight">
                  {i.title}
                </dt>
                <dd className="text-lg leading-relaxed text-muted-foreground">
                  {i.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Timeline as="h2" title="Education" rows={schools} />
      </main>
      <Footer />
    </>
  );
}
