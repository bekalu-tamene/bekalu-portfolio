# PHASE 2 MASTER CLASS
## The Content Engine and Publishing System -- explained from zero

> **How to use this master class.** Read it with the project open in your
> editor. Every code snippet you see below is copied from the *real* files
> now in your project -- nothing is hypothetical. When a section says "open
> X", open X. Reading passively will not build the mental model; watching
> the real files match the explanation will.
>
> Prerequisite: the Phase 1 document (PHASE-01-LEARNING.md), especially
> the App Router section. Everything Phase 2 builds stands on that.

---

# PART 1 -- THE BIG PICTURE (read this first, everything else follows)

## 1.1 What problem does Phase 2 solve?

Phase 1 gave you a beautiful, empty shell: a home page that said "this
site is being engineered one phase at a time." Phase 2 gives the site
what every real portfolio actually runs on: **a way to write content in
simple files and have it become website pages automatically.**

Concretely, after Phase 2, publishing a new article or a new project
page means exactly this:

1. Create a text file.
2. Write.
3. Flip `draft: false`.

No database. No admin panel. No login. No deployment step. The file IS
the content. This approach is called **file-based content**, and it is
how a large share of professional blogs and documentation sites work
(including many you read daily).

## 1.2 The assembly line (memorize this diagram)

Every piece of Phase 2 exists to run this line:

```
   YOU WRITE                 THE ENGINE (runs at build time)        THE VISITOR SEES
   ----------                ----------------------------------     -----------------
  content/journal/     -->   gray-matter  : splits frontmatter  -->  /journal/some-slug
  some-slug/                 zod         : validates it              (a finished,
  article.mdx               @mdx-js/mdx  : compiles the body          static HTML page)
  (a text file)             (remark-gfm, rehype-slug)
```

Three stations on the line, three jobs:

| Station | Package | Job in one sentence |
|---|---|---|
| Splitter | `gray-matter` | Separates the settings block from the writing |
| Validator | `zod` | Checks the settings block is complete and correct |
| Compiler | `@mdx-js/mdx` (+ two plugins) | Turns the writing into a real web page |

If any station finds a problem, the **build stops** and tells you the
file name and exactly what is wrong. Nothing broken ever reaches the
visitor. That is the core quality promise of this phase.

## 1.3 The cast of characters (the whole system in 6 files)

Open each of these in your editor right now. Skim them. Do not try to
understand every line yet -- just see the shapes. We take them apart in
Parts 2-5.

| File | Size | One-line role |
|---|---|---|
| `lib/content/schemas.ts` | ~50 lines | Defines what "valid" content IS (the rulebook) |
| `lib/content/mdx.ts` | ~30 lines | Turns MDX text into a React page body |
| `lib/content/registry.ts` | ~130 lines | Reads the content folder; the ONLY thing that touches files |
| `app/work/page.tsx` | the /work list | Lists all projects |
| `app/work/[slug]/page.tsx` | one project | Renders one project page |
| `app/journal/...` | same pair | The two article pages |
| `scripts/new-*.mjs` | ~70 lines each | Create new content files for you |

Notice what is NOT in the list: no config you must maintain, no
database, no build-file editing. Adding content never touches code.

---

# PART 2 -- THE FIRST STATION: how a content file is built

## 2.1 Open a real content file

Open `content/projects/atlas/project.mdx` in your editor. It has two
clearly different regions, and this two-region layout is the entire
trick of file-based content:

```markdown
---                          <-- START of the settings block
title: "Atlas: Autonomous Research Agent"
summary: >-
  A multi-agent system that plans, searches, reads...
status: "active"
tags: ["Agentic AI", "LLM Systems", "Python"]
featured: true
---                          <-- END of the settings block

## What it does             <-- from here on, it is just writing
                             <-- (Markdown you already know)
Atlas is an autonomous research agent...
```

- The top block between the two `---` lines is called **frontmatter**.
  It is machine-read settings: the title, tags, dates, status.
- Everything after it is the **body**: your actual writing.

**Analogy: an envelope and a letter.** Frontmatter is the envelope
(address, stamp, priority marking); the body is the letter inside. The
postal system (our engine) reads the envelope to decide where and how
to deliver, then delivers the letter's content.

## 2.2 What frontmatter is made of

The frontmatter block is written in **YAML**, a "settings language"
designed to be readable by humans. The four things you need:

1. `key: value` -- one setting per line (`title: "..."`).
2. Lists: `["a", "b"]` or one per line starting with `-`.
3. `>-` (a "folded block") lets a long sentence wrap over several lines
   but arrive as one line to the program. Used for `summary`.
4. `true` / `false` are actual booleans, not text.

Every key allowed, and what type it must be, is in the rulebook:
`lib/content/schemas.ts`. There is no hidden convention to memorize.

## 2.3 What the body is written in: MDX

The body is **MDX = Markdown + the ability to use components**. In
Phase 2 you write pure Markdown (headings, bold, lists, links, code
blocks, tables). The "X" (component support) becomes important in
Phase 3 when reusable UI components exist. We install the MDX
capability now so the pipeline is future-proof, but you do not need
any of it yet -- write Markdown exactly as you always have.

---

# PART 3 -- THE SECOND STATION: validation (Zod, the rulebook)

## 3.1 Why validate at all?

Imagine you write `tag:` instead of `tags:` in frontmatter. Without
validation, the site either crashes with a cryptic stack trace, or
worse, silently renders a page with a missing tag list. Neither is
acceptable. With the rulebook, the build stops and says:

```
Content validation failed:
  - atlas/project.mdx: status: Invalid option: expected one of "completed"|"active"|"planned"
Fix the frontmatter of "atlas/project.mdx" and rebuild.
```

File, field, what it expected. That error message style is not luck --
it is a designed feature. (This exact error was *actually produced*
during Phase 2 testing, by deliberately corrupting a file; see the
Verification Report.)

## 3.2 Reading the rulebook (open `lib/content/schemas.ts`)

A schema is a picture of valid data, written as code. Read it slowly:

```ts
export const projectSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),
  status: z.enum(["completed", "active", "planned"]),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(99),
  draft: z.boolean().default(false),
});
```

Translation, line by line:

- `z.strictObject({...})` -- "this object has EXACTLY these keys."
  `strict` means an unknown key (a typo like `tag:`) is an ERROR, not
  silently ignored. Typos get caught; that is the point.
- `title: z.string().min(1)` -- title is text and must not be empty.
- `status: z.enum([...])` -- must be one of these three exact words.
  Now "completed / active / planned" is enforced everywhere forever.
- `tags: z.array(...).min(1)` -- a list of strings; at least one tag.
- `.default(false)` -- if you omit the key, you get `false` anyway.
  This is why a minimal project file can be short: everything with a
  default can be left out.

The journal schema is the same idea with date/readingTime. Reading a
schema is now a skill you have.

## 3.3 The superpower: TypeScript knows too

One line does double duty:

```ts
export type ProjectFrontmatter = z.infer<typeof projectSchema>;
```

`z.infer` means: "TypeScript, read the rulebook and derive the type
from it." Change the schema, and the TypeScript type updates
automatically. One source of truth. When `app/work/page.tsx` writes
`project.title`, TypeScript already knows `title` is a string and
`featured` is a boolean -- because the rulebook said so. This is the
"schema-first" pattern, and you will meet it in every serious codebase
(APIs, config, forms) for the rest of your career.

---

# PART 4 -- THE THIRD STATION: the MDX pipeline

## 4.1 What "compiling content" actually means

Your browser cannot render Markdown, and React cannot consume a
`.mdx` file from disk. The body must become React elements (the things
React renders as HTML). That transformation is the MDX compiler's job,
and it happens at BUILD time -- `npm run build` -- not when a visitor
arrives. Visitors receive finished HTML.

## 4.2 The pipeline, stage by stage (open `lib/content/mdx.ts`)

```ts
const { default: MDXBody } = await evaluate(source, {
  ...jsxRuntime,
  remarkPlugins: [remarkGfm],
  rehypePlugins: [rehypeSlug],
});
```

Walk the MDX body through, conceptually:

1. **remark-gfm** (GitHub-Flavored Markdown) -- upgrades the Markdown
   flavor to the one GitHub uses: tables, strikethrough, task lists,
   autolinks. You get tables like:

   | Year | System |
   |---|---|
   | 2026 | Atlas |

   ...for free, because of this one plugin.

2. **rehype-slug** -- adds `id` attributes to every heading, so
   `## What it does` becomes linkable as
   `/work/atlas#what-it-does`. Ever clicked a heading link in
   documentation to jump to a section? That is this plugin.

3. **evaluate + jsxRuntime** -- the compile step itself. `evaluate()`
   takes the text and returns a *component* (`MDXBody`). The
   `jsxRuntime` we hand it is React 19's own factory for creating
   elements; this is how MDX text becomes React components without
   any extra library.

One piece of vocabulary: **remark** plugins work on the Markdown
level; **rehype** plugins work on the HTML level. You will see the
terms in every MDX project; now they have referents.

## 4.3 Why evaluate() and not some bigger framework?

There are heavier ways to do this (`next-mdx-remote`, custom webpack
loaders for `.mdx` files). The chosen approach compiles content inside
ordinary server components, at build time, with **zero extra
dependencies** beyond the MDX library itself. Fewer dependencies =
fewer future breakages; and since it runs at build time in a server
component, the compiled pages cost the visitor **zero JavaScript**.
That deliberate minimalism was verified feasible before committing to
it (see Verification Report, "feasibility probes").

---

# PART 5 -- THE REGISTRY: one door to the content

## 5.1 The rule of one door

`lib/content/registry.ts` is the ONLY module in the whole project that
touches the content files on disk. Pages ask the registry for data;
pages never read files themselves. Why this matters:

- If content later moves (a database, a Git-based CMS, another folder
  structure), only the registry changes. Pages do not know or care.
- Validation and rendering happen in exactly one place, so they cannot
  be forgotten or duplicated.

## 5.2 Reading the registry (open it, walk this flow)

The flow when you run `next build`:

1. `readKind("projects")` lists every folder inside `content/projects/`.
2. For each: `matter(raw)` (the gray-matter splitter) separates
   frontmatter from body.
3. `schema.safeParse(parsed.data)` -- the rulebook checks the envelope.
   Fail => throw `ContentError` with the precise message you saw in
   section 3.1.
4. `renderMdx(item.body)` -- the body becomes a React element (Part 4).
5. Results are sorted: projects by `featured` then `order`; articles
   by date, newest first.

Two more design points worth noticing:

- **`import "server-only"`** at the top of the registry. This is a
  zero-argument import whose entire job is to make the build FAIL if
  anyone ever imports this module from a client component. File reading
  belongs on the server; this line enforces that boundary forever.
- **Draft logic**:

  ```ts
  const isDev = process.env.NODE_ENV === "development";
  ...
  .filter((p) => isDev || !p.draft)
  ```

  Read it aloud: "in dev, everything shows; otherwise, only
  non-drafts." So `draft: true` means "visible to me, invisible to the
  world." That is your private writing room.

## 5.3 The registry's public API (the whole surface)

```
getAllProjects()  -> Project[]      getProject(slug)  -> Project | null
getAllArticles() -> Article[]       getArticle(slug) -> Article | null
```

Four functions. Every page uses only these. This small surface is
what makes the system feel simple despite doing real work.

---

# PART 6 -- THE ROUTES: where pages meet data

## 6.1 The two list pages (open `app/work/page.tsx`)

The page function is `async` -- it can simply `await getAllProjects()`.
Then it maps the array to cards. Notice the classes: `bg-surface`,
`text-ice`, `border-line`, `rounded-card`, `duration-fast` -- every
styling decision reads a Phase 1 design token. The list page is
vanilla React + the registry. The journal twin is the same pattern.

## 6.2 The two dynamic pages (open `app/work/[slug]/page.tsx`)

`[slug]` (square brackets) is not a literal folder name -- it is a
PARAMETER slot. The three exported functions of a dynamic page:

1. **`generateStaticParams()`** -- returns the slug list at build time;
   Next builds `/work/atlas`, `/work/cogsworth`, `/work/relay` as
   three finished HTML files (look for the `SSG` marker in build
   output). Nothing is computed when a visitor clicks.
2. **`generateMetadata({ params })`** -- per-page `<title>` and
   description from the content's own frontmatter (each article page
   title ends with "-- Bekalu Tamene" via the Phase 1 template).
3. **The page component** -- fetches one item, calls `notFound()` if
   the slug does not exist (the visitor gets the 404 page; we verified
   `/work/does-not-exist` returns 404), then renders.

In this App Router version, `params` arrives as a **Promise** -- hence
`const { slug } = await params;`. You will see this pattern in every
current Next.js codebase; older tutorials show the non-Promise form.

## 6.3 Where the body lands: `.mdx-body`

The compiled body renders into `<div class="mdx-body">`, and
`app/globals.css` contains a full typography suite scoped to exactly
that class: headings sized, links styled with the blue accent, code
chips, tables bordered, blockquotes with a gold bar, generous reading
rhythm. **Why CSS instead of a component library?** Because content
typography is a *design-system* concern -- it belongs with the tokens,
and it costs zero JavaScript. A writer just writes Markdown; the site
makes it beautiful within its established visual identity.

---

# PART 7 -- THE SCAFFOLDERS: never hand-create structure again

## 7.1 What they do

```powershell
npm run new:project -- my-system "My System"
npm run new:article -- some-insight "Some Insight"
```

Each creates the folder, a valid frontmatter skeleton (today's date
pre-filled, `draft: true` so it is safe from the start), and a body
outline (What it does / How it works / What I learned). Both REFUSE to
overwrite an existing file -- run one twice and it says no.

## 7.2 Read one (open `scripts/new-article.mjs`)

A plain Node script, ~70 lines: read `process.argv`, validate the slug
format (`/^[a-z0-9]+(?:-[a-z0-9]+)*$/` -- lowercase words joined by
single hyphens, which keeps URLs clean), `fs.mkdirSync` +
`fs.writeFileSync` the template, print next steps. The `--` in the
npm command means "pass the rest to my script" (npm would otherwise
try to interpret the arguments itself).

## 7.3 Your publishing workflow, end to end

```
npm run new:article -- my-topic "My Topic"
   -> edit the file (summary, tags; write the body)
   -> npm run dev  (localhost:3000/journal/my-topic -- visible, draft)
   -> flip draft: false
   -> git add -A; git commit -m "journal: my-topic"
   -> (Phase 7) push -- that's "going live"
```

That is the entire publishing system. Guarded by the rulebook at build
time, styled by the tokens, served as static HTML.

---

# PART 8 -- HOW TO THINK ABOUT WHAT YOU BUILT (the transferable models)

Model 1: **Content as data.** Files + a schema + one reader module. The
same architecture drives docs sites, blogs, and marketing pages
everywhere. You now know the whole pipeline from text file to rendered
page.

Model 2: **Validate at the boundary.** Data enters your system at
exactly one place (the registry) and is validated at the door. This
pattern (validate at the edge, trust inside) is what senior engineers
mean by "parse, don't validate."

Model 3: **Build time vs. run time.** Deciding WHEN work happens is an
architecture decision: everything here happens at build time, so the
runtime is static HTML -- fast, cheap, safe. The trade-off is content
changes need a rebuild. When you hear "SSG" vs "SSR" vs "ISR", you
already understand the underlying question.

Model 4: **One source of truth, twice-derived.** The schema defines the
data AND (via `z.infer`) the TypeScript types. Maintenance halves;
drift becomes impossible.

---

# PART 9 -- HANDS-ON LAB (do these; 20 minutes; all reversible)

Work in your project. Nothing here breaks anything permanently -- the
worst case is a build error with a message, which is itself the lesson.

**Lab 1 -- Publish something.**
`npm run new:project -- lab-one "Lab One"` ... open the file, change
`summary`, set `draft: false`, run `npm run build`, and see your page
listed in the build output's route list. Then delete the folder and
rebuild; it disappears. You just published and unpublished a page.

**Lab 2 -- Meet the rulebook.** In `content/journal/seasonal-baselines/article.mdx`,
change `date: "2026-09-21"` to `date: "September 21"` and run
`npm run build`. Read the error (it names the field and the expected
shape). Fix it back. That message is Zod talking to you through the
registry.

**Lab 3 -- Watch strictness.** Add `author: "Me"` to the frontmatter.
Build fails: `strictObject` rejects unknown keys (catching exactly the
kind of typo it exists for). Remove it.

**Lab 4 -- Slug discipline.** `npm run new:article -- "Bad Slug"`
(with a space) -- the scaffolder refuses and explains the slug rule.

**Lab 5 -- The draft room.** Create a new article, leave `draft: true`,
run `npm run dev` -- you see it at its URL. Run `npm run build` and
search the build output: it is absent. Private until you say otherwise.

---

# PART 10 -- MASTERY CHECKPOINT

Answer in your own words before opening Phase 3. (Answers below -- try
first; the struggle IS the learning.)

1. A content file's frontmatter is the ___ and the body is the ___.
   Which station reads which part?
2. Why does `z.strictObject` (not plain `z.object`) catch more real
   mistakes? Give a concrete typo it catches.
3. Your build fails with `status: Invalid option: expected one of
   "completed"|"active"|"planned"`. Which file, which line, and what do
   you fix?
4. A visitor loads `/work/relay`. How much JavaScript does the *content*
   of that page cost them, and why?
5. You change `tags` to `tag` in a project's frontmatter and forget.
   What happens at build time, and what would have happened without
   validation?
6. Where in your own words does `draft: true` content appear, and
   where is it guaranteed absent?
7. What is the ONE module allowed to read `content/` from disk, and
   what import at its top enforces the server boundary?

<details><summary>Answers</summary>

1. Envelope and letter. gray-matter splits them; the schema validates
   the envelope; the MDX compiler renders the letter.
2. `strict` makes unknown keys errors. `tag:` (for `tags:`) or
   `auther:` would be silently ignored by plain `z.object`; strict
   fails the build naming the exact unknown key.
3. The named file's frontmatter; the `status:` line; set it to one of
   the three enum words.
4. Zero. The body was compiled to HTML at build time (SSG via
   `generateStaticParams`); only the page shell's minimal JS ships.
5. Build fails listing the unknown key and file. Without validation:
   a page silently renders with an empty/missing tag list -- a broken
   page shipped without notice.
6. Visible in `npm run dev` (preview room); absent from `npm run
   build` output and production.
7. `lib/content/registry.ts`; `import "server-only"`.

</details>

---

# APPENDIX -- DEPENDENCIES ADDED THIS PHASE (and why exactly these)

| Package | Version | Why it exists in this project |
|---|---|---|
| `@mdx-js/mdx` | 3.1.1 | The MDX compiler (`evaluate()`) |
| `remark-gfm` | 4.0.1 | Tables/strikethrough/task-lists/autolinks |
| `rehype-slug` | 6.0.0 | Linkable heading anchors |
| `gray-matter` | 4.0.3 | Frontmatter/body splitter (ships its own types) |
| `zod` | 4.6.7 | The rulebook + `z.infer` type derivation |

Each was chosen for one job and verified working together BEFORE the
engine was written (feasibility probes in the Verification Report).
Deliberately NOT added: `next-mdx-remote` (a full framework for what
`evaluate()` already does), `@mdx-js/react` (only needed for the MDX
provider pattern, unused here). Elite systems carry no passengers.
