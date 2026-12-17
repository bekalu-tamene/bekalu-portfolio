# CHANGELOG -- Phase 1 Package (phase-01-foundation.zip)

**Phase:** 1 -- Foundation and Project Initialization
**Package version:** 1.0.0
**Date:** 2026-12-16
**Operation type:** Initial scaffold -- ALL entries are `create`. Nothing
existing is modified (there is nothing to modify yet). This package can only
refuse to apply, never destroy.

## Files created (14)

| Path | Responsibility |
|---|---|
| `.gitignore` | Excludes `node_modules`, `.next`, `.env*` (keeps `.env.example`), backups, editor/OS noise -- keeps secrets and junk out of Git |
| `AGENTS.md` | Next.js 16 tooling-managed file (auto-written by `next dev/build`; committed so your tree stays clean) |
| `README.md` | Project overview: stack, commands, structure, token rule, fonts fallback, deployment preview |
| `app/globals.css` | **Design token foundation** -- full `@theme` palette/typography/spacing/radii/shadows/motion/z-index/layout tokens from spec Part II section 5 + base layer (focus-visible, reduced-motion) |
| `app/layout.tsx` | Root layout: fonts via `next/font/google` (self-hosted), title-template metadata, `<html>`/`<body>` shell |
| `app/page.tsx` | Home route -- Phase 1 placeholder content proving the full pipeline (server component, token-bound classes, CTA links) |
| `docs/PHASE-01-LEARNING.md` | **Teaching document** (Objective B): 10 sections + 5 exercises + mastery checkpoint with answers |
| `eslint.config.mjs` | ESLint 9 flat config using `eslint-config-next@16.5.2`'s **native flat presets** (no FlatCompat -- see decisions) |
| `lib/tokens.css.md` | Design token reference documentation (color/spacing/motion/z-index tables) |
| `next.config.ts` | Next config: `reactStrictMode: true` (only) -- minimal by design |
| `package.json` | Manifest: engines `node >=20.9.0`, 6 scripts, pinned deps |
| `package-lock.json` | Exact resolved dependency tree -- reproducible installs on your machine and Vercel |
| `postcss.config.mjs` | Tailwind v4 PostCSS plugin registration |
| `tsconfig.json` | Strict TS + `@/*` path alias; includes Next's auto-adjusted `jsx: react-jsx` + dev-types include (auto-changes by `next build`, kept) |

## Dependencies introduced

**Runtime (3):** `next@16.5.2`, `react@19.3.1`, `react-dom@19.3.1`
**Development (9):** `typescript@5.9.3`, `eslint@9.39.5`,
`eslint-config-next@16.5.2`, `tailwindcss@4.3.5`,
`@tailwindcss/postcss@4.3.5`, `@types/node@24.19.5`,
`@types/react@19.3.4`, `@types/react-dom@19.3.0`

## Notable engineering decisions

1. **ESLint flat config without FlatCompat.** The scaffold originally used
   the legacy `FlatCompat` bridge (the pattern shown in older
   `create-next-app` versions). It crashed on this stack
   (`TypeError: Converting circular structure to JSON` -- the legacy
   validator cannot serialize modern plugin objects). `eslint-config-next`
   16.x ships native flat-config arrays, so the fix was to spread
   `eslint-config-next/core-web-vitals` and `/typescript` directly -- which
   also let us drop `@eslint/eslintrc` from devDependencies entirely. Lint
   now passes clean (executed; see VERIFICATION_REPORT.md).
2. **TypeScript 5.9.3, not 7.x.** `eslint-config-next@16.5.2` peer-requires
   `typescript >=4.8.4 <6.1.0`; 5.9.3 is the newest version inside that
   range. The 7.x native-compiler line is out of the ecosystem's support
   window for now.
3. **Token naming collision avoided.** Early draft tokens like
   `--color-bg-primary`/`--color-text-primary` would both map to a
   `text-primary`-style utility ambiguity in Tailwind v4; renamed to the
   spec's semantic names (`navy`, `surface`, `elevated`, `ice`, `gold`,
   `blue`, `muted`, `line`) so each token generates unambiguous utilities
   (`bg-navy`, `text-ice`, `border-line`...).
4. **ESLint 9.39.5 support status.** npm warns 9.39.5 is upstream-EOL'd;
   it remains the newest version satisfying `eslint-config-next@16.5.2`'s
   peer range (`eslint >=9.0.0` -- ESLint 10 is outside it). Pinned
   deliberately; revisit at the Phase 6 dependency-review gate.
5. **PowerShell scripts hardened during self-review.** Two real bugs were
   caught and fixed before delivery: (a) an exit-code check after
   `Expand-Archive` (a cmdlet, not a native exe -- `$LASTEXITCODE` is null
   in a fresh session, which would have thrown a spurious error on every
   first run); (b) fragile `-f` format expressions replaced with plain
   string building. Both scripts additionally use a StrictMode-safe
   property accessor for optional manifest fields, ASCII-only encoding
   (PS 5.1 reads non-BOM files as ANSI), and `Get-FileHash`/`Expand-Archive`
   (both native to PS 5.1).

## Explicitly deferred (not missing)

Per the Phase 1 scope discipline (no premature implementation):
Zod, MDX, content engine, `content/` tree, scaffolder scripts, 3D stack,
animation library, icons, navigation/footer components, real page content,
tests -- all arrive with the phases that own them (2, 3, 4, 6).

## Known limitations at delivery

- PowerShell scripts were **statically lint-checked and logic-reviewed but
  not executed on Windows** -- no Windows PowerShell exists in the build
  sandbox. The `-DryRun` switch is the designed mitigation: preview the
  complete plan before anything writes. A full Linux rehearsal of the exact
  apply logic (extract, validate, hash-check, copy, install, build, serve)
  was executed and passed.
- Windows-side results come from you running the README workflow; the
  VERIFICATION_REPORT separates "executed here" from "owner-verified".
- ESLint 9.39.5 is marked no-longer-supported upstream (see decision 4).
