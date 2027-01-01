# Content guide — adding and editing projects and journal articles

This guide is for **complete beginners**. You never need to touch the site's code to add a project or an article: content lives in plain text files in the `content/` folder, and the site builds itself around them.

If anything goes wrong, the site tells you **which file** and **what to change** — in plain English. This guide explains every message.

**Contents**

1. [The idea in 60 seconds](#1-the-idea-in-60-seconds)
2. [Before you start](#2-before-you-start)
3. [Adding a project — step by step](#3-adding-a-project--step-by-step)
4. [Every project setting explained](#4-every-project-setting-explained)
5. [Pictures: covers and galleries](#5-pictures-covers-and-galleries)
6. [The architecture diagram (`pipeline`)](#6-the-architecture-diagram-pipeline)
7. [Writing the story: Markdown rules and components](#7-writing-the-story-markdown-rules-and-components)
8. [Adding a journal article — step by step](#8-adding-a-journal-article--step-by-step)
9. [Changing order, visibility, and removing content](#9-changing-order-visibility-and-removing-content)
10. [Editing your personal information and résumé](#10-editing-your-personal-information-and-résumé)
11. [Checking and publishing](#11-checking-and-publishing)
12. [Troubleshooting: every message and what to do](#12-troubleshooting-every-message-and-what-to-do)
13. [Reference: complete examples](#13-reference-complete-examples)

---

## 1. The idea in 60 seconds

* Every project is a **folder** in `content/projects/`. Every article is a **folder** in `content/journal/`.
* The folder name is the web address: `content/projects/my-new-system/` → `https://your-site.com/work/my-new-system`.
* Inside the folder is one text file — `project.mdx` or `article.mdx` — plus optional pictures.
* The file has two parts:

  ```
  ---
  (settings — a few lines like title: "ATLAS")
  ---

  (the story, written in Markdown)
  ```

* Every new file starts as a **draft** (`draft: true`): only you see it. Flip to `draft: false` when it is ready.
* `npm run check` reads every file and prints problems in plain English — always run it before publishing.
* `npm run dev` shows the site at http://localhost:3000 and refreshes whenever you save.

---

## 2. Before you start

You need [Node.js](https://nodejs.org) (version 20.9 or newer — the LTS version is fine). Then, in the project folder:

```powershell
npm install     # once, after downloading or receiving the project
npm run dev     # starts the preview at http://localhost:3000
```

On Windows you can simply double-click **`START-SITE.bat`** (it installs for you the first time). Keep that window open while you write; close it (or press `Ctrl+C`) to stop.

Keep two things side by side: the terminal running `npm run dev`, and your editor (Notepad works; [VS Code](https://code.visualstudio.com) is nicer, it colour-codes the settings block).

---

## 3. Adding a project — step by step

**Step 1 — start the wizard.** In the terminal:

```powershell
npm run new:project
```

(or double-click **`ADD-NEW-PROJECT.bat`**). It asks a few questions — press `Enter` to accept any `[default]`:

| Question | What to answer |
| --- | --- |
| Project title | As it should appear on the site, e.g. `ATLAS` |
| Web address | Lowercase words joined by hyphens — this becomes `/work/<this>` |
| One or two sentences | What it does and why it is interesting (max 300 characters) |
| Status | `live` (deployed), `active` (being built), `completed` (finished, not public), `archived` (older) |
| Tags | Comma-separated topics — they become the filter chips on `/work` |
| Your role | e.g. `Architect & Lead Engineer` |

It then creates `content/projects/<web-address>/project.mdx`, already valid and marked as a draft, and offers to open it.

**Step 2 — fill in the settings.** The wizard already wrote what you answered. Add the optional lines you have (links, metrics, stack, diagram). Section 4 explains every line.

**Step 3 — write the story.** Replace the placeholder paragraphs under `---` with your case study. Section 7 has the writing rules; the headings the template starts you with are a good structure: *Problem and context → What the system does → Architecture → Evaluation → What I learned*.

**Step 4 — add a cover picture (recommended).** Save a picture named `cover.png` (or `cover.jpg` / `cover.webp`) in the same folder. See section 5.

**Step 5 — publish.** Change the last setting from `draft: true` to `draft: false`.

**Step 6 — check, then build.** Run `npm run check`. If the last line says `OK`, run `npm run build` (or double-click `CHECK-MY-SITE.bat` then `BUILD-SITE.bat`). Deploy as described in section 11.

---

## 4. Every project setting explained

The settings block sits between the two `---` lines at the top of `project.mdx`. Only the lines marked **required** must be present.

```yaml
title: "ATLAS"                         # REQUIRED — shown everywhere
summary: >-
  One or two sentences, maximum 300 characters. Shown on cards, lists and search engines.
seoTitle: "ATLAS: agentic research system"        # optional — the title Google shows (max 60 characters; the site name is added) 
seoDescription: "One or two short lines, about 150 characters."   # optional — the description Google shows (max 160 characters)
status: "live"                        # REQUIRED — live | active | completed | archived
role: "Architect & Lead Engineer"      # REQUIRED — your role on the project
timeline: "Oct — Dec 2026"            # REQUIRED — any text; shown in the page header
year: 2026                            # REQUIRED — a 4-digit year, used for sorting
tags: ["Agentic AI", "RAG"]           # REQUIRED — at least one topic (filter chips)
category: "Industrial Knowledge Intelligence"     # optional — the category line on the home-page card
statusNote: "Live demo"                           # optional — the exact status shown on cards (see Notes)
highlights:                            # optional — up to four short lines listed on the home-page card
  - "2,067 indexed chunks across 8 documents"
  - "Source-linked answers"
stack: ["Python", "FastAPI", "React 19"]   # optional — shown as chips on the page
links:
  repo: https://github.com/bekalu-tamene/atlas   # optional — full https:// URLs only
  live: https://your-demo.example                # optional — a "Live demo" link on the cards and a "Live demo" button on the page
  docs: https://docs.example                      # optional — a "Docs" button
metrics:                              # optional — the numbers strip under the header
  - { label: "Eval pass rate", value: "5 / 6" }
  - { label: "Tests", value: "238" }
pipeline:                             # optional — architecture diagram, see section 6
  title: "Document to grounded answer"
  stages:
    - { id: "in", label: "Ingest", detail: "PDF / DOCX", kind: "io" }
    - { id: "llm", label: "Synthesize", kind: "model" }
    - { id: "out", label: "Answer + citations", kind: "io" }
  edges:
    - { from: "llm", to: "in", label: "retrieve", kind: "loop" }
gallery:                               # optional — extra pictures, see section 5
  - { src: "/images/projects/atlas/gallery/architecture.webp", alt: "Architecture overview" }
demo:                                  # optional — a recorded live-demo video, see section 5
  src: "/videos/atlas.mp4"             # the video, from public/videos/
  poster: "/videos/atlas-poster.jpg"   # the still shown before play
  seconds: 45                          # its length in whole seconds
  recorded: 2026-12-31                 # the recording date
  note: "Recorded in one take on the live deployment; loading waits are cut."
tier: "flagship"                       # flagship = full case study | experiment = smaller build (a row under "More experiments")
featured: false                        # true = shown large on the home page
order: 1                               # position among featured projects (lower = earlier)
draft: false                           # true = only you see it in `npm run dev`
```

Notes:

* **Quotation marks**: wrap text values in double quotes. Text inside `>-` (as in `summary`) continues on the next line without quotes.
* **Status** controls the label shown on the cards and the page: `live` → "Live", `active` → "In development", `completed` → "Shipped", `archived` → "Archived". Use `live` **only** for a deployment that really is public, and put its address in `links.live`.
* **`seoTitle` and `seoDescription`** are what Google shows in its results. Google cuts titles at about 60 characters (the site name is added after yours) and descriptions at about 155, so keep them short and concrete. Leave them out and the project's `title` and `summary` are used instead.
* **`statusNote`** replaces that label on the cards with your exact wording, e.g. `"Live demo"`, `"Live demo · account required"` or `"In development"`. It keeps the status honest: it distinguishes a live demo from active development.
* **`category` and `highlights`** only appear on the home-page cards. Keep highlights to facts you can show in the repository (numbers, mechanisms), never to outcomes you cannot prove.
* **`metrics`** are *proof numbers*. Only include numbers you can defend in an interview. A metric may carry an extra `note` — `{ label: "Eval pass rate", value: "5 / 6", note: "5 scenarios of 6 on the recorded benchmark" }` — shown as a small line under the value.
* **`demo`** adds a recorded video of the live product to the case study (section 5). The `note` is shown under the player and must say what the recording does not show: shortened or cut waits, a deployment running in a limited mode, anything blurred.
* **`tier: "experiment"`** is for smaller builds worth recording but not worth a full case study. They appear in a compact list on `/work` and get their own page.
* **`draft: true`** is also the right choice for a project that is not ready to be shown yet (this is how Legacy Portal Automator is kept at the moment: `content/projects/legacy-portal-automator/`). Set it back to `false` when it is — and add its name to the `appliedIn` lists in `lib/capabilities.ts` and to the `PRACTICE` evidence in `components/home/sections.tsx` if you want it there.
* **`featured` / `order`** only matter for the home page. The home page shows the projects with `featured: true`, ordered by `order` then by `year`. Keep it to the three or four strongest.
* **`draft: true`** hides the file from every list (home, /work, /journal, sitemap, RSS) in every mode. To preview it locally, open its direct address in the dev preview (`/work/<slug>`); in production a draft page shows 404.

---

## 5. Pictures: covers and galleries

### Cover (the card picture)

* File name must **start with `cover`**: `cover.webp`, `cover.png`, `cover.jpg` (also `.jpeg`, `.avif`, `.gif`).
* Put it in the project folder next to `project.mdx` — `content/projects/<slug>/cover.webp`.
* It is shown in three places, always cropped to **16:10**: the card on `/work` and the home page, and the large header of the case study.
* **Recommended size: 1600 × 1000 px** (any 16:10 ratio works), under 1 MB. WebP or JPEG. Keep the subject centred, since edges get cropped on small screens.
* Without a cover, the card shows a neutral "Add a cover.png" placeholder and the validator prints an *information* line (not a problem). A published project should always have one.

### Gallery (extra pictures inside the story)

* Make a `gallery/` folder inside the project folder: `content/projects/<slug>/gallery/`.
* Reference each picture in the settings (as above) or directly in the text with the `<Figure>` component (section 7).
* Any size; 1200–1600 px wide is ideal. Always write an `alt` that describes what is shown — it is used by screen readers and when the image fails to load.

### Demo video (`demo`)

* A short recording of the real product, **end to end, 40–60 seconds**, 1920 × 1080, MP4 (H.264). The three existing ones were recorded from the live deployments on 31 Dec 2026 and are under 7 MB each.
* Put the video and a poster frame (JPEG, 1920 × 1080) in **`public/videos/`** — this folder is *not* generated, it ships with the site as it is. Name them after the project: `public/videos/<slug>.mp4`, `public/videos/<slug>-poster.jpg`.
* Nothing loads until a visitor presses play: the page shows the poster only.
* Write the `note` honestly. A demo that was cut for length, that ran against a deployment without an LLM key, or that blurred other people's data must say so — a viewer who opens the live product should not be surprised by a difference.
* To replace a video, overwrite the file under the same name and update `seconds` if the length changed.

### Journal covers

Articles do not need a picture, but the two existing notes have one. If you add `cover.*` to an article folder it is copied like project covers and shown **automatically**: as the card picture on the Journal page and as the hero picture at the top of the article. Do **not** add it again inside the article with `<Figure>` or it will appear twice. Recommended shape: wide, about 16:9 (the two existing covers are 1600 × 900).

If you also want a dedicated share card for a note (the picture shown when the link is posted on LinkedIn or X), place a 1200 × 630 PNG at `public/icons/og/<slug>.png`. Without one, the Journal share card is used.

### How pictures reach the site

You never copy pictures by hand. Before every `dev`, `build` and `check`, the script `scripts/sync-images.mjs` copies

```
content/projects/<slug>/cover.*          → public/images/projects/<slug>/cover.*
content/projects/<slug>/gallery/<file>   → public/images/projects/<slug>/gallery/<file>
content/journal/<slug>/cover.*           → public/images/journal/<slug>/cover.*
```

and removes generated files whose source no longer exists. `public/images/` is **generated** — never edit it; if it looks wrong, delete it and run `npm run dev`.

---

## 6. The architecture diagram (`pipeline`)

The case-study page can draw your system as a row of stages with arrows — declared entirely in the settings. Stages light up in sequence when animations are on.

```yaml
pipeline:
  title: "Research agent with a critic loop"   # optional caption
  stages:                                      # 2 to 10 stages, left to right
    - { id: "docs", label: "Documents", detail: "PDF / DOCX", kind: "io" }
    - { id: "embed", label: "Chunk + embed", detail: "2,067 chunks", kind: "data" }
    - { id: "plan", label: "Planner", kind: "model" }
    - { id: "critic", label: "Critic", detail: "validates citations", kind: "gate" }
  edges:                                       # optional; only "loop" edges are drawn
    - { from: "critic", to: "plan", label: "re-plan", kind: "loop" }
```

* `id` is a short internal name; `edges` refer to it.
* `kind` sets the colour: `model` (an LLM), `tool` (a tool or integration), `human` (a human approval step), `data` (a store or dataset), `gate` (a validation / gate), `io` (input or output). Leave it out and the stage is treated as `tool`.
* `detail` is a small line under the label — optional.
* An **edge** with `kind: "loop"` is drawn as a dashed arrow going *back* to an earlier stage, with its label — use it for critic loops, retries and human review. A stage cannot loop to itself; forward flow is implied by the order of stages and is not drawn.
* The diagram scrolls horizontally on phones.

---

## 7. Writing the story: Markdown rules and components

The part under the second `---` is written in **Markdown**, extended with **MDX** (which lets you use a few ready-made components). The essentials:

```markdown
## Heading (becomes a section; the table of contents is built from ## and ###)
### Sub-heading

A paragraph. *italic*, **bold**, `inline code`.

- a bullet
- another bullet

1. a numbered item

> A quoted line.

| Column | Value |
| --- | --- |
| Pass rate | 5 / 6 |

[Link text](https://example.com)

​```python title="app/agents/critic.py"
def critic(claim, evidence):
    return claim in evidence
​```
```

Code blocks: put the language after the three backticks. Highlighted languages: `python`, `tsx`/`ts`/`jsx`, `javascript`/`js`, `bash`/`sh`, `json`, `yaml`/`yml`, `sql`, `powershell`/`ps1`. Any other word leaves the code plain (still readable). Adding `title="path/to/file.py"` prints the path as a label above the block — readers love knowing where the code lives.

**Components you can use anywhere:**

```markdown
<Callout type="note" title="Optional title">A highlighted note.</Callout>
<Callout type="warn">A warning or a caveat.</Callout>
<Callout type="tip">Something useful.</Callout>

<Figure src="/images/projects/my-new-system/gallery/overview.webp" alt="Architecture overview" caption="Optional caption" />

<KeyPoints title="The short version">

<ul>
<li>First thing a reader should know.</li>
<li>Second thing.</li>
</ul>

</KeyPoints>
```

* `<Figure>` pictures can be **enlarged by the reader** (click the picture).
* `<KeyPoints>` is the "read this first" box used at the top of the journal notes. Keep the blank lines around the list exactly as shown.
* Two ready-made **interactive figures** exist for journal notes about grounding and agent security: `<CitationLadder />` (the four questions behind a citation) and `<RuleOfTwo />` (the Agents Rule of Two checker). They need no settings.

**Four rules that prevent 95 % of mistakes:**

1. **Comments look like this:** `{/* a comment */}` on its own line. HTML comments (`<!-- ... -->`) are **not allowed** in `.mdx` files — the page fails to build and the error says so.
2. **A bare `<` or `{` in normal text confuses the parser.** Write `&lt;` for `<` and `&#123;` for `{`, or put the text in backticks: `` `<slug>` ``.
3. **Every component must be closed**: `<Callout>…</Callout>` or ends with ` />` like `<Figure … />`.
4. **Quotation marks:** double quotes `"` inside a setting's value need escaping (`\"`). Avoid it by using single quotes in prose.

---

## 8. Adding a journal article — step by step

**Step 1 — start the wizard.**

```powershell
npm run new:article
```

(or double-click **`ADD-NEW-JOURNAL-ARTICLE.bat`**). Questions: title, web address, one-sentence core idea (max 300 characters), tags. It creates `content/journal/<web-address>/article.mdx` as a draft with a suggested structure: *the claim → the setup → what happened → the lesson*.

**Step 2 — settings.**

```yaml
title: "The critic is the most important component"   # REQUIRED
summary: >-
  One or two sentences stating the core idea (max 300 characters).  # REQUIRED
date: "2026-12-23"                                     # REQUIRED — YYYY-MM-DD, shown as "Dec 23, 2026"
tags: ["LLM Systems"]                                  # REQUIRED — at least one
# readingTime: 5                                       # optional — minutes; leave out and it is computed
# seoTitle: "A citation is not proof: checking AI answers"   # optional — the title Google shows (max 95 characters; the site name is added); leave out and the title is used
draft: true                                           # true = only you see it in `npm run dev`
```

* Articles are listed newest-first by `date`. A future date is flagged by `npm run check` (unless it is a draft). Draft articles never appear in any list; preview them at their direct address (`/journal/<slug>`) in the dev preview.
* `readingTime` overrides the automatic estimate (225 words per minute).

**Step 3 — write it.** Section 7 rules apply. Every article gets a table of contents (from `##` and `###`), a reading-progress bar, a copy-link button and a share button, and previous/next links. Pictures inside the article can be enlarged by the reader. Articles also appear in the RSS feed (`/feed.xml`) and the home page's journal preview shows the two newest.

**Step 4 — publish.** `draft: false` → `npm run check` → `npm run build`.

---

## 9. Changing order, visibility, and removing content

* **Home page order** of featured projects: `order: 1, 2, 3…` (lower = earlier). Ties are broken by `year`, newest first.
* **`/work` ordering**: flagship projects first (featured ones before others, then `order`, then `year`), then experiments.
* **Hide something without deleting it**: set `draft: true`. It disappears from the production site, sitemap and RSS but stays in the folder.
* **Move a project to "More experiments"**: `tier: "experiment"`.
* **Delete a project or article**: delete its folder (`content/projects/<slug>/`). Its generated pictures are removed on the next sync. *Delete with care — there is no undo outside git.*
* **Rename a project**: change the folder name (the web address) — links to the old address will break, so avoid renaming after publishing.

---

## 10. Editing your personal information and résumé

* **`content/resume.mdx`** — the **whole résumé** in one text file: name, headline, summary, location, email, phone, links, skills groups, the four projects with their bullets, and education. Edit it exactly like an article: open it, change the text, save. `npm run check` validates it and explains any problem in plain English. The résumé page and the "Download PDF" button both render from this file.
* **`lib/profile.ts`** — the whole About page text (background, the four projects as shown there, the approach, what you are working toward), the home-page teaser paragraph, the four engineering principles (`principles`, also used on the résumé page) and the "Where I can contribute" cards (`contribute`).
* **`lib/capabilities.ts`** — the Capabilities page: the eight capability areas with their bullets and `appliedIn` project names (linked automatically), the toolkit groups, the five principles and the "Where I apply them" list.
* **`lib/site.ts`** — name, role, specialization, the home-page headline, intro paragraph, eyebrow line, specialization labels, the availability line, the four headline numbers (`heroStats`, each with a short `note` and a `href`), the social links and the email.

Rules of thumb: keep quotes balanced, keep commas between list items, and do not delete a line — replace its text.

### Regenerating the résumé PDF

The **Download PDF** button on `/resume` serves `public/resume/bekalu-tamene-resume.pdf`. After editing `content/resume.mdx`:

1. Run `npm run dev` and open **http://localhost:3000/resume**.
2. Press `Ctrl+P` (Chrome or Edge). Choose **Save as PDF**. Paper size **A4**, **Background graphics ON**, **Headers and footers OFF**.
3. Save the file as `bekalu-tamene-resume.pdf` into `public/resume/` (overwrite the old one).

The page is already styled for print: a light palette, no navigation, clickable links. Aim for one or two pages.

---

## 11. Checking and publishing

**`npm run check`** (or **`CHECK-MY-SITE.bat`**) does, in order:

1. copies pictures from `content/` into `public/images/`;
2. validates **every** content file against the rules in section 4 and 8, plus: no `[placeholder]` text left in published files, no future dates, no duplicate URLs, picture paths that exist, diagram stages that match their edges;
3. runs the TypeScript type-check and ESLint on the site's code.

The last line is either `OK — n project(s), m article(s), no issues.` or a numbered list of problems, each with the **file**, the **Problem** and the **Fix**. Lines starting with `i` are information only.

**`npm run build`** (or **`BUILD-SITE.bat`**) makes the final, optimised version in `.next/`. A broken content file stops the build *before* anything is published, and the message says which file.

**Publishing.** The site is static — any Node host works. On Vercel: push the project to GitHub, import the repository on Vercel, keep the defaults, deploy. Every push redeploys automatically. Set the environment variable `NEXT_PUBLIC_SITE_URL` (Vercel → Settings → Environment Variables) to your final address — it is used for the sitemap, RSS feed and structured data (see `.env.example`); on Vercel it is found automatically when you leave it out. To prove to Google you own the site, copy the verification file Search Console gives you (`google….html`) into the `public/` folder and deploy: it is served at `https://your-site/google….html`.

**Before every publish:** `npm run check` prints OK, `npm run build` finishes, and you looked at the changed pages in `npm run dev`.

---

## 12. Troubleshooting: every message and what to do

### My new project does not appear

| Check | Where |
| --- | --- |
| Is `draft` still `true`? (drafts are hidden in production, visible in `npm run dev`) | last line of the settings |
| Is the file named exactly `project.mdx` (or `article.mdx`) and inside `content/projects/<slug>/` (or `content/journal/<slug>/`)? | folder |
| Is the folder name lowercase-with-hyphens? | folder name |
| Did `npm run dev` restart after adding the folder? | stop it with `Ctrl+C`, run again |
| Does `npm run check` complain? | fix what it lists |

### What the messages mean

| Message (short form) | Meaning | Fix |
| --- | --- | --- |
| `the setting "status": Invalid option: expected one of …` | A value is not in the allowed list | Use one of the listed values (`live`, `active`, `completed`, `archived`) |
| `… must be a full URL starting with https://` | A link is missing `https://` | Write the full URL |
| `… must be a date written as YYYY-MM-DD` | `date` is malformed | e.g. `2026-12-29` |
| `the settings block: Unrecognized key: "pipelien" — remove it or fix the spelling` | A setting name is not recognised (typo) | Compare with section 4 / 8 spelling |
| `the setting "summary": … too_big` | A summary is longer than 300 characters | Shorten it |
| `The date … is in the future` | Article dated later than today | Use today's or an earlier date |
| `Text in [square brackets] is still a placeholder` | Published text still has a `[placeholder]` | Replace it, or keep `draft: true` |
| `A setting still contains [placeholder] text` | Same, in the settings | Replace it |
| `The live link is also used by content/projects/…` | Two projects link to the same repo or demo | Keep one, or correct the link |
| `The picture "…" was not found` | A `<Figure>` or gallery path has no file in `content/` | Put the file in the folder (or `gallery/`) or fix the path |
| `The demo src "…" was not found` | The `demo.src` or `demo.poster` path has no file | Put the file in `public/videos/` or fix the path |
| `The picture "…" does not exist in public/images` | The file is elsewhere | Move it into the project's folder |
| `HTML comments (<!-- … -->) are not allowed in .mdx files — the build fails with a parser error.` | HTML comment used | Replace with `{/* … */}` on its own line |
| `Could not render content/… .mdx` (in the dev server or terminal) | The Markdown could not be parsed | The message names the position: usually an HTML comment, an unclosed tag, or a bare `<`/`{` (section 7) |
| `pipeline edge a → zz: there is no stage with id "zz".` | An edge's `from`/`to` does not match a stage `id` | Fix the id, or remove the edge |
| `A content file has a problem (nothing is published until it is fixed)` | The runtime guard — same rules, seen by `npm run dev`/`build` | Run `npm run validate:content` for the plain-English list |

### Other common situations

* **Port 3000 is busy** → `npm run dev -- -p 3001` and open http://localhost:3001.
* **`npm: command not found` / `next is not recognized`** → Node.js missing or `npm install` not run. Install Node, then `npm install`.
* **Pictures look stale or wrong** → delete the `public/images/` folder and run `npm run dev` (it is regenerated).
* **The page shows a dark/light theme I didn't pick** → the site remembers your last choice; use the toggle in the header.
* **Share preview on WhatsApp/X/LinkedIn has no picture for a new project** → the site falls back to the default card. For a custom card run `npm run og` (see README → "Share cards").
* **Changing numbers on the home page** → `heroStats` in `lib/site.ts`.

---

## 13. Reference: complete examples

### Minimal project (valid as-is)

```yaml
---
title: "My New System"
summary: >-
  One or two sentences: what it does and why it is interesting.
status: "active"
role: "Architect & Lead Engineer"
timeline: "2026"
year: 2026
tags: ["Intelligent Systems"]
stack: []
metrics: []
tier: "flagship"
featured: false
order: 99
draft: true
---

## Problem and context

Who has the problem, how they solve it today, and why that is not good enough.
```

### Minimal article (valid as-is)

```yaml
---
title: "What I learned building X"
summary: >-
  One or two sentences stating the core idea of the article.
date: "2026-12-29"
tags: ["Engineering Practice"]
draft: true
---

Open with the claim in one or two sentences.
```

### The four existing projects as models

`content/projects/atlas`, `opsmesh`, `marketpulse-ai`, `uat-prep-pro` are complete examples (metrics, diagram, gallery, links). Set `tier: "experiment"` for a smaller build (it then appears in the compact "More experiments" list on `/work`). Copy the structure you need from them.
