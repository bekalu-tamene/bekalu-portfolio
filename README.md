# bekalu-portfolio

Personal portfolio of **Bekalu Tamene** — AI Engineer, Intelligent Systems & Automation (Addis Ababa, Ethiopia).

A fast, animated, content-driven site: Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS v4, and MDX content compiled on the server. No CMS, no database — every project and article is a folder you can edit in Notepad.

```
npm install      # once
npm run dev      # http://localhost:3000
```

---

## At a glance

| Page | What it is | Where the content lives |
| --- | --- | --- |
| `/` | Home: hero with a live agent-graph, selected work, practice areas, journal, contact | `app/page.tsx` + `lib/site.ts` |
| `/work` + `/work/<slug>` | Case studies with architecture diagram, metrics, gallery | `content/projects/<slug>/project.mdx` |
| `/journal` + `/journal/<slug>` | Engineering notes with table of contents and reading progress | `content/journal/<slug>/article.mdx` |
| `/capabilities` | What I build, standards I hold | `app/capabilities/page.tsx` |
| `/about` | Short bio, principles, a year in builds | `lib/profile.ts` |
| `/resume` | Printable résumé; Download PDF / Print buttons | `lib/profile.ts` + `public/resume/` |
| `/contact` | Contact channels and a compose-email form | `lib/site.ts` |
| `/feed.xml`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | RSS, SEO, install metadata | generated |

Keyboard: `Ctrl/⌘ + K` opens a command palette. The theme toggle (header) switches dark/light; the choice is remembered.

---

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview at http://localhost:3000 — refreshes as you save |
| `npm run new:project` | Guided wizard: adds a project (also `ADD-NEW-PROJECT.bat`) |
| `npm run new:article` | Guided wizard: adds a journal article (also `ADD-NEW-JOURNAL-ARTICLE.bat`) |
| `npm run new` | Asks which of the two you want |
| `npm run check` | Syncs pictures, validates every content file in plain English, type-checks and lints. **Run before publishing.** |
| `npm run build` | Production build (runs the picture sync first) |
| `npm run start` | Serves the production build locally |
| `npm run og` | Redraws the 1200×630 share cards in `public/icons/og/` (optional; needs Playwright, see below) |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript only |

Windows users can double-click `START-SITE.bat`, `ADD-NEW-PROJECT.bat`, `ADD-NEW-JOURNAL-ARTICLE.bat`, `CHECK-MY-SITE.bat` and `BUILD-SITE.bat` instead of typing commands.

---

## Applying an update delivered as a zip

When you receive a new version as a zip (for example `bekalu-portfolio-v2.0.4.zip`), put it in the project folder — the one that contains `package.json` — and run these two commands in PowerShell from that folder:

```powershell
Expand-Archive -LiteralPath ".\bekalu-portfolio-v2.0.4.zip" -DestinationPath "." -Force
powershell -NoProfile -ExecutionPolicy Bypass -File .\APPLY-UPDATE.ps1
```

1. The first command unpacks the new files on top of the project (overwriting same-named files; nothing else is touched).
2. `APPLY-UPDATE.ps1` then finishes the job: it moves files from the previous version into a dated `backups\` folder (so they cannot break the build), installs, runs `npm run check` and `npm run build`, and tells you at every step what it did. Close any running dev server first.

If the script stops, read its last lines: they name the file and the fix, and nothing has been deleted. `backups\` can be deleted once the site works.

---

## Where things live

```
app/                      pages (App Router): one folder per route
components/               UI pieces (layout, home, projects, ui, content, resume, contact)
lib/
  site.ts                 name, role, headline, links, stats — edit here first
  profile.ts              about text, principles, timeline, résumé data
  content/                the content engine (schemas, registry, MDX + syntax highlighting)
  og.ts                   share-card lookup with a safe fallback
content/
  projects/<slug>/        project.mdx + cover.* + gallery/
  journal/<slug>/         article.mdx (+ optional cover.*)
public/                   static files: fonts, icons, share cards, résumé PDF
scripts/                  content wizards, validator, picture sync, share-card generator
docs/CONTENT-GUIDE.md     the beginner guide for adding and editing content
```

### Editing personal information

* `lib/site.ts` — name, role, specialization, homepage headline and intro, availability line, the four headline stats, social links.
* `lib/profile.ts` — About paragraphs, principles, timeline, and every résumé field.
* Résumé PDF: after changing `lib/profile.ts`, open `/resume` in the browser → **Print → Save as PDF** (enable "Background graphics", A4) and replace `public/resume/bekalu-tamene-resume.pdf`.

### Adding content

Read **[docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)**. The short version:

1. Run `npm run new:project` (or `new:article`) and answer the questions.
2. Write the story in the file it opens (it starts as `draft: true`, visible only to you).
3. Drop a `cover.png` (or `.jpg`/`.webp`) next to the file — optional, but every case study should have one.
4. Set `draft: false`, run `npm run check`, then `npm run build`.

Nothing in `app/` or `components/` needs to change for a new project or article.

---

## How the content engine works (for the curious)

* **Schemas** (`lib/content/schemas.ts`, Zod) define every setting. A typo is caught *before* the site can render it, and the message names the file and the setting.
* **Registry** (`lib/content/registry.ts`) is the only module that reads `content/`. It loads frontmatter, sorts projects (flagship → featured → `order` → year), computes reading time, and hides drafts in production.
* **MDX pipeline** (`lib/content/mdx.ts`, `highlight.ts`): `@mdx-js/mdx` `evaluate` with remark-gfm, rehype-slug anchors and a Shiki-based syntax highlighter (dual light/dark tokens) — all on the server, so no highlighter ships to the browser.
* **Picture sync** (`scripts/sync-images.mjs`) copies `cover.*` and `gallery/` into `public/images/` before `dev`/`build`/`check`; `public/images/` is generated and safe to delete.
* **Share cards**: `ogImage(slug)` in `lib/og.ts` returns `public/icons/og/<slug>.png` when it exists and falls back to the default card, so a new project never ships a broken image URL.

### Share cards (`npm run og`)

The cards are pre-rendered for the current content. If you add projects and want per-project cards, install Playwright once and redraw:

```powershell
npm install --save-dev playwright
npx playwright install chromium
npm run og
```

Playwright is not a dependency of the site itself; the site builds and runs without it.

---

## Deployment

The site is fully static (`next build` with `output` default). Any Node host works; on Vercel just import the repository — no configuration needed.

1. Set `NEXT_PUBLIC_SITE_URL` to the final origin (e.g. `https://your-domain.com`) — see `.env.example`. It is used for the sitemap, RSS, canonical URLs and JSON-LD.
2. `npm run check && npm run build` must pass locally before every deploy.

---

## Requirements

* Node.js **20.9 or newer** (22 LTS recommended) and npm.
* Fonts (Instrument Sans, Instrument Serif, JetBrains Mono) ship in `public/fonts/` with their licences — no network fonts are loaded.

## Licence notes

Fonts in `public/fonts/` are used under the SIL Open Font License 1.1 — the full notices sit next to each font file (`LICENSE-*.txt`). The site's own code and content are Bekalu Tamene's; ask before reusing.
