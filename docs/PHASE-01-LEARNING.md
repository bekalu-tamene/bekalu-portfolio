# PHASE 1 — LEARNING MATERIALS
## Foundation and Project Initialization

> **How to read this document:** every concept below is taught against the
> actual files now sitting in your project — not in the abstract. Read it
> with the project open in VS Code. Wherever you see a file name, open it.
>
> Companion report: `VERIFICATION_REPORT.md` (what was actually executed and
> what you must verify on Windows).

---

## 1. Node.js, npm, and package management

**The problem it solves.** A web project depends on dozens of libraries, each
with its own dependencies. Installing and locking them by hand is impossible;
npm does it, and `package-lock.json` records the exact resolved tree so that
your machine, my sandbox, and Vercel's build all get byte-identical
dependency trees.

**Key files.**

- `package.json` — the project manifest: name, version, the `engines`
  field (`"node": ">=20.9.0"` — Next 16's requirement, enforced at install
  time), the scripts, and the dependency lists.
- `package-lock.json` — created by `npm install`; never edit it by hand,
  never commit anything else in its place.

**Dependencies vs devDependencies.** `dependencies` (`next`, `react`,
`react-dom`) ship to production. `devDependencies` (TypeScript, ESLint,
Tailwind, `@types/*`) exist to build and check; Vercel still installs them
(it needs to *run the build*) but they are not shipped to the browser.

**Why versions are pinned exactly** (`"next": "16.5.2"`, not `"^16.5.2"`).
A caret would let a future install silently pick up a newer minor with
breaking changes. The project is delivered in phases by an external agent —
exact pins mean the code you receive was tested against exactly what you
install. Upgrades become deliberate, tested events (Phase 6 territory), not
surprises.

**The scripts block.**

| Command | What it actually does |
|---|---|
| `npm run dev` | Starts `next dev` — hot-reloading dev server on port 3000 |
| `npm run build` | `next build` — type-checks, lints, compiles, statically renders everything |
| `npm run start` | Serves the production build locally (only after `build`) |
| `npm run lint` | Runs `eslint .` over the project |
| `npm run typecheck` | `tsc --noEmit` — pure type check, no output files |

`npm run X` is shorthand: npm looks up `X` in the scripts block and executes
the string in a shell with `node_modules/.bin` prepended to `PATH` — that's
why `eslint` and `tsc` "just work" without global installs.

## 2. Next.js architecture and the App Router

**What Next.js adds over raw React.** React renders components into HTML,
but a real site needs routing, code splitting, per-page metadata, and a
server that produces HTML before any JavaScript runs. Next.js supplies all
of it.

**The App Router mental model.** The `app/` directory *is* the URL space:

```
app/layout.tsx        → the <html> shell wrapping EVERY route
app/page.tsx          → the route "/"
app/work/page.tsx     → "/work"      (Phase 3)
app/work/[slug]/page.tsx → "/work/atlas"  (Phase 2 dynamic route)
```

Each folder is a URL segment; `page.tsx` inside it is the route's screen;
`layout.tsx` is shared chrome that persists across navigation within its
subtree. The root `layout.tsx` is mandatory and owns `<html>` and `<body>`.

**Rendering models.** In the App Router, every component is a **server
component by default**: it runs at *build* time (or on the server) and its
output is plain HTML — no JavaScript shipped for it. Client components —
anything needing interactivity, state, or WebGL — opt in with a `"use
client"` directive at the top of the file. Phase 1's entire scaffold is
server components: there is not a single `"use client"` in the project yet.
That is deliberate: it means the homepage is pure HTML — the lightest,
fastest, SEO-complete page possible. The 3D scene (Phase 4) will be the
project's first major client island.

**Static generation.** At `next build`, server components with no dynamic
data are pre-rendered to static HTML in `.next/`. Phase 1's home page is
fully static — served from a CDN cache in production, no server compute per
visit.

## 3. TypeScript configuration — line by line

Open `tsconfig.json` and read it alongside this table:

| Flag | Effect | Why we want it |
|---|---|---|
| `"strict": true` | Enables the full strict family (null checks, etc.) | The whole point of TS — catching null/undefined bugs at compile time |
| `"target": "ES2022"` | Output-modern JavaScript | Modern browsers, no legacy downleveling |
| `"module"/"moduleResolution": "esnext"/"bundler"` | ESM with bundler resolution | Matches how Next and modern tooling resolve imports |
| `"jsx": "preserve"` | TS does not transform JSX; Next's compiler (SWC) does | Next.js requirement |
| `"noEmit": true` | The compiler only *checks*; never emits JS | Next compiles; `tsc` is purely our type-check gate |
| `"noUncheckedIndexedAccess": true` | Indexing an array returns `T \| undefined` | Real safety: indexing past the end is the classic runtime bug |
| `"isolatedModules": true` | One module per file, no cross-file type elision | Required by the transpiler pipeline |
| `"paths": { "@/*": ["./*"] }` | Import alias `@/app/page` | From the spec's structure, imports read `@/components/...` etc. |
| `"include"` of `next-env.d.ts` | Ambient types for Next globals | Generated by `next dev/build` on first run |

**Why TypeScript 5.9.3 and not the newest 7.x line.** The ESLint integration
(`eslint-config-next` peer range) supports TypeScript `<6.1.0`; the 7.x
native-compiler line is too new for the surrounding ecosystem. 5.9.3 is the
newest version satisfying all peer constraints — the same
verify-before-pinning discipline the spec mandates.

## 4. Tailwind CSS v4 — the design token foundation

**The problem it solves.** Hand-written CSS scatters colors and spacing
across files until a redesign means hunting every value. Tailwind inverts
this: styling lives as small utilities composed in markup, and — critically
for this project — v4's `@theme` block makes the **design system itself**
code.

Open `app/globals.css`. Everything inside `@theme { ... }` is a design
token. Tailwind v4 generates utilities from each key:

| Token | Generated utilities |
|---|---|
| `--color-navy: #080d18` | `bg-navy`, `text-navy`, `border-navy`, `hover:bg-navy`, ... |
| `--color-gold: #c7a45c` | `bg-gold`, `text-gold`, `border-gold`, ... |
| `--color-muted`, `--color-ice` | `text-muted`, `text-ice`, ... |
| `--radius-card: 0.75rem` | `rounded-card` |
| `--duration-fast: 150ms` | `duration-fast` |
| `--shadow-card` | `shadow-card` |
| `--font-display`, `--font-sans`, `--font-mono` | `font-display`, `font-mono` |

**The rule that keeps the design system honest:** components use only these
utilities — never raw hex values, never arbitrary spacing. Because every
value in a template traces back to a token in `globals.css`, a global
redesign (say, a new accent color) is a *single-file* change. The token names
(`navy`, `surface`, `elevated`, `gold`, `blue`, `ice`, `muted`, `line`) come
straight from Part II §5 of the master specification.

**Where Tailwind hooks in.** `postcss.config.mjs` registers the
`@tailwindcss/postcss` plugin; Next runs PostCSS during build; `@import
"tailwindcss"` at the top of `globals.css` injects the generated utilities.

**What the base layer adds.** Below `@theme`, `globals.css` sets `html {
color-scheme: dark }`, `body` colors, a `:focus-visible` outline (brand
blue — visible keyboard focus is an accessibility *requirement* in the spec),
and a global `prefers-reduced-motion` override that neutralizes CSS
animations/transitions — required by Part VIII/VIII §27/43 and honored by
the 3D scene from Phase 4 onward.

## 5. Fonts — `next/font/google` (self-hosted)

`app/layout.tsx` loads **Space Grotesk** (display), **Inter** (body), and
**JetBrains Mono** (technical labels) via `next/font/google`. Each call
downloads the font files at **build time** and self-hosts them from your
own domain — no runtime request to Google, no privacy leak, no layout shift
(fallback metrics match; `display: "swap"` avoids invisible text).

Each family is exposed as a CSS variable (e.g. `--font-inter`) applied on
`<html>`, which the `@theme` font tokens reference: `--font-sans:
var(--font-inter), ...`. Chain: `next/font` → CSS variable → Tailwind token
→ `font-sans`/`font-display`/`font-mono` utilities → your components.

**If your network blocks the one-time build fetch:** run the documented
fallback (see README "Fonts offline fallback") and tell me; the payload
design makes this painless.

**Metadata in the root layout.** `export const metadata` supplies title
template and description that every later page inherits or overrides via
Next's metadata API — one source of truth for SEO tags, phase by phase.

## 6. Project structure — what each directory is for

```
bekalu-portfolio/
├── app/                    # URL space + shell (this phase)
├── docs/                   # Teaching and phase documentation
├── lib/                    # Shared code: content engine lands here in Phase 2
└── root configs            # package.json / tsconfig / next.config.ts / eslint / postcss
```

Later phases add directories *when they have a purpose*: `components/`
(P3), `content/` + `scripts/` (P2), `features/` + `public/` (P4), `types/`
and `tests/` (P2/P6). The spec explicitly forbids empty folders.

## 7. Environment and secrets hygiene

`.gitignore` excludes `.env*` (with `!.env.example`) so secrets can never
enter Git history, plus `node_modules`, `.next`, backups, and editor noise.
Rule for every phase: real credentials live only in `.env.local` (gitignored)
or Vercel env vars — never in code, never in commit messages, never printed.

## 8. Git fundamentals — your safety habit

Git is your undo button for every phase apply. The workflow you'll repeat
each phase:

```powershell
git status                  # what changed?
git add -A                  # stage everything (gitignore already excludes junk)
git commit -m "Phase 1: foundation"   # snapshot
git log --oneline           # review history
```

Before each future apply: commit or stash your work so the tree is clean;
after each apply: commit the phase. If anything ever goes wrong, `git
status` + `git diff` tell you exactly what changed, and `git restore
<file>` recovers it. Phase 7 adds remotes, branches, and push — taught then.

**Where ZIP backups fit.** `backups/` (gitignored) holds pre-apply copies
made by APPLY scripts; Git commits hold the committed history. Two
independent safety nets, both local, both yours.

## 9. Development server vs. production build

`next dev` compiles on demand, hot-reloads, shows errors inline — but it's
a *simulation*: slower, unminified, development-only checks. `next build`
is the real product: full type-check, lint, compile, static render, and
minification. **A feature is not "done" until it survives `npm run
build`.** `npm run start` then serves that real build locally (good for
final sanity checks before deploy). The Phase 1 gate runs all three.

## 10. ESLint — catching what the compiler misses

ESLint rules find *patterns* that are legal TypeScript but dangerous —
unescaped apostrophes in JSX text, missing alt attributes, hook misuse.
`eslint.config.mjs` uses the flat-config format (ESLint 9) and extends
`next/core-web-vitals` (Next-specific rules + Core Web Vitals guardrails)
and `next/typescript`. `npm run lint` is a gate at every phase; note that
recent Next majors removed the `next lint` command — running ESLint
directly (as our `lint` script does) is the current standard approach.

---

## Practical exercises (do these now — they're safe)

1. **Watch a token propagate.** In `globals.css`, change `--color-gold:
   #c7a45c` to `#ff0055`. Dev server (`npm run dev`) hot-reloads; the
   "AI ENGINEER" kicker and gold button change color. Revert it. You just
   edited the design system's single source of truth.
2. **Add a route.** Create `app/test-route/page.tsx` containing `export
   default function Page() { return <main className="min-h-screen bg-navy
   text-ice p-10">Scaffold route test</main>; }` — visit
   `http://localhost:3000/test-route`. Delete the folder afterward. You
   just exercised file-based routing.
3. **Watch TypeScript protect you.** In `app/page.tsx`, change
   `specializations.map((item) => ...)` to `.map((item: number) => ...)`.
   `npm run typecheck` fails with the exact error; VS Code underlines it
   inline. Revert.
4. **Tour the build output.** Run `npm run build`, then open
   `.next/` (optional; with an HTML preview) and observe that the home
   route was pre-rendered to static HTML.
5. **Tour the toolchain.** Run `npm run lint` — 0 errors (it is a real
   gate). Break it on purpose: delete the `alt` from any future `<img>` —
   for now, add `// eslint-disable-next-line no-unused-vars` above an
   unused variable in a scratch file and see the warning appear.

## Mastery checkpoint

Answer these in your own words before we open Phase 2 (answers below —
peek only after trying):

1. Why does the scaffold contain no `"use client"` anywhere, and what
   does that imply about the JavaScript the homepage ships?
2. `package.json` pins `next: "16.5.2"` exactly. What risk does that
   eliminate that `"^16.5.2"` would not?
3. A teammate writes `className="bg-[#111a2a]"` in a component. What's
   wrong with that under this project's rules, and where should the value
   live?
4. What is the difference between what `npm run dev` proves and what
   `npm run build` proves?
5. Where will the four portfolio projects' content physically live once
   Phase 2 ships, and what file do you edit to publish a new article?

<details><summary>Answers</summary>

1. The whole scaffold is server components — rendered to HTML at build
   time, so the homepage ships essentially zero component JavaScript of its
   own; interactivity (3D, nav drawer) arrives as deliberate islands later.
2. `^` allows newer minors to be installed on another machine, which could
   drift from what I tested; the pin makes installs byte-identical to the
   tested state.
3. It hardcodes a hex that bypasses the token system; the value belongs in
   `@theme` in `globals.css` (e.g. `--color-surface`) and the component
   should use `bg-surface`.
4. `dev` proves the app runs and hot-reloads; `build` proves it type-checks,
   lints, compiles, and statically renders — the real production artifact.
5. In `content/projects/<slug>/project.mdx` and
   `content/journal/<slug>/article.mdx`; publishing an article means editing
   its MDX file (flipping `draft`), then git commit + push.

</details>
