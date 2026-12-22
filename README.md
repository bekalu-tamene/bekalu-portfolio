# Bekalu Tamene — Personal AI Engineering Portfolio

> **Engineering Intelligence. Building What Matters.**

A premium, production-ready personal portfolio for an AI Engineer
specializing in **Intelligent Systems · Agentic AI · Automation**.
Dark engineering-drawing aesthetic (deep navy, metallic gold accents,
hairline rules, mono labels), a signature animated hero, and a content
engine that turns plain Markdown folders into validated, indexed,
searchable pages.

[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/new)
[![Next.js](https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-C7A45C?style=flat-square)](#license)

---

## Highlights

- **Content-as-folders engine** — projects and articles are Markdown
  files under `content/`. Add a folder, it's a new page; delete it,
  it's gone everywhere (indexes, filters, tag counts, sitemap, RSS).
- **Build-time validation** — Zod schemas check every file's
  frontmatter; a typo fails `npm run build` naming the file and the
  exact field. A broken page can never ship.
- **Motion layer with a conscience** — aurora hero, kinetic word,
  spotlight cursor, tilt cards, magnetic CTA, marquee, count-ups:
  all pure CSS/`requestAnimationFrame`, zero animation libraries, and
  everything auto-disables under `prefers-reduced-motion`.
- **Self-hosted variable fonts** — Inter, Space Grotesk, JetBrains
  Mono served from the repo: identical rendering everywhere, no
  network dependency at build time.
- **Full SEO surface** — metadata, Open Graph, sitemap, robots, RSS
  feed, PWA manifest — all generated from the content registry.
- **⌘K command palette** — keyboard navigation to every route,
  built with vanilla JS.

## Tech Stack

| Area | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | Static generation for every route, server components, native Vercel deploys |
| Language | TypeScript (strict) | Type-safe content schemas and components |
| Styling | Tailwind CSS v4 | Token-driven design system in one `@theme` block |
| Content | MDX + gray-matter | Structured frontmatter + rich Markdown bodies |
| Validation | Zod | Frontmatter checked at build time |
| Fonts | Self-hosted woff2 | No runtime/build network dependency |
| Motion | Pure CSS + rAF | No GSAP/Framer payload; reduced-motion honored |

Node.js **≥ 20.9** is required (enforced by `engines`).

## Quick Start

```powershell
git clone https://github.com/bekalutamene160-byte/bekalu-portfolio.git
cd bekalu-portfolio
npm install
npm run dev        # → http://localhost:3000
```

### All commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (also validates all content) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | ESLint across the project |
| `npm run typecheck` | TypeScript strict check |
| `npm run validate:content` | Validate every content file's frontmatter |
| `npm run new:project -- <slug> [title]` | Scaffold a new project |
| `npm run new:article -- <slug> [title]` | Scaffold a new journal article |

## Writing content — the whole workflow

Content lives in plain Markdown; components are never touched to
publish. Full guide: **[docs/CONTENT.md](docs/CONTENT.md)**. The
60-second version:

```powershell
# add a project
npm run new:project -- my-system "My System"
# edit content/projects/my-system/project.mdx, set draft: false

# add an article
npm run new:article -- some-insight "Some Insight"
```

```
content/
├── projects/<slug>/project.mdx   # a case study (URL: /work/<slug>)
└── journal/<slug>/article.mdx    # an article   (URL: /journal/<slug>)
```

`draft: true` hides an entry from production builds but shows it in
`npm run dev` — the preview loop. Removing a project is deleting its
folder; every generated surface updates on the next build.

## Project structure

```
├── app/                    # Routes (App Router) + global styles
│   ├── page.tsx            # Home (aurora hero, stats, featured work)
│   ├── work/, journal/     # Index + [slug] pages, statically generated
│   ├── about/, capabilities/, resume/, contact/
│   ├── feed.xml/route.ts   # RSS
│   └── sitemap.ts, robots.ts, manifest.ts
├── components/
│   ├── layout/             # Header, footer, active nav, ⌘K palette
│   ├── projects/, journal/, contact/
│   └── ui/                 # Reveal, CountUp, Aurora, TiltCard, Magnetic…
├── content/                # ← everything you edit lives here
├── lib/
│   ├── content/            # Registry, Zod schemas, MDX pipeline
│   └── site.ts             # Name, links, stats, quotes
├── public/                 # Fonts, images, icons
├── docs/                   # CONTENT.md, PLACEHOLDERS.md, learning notes
└── scripts/                # new:project / new:article / validate:content
```

## Design system

One file — `app/globals.css` — holds the entire visual identity in a
Tailwind v4 `@theme` block: colors (navy `#080D18`, gold `#C7A45C`,
electric blue `#4A9EFF`, ice `#F0F4FA`), fonts, spacing, radii,
shadows, motion curves, z-index conventions. Every component reads
those tokens (`text-gold`, `bg-navy`, `duration-fast`…), so a global
redesign is a one-file edit. The design law is *lines, not boxes*:
hairline rules, numbered mono labels, whitespace — the visual language
of engineering drawings.

## Deploying to Vercel

1. Push this repository to GitHub (it is already Vercel-ready: no
   config files needed).
2. On [vercel.com/new](https://vercel.com/new) import the repo —
   Next.js is auto-detected, `npm run build` runs, done.
3. Set one environment variable so canonical URLs, sitemap, RSS and
   Open Graph resolve against your real domain:
   **Settings → Environment Variables →**
   `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` (Production).
4. Every push to `main` redeploys automatically.

No database, no API keys, no server: the whole site is static output.

## Environment

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for SEO/RSS/OG | `https://example.com` |

Copy `.env.example` to `.env.local` for local builds (git-ignored).

## Placeholders to personalize

A few values are still wrapped in `[square brackets]` (location,
availability line, LinkedIn handle, testimonial names). The complete
list with locations: **[docs/PLACEHOLDERS.md](docs/PLACEHOLDERS.md)**.

## License

MIT — use it, learn from it, make it yours.
