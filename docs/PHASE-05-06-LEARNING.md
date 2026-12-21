# PHASE 5 + 6 — LEARNING DOC (Beginner-Friendly)

Welcome to the combined Phase 5 (Real Content) + Phase 6 (Quality/SEO)
delivery. This document teaches what changed, why, and how to use it.

---

## 1. What these two phases mean

**Phase 5 — Real Content.** Until now the site displayed demo projects
(atlas / relay / cogsworth). Phase 5 replaces them with your four real
projects from the master document: MarketPulse AI, OpsMesh, ATLAS, and
UAT Prep Pro. It also adds a third journal article and fills the About,
Résumé, and Contact pages with honest placeholder blocks.

**Phase 6 — Quality, Performance, Accessibility, SEO.** The site now
ships the technical foundation professional sites are judged on:
metadata, Open Graph, sitemap.xml, robots.txt, RSS feed, a web app
manifest, favicon, print-friendly résumé, and a content validator you
run before every publish.

---

## 2. The 3D scene is gone — what replaced it

You asked to remove the 3D image ("it is not working"). The entire
`features/intelligence-core` folder (WebGL scene, ~1,300 lines and the
three.js/react-three-fiber dependencies) was deleted. It was replaced
with the **Signal Ring** — a pure CSS/SVG animation in the hero:

- a gold nucleus that breathes,
- four orbiting blue module dots (your four projects),
- SVG lines that pulse outward like data traffic.

**Why this is more professional, not less:**
- Zero JavaScript, so zero chance of the blank/frozen canvas you saw.
- No WebGL feature detection, no fallback tree, no render loop to leak.
- Works on every phone and browser, including old ones.
- `prefers-reduced-motion` is honored automatically by one global CSS
  rule (the animations simply stop; nothing hides).

The site still *feels* alive: staggered hero entrance, sweeping button
fills, underlines that draw themselves, orbiting modules, pulsing
status light, section reveals on scroll, sticky blurred header.

---

## 3. Placeholder system (the flexibility you asked for)

Everything you will replace later is wrapped in `[ square brackets ]`
and lives in **one file per topic**:

| What you'll change | File | Appears on |
|---|---|---|
| Location, availability | `lib/site.ts` → `site` object | Hero, About, Contact |
| LinkedIn (or any channel) | `lib/site.ts` → `contactChannels` | Footer, About, Contact |
| Longer about narrative | `app/about/page.tsx` (marked block) | About |
| Earlier jobs, education | `app/resume/page.tsx` (marked blocks) | Résumé |
| Any project text | `content/projects/<slug>/project.mdx` | Its case study |
| Any article | `content/journal/<slug>/article.mdx` | Journal |

**Add a new project:** `npm run new:project` — the card, page, sitemap
entry, RSS entry, and SEO tags all appear automatically. Same for
articles: `npm run new:article`. No component edits, ever.

**Honesty rule:** the résumé's employment/education sections ship as
clearly-marked placeholders because the spec forbids invented records.
Numbers that were not verified (test counts, live URLs) are stated as
"to be verified" inside the case studies rather than fabricated.

---

## 4. Phase 6 additions you can see

- `Ctrl+P` on the Résumé page now prints a clean one-sheet (print CSS
  drops the dark chrome, header, footer).
- `/feed.xml` — RSS feed of the journal (auto-updates).
- `/sitemap.xml` + `/robots.txt` — generated from the same content
  registry.
- `/manifest.webmanifest` + `/icons/icon.svg` — favicon + installable
  site entry on mobile.
- Open Graph + Twitter cards on every page (link previews on LinkedIn,
  X, Slack, WhatsApp).
- `.env.example` — copy to `.env.local` and set your real domain after
  the Vercel deploy; all sitemap/OG/RSS URLs resolve from it.

## 5. New command

```bash
npm run validate:content   # checks frontmatter, duplicates, placeholders, dates
```

Run it before `npm run build`. It fails loudly with file names and
reasons, so problems surface before the build, not after.

## 6. The full check order for any future edit

```powershell
npm run validate:content
npm run typecheck
npm run lint
npm run build
```

All four were green when this package was built (lint: 0 errors, 0
warnings — the old nodes.tsx warnings left with the 3D code).
