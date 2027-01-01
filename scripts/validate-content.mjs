#!/usr/bin/env node
/**
 * validate-content.mjs — `npm run validate:content`
 *
 * Checks every project and journal file in plain English, BEFORE the build does:
 *   - every setting is present and well formed (same rules the build uses)
 *   - no [placeholder] brackets left in published content
 *   - no future dates, duplicate URLs, or broken picture paths
 *   - a cover picture that exists but was not copied yet (tells you to sync)
 *
 * Exit code 0 = all good; 1 = problems, each with the file and the fix.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectSchema, articleSchema, resumeSchema } from "../lib/content/schemas.ts";

const ROOT = process.cwd();
const TODAY = new Date().toISOString().slice(0, 10);
const problems = [];
const notes = [];
const problem = (file, message, fix) => problems.push({ file, message, fix });
const note = (message) => notes.push(message);

const IMAGES = [".webp", ".png", ".jpg", ".jpeg", ".avif", ".gif"];
const existsInPublic = (p) => fs.existsSync(path.join(ROOT, "public", p.replace(/^\//, "")));

function describe(issue) {
  const where = issue.path.length ? `the setting "${issue.path.join(".")}"` : "the settings block";
  return `${where}: ${issue.message}`;
}

function readKind(kind, file, schema, label) {
  const dir = path.join(ROOT, "content", kind);
  if (!fs.existsSync(dir)) {
    note(`The folder content/${kind}/ does not exist yet — nothing to check.`);
    return [];
  }
  const entries = [];
  const seenSlugs = new Set();
  const seenUrls = new Map();
  for (const dirent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!dirent.isDirectory() || dirent.name.startsWith("_") || dirent.name.startsWith(".")) continue;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dirent.name)) {
      problem(
        `content/${kind}/${dirent.name}`,
        `Folder names become the web address, so they must be lowercase words joined by hyphens (a-z, 0-9, "-").`,
        `Rename the folder, e.g. "my-new-system".`,
      );
    }
    if (seenSlugs.has(dirent.name)) problem(`content/${kind}/${dirent.name}`, "Duplicate folder name.", "Rename one of them.");
    seenSlugs.add(dirent.name);
    const mdxPath = path.join(dir, dirent.name, file);
    if (!fs.existsSync(mdxPath)) {
      const relDir = `content/${kind}/${dirent.name}/`;
      const others = fs.readdirSync(path.join(dir, dirent.name)).filter((n) => !n.startsWith("."));
      if (others.length === 0) {
        note(`${relDir}is an empty folder. The site ignores it; you can delete it.`);
        continue;
      }
      problem(
        relDir,
        `This folder has files in it but no "${file}" file (found: ${others.slice(0, 4).join(", ")}${others.length > 4 ? ", …" : ""}).`,
        `Run the add-${label === "project" ? "project" : "article"} wizard again, or rename your file to "${file}".`,
      );
      continue;
    }
    const rel = `content/${kind}/${dirent.name}/${file}`;
    let raw;
    try {
      if (!fs.statSync(mdxPath).isFile()) throw new Error("it is a folder, not a file");
      raw = fs.readFileSync(mdxPath, "utf8");
    } catch (e) {
      problem(rel, `The file could not be read (${e.message}).`, `Make sure "${file}" is a text file, not a folder.`);
      continue;
    }
    let parsed;
    try {
      parsed = matter(raw);
    } catch (e) {
      problem(rel, `The settings block (between the two --- lines) could not be read: ${e.message}`, "Check the quotes and dashes in the settings block.");
      continue;
    }
    if (!raw.trimStart().startsWith("---")) {
      problem(rel, 'The file must start with a settings block between two "---" lines.', "Put the settings between --- lines at the very top.");
      continue;
    }
    const check = schema.safeParse(parsed.data);
    if (!check.success) {
      for (const issue of check.error.issues) {
        const unknown = issue.code === "unrecognized_keys" ? ` — remove it or fix the spelling` : "";
        problem(rel, describe(issue) + unknown, "Open the file and fix that setting. The guide explains every setting: docs/CONTENT-GUIDE.md");
      }
      continue;
    }
    const data = check.data;

    // ---- comments: MDX only understands {/* ... */}; HTML comments break the build ----
    const body = parsed.content.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
    if (/<!--/.test(parsed.content)) {
      problem(rel, "HTML comments (<!-- ... -->) are not allowed in .mdx files — the build fails with a parser error.", "Replace them with {/* ... */} comments on their own line.");
    }

    // ---- picture paths must exist (in content/ or already in public/) ----
    const refs = [...body.matchAll(/<Figure[^>]*src="([^"]+)"/g)].map((m) => m[1]);
    if (kind === "projects") for (const g of data.gallery ?? []) refs.push(g.src);
    for (const ref of refs) {
      const local = ref.replace(/^\/images\/(projects|journal)\//, "");
      const [, slugPart, ...rest] = local.split("/");
      const inContent = fs.existsSync(path.join(dir, dirent.name, rest.join("/")));
      if (!ref.startsWith("/")) {
        problem(rel, `The picture path "${ref}" must start with /images/...`, "Use the path under public/images, e.g. /images/projects/<slug>/gallery/a.webp");
      } else if (!existsInPublic(ref) && !inContent && slugPart === dirent.name) {
        problem(rel, `The picture "${ref}" was not found.`, "Put the file in content/" + kind + "/" + dirent.name + "/ (or gallery/) — it is copied to public automatically on the next build.");
      } else if (!existsInPublic(ref) && !inContent) {
        problem(rel, `The picture "${ref}" does not exist in public/images.`, "Add the file under public/images/ or run `npm run dev` (which copies content pictures).");
      } else if (!existsInPublic(ref) && inContent) {
        note(`${rel}: picture "${ref}" found in content/ and will be copied on the next dev/build (npm run dev).`);
      }
    }

    // ---- demo video: its files ship in public/videos ----
    if (kind === "projects" && data.demo) {
      for (const key of ["src", "poster"]) {
        if (!existsInPublic(data.demo[key])) {
          problem(rel, `The demo ${key} "${data.demo[key]}" was not found.`, "Put the file in public/videos/ (the folder ships with the site).");
        }
      }
    }

    // ---- cover picture in content folder ----
    if (kind === "projects") {
      const coverInContent = IMAGES.map((ext) => path.join(dir, dirent.name, `cover${ext}`)).find((p) => fs.existsSync(p));
      if (!coverInContent && !data.draft) note(`${rel}: no cover picture yet. Drop a cover.png (or .jpg/.webp) next to project.mdx to add one.`);
    }

    // ---- placeholders left in PUBLISHED content ----
    if (!data.draft) {
      // A bracket followed by "(" is a Markdown link label, not a placeholder.
      const hits = [...body.matchAll(/\[[^\]\n]{2,}\](?!\()/g)].map((m) => m[0]).filter((h) => !/^\[e\d+\]$/.test(h));
      const bracketed = hits.filter((h) => /[A-Za-z]{3,}\s/.test(h));
      if (bracketed.length) {
        problem(rel, `Text in [square brackets] is still a placeholder: ${bracketed.join(", ")}`, "Replace it with the real text (or set draft: true until it is ready).");
      }
      const jsonish = JSON.stringify(data);
      if (/\[[A-Za-z][^"\]]{3,}\]/.test(jsonish.replace(/"tags":\[[^\]]*\]/, "").replace(/"stack":\[[^\]]*\]/, ""))) {
        problem(rel, "A setting still contains [placeholder] text.", "Replace it with the real value.");
      }
    }

    // ---- dates & links ----
    if (kind === "journal") {
      if (!data.draft && data.date > TODAY) {
        problem(rel, `The date ${data.date} is in the future (today is ${TODAY}).`, "Use today's date or an earlier one, e.g. " + TODAY);
      }
    }
    if (kind === "projects") {
      for (const key of ["repo", "live", "docs"]) {
        const url = data.links?.[key];
        if (!url) continue;
        if (seenUrls.has(url)) problem(rel, `The ${key} link is also used by ${seenUrls.get(url)}.`, "Each project needs its own link.");
        seenUrls.set(url, rel);
        if (!/^https:\/\/github\.com\/bekalu-tamene\//.test(url) && key === "repo") {
          note(`${rel}: the repository link points to ${new URL(url).hostname} — make sure it is the public repository you want shown.`);
        }
      }
      if (!data.links?.repo) note(`${rel}: no repository link yet — add links.repo (https://github.com/bekalu-tamene/<repo>) when it is public.`);
      for (const e of data.pipeline?.edges ?? []) {
        const ids = new Set(data.pipeline.stages.map((s) => s.id));
        for (const end of [e.from, e.to]) {
          if (!ids.has(end)) problem(rel, `pipeline edge ${e.from} → ${e.to}: there is no stage with id "${end}".`, "Use the id of a stage listed under pipeline.stages.");
        }
      }
    }

    entries.push({ rel, data, body: parsed.content });
  }
  return entries;
}

const projects = readKind("projects", "project.mdx", projectSchema, "project");
const articles = readKind("journal", "article.mdx", articleSchema, "article");

if (articles.length === 0) note("No journal articles yet. Add one with `npm run new:article`.");
if (projects.length === 0) note("No projects yet. Add one with `npm run new:project`.");

for (const n of notes) console.log(`  i  ${n}`);

// ---- the résumé file (content/resume.mdx) ----
const resumePath = path.join(ROOT, "content", "resume.mdx");
if (!fs.existsSync(resumePath)) {
  problem("content/resume.mdx", "The résumé file is missing.", "Create content/resume.mdx — the guide (section 10) shows the format.");
} else {
  let resumeParsed = null;
  try {
    resumeParsed = matter(fs.readFileSync(resumePath, "utf8"));
  } catch (e) {
    problem("content/resume.mdx", `The settings block could not be read: ${e.message}`, "Check the quotes and dashes in the settings block.");
  }
  if (resumeParsed) {
    const rcheck = resumeSchema.safeParse(resumeParsed.data);
    if (!rcheck.success) {
      for (const issue of rcheck.error.issues) {
        problem("content/resume.mdx", describe(issue), "Open content/resume.mdx and fix that setting. The guide explains it: docs/CONTENT-GUIDE.md");
      }
    } else {
      const slugs = fs.existsSync(path.join(ROOT, "content", "projects"))
        ? fs.readdirSync(path.join(ROOT, "content", "projects"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
        : [];
      for (const proj of rcheck.data.projects) {
        const caseSlug = String(proj.caseStudy || "").replace(/^\/work\//, "");
        if (!slugs.includes(caseSlug)) {
          problem("content/resume.mdx", `The project "${proj.title}" points at ${proj.caseStudy}, but content/projects/${caseSlug}/ does not exist.`, "Use an existing project's address (/work/<name>), or fix the spelling.");
        }
        for (const key of ["repo", "live"]) {
          const url = proj.links?.[key];
          if (url && !url.startsWith("https://")) {
            problem("content/resume.mdx", `The ${key} link of "${proj.title}" must start with https://`, "Write the full URL.");
          }
        }
      }
      for (const key of ["github", "linkedin"]) {
        const url = rcheck.data.links?.[key];
        if (url && !url.startsWith("https://")) {
          problem("content/resume.mdx", `The ${key} link must start with https://`, "Write the full URL.");
        }
      }
    }
  }
}

if (problems.length === 0) {
  const published = (list) => list.filter((e) => !e.data.draft).length;
  console.log(`\n[validate:content] OK — ${projects.length} project(s) (${published(projects)} published), ${articles.length} article(s) (${published(articles)} published), résumé OK, no issues.`);
  process.exit(0);
}

console.error(`\n[validate:content] ${problems.length} problem(s) to fix before publishing:\n`);
for (const p of problems) {
  console.error(`  ✗ ${p.file}\n      Problem: ${p.message}\n      Fix: ${p.fix}\n`);
}
process.exit(1);
