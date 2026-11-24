# ShesBre / Who Am I Talking To? website

Static site built with [Astro](https://astro.build). No server, no database, nothing to patch.

| What | Where |
| --- | --- |
| Hosting | Cloudflare Pages (free), auto-deploys on every push to `main` |
| Editing | [Pages CMS](https://pagescms.org): Bre logs in and edits cases, guides and links in a form |
| New videos | Pulled from YouTube's public feed at build time; `.github/workflows/refresh.yml` rebuilds daily |
| Analytics | Cloudflare Web Analytics (paste the token into `analyticsToken` in `src/data/site.json`) |
| SEO | sitemap, canonical URLs, Open Graph, JSON-LD (Person, VideoObject, FAQPage, Article), `robots.txt`, `llms.txt` |

## Run locally
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Cloudflare Pages settings
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22

## Content
- `src/content/cases/*.md`: one file per episode / case
- `src/content/guides/*.md`: evergreen guides (answer-first, for Google and AI answers)
- `src/data/site.json`: names, intro text, links, email
- `src/data/videos-fallback.json`: last known video list, used only if YouTube is unreachable during a build

See `EDITING.md` for Bre's step-by-step guide.
