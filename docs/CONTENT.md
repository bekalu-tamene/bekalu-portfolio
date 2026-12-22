# Content Guide — everything you edit, in one place

This is the complete guide to changing the site's content. No code
knowledge is required: every task below is "edit a text file, run one
command, see the result."

The site reads its content from plain text files (Markdown). You never
touch React components to publish something. There are exactly **three
places** content can live:

| What | Where | Who reads it |
|---|---|---|
| Projects (case studies) | `content/projects/<slug>/project.mdx` | `/work`, home page |
| Articles (journal) | `content/journal/<slug>/article.mdx` | `/journal`, home page |
| Site facts (name, links, stats, quotes) | `lib/site.ts` | header, footer, contact, home |

---

## The 60-second version

**Add a project:**
```powershell
npm run new:project -- my-new-system "My New System"
```
Then edit `content/projects/my-new-system/project.mdx` (fill in the
title, summary, tags, and write the body), and set `draft: false` when
it is ready to go live.

**Add an article:**
```powershell
npm run new:article -- my-insight "Some Insight"
```
Same flow, in `content/journal/my-insight/article.mdx`.

**Remove a project or article:** delete its folder
(`content/projects/my-new-system/`). That is the whole removal
process — routes, indexes, filters, counts and feeds update
automatically at the next build, because everything is generated from
the folder scan, never from a hand-maintained list.

**Preview while editing:**
```powershell
npm run dev
```
Open http://localhost:3000 — every file save reloads the page.

**Check your content is valid:**
```powershell
npm run validate:content
```

**Final check before publishing:**
```powershell
npm run build
```

---

## Understanding the two text files

### 1. The frontmatter (the settings block at the top)

Every project starts with a settings block between two `---` lines:

```yaml
---
title: "MarketPulse AI"
summary: >-
  One or two sentences describing the system. Keep under 300 characters.
status: "live"
role: "Design & engineering"
timeline: "2025-06 — 2025-09"
tags: ["Intelligent Systems", "Python"]
featured: true
order: 1
draft: false
image: "/images/marketpulse-ai.svg"
---
```

What each setting means:

| Setting | What it does | Values |
|---|---|---|
| `title` | The project name everywhere on the site | any text |
| `summary` | The one-line description on index pages | any text (keep it short) |
| `status` | The project's state shown in the row | `live`, `planned`, `archived`, or any word |
| `role` | What you did on it | any text |
| `timeline` | When it ran | any text, e.g. `2025-06 — 2025-09` |
| `tags` | Filter chips on `/work` and the case study | any list of short words |
| `featured` | Puts it in the home page "Selected Work" list | `true` / `false` |
| `order` | Position among featured projects (lower = earlier) | any number |
| `draft` | Hides it from production, shows it in `npm run dev` | `true` / `false` |
| `image` | Cover thumbnail (put the file in `public/images/`) | any path, optional |

Articles use the same idea with fewer settings: `title`, `summary`,
`date` (`2025-12-31` format), `tags`, `readingTime` (a number of
minutes), `draft`.

**The site validates all of this at build time.** A typo, a missing
field, or an unknown key stops `npm run build` with a message that
names the file and the exact problem — a broken page can never reach
the public site. `npm run validate:content` runs the same check
without the full build.

### 2. The body (the article below the settings)

Everything under the second `---` is the page's content, written in
Markdown. Headings (`## Like this`), lists, code blocks, tables,
images, links — all work. The styling (fonts, colors, spacing) is
automatic; you only write the words.

---

## Common tasks, step by step

### Add a project
1. `npm run new:project -- my-slug "Project Title"` (slug: lowercase,
   hyphens, no spaces — it becomes the URL `/work/my-slug`).
2. Open the file it prints. Fill in the settings; write the body.
3. `npm run dev` → view it at `/work` (drafts are visible in dev).
4. When ready: set `draft: false`, then `npm run build` to confirm.

### Add an article
Identical, with `npm run new:article -- some-slug "Article Title"`.

### Remove a project or article
Delete the folder: `content/projects/my-slug/` (or
`content/journal/my-slug/`). Run `npm run build` — the project
disappears from every list, filter, tag count, sitemap and the RSS
feed. There is no second place to clean up; the folder IS the
enrollment.

### Reorder the home page's featured projects
Featured projects appear by `order` (ascending), then everyone else.
Change the `order:` numbers.

### Change your personal info, links, stats, testimonial quotes
Open `lib/site.ts`. It is one small file with clearly labeled
sections: name, role, location, availability, contact channels
(email/GitHub/LinkedIn), the stats strip numbers, the stack ticker
list, and the testimonial quotes. Edit, save, rebuild. Any value still
wrapped in `[square brackets]` is a placeholder —
see `docs/PLACEHOLDERS.md` for the full list.

### Change the profile portrait or a project cover
- Portrait: replace `public/images/profile.svg` with your photo (keep
  the file name, or update the path in `app/page.tsx`).
- Project covers: drop a `.svg`/`.png` named exactly after the slug
  into `public/images/` (e.g. `public/images/atlas.svg`), or set
  `image:` in the project's frontmatter.

### Rename a project's URL
Rename the folder (`content/projects/old-slug` →
`content/projects/new-slug`). The URL, links and lists follow the
folder name automatically.

---

## Publishing checklist (before every deploy)

```powershell
npm run typecheck       # no type errors
npm run lint            # no lint errors
npm run validate:content# content files are valid
npm run build           # full production build passes
```

All four green → `git add .`, `git commit -m "…"`, `git push` →
Vercel redeploys automatically (the site is wired for zero-config
Vercel deploys; see the README's Deploy section).
