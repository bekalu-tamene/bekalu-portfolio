# BEKALU TAMENE — Personal AI Engineering Portfolio

Premium, production-ready, extensible personal engineering portfolio.

**Identity:** AI Engineer — Intelligent Systems · Agentic AI · Automation
**Brand:** Engineering Intelligence. Building What Matters.

---

## Stack

| Area | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | File-based routing, server components, static generation, first-class Vercel deploy |
| Language | TypeScript (strict) | Type-safe implementation; `z.infer` schema types later |
| UI | React 19 | Component model |
| Styling | Tailwind CSS v4 | Token-driven design system, responsive layouts |
| Content | MDX (Phase 2) | Projects and articles as structured files under `content/` |
| Validation | Zod (Phase 2) | Build-time validation of frontmatter |
| 3D | Three.js + React Three Fiber (Phase 4) | Intelligence Core, lazy-loaded with fallback |

Phase 1 intentionally installs only the foundation subset: `next`, `react`, `react-dom`, TypeScript, Tailwind, and ESLint. Content, validation, and 3D dependencies arrive with the phases that use them.

## Commands

```powershell
npm run dev        # development server → http://localhost:3000
npm run build      # production build
npm run start      # serve the production build locally
npm run lint       # ESLint over the whole project
npm run typecheck  # tsc --noEmit
```

Node.js >= 20.9.0 is required (`engines` field enforces it at install time on modern npm).

## Project structure

```
bekalu-portfolio/
├── app/                  # Next.js App Router: routes, layout, global styles
│   ├── layout.tsx        # Root layout: fonts, base metadata, <body> shell
│   ├── page.tsx          # Home route
│   ├── globals.css       # Design tokens + MDX body typography
│   ├── work/             # /work (index + [slug]) -- Phase 2
│   └── journal/          # /journal (index + [slug]) -- Phase 2
├── content/              # The site's writing: projects and articles -- Phase 2
│   ├── projects/<slug>/project.mdx
│   └── journal/<slug>/article.mdx
├── docs/                 # Teaching and phase documentation
├── lib/
│   ├── content/          # Content engine: schemas, MDX renderer, registry
│   └── tokens.css.md     # Design token reference (documentation)
├── scripts/
│   ├── new-project.mjs   # npm run new:project -- <slug> [title]
│   └── new-article.mjs   # npm run new:article -- <slug> [title]
└── config files at root  # package.json, tsconfig.json, next.config.ts, ...
```

Directories for later phases (`components/`, `features/`, `public/`, `types/`, `tests/`) are created by the phases that fill them — the specification forbids empty folders with no purpose, and Git cannot track empty directories anyway.

## Writing content (Phase 2)

The site reads two content trees; publishing is a file edit, not a deploy:

- **Project:** `content/projects/<slug>/project.mdx` — frontmatter
  (title, summary, status, role, timeline, tags, links, featured, order,
  draft) + Markdown/MDX body.
- **Article:** `content/journal/<slug>/article.mdx` — frontmatter
  (title, summary, date, tags, readingTime, draft) + body.

Frontmatter is validated at build time against the Zod schemas in
`lib/content/schemas.ts` — a typo (or an unknown key, or a malformed URL)
fails `next build` naming the file and the exact problem. `draft: true`
hides an entry from production but keeps it visible in `npm run dev`.

Scaffold a new entry:

```powershell
npm run new:project -- my-system "My System"
npm run new:article -- some-insight "Some Insight"
```

## Design tokens

All colors, fonts, spacing, radii, shadows, motion values, and z-index conventions live in `app/globals.css` under `@theme`. Tailwind v4 converts these into utilities (`bg-navy`, `text-muted`, `border-line`, `rounded-card`, `duration-fast`, ...). **Components must use these utilities, never raw hex values** — that rule is what makes a global redesign a one-file change.

## Fonts offline fallback

The three Google fonts are downloaded once at build time and self-hosted. If
your network blocks that fetch, `npm run dev`/`npm run build` will fail with
a font request error. Next.js provides an official escape hatch for locked
down machines — build once with mocked font responses:

```powershell
$env:NEXT_FONT_GOOGLE_MOCKED_RESPONSES = "[]"
npm run build
```

The site will use locally matched fallback fonts. When network access
returns, clear it and re-run a normal build:

```powershell
Remove-Item Env:\NEXT_FONT_GOOGLE_MOCKED_RESPONSES
npm run build
```

## Deployment (Phase 7 preview)

Production hosting is Vercel: import the GitHub repo, Vercel detects Next.js, every push to `main` deploys. Do not configure this until Phase 7.

## Development log

- **Phase 1 — Foundation and project initialization**: scaffold, strict TypeScript, Tailwind v4 + design tokens, ESLint, fonts, root layout, home route, Git initialization.
- **Phase 2 — Content engine and publishing system** (this state): MDX pipeline (`@mdx-js/mdx` + remark-gfm + rehype-slug), Zod frontmatter validation, content registry (`lib/content/`), `/work` and `/journal` routes with static generation, MDX body typography, scaffolders (`npm run new:project` / `new:article`), sample content.
