# PLACEHOLDERS — Your Replacement Guide (Phase 5+6)

Every `[ bracketed ]` value on the site is a placeholder you own.
Replace them at your own pace; nothing else needs to change. After
replacing, run `npm run validate:content` — it fails if a live page
still carries brackets.

## 1. lib/site.ts — the global facts (2 placeholders)

```ts
location: "[Your City, Country]",
availability: "[Your availability line -- e.g. Open to freelance and engineering roles]",
```

- `location` appears in the hero line, About, and footer identity.
- `availability` appears on the homepage contact finale and About.
- `contactChannels`: the third entry is a LinkedIn placeholder — replace
  `value` and `href`, or delete the entry. Footer/About/Contact all
  read from this one list, so one edit updates the whole site.

## 2. app/about/page.tsx — 1 placeholder block

The `[About placeholder]` paragraph — your professional narrative:
how you came to AI engineering, what pulls you, how you work. Replace
or delete the whole `<p>` block.

## 3. app/resume/page.tsx — 2 placeholder blocks

- `[Experience placeholder]` — earlier roles. Copy the `<li>` above it
  once per role (title, employer, dates, one honest paragraph).
- `[Education placeholder]` — degree entries, or delete the section.

## 4. Verified facts you should re-check (marked in case studies)

The case studies intentionally do NOT quote: MarketPulse test counts,
OpsMesh state/evaluation counts, UAT Prep Pro question-bank size. When
you verify them from the repos, add one sentence in that project's
`project.mdx` "Status" section. ATLAS already states its verified
evaluation honestly (5 of 6).

## 5. The pre-deploy checklist (Phase 7 preview)

1. All placeholders replaced (validate:content passes).
2. `.env.example` copied to `.env.local` with your real URL.
3. `og.svg` at `public/icons/` — swap for a PNG if a platform's
   preview rejects SVG (some do).
4. Add your photo (optional): `public/images/` then use it in About.


## v1.0.4 additions

- `public/fonts/*.woff2` are the self-hosted typefaces (replace freely; keep names)
- `public/images/profile.svg` — profile image placeholder (hero).
  Replace the FILE (keep the name) with a real portrait; the frame,
  ratio, and caption stay.
- `public/images/<slug>.svg` — case-study cover placeholders
  (marketpulse-ai, opsmesh, atlas, uat-prep-pro). Replace each with
  a real screenshot at the same path, or point frontmatter
  `image:` at another /images file.
- `lib/site.ts` `heroStats` / `stackTicker` / `testimonials` — the
  stats strip, tool marquee, and testimonial rail data. The
  testimonial quotes/authors are placeholders: replace with real
  client feedback or delete the section from app/page.tsx.
- The signal-ring / nucleus hero animation was removed by owner
  request (v1.0.4); no action needed.
