# Brian Colbert portfolio (brian-colbert.com)

Static portfolio site built with [Astro](https://astro.build). It was rebuilt from the old Framer site in December 2026; there is no Framer dependency any more. This repo is the only source of truth.

## Commands
- `npm install` once, then `npm run dev` to preview at http://localhost:4321
- `npm run build` writes the finished site to `dist/` (this is what the host serves)

## Where things live
| Want to change… | Edit |
|---|---|
| A case study (text, images, videos, year, tools…) | `src/content/work/<slug>.md` |
| Add a new case study | Copy an existing file in `src/content/work/`, rename it (the file name becomes the URL `/work/<file-name>/`), edit its front matter and body |
| Which projects show on /projects and in what order | `listed` and `order` in each case study's front matter |
| Home page featured projects | `featured` in `src/data/site.ts` |
| Site name, description, Google Analytics id, contact form key | `src/data/site.ts` |
| Work history on the about page | `src/data/experience.ts` |
| Page text (home intro, about bio, projects intro, contact) | `src/pages/*.astro` |
| Header / footer / "say hello" block | `src/components/Header.astro`, `src/components/Footer.astro` |
| Colours, fonts, shared styles | `src/styles/global.css` (CSS variables at the top) |
| Images and videos | `public/media/` (referenced as `/media/<file>`) |

## Case study format
Front matter fields are defined and validated in `src/content.config.ts`. `hero` takes exactly one of `youtube` (a video id), `video` or `image`.
The body is Markdown. Conventions used:
- `<p class="lead">…</p>` for the larger intro paragraph
- `![](/media/file.png)` for images
- `<video src="/media/file.mp4" autoplay loop muted playsinline></video>` for looping clips
- `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/<id>" …></iframe></div>` for YouTube

## Conventions
- Keep it a plain static site: no server code, no database.
- Keep media under ~20 MB per file (static hosts limit file size). Compress large videos before adding them.
- Run `npm run build` before committing; it fails on invalid front matter.
- Contact form posts to Web3Forms; the public access key goes in `src/data/site.ts` (it is meant to be public).
