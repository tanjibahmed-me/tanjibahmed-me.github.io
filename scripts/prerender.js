// Puts the rendered page into dist/spa/index.html so it is readable without JavaScript,
// and writes the 404.html that GitHub Pages serves for unknown addresses.
import fs from "fs";
import { images, render, showAcademics } from "../dist/ssr/entry-server.js";

const dir = new URL("../dist/spa/", import.meta.url);
const template = fs.readFileSync(new URL("index.html", dir), "utf8");
const slot = '<div id="root"></div>';
if (!template.includes(slot))
  throw new Error("index.html has no empty #root to fill");

const page = (url) =>
  template.replace(slot, () => `<div id="root">${render(url)}</div>`);

const home = page("/");
if (!home.includes("<h1"))
  throw new Error("Prerendered home page has no heading");
fs.writeFileSync(new URL("index.html", dir), home);

// The build date and every picture on the home page go into the sitemap.
const sitemap = new URL("sitemap.xml", dir);
const pictures = images
  .map(
    (src) =>
      `    <image:image><image:loc>https://tanjibahmed.me${src}</image:loc></image:image>\n`,
  )
  .join("");
fs.writeFileSync(
  sitemap,
  fs
    .readFileSync(sitemap, "utf8")
    .replace(
      /<lastmod>.*?<\/lastmod>\r?\n/,
      `<lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n${pictures}`,
    ),
);

// GitHub Pages serves academics.html at /academics.
const set = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`Page has no ${from}`);
  return html.replace(from, () => to);
};
const about =
  "Course projects, network labs and education of Tanjib Ahmed, computer science student at Southeast University, Dhaka.";
let academics = page("/academics");
academics = academics.replace(
  /<title>.*?<\/title>/,
  "<title>Academics | Tanjib Ahmed</title>",
);
academics = academics.replace(
  /(<meta (?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*/g,
  `$1${about}`,
);
academics = academics.replace(
  /(<meta (?:name|property)="(?:og|twitter):title" content=")[^"]*/g,
  "$1Academics | Tanjib Ahmed",
);
academics = set(
  academics,
  'rel="canonical" href="https://tanjibahmed.me/"',
  'rel="canonical" href="https://tanjibahmed.me/academics"',
);
academics = set(
  academics,
  'property="og:url" content="https://tanjibahmed.me"',
  'property="og:url" content="https://tanjibahmed.me/academics"',
);
// While hidden, the page opens by address only and search engines skip it.
const hidden = '<head>\n  <meta name="robots" content="noindex" />';
if (showAcademics) {
  fs.writeFileSync(
    sitemap,
    set(
      fs.readFileSync(sitemap, "utf8"),
      "</urlset>",
      "  <url>\n    <loc>https://tanjibahmed.me/academics</loc>\n  </url>\n</urlset>",
    ),
  );
} else academics = set(academics, "<head>", hidden);
fs.writeFileSync(new URL("academics.html", dir), academics);

fs.writeFileSync(new URL("404.html", dir), set(page("/404"), "<head>", hidden));
console.log("Prerendered index.html, academics.html and 404.html");
