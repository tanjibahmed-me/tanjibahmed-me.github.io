// Makes web-sized WebP copies of everything in client/assets and a manifest the site reads.
// Originals are never modified. Runs automatically before `dev` and `build:client`.
import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/work");
const manifestPath = path.join(root, "client/data/work.generated.json");
const titles = JSON.parse(
  fs.readFileSync(path.join(root, "client/data/work-titles.json"), "utf8"),
);

const sources = {
  logos: "projects/logos",
  thumbnails: "projects/thumbnails",
  socials: "projects/socials",
  other: "projects/other",
  about: "about",
  logo: "logo",
  academics: "academics",
};

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const jobs = Object.entries(sources).flatMap(([category, dir]) => {
  const full = path.join(root, "client/assets", dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((file) => ({ category, file, input: path.join(full, file) }))
    .filter(({ file }) => titles[`${category}/${file}`] !== null);
});

fs.mkdirSync(outDir, { recursive: true });

async function resize(input, output, size, quality) {
  const fresh =
    fs.existsSync(output) &&
    fs.statSync(output).mtimeMs > fs.statSync(input).mtimeMs;
  if (!fresh) {
    await sharp(input)
      .rotate()
      .resize(size, size, { fit: "inside", withoutEnlargement: true })
      .webp({ quality, smartSubsample: true })
      .toFile(output);
  }
  const { width, height } = await sharp(output).metadata();
  return { width, height };
}

async function run({ category, file, input }) {
  const key = `${category}/${file}`;
  const name = `${category}-${slug(path.parse(file).name)}`;
  const xs = await resize(input, path.join(outDir, `${name}-xs.webp`), 480, 84);
  const sm = await resize(input, path.join(outDir, `${name}-sm.webp`), 720, 84);
  const lg = await resize(input, path.join(outDir, `${name}.webp`), 1920, 90);
  return {
    key,
    category,
    title: titles[key] ?? path.parse(file).name.replace(/[-_]+/g, " "),
    src: `/work/${name}.webp`,
    tiny: `/work/${name}-xs.webp`,
    tinyWidth: xs.width,
    small: `/work/${name}-sm.webp`,
    smallWidth: sm.width,
    width: lg.width,
    height: lg.height,
  };
}

const items = [];
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job; (job = queue.shift()); ) items.push(await run(job));
  }),
);

if (new Set(items.map((i) => i.src)).size !== items.length) {
  throw new Error("Two images share a file name. Rename one of them.");
}

// Order follows work-titles.json; files not listed there go last.
const order = Object.keys(titles);
const rank = (k) => (order.includes(k) ? order.indexOf(k) : order.length);
items.sort((a, b) => rank(a.key) - rank(b.key) || a.key.localeCompare(b.key));

const logo = jobs.find((j) => j.category === "logo");
if (logo) {
  await sharp(logo.input)
    .resize(96, 96)
    .png()
    .toFile(path.join(outDir, "favicon.png"));
}

fs.writeFileSync(manifestPath, JSON.stringify(items, null, 2) + "\n");

const mb = (files) =>
  (files.reduce((n, f) => n + fs.statSync(f).size, 0) / 1e6).toFixed(1);
console.log(
  `${items.length} images: originals ${mb(jobs.map((j) => j.input))} MB, ` +
    `full ${mb(items.map((i) => path.join(root, "public", i.src)))} MB, ` +
    `small ${mb(items.map((i) => path.join(root, "public", i.small)))} MB`,
);
