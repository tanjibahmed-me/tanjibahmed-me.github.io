# Tanjib Ahmed's portfolio

The site at [tanjibahmed.me](https://tanjibahmed.me). Pushing to `main` deploys it to GitHub Pages.

## Run it

```bash
pnpm install
pnpm dev            # http://localhost:8080
pnpm build:client   # builds the live site into dist/spa
```

## Where to change things

| What                                                     | File                                       |
| :------------------------------------------------------- | :----------------------------------------- |
| Intro text, email, WhatsApp, CV link, questions          | `client/data/config.ts`                    |
| Behance, LinkedIn, Facebook, Telegram links              | `client/data/links.ts`                     |
| Reviews                                                  | `client/data/testimonials.ts`              |
| Academics page, education                                | `client/data/academics.ts`                 |
| Bio, tools, experience                                   | `client/components/portfolio/About.tsx`    |
| Services                                                 | `client/components/portfolio/Services.tsx` |
| Colours for light and dark mode                          | `client/global.css`                        |
| Page title, description, Google data (email is here too) | `index.html`                               |

## Academics page (hidden for now)

It opens at `/academics`, but nothing links to it and search engines are told to skip it. To show it, set `showAcademics` to `true` in `client/data/academics.ts`.

1. Resume: put its link in `academicResume`.
2. Network projects, certificates, applications: add them to the lists there. The comment shows the format. A section with nothing in it stays off the page.
3. Images go in `client/assets/academics/` (make the folder the first time).

## Add new design work

1. Put the full-quality image in a folder under `client/assets/projects/`: `logos`, `thumbnails`, `socials` or `other`.
2. Add its title to `client/data/work-titles.json`. The order there is the order on the site. Use `null` to hide an image.
3. Run `pnpm images`, or just start or build the site. Compressed copies go to `public/work/`; your originals are never changed.

The scattered cards in the intro are listed at the top of `client/components/portfolio/Hero.tsx`.
