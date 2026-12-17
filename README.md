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
│   ├── page.tsx          # Home route (Phase 1 placeholder content)
│   └── globals.css       # Design token foundation (single source of truth)
├── docs/                 # Teaching and phase documentation
│   └── PHASE-01-LEARNING.md
├── lib/                  # Shared code
│   └── tokens.css.md     # Design token reference (documentation)
└── config files at root  # package.json, tsconfig.json, next.config.ts, ...
```

Directories for later phases (`components/`, `features/`, `content/`, `scripts/`, `types/`, `tests/`, `public/`) are created by the phases that fill them — the specification forbids empty folders with no purpose, and Git cannot track empty directories anyway.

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

- **Phase 1 — Foundation and project initialization** (this state): scaffold, strict TypeScript, Tailwind v4 + design tokens, ESLint, fonts, root layout, home route, Git initialization.
