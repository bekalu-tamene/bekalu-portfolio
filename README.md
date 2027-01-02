# Bekalu Tamene — AI Engineer Portfolio

The personal portfolio of **Bekalu Tamene**, an AI engineer in Addis Ababa, Ethiopia, working on applied AI and agentic systems. Four flagship systems — **ATLAS**, **OpsMesh**, **MarketPulse AI** and **UAT Prep Pro** — with case studies grounded in their public repositories, an engineering journal, a printable résumé, and a capabilities overview.

Built as a fast, static, content-driven site: **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4** and **MDX** compiled on the server. No CMS, no database, no client-side content fetching — every project and journal note is a plain-text file you can edit in any editor.

---

## Highlights

- **Interactive hero** — a large portrait whose head rises out of its frame (a local cut-out, `public/images/portrait-cutout.png`), desaturated with colour on hover, and the four flagship systems as floating, draggable link chips around it; a click opens the case study. A second interactive exhibit lets you drag the stages of ATLAS's real research pipeline (clearly an illustration, with a link to the live demo for real traces).
- **Case studies with evidence** — architecture diagrams, verified metrics, screenshots from the live deployments (OpsMesh's gallery is captured from its public demo), and three destinations on every card: case study, source code and live demo where one exists. Every status is exact ("Live demo", "Live demo · account required") and every number on the site is counted from a repository.
- **Live demo videos front and centre** — a recorded live-demo video of ATLAS, OpsMesh, MarketPulse AI and UAT Prep Pro on each case study (`public/videos/`): near the top of the page, with a poster frame from the recording and a play affordance over it, a "Watch the demo" action in the hero, and a duration-labelled chip on every card. The poster is served as an optimized, lazy image and nothing else loads before the visitor presses play; every cut and every limitation of the recording is written under the player in plain words.
- **Engineering journal** — long-form notes on agent security and citation honesty, designed like a professional publication: a "read this first" box, a drop cap, a scroll-spy table of contents, sourced chart figures, enlargeable exhibits and interactive figures (a four-rung citation ladder and a Rule-of-Two checker), each with its own share card.
- **One-file résumé** — the whole résumé lives in `content/resume.mdx`; the page and the downloadable PDF render from it.
- **Beginner-safe content tools** — guided wizards for adding projects and articles, and a validator that explains every problem in plain English before anything can go public.
- **Craft details** — dark/light themes with a circular reveal, keyboard command palette (`Ctrl/⌘ + K`), scroll-reveal choreography, view-transition page morphs, RSS, sitemap, robots and Open Graph share cards, WCAG 2.1 AA verified with zero axe violations in both themes.

---

## Quick start

You need **Node.js 20.9 or newer** (22 LTS recommended): <https://nodejs.org>

```powershell
cd C:\dev\bekalu-portfolio
npm install        # once
npm run dev        # http://localhost:3000
```

On Windows you can simply double-click **`START-SITE.bat`** — it installs on the first run and opens the preview. Close the window (or `Ctrl+C`) to stop.

---

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview at <http://localhost:3000>, refreshes as you save |
| `npm run new:project` | Guided wizard: adds a project (or double-click `ADD-NEW-PROJECT.bat`) |
| `npm run new:article` | Guided wizard: adds a journal note (or double-click `ADD-NEW-JOURNAL-ARTICLE.bat`) |
| `npm run new` | Asks which of the two you want |
| `npm run check` | Syncs pictures, validates every content file in plain English, type-checks, lints. **Run before publishing.** |
| `npm run build` | Production build (runs the picture sync first) |
| `npm run start` | Serves the production build locally |
| `npm run og` | Redraws the 1200×630 social share cards from current content (optional; needs Playwright) |
| `npm run lint` · `npm run typecheck` | ESLint / TypeScript only |

---

## Editing content

Everything you would ever need to change is a text file. The long-form guide is **[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)** — written for complete beginners, with every setting explained and every error message documented.

| I want to change… | Edit |
| --- | --- |
| A project (case study) | `content/projects/<slug>/project.mdx` (+ `cover.*`, `gallery/`) |
| A journal note | `content/journal/<slug>/article.mdx` |
| **The résumé** (one file — page and PDF) | `content/resume.mdx` |
| About text, approach, home teaser, principles, "where I can contribute" | `lib/profile.ts` |
| Capabilities page (eight areas, toolkit, principles) | `lib/capabilities.ts` |
| Name, role, headline, intro, eyebrow, availability, proof numbers, CTAs, social links, email | `lib/site.ts` |
| A project card's category, exact status and highlights | `category`, `statusNote`, `highlights` in that project's `project.mdx` |
| Home-page order and sections | `app/page.tsx`, `components/home/sections.tsx` |
| Add a picture | Drop `cover.png` / `gallery/*.jpg` into the project or article folder; the sync step copies them into `public/images/` automatically |

The workflow is always the same: **edit → `npm run dev` to look → `npm run check` → `npm run build`**. A broken content file stops the build with the file name and the fix; nothing half-written can reach the public site.

### Drafts

Every new file starts with `draft: true`. Drafts never appear in any list, feed or sitemap in any mode; their pages open only via direct address in the local preview and 404 in production. Set `draft: false` to publish.

---

## Project structure

```
app/                        pages (App Router): one folder per route
components/                 UI: layout, home, projects, journal, ui primitives
lib/
  site.ts                   identity: name, role, headline, intro, proof numbers, links, email
  profile.ts                About text, approach, principles, "where I can contribute"
  capabilities.ts           the Capabilities page content
  content/
  og.ts                     share-card lookup with a safe fallback
  content/
    schemas.ts              Zod schemas — the rules every content file must pass
    registry.ts             the only module that reads content/
    mdx.ts, highlight.ts    server-side MDX pipeline + dual-theme syntax highlighting
content/
  resume.mdx                the whole résumé (page + PDF render from this)
  projects/<slug>/          project.mdx + cover.* + gallery/
  journal/<slug>/           article.mdx (+ optional cover.*)
public/                     generated images, fonts (self-hosted), icons, résumé PDF, demo videos (videos/)
scripts/                    wizards, validator, picture sync, share-card generator
docs/CONTENT-GUIDE.md       the beginner guide to all content editing
```

### How the content engine works

- **Schemas** (`lib/content/schemas.ts`, Zod) define every setting; a typo is caught before the site can render it, with a message that names the file and the setting.
- **Registry** (`lib/content/registry.ts`) loads frontmatter, sorts projects (flagship → featured → order → year), computes reading time and never lists drafts.
- **MDX pipeline** (`lib/content/mdx.ts`) compiles Markdown with GFM tables, heading anchors and Shiki syntax highlighting (light + dark) — all on the server, so no highlighter ships to the browser.
- **Picture sync** (`scripts/sync-images.mjs`) mirrors `content/` pictures into `public/images/` before every dev/build/check and prunes anything without a source.
- **Share cards** (`lib/og.ts`) use `public/icons/og/<slug>.png` when present and fall back to the default card, so a new project never ships a broken image URL.

---

## The interactive hero

Two hand-built pieces, both zero-library:

- **SystemOrbit** — the portrait's head rises out of a tinted panel (the cut-out is drawn inside the panel and once more, clipped to the strip just above it). The four flagship systems are real links floating around it, draggable with spring physics; a short click navigates, a drag does not. Reduced-motion users get the still composition.
- **AgentGraph** — a draggable diagram of a real agent loop (query → planner → retriever → synthesizer → critic → answer) with pulses travelling the edges. Stages spring back when released.

Both live in `components/home/` and are self-contained if you want to study or adapt them. The journal's interactive figures (`CitationLadder`, `RuleOfTwo`) and the figure lightbox live in `components/content/` and are available to every article (see `docs/CONTENT-GUIDE.md`, section 7).

---

## Deployment

The site is fully static. On **Vercel**: push the repository (see below), import it, keep the defaults, deploy — every push redeploys. Any other Node host works with `npm run build && npm run start`.

Before deploying:

1. Set **`NEXT_PUBLIC_SITE_URL`** to the final address (Vercel → Settings → Environment Variables, or `.env.local` locally — see `.env.example`). It drives the sitemap, RSS, canonical URLs and structured data. (On Vercel the address is also found automatically when the variable is unset.)
2. `npm run check && npm run build` must pass locally.
3. The résumé PDF (`public/resume/bekalu-tamene-resume.pdf`) is rendered from the `/resume` page: open it, `Ctrl+P` → Save as PDF (A4, background graphics on) and replace the file after résumé changes.
4. Share cards live in `public/icons/og/` (one per project and per journal note). `npm run og` redraws the project cards; the journal cards and figures are drawn by `scripts/journal_art.py` (optional, needs Playwright and Python with Pillow).

### Google Search Console

The ownership file Google gave you ships with the site: `public/google12bb92f320c9a711.html`, served at `https://<your-site>/google12bb92f320c9a711.html`. Nothing has to be configured — keep the file in `public/`, and after every deploy open that address once to see `google-site-verification: google12bb92f320c9a711.html`.

To add the site: Search Console → **Add property** → **URL prefix** → type the exact address the site opens with (`https://<your-site>/`) → **HTML file** → **Verify**. The prefix must match character for character what the browser shows (with or without `www`, `https`), because the file is only checked at that address.

The meta-tag method also works: put the code in `NEXT_PUBLIC_GOOGLE_VERIFICATION` — the bare token or the whole `<meta …>` tag, both are understood.

### Journal notes

The home page shows the **two newest** journal notes; `/journal` lists every published note. To publish another one later: `npm run new:article` (or double-click `ADD-NEW-JOURNAL-ARTICLE.bat`), write it, then remove `draft: true` from its frontmatter. A note with `draft: true` stays on disk and is hidden everywhere.

---

## Updating from a zip

When you receive a new version as a zip, put it in the project folder (the one containing `package.json`) and run:

```powershell
Expand-Archive -LiteralPath ".\bekalu-portfolio-v2.1.0.zip" -DestinationPath "." -Force
powershell -NoProfile -ExecutionPolicy Bypass -File .\APPLY-UPDATE.ps1
```

`APPLY-UPDATE.ps1` first checks that the folder really holds the release it came with (package version and the files only the complete zip brings), then moves superseded source files into a dated `backups\` folder — including journal notes and project files that a previous version shipped and this one dropped — removes generated output, installs, checks and builds — explaining every step. Nothing of yours is deleted: moved files wait in `backups\`, generated files rebuild themselves and old backups go to the Recycle Bin.

---

## Git

The repository ships with a complete `.gitignore` (dependencies, build output, backups and environment files are excluded). First commit:

```powershell
git init
git add .
git status          # node_modules, .next and backups must NOT appear
git commit -m "Initial commit: AI engineer portfolio"
git branch -M main
git remote add origin https://github.com/bekalu-tamene/bekalu-portfolio.git
git push -u origin main
```

The picture copies under `public/images/projects/` and `public/images/journal/` are generated from `content/` (before every dev, build and check) and are ignored by git. If a repository from an earlier version still tracks them, untrack them once: `git rm -r --cached public/images/projects public/images/journal`, then commit.

Ongoing changes after an update: `git add -A` (the `-A` also records the files the update retired) → `git status` (no `node_modules`, `.next` or `backups` may appear) → `git commit -m "what changed"` → `git push`.

---

## Requirements & licences

- Node.js **20.9+** (22 LTS recommended), npm.
- Fonts are self-hosted in `public/fonts/` — no CDN calls at build or run time: Instrument Sans, Instrument Serif and JetBrains Mono under the SIL Open Font License 1.1; Satoshi under the ITF Free Font License. The full licence texts sit next to each font file (`LICENSE-*.txt`). Two consequences of the ITF licence for Satoshi: the files are used exactly as downloaded (no subsetting or other modification is allowed), and the licence permits self-hosting on your own site but restricts handing the font to others — if you want to stay strictly within it, keep the repository private (Vercel deploys private repositories) rather than publishing the font files.
- `npm run og` (optional) needs Playwright once: `npm install --save-dev playwright && npx playwright install chromium`. The site itself does not depend on it.
