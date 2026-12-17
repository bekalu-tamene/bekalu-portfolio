# PHASE 3 MASTER CLASS
## The Complete Website and Design System -- explained from zero

> **How to use this master class.** Read it with the project open in your
> editor. Every code snippet below is copied from the *real* files now in
> your project -- nothing is hypothetical. When a section says "open X",
> open X. Reading passively will not build the mental model; watching the
> real files match the explanation will.
>
> Prerequisite: the Phase 1 document (App Router, server/client
> components) and the Phase 2 document (the content engine). Phase 3 is
> the *presentation layer* -- it stands on both.

---

# PART 1 -- THE BIG PICTURE (read this first, everything else follows)

## 1.1 What problem does Phase 3 solve?

After Phase 2 the site could *show content*, but it was a set of bare
routes: no navigation, no footer, no homepage structure, four missing
pages, no "something went wrong" screens, and a generic placeholder
home page. Phase 3 delivers **the complete website**: all 9 routes
the master specification requires, a shared layout system, and a real,
deliberate visual design.

Concretely, after Phase 3:

- Every page has the same header, the same footer, the same page rhythm.
- The homepage reads as a *composed argument* (who, what, evidence,
  approach, proof-of-thinking, invitation) instead of a placeholder.
- The four missing pages exist: Capabilities, About, Résumé, Contact.
- The site states what happens when things go *wrong* (404, error,
  loading) instead of showing the framework's default screens.
- A visitor can reach every piece of content **without any animation,
  3D, or JavaScript beyond the minimum** -- which the specification
  explicitly demands.

## 1.2 The design law of this site (the most important paragraph)

Before any component was written, one decision was made and never
broken, and you should be able to recite it because it governs
everything you will read below:

> **This site builds hierarchy with LINES, not BOXES.**

An engineering portfolio for an AI Engineer should look like an
*engineering document*: a drawing sheet, a title block, a numbered
index. So the visual language is that of a technical drawing:

| Element of the design | Where it comes from |
|---|---|
| Numbered section rules (`01 / SELECTED WORK`) | the index of a drawing set |
| Hairline borders instead of filled cards | drafting-paper sheets |
| The case-study title block | an engineering drawing's title block |
| Mono-font metadata lines (`active / 2026 / Agentic AI`) | part annotations on a drawing |
| Gold reserved for identity, blue reserved for interaction | two inks, two jobs |

And equally important, the NEGATIVE rules -- the things this site
deliberately never does, because they are the visible fingerprints of
generic, machine-assembled websites:

- No gradient backgrounds. No glows on text. No glassmorphism panels.
- No three-equal-cards-in-a-row sections.
- No fade-in-on-scroll animations (motion arrives in Phase 4, *with
  purpose*).
- No emoji. No stock-hero. No centered-graduate-student hero.
- No color inventing itself inside components (only tokens, always).

You will see this law enforced mechanically in Part 9.

## 1.3 The cast of characters (the whole system in 12 files)

Phase 3 adds exactly these files (plus 4 state pages you will meet
later):

| File | One-sentence responsibility |
|---|---|
| `lib/site.ts` | Every global non-content fact: identity, nav list, contact channels |
| `components/layout/site-header.tsx` | The header: brand, desktop nav, zero-JS mobile menu |
| `components/layout/site-footer.tsx` | The footer: identity, index, direct channels |
| `components/ui/page-shell.tsx` | The page scaffold EVERY page renders inside |
| `components/ui/section-header.tsx` | The numbered rule stamping every section |
| `components/ui/tag.tsx` | The mono metadata chip |
| `components/projects/project-row.tsx` | A project as an index row |
| `components/projects/title-block.tsx` | The case-study drawing title block |
| `components/journal/article-row.tsx` | An article as an index row |
| `components/contact/contact-form.tsx` | The one interactive component on the site |
| `app/page.tsx` | The homepage: 8 composed sections |
| 4 pages under `app/` | capabilities, about, resume, contact |

Notice the pattern in the paths: `components/<domain>/<thing>.tsx`.
Layout things live under `layout/`, reusable primitives under `ui/`,
domain-specific composites under `projects/`, `journal/`, `contact/`.
That is the `components/` layer the master specification asked for
(s22), and it mirrors how mature Next.js codebases organize themselves.

## 1.4 One rule that makes the whole site cohere

Every page you build from now on starts like this:

```tsx
<PageShell eyebrow="..." title="..." lede="...">
  {/* page content */}
</PageShell>
```

One component fixes the page width, the top spacing, the eyebrow
(that small gold mono label), the `<h1>`, and the optional lede
sentence -- ONCE, for every page, forever. This is the "Don't Repeat
Yourself" principle applied to *layout*: the page rhythm cannot drift
because it is physically impossible to make it drift. When Phase 5
wants a different lede on the About page, you change a prop, not a
layout.

---

# PART 2 -- THE FOUNDATION: how the shared layout works

## 2.1 The root layout is the site's picture frame

Open `app/layout.tsx`. Three things changed in Phase 3:

```tsx
<body className="flex min-h-screen flex-col">
  <a href="#main" className="sr-only focus:not-sr-only ...">Skip to content</a>
  <SiteHeader />
  <div className="flex-1">{children}</div>
  <SiteFooter />
</body>
```

The frame: header at the top, footer at the bottom, and every page
(`children`) between them. `flex min-h-screen flex-col` + `flex-1` on
the middle is the classic CSS recipe that pins the footer to the
bottom of the screen even on short pages -- a bug every beginner
portfolio has (footer floating mid-screen on the contact page), solved
here once, globally.

The `<a href="#main">` line above the header is a **skip link**: the
first thing a keyboard user tabs to. It is visually hidden
(`sr-only`) until focused, then appears. Screen-reader and keyboard
users press it to jump past the 7-item nav instead of tabbing through
it on every page. One line of code; a whole accessibility requirement
(spec s43) satisfied.

## 2.2 The config file: navigation as data, not markup

Open `lib/site.ts`. The nav is not a list of links written inside the
header component -- it is DATA:

```ts
export const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  // ... 7 items
] as const;
```

The header loops over it; the footer loops over the same array.
Change the nav ONCE (add a route in Phase 4 or 5) and both update.
Identity facts (name, role, tagline, location, availability) live in
the same file, and pages *quote* them: the About page says "I am an
AI Engineer in {site.location}" rather than hardcoding a city that
then disagrees with the footer. One source of truth per fact is not
aesthetic preference; it is how you prevent the site from quietly
lying in one corner about something it states correctly elsewhere.

`as const` is TypeScript's way of saying "this array will never
change shape" -- the compiler then KNOWES the exact tuple of items
and typos like `navItems[7].lbael` become compile errors.

## 2.3 The header, read slowly

Open `components/layout/site-header.tsx`. Two non-obvious decisions
live here.

**Decision 1: it is a server component.** No `use client`, no
`usePathname`, no highlight-of-current-page state. The current-page
highlight is pure CSS (`:hover`, `:focus-visible`) plus what the
template does in Phase 4. Why: a header with no state needs no
JavaScript, ships zero bytes of JS, and works before any script
loads -- which matters because the spec says the site must work when
scripts fail (s10).

**Decision 2: the mobile menu is a native `<details>` element:**

```tsx
<details className="mobile-nav relative md:hidden">
  <summary ...>Menu</summary>
  <nav aria-label="Mobile" ...> ... </nav>
</details>
```

Beginners reach for a React state toggle (`const [open, setOpen]`),
which means: client component, a click handler, an icon swap, an
outside-click-to-close listener, a focus trap, an Escape-key
handler. The native disclosure does open/close, keyboard support and
screen-reader announcement **for free, in 1996-era HTML**, and it
works when JS fails. `hidden md:hidden` on the wrapper hides it on
desktop via the breakpoint (mobile-first Tailwind). Choosing the
platform feature over the framework feature is a senior move you
will re-use in every project of your life.

## 2.4 The footer, read quickly

Open `components/layout/site-footer.tsx`. It is deliberately quiet:
three zones (identity / nav index / direct channels) separated by
hairlines, then a colophon line ("© 2026 ... Rev. 3 / Phase 3").
Two things worth noticing:

- It reads `navItems` from `lib/site.ts` -- the SAME array as the
  header. Two components, one source.
- There is no newsletter form, no social-icon wall, no
  "Proudly built with" strip. The spec warns against agency-style
  sales layouts (s5); the fastest way to look like a template is to
  accumulate footer widgets the site does not need.

---

# PART 3 -- THE PAGE RHYTHM: PageShell and SectionHeader

## 3.1 PageShell: the contract every page signs

Open `components/ui/page-shell.tsx`. It is ~30 lines and does
exactly four things: sets the page container width
(`max-w-(--container-page)` = the 76rem token), the top spacing,
the eyebrow/title/lede opening, and renders `children`. It also
puts `id="main"` on its `<main>` -- which is what the skip link
targets.

Every page component you write from now to Phase 7 is:

```tsx
<PageShell eyebrow="Contact" title="Start a conversation" lede="...">
  ...content...
</PageShell>
```

The prop names are chosen so the mental model is editorial, not
technical: an eyebrow (the small label above a newspaper headline),
the title, the lede (the opening sentence of a news story). This is
what makes the code readable six months later -- you are not
parsing `variant="primary" size="lg"`; you are reading a page.

## 3.2 SectionHeader: the numbered stamp

Open `components/ui/section-header.tsx` and its CSS in
`globals.css` (`.section-rule`). Visually it is:

```
01  SELECTED WORK                                    all projects →
─────────────────────────────────────────────────────────────────
```

A gold two-digit numeral, a mono uppercase label, an optional
right-aligned link, and a hairline under everything. That hairline
is the "line" in the site's design law. Every section on every page
uses it with an ascending number, so a long page reads like a
drawing set's sheet index: 01, 02, 03...

Why this is the identity-carrying component: because it repeats at
the same visual weight everywhere, it becomes the site's signature.
A visitor who sees two pages remembers "that numbered line thing."
Signature repetition + restraint is what separates a designed site
from an assembled one.

## 3.3 The Tag chip

Open `components/ui/tag.tsx`. Six lines: mono text, hairline
border, pill radius, no fill. Tags are *descriptive* (a project's
stack), never *interactive* -- so it is a `<span>`, not a `<button>`.
Deciding what a component IS NOT is half of component design.

---

# PART 4 -- THE INDEX ROW: how listings are designed

## 4.1 The problem with card grids

The default listing design in every generated site: a grid of
equal cards, each with an image, a title, a three-line summary, a
tag row. It says "content management system," not "engineer's
selected work." Worse, it wastes vertical space and forces every
project to be the same size regardless of importance.

## 4.2 The index row, read aloud

Open `components/projects/project-row.tsx`. A row is:

```
01   Atlas: Autonomous Research Agent
     A multi-agent system that plans, searches, reads, and...
     ACTIVE / 2026 / Agentic AI, LLM Systems, Python        →
─────────────────────────────────────────────────────────────
02   Cogsworth: Process Intelligence ...
```

The row carries: a numeral (the row-marker), the title as the link,
the summary, a mono metadata line (status / timeline / tags) where
the separators are gold slashes, an arrow on the right. Look at the
CSS class `.index-row` in globals.css: `:hover` turns the title blue
and the numeral gold. Two ink colors doing two jobs -- exactly the
design law.

The row layout uses `flex items-baseline gap-4`: the numeral aligns
with the TITLE's baseline (not the box top), which is the typographic
detail that makes rows read as a table of contents. On mobile it
stacks to two clean lines with the same hierarchy.

## 4.3 Why the whole row matters, not just the link

The visible link is the accessible name; the row is generous
padding so it is touch-friendly; hover/focus styles are on the row
(`.index-row:hover .row-title`) so the affordance reads as "this
row is the thing you click." Designing the hover on the container
instead of the inline text is a small senior-level touch: bigger
hit perception, calmer feel.

## 4.4 The article twin

Open `components/journal/article-row.tsx` -- same anatomy, journal
metadata (date / reading time / tags). Two components, one pattern:
that is deliberate DRY-with-intent. A shared `<IndexRow>` generic
enough for both would need six optional props and read worse; two
concrete 40-line components read better and evolve independently.
Knowing when NOT to abstract is a design skill, not laziness.

---

# PART 5 -- THE CASE STUDY: the title block and prev/next

## 5.1 The engineering title block

Open `components/projects/title-block.tsx`. On real engineering
drawings, every sheet carries a bordered grid in its corner: drawing
number, scale, material, draftsman, date. Open any project page in
the browser and the same idea greets you at the top:

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ ROLE         │ TIMELINE     │ STATUS       │ STACK        │
│ Architect &  │ 2026         │ active       │ Agentic AI,  │
│ Lead Engineer│              │              │ LLM Systems, │
│              │              │              │ Python       │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

It is a `<dl>` (description list: term + description pairs), which
is the semantically correct element for labeled metadata. The CSS
(`.titleblock` in globals.css) draws one border around the grid and
internal hairlines between cells; on mobile the grid collapses to
one column and the hairlines become horizontal. One component, all
projects, forever: this is the "reusable case-study template" the
master specification demanded (s12) -- no project page hand-rolls
its header, and a 5th project in Phase 5 gets this for free.

## 5.2 Where the data comes from

The cells are built from FRONTMATTER (role, timeline, status, tags)
in `app/work/[slug]/page.tsx`:

```tsx
<TitleBlock cells={[
  { label: "Role", value: project.role },
  { label: "Timeline", value: project.timeline },
  ...
]} />
```

Phase 2 gave you validated frontmatter; Phase 3 renders it into a
designed component. That handshake -- content engine in, designed
presentation out -- is the entire architecture of this portfolio:
phases 2 and 3 snap together exactly as planned.

## 5.3 Prev / next navigation, from the same registry

At the bottom of every project and article page:

```tsx
const all = await getAllProjects();
const i = all.findIndex((p) => p.slug === slug);
const prev = i > 0 ? all[i - 1] : null;
const next = i < all.length - 1 ? all[i + 1] : null;
```

The registry's sort order IS the sequence -- so when you add a
project in Phase 5, every "next" and "previous" pointer on the site
updates itself. This is the recurring payoff of content-driven
pages: derived navigation that is always correct because nobody
maintains it by hand. The first project has no "previous" slot --
the markup renders nothing rather than a fake link, and the grid
cell stays reserved so the "next" card stays right-aligned.

---

# PART 6 -- THE HOMEPAGE: composition, not decoration

## 6.1 The homepage is an argument

The master specification (s9) dictates the homepage sequence:
cinematic hero, identity, selected work, what-I-build, approach,
journal preview, about preview, contact finale, footer. Open
`app/page.tsx` and see it as sections that each carry ONE move in
the argument:

| # | Section | The move it makes |
|---|---|---|
| Hero | blueprint grid + name + role + CTAs | who I am; what to do next |
| 01 | Selected Work (3 featured rows) | evidence, immediately |
| 02 | What I Build (3 columns) | scope, stated as an engineer |
| 03 | Engineering Approach (3 steps) | how I work |
| 04 | Journal preview (2 rows) | proof of thinking |
| 05 | About preview (2 paragraphs) | the human, briefly |
| finale | availability + one CTA | the invitation |

A homepage that follows this order answers, top to bottom, exactly
the five questions the spec says the visitor arrives with -- who,
what, evidence, where next, how to contact. Nothing on the page is
decoration-first: every section either advances the argument or was
cut.

## 6.2 The hero's backdrop: one CSS class, no image

The hero background is not a stock photo or a WebGL canvas: it is
`.blueprint-grid` in globals.css -- two hairline linear-gradients
forming a 5rem drafting-paper grid, masked so it fades before the
text zone:

```css
.blueprint-grid {
  background-image:
    linear-gradient(to right, var(--color-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--color-line) 1px, transparent 1px);
  background-size: 5rem 5rem;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,.55), transparent 85%);
}
```

Cost: zero HTTP requests, zero JS, one class. It sets "this is an
engineering document" before a single word is read. (The 3D
Intelligence Core will REPLACE this in Phase 4 -- the class stays as
the no-WebGL fallback.)

## 6.3 Featured projects come from the engine, not from markup

The homepage does not name a single project:

```tsx
const featured = projects.filter((p) => p.featured).slice(0, 3);
```

`featured: true` is a frontmatter flag from Phase 2. The spec's rule
"do not hardcode individual projects into the homepage" (s15) is
enforced by construction: when Phase 5 adds a real project with
`featured: true`, the homepage updates without touching `app/page.tsx`.

## 6.4 The three-column zones: hairline grids, not cards

"What I Build" and "Approach" use this pattern:

```tsx
<div className="grid gap-px border border-line bg-line md:grid-cols-3">
  {items.map(... => <div className="bg-navy p-6 md:p-8"> ... )}
```

`gap-px` + `bg-line` + solid children = hairline-separated cells
(one shared background shows through 1px gaps). The cells are
surface-colored, flat, and divided BY lines instead of boxed BY
borders -- the same design law at grid scale. No rounded-2xl, no
shadow-lg: those two class names never appear anywhere in the code.

---

# PART 7 -- THE FOUR NEW PAGES

## 7.1 Capabilities: a service manual, not a feature wall

Open `app/capabilities/page.tsx`. The spec's title for the page is
"Intelligent systems and automation capabilities." The design is
three numbered areas (matching the three specializations), each
listing CONCRETE capabilities as slash-prefixed lines -- the same
gold-slash separator the index rows use. Everything in those lists
is a real capability evidenced by a project you can click to --
nothing aspirational. The page IS data (one array of areas), so
Phase 5 rewrites the list, not the layout.

## 7.2 About: the person, with honest scope

Open `app/about/page.tsx`. It quotes `lib/site.ts` for facts, gives
two paragraphs of positioning, three named engineering values
(evidence over claims / guardrails are features / maintainable beats
impressive), a "current focus" strip, and CTAs. Notice what is NOT
there: no timeline of fabricated positions, no "10 years of
experience" counter, no photo placeholder. The spec forbids
fabricated records (s5, s48); the honest version is a values page,
and it happens to be more convincing than a padded CV.

## 7.3 Résumé: structure now, content in Phase 5

Open `app/resume/page.tsx`. Sections: Experience (one real entry:
independent AI engineering, present), Skills (four named groups,
each drawn from what the projects actually use), Download (a note
explaining that the PDF is produced in Phase 5 from verified
history, not placeholder text). The page is the reusable frame;
Phase 5 fills it with verified content and attaches the PDF to
`public/documents/`. Shipping the structure now and the facts later
is the spec-sanctioned pattern: an honest placeholder BEATS a fake
filled page.

## 7.4 Contact: the one interactive page

Open `app/contact/page.tsx` and
`components/contact/contact-form.tsx`. Three decisions to study:

**1. Only the form is a client component.** The page itself is a
server component; `ContactForm` carries `"use client"` and is the
only `"use client"` in the whole phase. The interactivity boundary
is surgical: the aside (direct channels, availability, response
policy) is static HTML with zero JS cost.

**2. The form composes a mail message, honestly.** On submit it
builds a `mailto:` URL with the subject and body, opens the
visitor's own mail client, and shows a status line. No backend, no
API route, no third-party form service, no fake promise. The spec
says no unnecessary backend at launch (s47.14) and demands the
contact mechanism be honest about what it does. Phase 7 (deploy)
can swap the submit handler for a server route or a form provider
WITHOUT touching the fields or the page -- the component surface is
the stable contract.

**3. Validation is native.** `required`, `type="email"`,
`autoComplete="name"` / `"email"`: the browser does the validation
and the autofill, in the user's language, for free. Four fields do
not justify a validation library.

The inputs are `.field-line`: a single bottom hairline that turns
blue on focus. The form LOOKS like a form on a technical document --
which is the point.

---

# PART 8 -- THE STATE PAGES: what failure looks like

## 8.1 Three files, three failure modes

| File | Catches | Trigger to see it |
|---|---|---|
| `app/not-found.tsx` | unknown URLs + `notFound()` calls | visit `/no-such-page` |
| `app/error.tsx` | a rendering exception | throw in any component |
| `app/loading.tsx` | while a server component streams | slow network |

These are Next.js FILE conventions -- put the file at `app/` level
and the framework uses it automatically, no wiring. Each one is
written in the site's own voice ("This page is not on the drawing
board", "Fault in the build") with two escapes (home / browse work)
instead of a dead end, and each renders INSIDE the shared layout,
so navigation still works on the error screen -- the user is never
stranded.

## 8.2 The error page must be a client component

`app/error.tsx` is the one file that REQUIRES `"use client"`: the
`reset` prop it receives is a JavaScript function, and functions
cannot cross the server/client boundary. The page around the error
(the layout with nav and footer) remains server-rendered. This is
the server/client-boundary concept from Phase 1, now met in its
natural habitat: the boundary exists precisely where behavior, not
markup, must run.

## 8.3 The loading skeleton

`app/loading.tsx` renders a quiet structural hint -- eyebrow label,
a title-width hairline, two body-width hairlines -- that mirrors
PageShell's shape, with `aria-busy="true"` and an `sr-only`
announcement. A skeleton that matches the real page's geometry
prevents the "content jumps when it loads" jank; a skeleton that
does not match is worse than a blank screen.

---

# PART 9 -- HOW TO THINK ABOUT WHAT YOU BUILT (the transferable models)

This is the part you will reuse on every future project. Five models:

**Model 1 -- Design law before components.** Decide the ONE sentence
that governs every visual decision ("lines, not boxes"; two inks,
two jobs) BEFORE writing the first component. Every later decision
becomes a lookup against the law instead of a fresh debate. This is
how solo developers get consistency that usually requires a team.

**Model 2 -- The page contract.** `PageShell(eyebrow, title, lede)`
is a CONTRACT between the layout and every page. Any product you
build has one: find it, encode it in one component, and 90% of
"design drift" becomes structurally impossible.

**Model 3 -- Layout as data.** Nav items, identity facts, contact
channels are data in `lib/site.ts`; header and footer are views of
that data. Whenever two components must agree, the fix is always
the same: move the fact up one level into data.

**Model 4 -- Platform before framework.** The mobile menu is
`<details>`, the form validation is native HTML, the focus states
are CSS. Frameworks add capability; they do not remove the
obligation to check whether the platform already solved it. Every
"just add state" instinct should first fight a "can 1996 HTML do
this?" reflex.

**Model 5 -- Failure as designed states.** not-found, error,
loading are not afterthoughts; they are three more pages that
follow the same design law. A site is judged professional at its
edges, not its center. Budget for the edges from day one.

And the anti-template checklist (apply to any site you build):
no gradients-on-everything, no glassmorphism, no three-equal-cards
autopilot, no glow-on-hover, no emoji-as-decoration, no
newsletter-widget-footer, no generic stock hero. Each of those is
fine SOMEWHERE; all of them TOGETHER is the fingerprint. This site
uses none of them anywhere.

---

# PART 10 -- HANDS-ON LAB (do these; ~25 minutes; all reversible)

**Lab 1 -- Feel the page contract (5 min).** Open
`app/capabilities/page.tsx`, change the `lede` prop to any sentence,
`npm run dev`, reload `/capabilities`. One prop changed the page's
entire opening rhythm. Then find `PageShell` usage in every page:
7 pages, 7 usages, zero bespoke headers. That is the point.

**Lab 2 -- Add a nav item (5 min).** In `lib/site.ts` add
`{ href: "/journal", label: "Notes" }` -- wait, it exists; instead
TEMPORARILY add a fake entry `{ href: "/lab", label: "Lab" }`.
Reload: header AND footer show it. `Cmd/Ctrl+Z` to revert. Now
imagine Phase 5 adding a `/resources` route: that is the entire
change.

**Lab 3 -- Break the 404 on purpose (5 min).** Visit
`/work/does-not-exist`. You get the designed 404 INSIDE the normal
layout -- look at the nav, it works. Then open `app/not-found.tsx`
and read how it differs from a page (no metadata export, no
PageShell -- it is a boundary, not a route).

**Lab 4 -- The form's honest path (5 min).** On `/contact`, fill
the three fields and submit: your mail client opens with the
message composed. Read `handleSubmit` in
`components/contact/contact-form.tsx`: `encodeURIComponent`,
subject line, the `sent` state toggle. This is the smallest
complete form loop that exists: state, controlled inputs, submit
handler, feedback.

**Lab 5 -- The design-law audit (5 min).** In the project root:

```powershell
Select-String -Path .\app\*.tsx, .\app\*\*.tsx, .\components\*\*.tsx `
  -Pattern "backdrop-blur|bg-gradient|shadow-lg|rounded-2xl|animate-"
```

Zero hits. Change ONE class somewhere to `rounded-2xl shadow-lg`,
reload, and SEE the template appear on your own page. Revert. That
one experiment teaches more about design restraint than a chapter
of theory.

---

# PART 11 -- MASTERY CHECKPOINT

Answer these in your own words before approving the phase (answers
in your head; the goal is that you CAN answer):

1. Why is the mobile menu a `<details>` element and not a React
   state toggle? Name two things the native element does for free.
2. `PageShell` receives `title`. Why does every page have exactly
   one `<h1>` and why must the shell render it rather than each page?
3. The homepage shows three featured projects without naming any
   project in its own code. Where do the three come from, and which
   frontmatter flag selects a project for the homepage?
4. Why is `app/error.tsx` a client component while everything else
   in this phase is a server component? What specifically crosses
   the boundary that markup cannot?
5. What does "two inks, two jobs" mean in this design? Name one
   element where gold is used and one where blue is used.
6. The contact form composes a `mailto:` link instead of calling an
   API. What does that choice keep OUT of the project, and what
   Phase 7 option does it leave OPEN?
7. A new project appears in Phase 5. List THREE places that update
   themselves without you editing them (homepage, listing, prev/next).
8. In `lib/site.ts`, what does `as const` give you that a plain
   array does not?

Practical mini-task (10 min): add a fourth cell to the case-study
`TitleBlock` -- `Label: "Discipline"`, value from a new optional
frontmatter field `discipline` -- WITHOUT touching the TitleBlock
component's markup (hint: the cells array in
`app/work/[slug]/page.tsx` is data; conditional inclusion with
`...(project.discipline ? [{...}] : [])`). If you can do this, you
have understood props-as-data, optional template sections, and why
the spec's "sections must be optional and rendered only when their
content exists" (s12) is easy in this architecture.

---

# APPENDIX -- WHAT PHASE 3 DID NOT ADD (and why)

| Tempting dependency | Why not added |
|---|---|
| `framer-motion` / GSAP | Motion is Phase 4, with purpose, after the static site is complete. Adding it now would tempt decoration-first design. |
| An icon library | The site uses typographic markers (→, ↗, /) instead of icons; an icon set invites icon walls. Phase 4 adds exactly the icons the 3D UI needs. |
| A form library (`react-hook-form`) | Three fields with native validation; a library would be dependency without a problem to solve. |
| A CSS-in-JS system | Tailwind v4 + a small semantic CSS layer (globals.css) covers the design law; tokens already bind everything. |
| `next/font` changes | Nothing to change: Phase 1's three fonts carry the design. |

Zero new npm dependencies in Phase 3. The presentation layer was
built with components, tokens, and the platform. When you feel the
urge to add a dependency, re-read this table first.
