---
name: portfolio-maintenance
description: Maintain Ben Bevan's Astro + Pages CMS portfolio (benbevan.dev). Use when adding or editing projects, dev logs, CV or settings, changing the design, or testing and deploying the site.
---

# Portfolio maintenance

## Architecture
Static Astro site on GitHub Pages (custom domain, no `base`). Content lives in `src/content/` and is edited through Pages CMS, configured in `.pages.yml`. A push to `main` runs `.github/workflows/deploy.yml`.

- `src/content/projects/*.yml`: case studies. Fields and block types are defined twice and must match: `.pages.yml` (editor) and `src/content.config.ts` (zod schema).
- `src/content/devlogs/*.md`: dev logs; `project` references a project file.
- `src/content/categories/*.json`: project types used by the Projects filter.
- `src/content/settings/site.json` (home, contact) and `cv.json` (CV page).
- `src/lib/content.ts`: loaders, image lookup (`img()`), `parseItchEmbed()`, `parseVideo()`.
- Images: `src/assets/media/`, stored by the CMS as `/src/assets/media/<file>` and resolved by `img()`.

## Rules
- Never invent project details, links, dates, statistics, screenshots or contact info. Leave fields empty.
- New projects start with `published: false`. Drafts show in `npm run dev` only.
- Distinguish solo, commissioned and studio work; describe Ben's own contribution.
- Dark mode only. Brand: blue #00A8F3, cyan #00FAFA, black, white. Cyan is for focus and drafts, blue for links and key actions. No gradients, glass, bento grids, pill buttons or decorative animation.
- Only itch.io iframes and YouTube/Vimeo URLs may be embedded. Do not add raw HTML injection from the CMS.

## Tasks
- Add a project: copy an existing `.yml`, keep `.pages.yml` and the schema in step if fields change.
- New block type: add to `.pages.yml` blocks, `section` union in `content.config.ts`, and the render branch in `src/pages/projects/[slug].astro`.
- New page: add to `src/pages/`, link it from `Base.astro`, give it a title and description.

## Test
`npm run build` must pass, then `npm run preview`. Check desktop, tablet and mobile widths, keyboard focus, the project filter, an itch.io embed, and that drafts are absent from `dist/`.
