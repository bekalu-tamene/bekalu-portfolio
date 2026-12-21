#!/usr/bin/env node
/**
 * validate-content.mjs -- `npm run validate:content` (Phase 6).
 *
 * Re-runs the exact same Zod schemas the build uses, plus checks the
 * build does NOT cover (so you catch problems before the build does):
 *   - duplicate slugs
 *   - placeholder brackets [ ... ] left in live (non-draft) content
 *   - frontmatter dates in the future
 *   - duplicate repo/live URLs across projects
 *
 * Exit code 0 = all good; 1 = problems, each printed with its file.
 * The schemas are imported from lib/content/schemas.ts directly, so
 * this script can never disagree with the build about what is valid.
 *
 * Requires tsx to import TypeScript from plain Node: it ships as a
 * devDependency (see package.json).
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
// Dynamic import of the TS schema module via tsx's loader.
const { projectSchema, articleSchema } = await import("../lib/content/schemas.ts");

const ROOT = process.cwd();
const TODAY = new Date().toISOString().slice(0, 10);

/** Collect problems per file with the file's relative path. */
const problems = [];
function problem(file, message) {
  problems.push({ file, message });
}

function readKind(kind, file, schema) {
  const dir = path.join(ROOT, "content", kind);
  if (!fs.existsSync(dir)) return [];
  const entries = [];
  for (const dirent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!dirent.isDirectory()) continue;
    const mdxPath = path.join(dir, dirent.name, file);
    if (!fs.existsSync(mdxPath)) continue;

    const raw = fs.readFileSync(mdxPath, "utf8");
    const parsed = matter(raw);

    const check = schema.safeParse(parsed.data);
    if (!check.success) {
      for (const issue of check.error.issues) {
        problem(
          `content/${kind}/${dirent.name}/${file}`,
          `frontmatter: ${issue.path.join(".")}: ${issue.message}`
        );
      }
      continue; // schema failure already reported; skip body checks
    }
    entries.push({
      file: `content/${kind}/${dirent.name}/${file}`,
      slug: dirent.name,
      data: check.data,
      body: parsed.content,
    });
  }
  return entries;
}

const projects = readKind("projects", "project.mdx", projectSchema);
const articles = readKind("journal", "article.mdx", articleSchema);

// -- duplicate slugs within a kind -------------------------------------
for (const [kind, entries] of [
  ["projects", projects],
  ["journal", articles],
]) {
  const seen = new Set();
  for (const e of entries) {
    if (seen.has(e.slug)) {
      problem(`content/${kind}`, `duplicate slug "${e.slug}"`);
    }
    seen.add(e.slug);
  }
}

// -- placeholders left in LIVE content ---------------------------------
// Drafts are allowed to carry placeholders; published content is not:
// anything on the public site must be real or clearly unavailable.
const PLACEHOLDER = /\[[^\]\n]{2,}\]/g;
for (const e of [...projects, ...articles]) {
  if (e.data.draft) continue;
  // NOTE: only the BODY is scanned. Frontmatter holds real data
  // structures (arrays are ["a","b"] in YAML source), so scanning
  // serialized frontmatter would false-positive on every tags list.
  const hits = [...e.body.matchAll(PLACEHOLDER)].map((m) => m[0]);
  if (hits.length > 0) {
    problem(e.file, `placeholder bracket(s) in LIVE content: ${hits.join(", ")}`);
  }
}

// -- future-dated live articles ----------------------------------------
for (const a of articles) {
  if (!a.data.draft && a.data.date > TODAY) {
    problem(a.file, `live article dated ${a.data.date} (today is ${TODAY})`);
  }
}

// -- duplicate external URLs across projects ---------------------------
const urlOwners = new Map();
for (const p of projects) {
  for (const key of ["repo", "live"]) {
    const url = p.data.links?.[key];
    if (!url) continue;
    if (urlOwners.has(url)) {
      problem(
        p.file,
        `${key} URL ${url} already used by ${urlOwners.get(url)}`
      );
    } else {
      urlOwners.set(url, p.slug);
    }
  }
}

// -- report ------------------------------------------------------------
if (problems.length === 0) {
  console.log(
    `[validate:content] OK — ${projects.length} project(s), ${articles.length} article(s), no issues.`
  );
  process.exit(0);
}

console.error(`[validate:content] ${problems.length} problem(s):`);
for (const p of problems) {
  console.error(`  - ${p.file}: ${p.message}`);
}
process.exit(1);
