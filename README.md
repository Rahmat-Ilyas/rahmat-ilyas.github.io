# Rahmat Ilyas — Personal Identity & Growth Website

> *"More than a profession. A continuous journey of learning, thinking, building, and becoming."*

A modular, content-driven personal website built with **Astro 5**, **TypeScript**, **Tailwind CSS v4**, and **MDX Content Collections**. Designed to output pure static HTML/CSS/JS (`dist/`) so the exact same codebase runs on **GitHub Pages**, **Firebase Hosting (Spark free tier)**, or any custom domain/static server.

---

## Architecture Overview

- **`src/data/profile.ts`** — Core identity, 3 interconnected pillars (*What I Know · What I Explore · How I Think*), personal values, thinking approaches, boundaries, and verified public channels.
- **`src/data/experiences.ts`** — Chronological work, education, and organizational history aligned with the CV.
- **`src/data/expertise.ts`** — Technical skills with honest proficiency labels (no percentage bars) and evidence-backed capabilities.
- **`src/data/exploration.ts`** — Technology ecosystems (AI, automation/n8n, Linux/P2P networking, ESP32/IoT, data) and real-world cross-disciplinary systems (including 5-lens Agriculture & Agribusiness, Entrepreneurship, Learning & Knowledge Communication, and Technology/Economy/Society).
- **`src/data/journey.ts`** — Capability progression tracks, milestones, current focus, future direction, and evolution changelog.
- **`src/content/initiatives/`** — MDX case studies, independent projects, research, and 10-step experiments (`_experiment-template.mdx`).
- **`src/content/journal/`** — MDX entries separated into `article`, `insight`, `learning-note`, and `open-question` (`_templates.md`).
- **`src/data/i18n/` & `src/views/`** — Bilingual UI dictionaries (`id.ts` & `en.ts`) and shared locale-aware views powering Indonesian (default `/`) and English (`/en`) routes without duplicated templates.

---

## Local Development & Verification

```bash
# Start local development server with hot reload
npm run dev

# Sync Astro content types and run TypeScript/schema checks
npm run check

# Build static production files into ./dist (for deployment)
npm run build
```

---

## Content Authoring Workflow

### Visual CMS Panel (Pages CMS)
This repository includes `.pages.yml` for **Pages CMS** (no backend or database required):
1. Open **[https://app.pagescms.org](https://app.pagescms.org)** and sign in with GitHub.
2. Select repository `Rahmat-Ilyas/rahmat-ilyas.github.io` and active branch (`feat/portfolio-v2` or `master`).
3. Create or edit entries in **Jurnal (Bahasa Indonesia)**, **Inisiatif & Studi Kasus (ID)**, **Journal (English)**, or **Initiatives & Case Studies (EN)**, and upload photos directly to `public/images/uploads/` (saved as `/images/uploads/...`).
4. Click **Save** (Pages CMS commits the `.mdx` and image files directly to GitHub).
5. If deploying manually via `gh-pages`, pull the new commit locally and publish:
   ```bash
   git pull origin feat/portfolio-v2 && npm run deploy
   ```

### 1. Publishing or Drafting Journal Entries & Initiatives
Every `.mdx` file in `src/content/initiatives/` and `src/content/journal/` supports `publicationState`:
- `private` — Excluded from listings and static pages, **not confidential**: every committed file in this public repository is publicly readable, including history. Keep sensitive/private notes outside this repo.
- `draft` — Work in progress; excluded from listings and static pages. Default for new entries.
- `published` — Live on the site.
- `archived` — Still accessible when historical preservation is desired.

### 2. Adding a 10-Step Experiment
Copy `src/content/initiatives/_experiment-template.mdx` to a new file without the leading underscore (e.g., `src/content/initiatives/esp32-soil-telemetry-test.mdx`), fill out the frontmatter and the 10 steps (*Context → Problem → Objective → Hypothesis → Approach → Constraints → Implementation → Results → Lessons Learned → Next Steps*), and set `publicationState: published` when ready.

### 3. Cross-Linking Topics, Initiatives & Journal
Use matching `slug` / `id` strings in `relatedTopics`, `relatedInitiatives`, and `relatedJournal` frontmatter arrays to automatically surface connections across Exploration, Initiatives, and Journal pages.

---

## Deployment & Canonical Domain Migration

Currently configured with `SITE_URL` defaulting to `https://rahmat-ilyas.my.id` in `astro.config.mjs` and `public/CNAME`.

- **GitHub Pages (Direct Branch Deploy — no GitHub Actions required):** Run `npm run deploy` locally to build `dist/` (including `CNAME` and `.nojekyll`) and push it to the `gh-pages` branch, then set **Settings → Pages → Source** to `Deploy from a branch` (`gh-pages`, `/ (root)`).
- **GitHub Pages (GitHub Actions):** `.github/workflows/deploy-pages.yml` builds and deploys automatically on push to `feat/portfolio-v2` when Actions are enabled. Set Pages Source to GitHub Actions; do not publish the raw Astro source branch directly. Use only one production publishing method.
- **Firebase Hosting (Free Spark Plan):** `firebase.json` is preconfigured with `public: "dist"`, `cleanUrls: true`, and cache/security headers. Run `npm run build` then `npx firebase-tools deploy --only hosting`.
- **Redirecting legacy addresses after custom domain launch:** Add permanent `301` rules to `"redirects"` in `firebase.json` (e.g., `{ "source": "**", "destination": "https://rahmat-ilyas.my.id/:splat", "type": 301 }`).
