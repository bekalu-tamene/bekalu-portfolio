#!/usr/bin/env node
/**
 * ADD A PROJECT — `npm run new:project`  (or double-click ADD-NEW-PROJECT.bat)
 *
 * Asks a few plain questions and creates content/projects/<slug>/project.mdx
 * with a valid, commented template. You never touch React to publish.
 *
 *   npm run new:project "My New System"            → use the interactive wizard
 *   npm run new:project -- my-slug "My New System"  → skip the questions
 */
import path from "node:path";
import { ask, canPrompt, fail, isValidSlug, list, offerToOpen, printNext, slugify, writeEntry } from "./content-lib.mjs";

const STATUSES = ["live", "active", "completed", "archived"];
const STATUS_HELP = {
  live: "deployed and anyone can use it",
  active: "being built right now",
  completed: "finished, not deployed publicly",
  archived: "older work, kept for the record",
};

const args = process.argv.slice(2);
let slug = args[0] ?? "";
let title = args[1] ?? "";

if (canPrompt()) {
  console.log("\nAdd a new project to the Work section. Press Enter to accept each [default].\n");
  if (!title) title = await ask("Project title (as it should appear on the site)", { validate: (v) => (v ? null : "A title is required.") });
  if (!slug) {
    slug = await ask("Web address (lowercase-with-hyphens; becomes /work/<this>)", {
      default: slugify(title),
      validate: (v) => (isValidSlug(v) ? null : "Use lowercase letters, numbers and single hyphens only, e.g. my-new-system"),
    });
  }
}
if (!title) fail('Give a title: npm run new:project -- my-slug "My New System"');
if (!isValidSlug(slug)) fail("The address must be lowercase words joined by hyphens, e.g. my-new-system.");
if (slug === "work" || slug === "journal") fail('That name is reserved by the site; choose another.');

const summary = canPrompt()
  ? await ask("One or two sentences: what does it do and why is it interesting? (max 300 characters)", {
      validate: (v) => (v.length < 20 ? "Say a little more (at least 20 characters)." : v.length > 300 ? "Too long — keep it under 300 characters." : null),
    })
  : "One or two sentences: what this system does and what makes it interesting.";
const status = canPrompt()
  ? await ask(`Status — ${STATUSES.map((s) => `${s} (${STATUS_HELP[s]})`).join("; ")}`, {
      default: "active",
      validate: (v) => (STATUSES.includes(v.toLowerCase()) ? null : `Choose one of: ${STATUSES.join(", ")}`),
    }).then((v) => v.toLowerCase())
  : "active";
const tags = canPrompt()
  ? list(await ask("Tags, separated by commas (they become the filter chips on /work)", { default: "Intelligent Systems" }))
  : ["Intelligent Systems"];
const role = canPrompt() ? await ask("Your role", { default: "Architect & Lead Engineer" }) : "Architect & Lead Engineer";
const year = new Date().getFullYear();

const target = path.join("content", "projects", slug, "project.mdx");
const content = `---
# ============================================================
#  ${title}
#  Edit the settings below, then write the story underneath.
#  Save the file — the preview (npm run dev) refreshes by itself.
#  Guide with every setting explained: docs/CONTENT-GUIDE.md
# ============================================================

title: "${title.replace(/"/g, '\\"')}"
summary: >-
  ${summary.replace(/\s+/g, " ")}
# seoTitle: "Short name: what it is"          # optional — the title Google shows (max 60 characters)
# seoDescription: "About 150 characters."      # optional — the description Google shows (max 160)
status: "${status}"              # live | active | completed | archived
role: "${role}"
timeline: "${year}"              # any text, e.g. "Feb — May 2026"
year: ${year}                    # used for sorting; a 4-digit year
tags: [${tags.map((t) => `"${t}"`).join(", ")}]

# Optional — add or remove freely. Leave a list empty ([]) until you have it.
stack: []                        # e.g. ["Python", "FastAPI", "React 19"]
# links:                        # remove the # on the lines that apply
#   repo: https://github.com/bekalu-tamene/<repository-name>
#   live: https://your-live-demo.example
metrics: []                      # proof numbers, e.g. [{ label: "Tests", value: "238" }]
# pipeline:                      # architecture diagram drawn on the page
#   title: "Input → Processing → Output"
#   stages:
#     - { id: "in", label: "Input", detail: "where it comes from", kind: "io" }
#     - { id: "out", label: "Output", detail: "what ships", kind: "io" }
#   edges: []
gallery: []                      # extra pictures: [{ src: "/images/projects/${slug}/gallery/a.webp", alt: "Describe it" }]
tier: "flagship"                 # flagship = main case study | experiment = smaller build
featured: false                  # true = shown large on the home page
order: 99                        # position among featured projects (lower = earlier)
draft: true                      # true = only you can see it in \`npm run dev\`. Set to false to publish.
---

## Problem and context

Who has the problem, how they solve it today, and why that is not good enough.

## What the system does

What a user can do with it, in plain sentences.

## Architecture

The pieces, how they connect, and the decision you would defend in a code review.
Put a diagram in the settings (pipeline:) or a picture here:

{/* Comments in MDX look like this block. HTML comments are not allowed in .mdx files.
To add a picture, put it in content/projects/${slug}/gallery/ and write the line below (remove nothing else):
<Figure src="/images/projects/${slug}/gallery/overview.webp" alt="Describe the picture" caption="Optional caption" /> */}

## Evaluation

What proves it works. Numbers beat adjectives; say what is not verified yet.

## What I learned

The one thing you would tell your past self before starting.
`;

const absolute = writeEntry(path.join("content", "projects"), path.join(slug, "project.mdx"), content);
console.log(`\n✓ Created: ${target}`);
console.log(`✓ Your page will be at: /work/${slug}`);

printNext([
  `Write the story in ${target} (it was created with draft: true, so only you see it).`,
  `Optional: drop a picture named cover.png (or .jpg / .webp) into content/projects/${slug}/ — it becomes the cover.`,
  "Run `npm run dev` and open http://localhost:3000/work/" + slug + " to see it.",
  "When it is ready, change `draft: true` to `draft: false`, then run `npm run check`.",
]);
await offerToOpen(absolute);
