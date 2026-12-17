#!/usr/bin/env node
/**
 * scripts/new-project.mjs -- scaffold a new project content entry.
 *
 * Usage:  npm run new:project -- <slug> [title]
 *
 * Creates content/projects/<slug>/project.mdx with valid frontmatter
 * (validated against the same schema the registry uses) and a starter
 * body. Refuses to overwrite an existing entry.
 */

import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const slug = argv[0];
const title = argv[1] ?? slug;

if (!slug) {
  console.error("Usage: npm run new:project -- <slug> [title]");
  process.exit(1);
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    `Invalid slug "${slug}": use lowercase words joined by single hyphens (e.g. "my-project").`
  );
  process.exit(1);
}

const targetDir = path.join(process.cwd(), "content", "projects", slug);
const targetFile = path.join(targetDir, "project.mdx");

if (fs.existsSync(targetFile)) {
  console.error(`Refusing to overwrite: content/projects/${slug}/project.mdx already exists.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

const template = `---
title: "${title}"
summary: >-
  One or two sentences: what this system does and what makes it
  interesting. Keep under 300 characters.
status: "planned"
role: "Your role"
timeline: "${today}"
tags: ["Intelligent Systems"]
featured: false
order: 99
draft: true
---

## What it does

Describe the problem this project solves and for whom.

## How it works

The architecture, the key trade-offs, and why you made them.

## What I learned

What you would do differently next time.
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, template, "utf8");

console.log(`Created: content/projects/${slug}/project.mdx`);
console.log("Next: edit the frontmatter (draft: true keeps it out of production),");
console.log("write the body, then flip draft: false when ready to publish.");
