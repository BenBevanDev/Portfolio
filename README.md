# benbevan.dev

Astro static site, content managed with [Pages CMS](https://pagescms.org/), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Setup
1. `npm install @astrojs/sitemap @fontsource-variable/schibsted-grotesk @fontsource-variable/jetbrains-mono`
2. `npm run dev` (drafts are visible here only), `npm run build` to check the production build.
3. Push to `main`. In GitHub: Settings > Pages > Source: GitHub Actions; custom domain `benbevan.dev`.
4. Sign in at pagescms.org with GitHub and open this repository. `.pages.yml` defines the editor.

## Content
Projects `src/content/projects/*.yml`, dev logs `src/content/devlogs/*.md`, project types `src/content/categories/*.json`, site settings `src/content/settings/site.json`, images `src/assets/media/`.
Everything starts with `published: false`. Turn it on in the CMS when a project is ready.

## More
- Editing content: `docs/content-guide.md`
- Maintenance notes for Claude Code: `.claude/skills/portfolio-maintenance/SKILL.md`
