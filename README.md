# goodesearch.com

Astro static site + TinaCMS editor, deployed to HostGator via GitHub Actions.
Migrated off Lovable to fully pre-rendered HTML with zero runtime framework overhead.

## Information Architecture
- `/` — Home
- `/advisory` — Advisory Services (`#executive-advisory-retainer`, `#ai-search-visibility-audit`, `#agency-oversight-strategic-reset`)
- `/insights` — Insights Index
- `/insights/<slug>` — Insights Articles
- `/about` — About Keith Goode
- `/contact` — Schedule a Strategic Review (Calendly + Formspree)
- `/privacy` — Privacy Policy
- `/terms` — Terms of Service
- `/cookie-policy` — Cookie Policy
- `/llms.txt` — Dynamic LLM-readable site summary
- `/robots.txt` & `/sitemap-index.xml` — Generated at build time

## Structure
- `content/` — All editable content (JSON pages, Markdown Insights & Legal docs) managed by TinaCMS.
- `src/content.config.ts` — Astro content collection schemas. Keep in sync with `tina/config.ts`.
- `src/styles/tokens.css` — Light/dark color tokens, Cormorant Garamond + IBM Plex Sans font stack, and geometry.
- `redirects/redirects.json` — Optional 301 redirect rules compiled into `public/.htaccess` by `scripts/build-htaccess.mjs`.

## Commands
- `npm install` then `npm run dev` — Local Astro dev server (`http://localhost:4321`)
- `npm run tina` — Astro + local TinaCMS editor (`http://localhost:4321/admin/index.html`)
- `npm run check` — Astro + TypeScript check
- `npm run build` — Static HTML build to `dist/`
- `npm run build:tina` — Build `.htaccess`, `robots.txt`, TinaCMS admin, and Astro static site

## GitHub Actions Configuration
In **GitHub > Settings > Environments** (`staging` and `production`):
- **Secrets**: `TINA_CLIENT_ID`, `TINA_TOKEN`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`
- **Variables**: `PUBLIC_FORMSPREE_ENDPOINT`, `PUBLIC_GA_MEASUREMENT_ID`, and (for staging) `STAGING_HTPASSWD`
