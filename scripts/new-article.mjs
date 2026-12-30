#!/usr/bin/env node
/**
 * ADD A JOURNAL ARTICLE — `npm run new:article`  (or double-click ADD-NEW-JOURNAL-ARTICLE.bat)
 *
 * Asks a few plain questions and creates content/journal/<slug>/article.mdx
 * with a valid, commented template. You never touch React to publish.
 *
 *   npm run new:article                          → interactive wizard
 *   npm run new:article -- my-slug "My Title"     → skip the questions
 */
import path from "node:path";
import { ask, canPrompt, fail, isValidSlug, list, offerToOpen, printNext, slugify, writeEntry } from "./content-lib.mjs";

const args = process.argv.slice(2);
let slug = args[0] ?? "";
let title = args[1] ?? "";

if (canPrompt()) {
  console.log("\nAdd a new journal article. Press Enter to accept each [default].\n");
  if (!title) title = await ask("Article title", { validate: (v) => (v ? null : "A title is required.") });
  if (!slug) {
    slug = await ask("Web address (lowercase-with-hyphens; becomes /journal/<this>)", {
      default: slugify(title),
      validate: (v) => (isValidSlug(v) ? null : "Use lowercase letters, numbers and single hyphens only, e.g. my-insight"),
    });
  }
}
if (!title) fail('Give a title: npm run new:article -- my-slug "My Title"');
if (!isValidSlug(slug)) fail("The address must be lowercase words joined by hyphens, e.g. my-insight.");

const summary = canPrompt()
  ? await ask("One or two sentences stating the core idea (max 300 characters)", {
      validate: (v) => (v.length < 20 ? "Say a little more (at least 20 characters)." : v.length > 300 ? "Too long — keep it under 300 characters." : null),
    })
  : "One or two sentences stating the core idea of the article.";
const tags = canPrompt() ? list(await ask("Tags, separated by commas", { default: "Engineering Practice" })) : ["Engineering Practice"];
const date = new Date().toISOString().slice(0, 10);

const target = path.join("content", "journal", slug, "article.mdx");
const content = `---
# ============================================================
#  ${title}
#  Edit the settings below, then write the article underneath.
#  Save the file — the preview (npm run dev) refreshes by itself.
#  Guide with every setting explained: docs/CONTENT-GUIDE.md
# ============================================================

title: "${title.replace(/"/g, '\\"')}"
summary: >-
  ${summary.replace(/\s+/g, " ")}
date: "${date}"                   # YYYY-MM-DD — the date shown on the article
tags: [${tags.map((t) => `"${t}"`).join(", ")}]
# readingTime: 5                  # minutes — leave out and it is calculated automatically
draft: true                       # true = only you see it in \`npm run dev\`. Set to false to publish.
---

Open with the claim in one or two sentences — the thing you now
believe that you did not believe before.

## The setup

What the project or system was, briefly, for readers without context.

## What happened

The observation, the failure, or the surprise, concretely. A short code
excerpt helps (say which file it comes from):

\`\`\`python
# your code here
\`\`\`

{/* Useful extras. Comments in MDX look like this block; HTML comments are not allowed in .mdx files.
<Callout type="note" title="Optional title">A highlighted note.</Callout>
<Callout type="warn">A warning or a caveat.</Callout>
<Figure src="/images/journal/${slug}/cover.png" alt="Describe the picture" caption="Optional caption" />
Put pictures in content/journal/${slug}/ — files named cover.* are copied automatically. */}

## The lesson

What you generalize from it, and where the generalization might not hold.
`;

const absolute = writeEntry(path.join("content", "journal"), path.join(slug, "article.mdx"), content);
console.log(`\n✓ Created: ${target}`);
console.log(`✓ Your article will be at: /journal/${slug}`);

printNext([
  `Write the article in ${target} (created with draft: true, so only you see it).`,
  "Run `npm run dev` and open http://localhost:3000/journal/" + slug + " to read it.",
  "When it is ready, change `draft: true` to `draft: false`, then run `npm run check`.",
]);
await offerToOpen(absolute);
