import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";
import {
  articleSchema,
  projectSchema,
  resumeSchema,
  type ArticleFrontmatter,
  type ProjectFrontmatter,
  type ResumeFrontmatter,
} from "./schemas";
import { renderMdx } from "./mdx";
import { ContentError } from "./errors";

/**
 * ============================================================================
 *  CONTENT REGISTRY — the only module that knows where content lives.
 * ============================================================================
 *   content/projects/<slug>/project.mdx   →  /work/<slug>
 *   content/journal/<slug>/article.mdx    →  /journal/<slug>
 *
 *  Drop a cover picture named cover.png / cover.jpg / cover.webp into the
 *  project folder and it is shown automatically (the image sync step copies
 *  it to public/images/projects/<slug>/cover.<ext>).
 *
 *  Everything runs at build time, so a broken file fails the build with
 *  the file name and the exact problem.
 * ============================================================================
 */

const CONTENT_ROOT = "content";
const COVER_EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg", ".avif"];

export { ContentError } from "./errors";

type Kind = "projects" | "journal";

const FILES: Record<Kind, string> = { projects: "project.mdx", journal: "article.mdx" };

export type Heading = { level: 2 | 3; text: string; id: string };

type Loaded<T> = { slug: string; data: T; body: string; file: string };

function loadKind<S extends z.ZodType>(kind: Kind, schema: S): Loaded<z.output<S>>[] {
  const dir = path.join(process.cwd(), CONTENT_ROOT, kind);
  if (!fs.existsSync(dir)) return [];

  const raws: { slug: string; data: unknown; body: string; file: string }[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    const file = path.join(dir, entry.name, FILES[kind]);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) continue;
    const parsed = matter(fs.readFileSync(file, "utf8"));
    raws.push({
      slug: entry.name,
      data: parsed.data,
      body: parsed.content,
      file: path.relative(process.cwd(), file).split(path.sep).join("/"),
    });
  }

  const errors: string[] = [];
  const loaded: Loaded<z.output<S>>[] = [];
  for (const raw of raws) {
    const check = schema.safeParse(raw.data);
    if (!check.success) {
      for (const issue of check.error.issues) {
        const where = issue.path.length > 0 ? `the setting "${issue.path.join(".")}"` : "the settings block";
        errors.push(`  - ${raw.file}: ${where}: ${issue.message}`);
      }
      continue;
    }
    loaded.push({ slug: raw.slug, data: check.data, body: raw.body, file: raw.file });
  }

  if (errors.length > 0) {
    throw new ContentError(
      `A content file has a problem (nothing is published until it is fixed):\n${errors.join("\n")}\n` +
        `Open the file(s) named above, fix the setting(s) and save. Guide: docs/CONTENT-GUIDE.md`,
    );
  }
  return loaded;
}

/** Cover image path under /public, or null when the project has no cover. */
export function coverPathFor(slug: string): string | null {
  for (const ext of COVER_EXTENSIONS) {
    const rel = `images/projects/${slug}/cover${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return `/${rel}`;
  }
  return null;
}

export type Project = ProjectFrontmatter & {
  slug: string;
  cover: string | null;
  body: React.ReactElement;
};

export type Article = ArticleFrontmatter & {
  slug: string;
  cover: string | null;
  body: React.ReactElement;
};

export type ProjectIndex = ProjectFrontmatter & { slug: string; cover: string | null };
export type ArticleIndex = ArticleFrontmatter & { slug: string; readingTime: number; cover: string | null };

/** Cover image path for a journal article, or null when it has none. */
function journalCoverFor(slug: string): string | null {
  for (const ext of COVER_EXTENSIONS) {
    const rel = `images/journal/${slug}/cover${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return `/${rel}`;
  }
  return null;
}

const wordsPerMinute = 225;

function readingMinutes(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

/** Same slug rule rehype-slug uses (GitHub style), so the table of contents links line up. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Headings (## and ###) of a Markdown body, used for the table of contents. */
export function headingsOf(body: string): Heading[] {
  const out: Heading[] = [];
  const seen = new Map<string, number>();
  for (const line of body.split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const level = (m[1] ?? "##").length as 2 | 3;
    const text = (m[2] ?? "").replace(/[`*_~]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim();
    let id = slugify(text);
    const n = seen.get(id) ?? 0;
    if (n > 0) id = `${id}-${n}`;
    seen.set(slugify(text), n + 1);
    out.push({ level, text, id });
  }
  return out;
}

// Drafts never appear in any list (home, /work, /journal, palette, sitemap, RSS)
// in any mode. A draft's page itself still renders in `next dev` so you can
// preview it at its direct address (/work/<slug>); in production it 404s.
const isDev = process.env.NODE_ENV === "development";

function byOrder<T extends { featured: boolean; order: number; year: number; tier: "flagship" | "experiment" }>(a: T, b: T) {
  if (a.tier !== b.tier) return a.tier === "flagship" ? -1 : 1;
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  if (a.order !== b.order) return a.order - b.order;
  return b.year - a.year;
}

function byDate(a: { date: string; title: string }, b: { date: string; title: string }) {
  return a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title);
}

/** Projects without bodies — for indexes, the footer, the command palette and the sitemap. */
export function getProjectIndex(): ProjectIndex[] {
  return loadKind("projects", projectSchema)
    .map((p) => ({ ...p.data, slug: p.slug, cover: coverPathFor(p.slug) }))
    .filter((p) => !p.draft)
    .sort(byOrder);
}

/** Articles without bodies. Reading time is computed when not supplied. */
export function getArticleIndex(): ArticleIndex[] {
  return loadKind("journal", articleSchema)
    .map((a) => ({ ...a.data, slug: a.slug, readingTime: a.data.readingTime ?? readingMinutes(a.body), cover: journalCoverFor(a.slug) }))
    .filter((a) => !a.draft)
    .sort(byDate);
}

export async function getAllProjects(): Promise<Project[]> {
  const rendered = await Promise.all(
    loadKind("projects", projectSchema).map(async (item) => ({
      slug: item.slug,
      ...item.data,
      cover: coverPathFor(item.slug),
      body: await renderMdx(item.body, item.file),
    })),
  );
  return rendered.filter((p) => isDev || !p.draft).sort(byOrder);
}

export async function getAllArticles(): Promise<Article[]> {
  const rendered = await Promise.all(
    loadKind("journal", articleSchema).map(async (item) => ({
      slug: item.slug,
      ...item.data,
      readingTime: item.data.readingTime ?? readingMinutes(item.body),
      cover: journalCoverFor(item.slug),
      body: await renderMdx(item.body, item.file),
    })),
  );
  return rendered.filter((a) => isDev || !a.draft).sort(byDate);
}

/** content/resume.mdx — the whole résumé in one beginner-editable file. */
export function getResume(): ResumeFrontmatter {
  const file = path.join(process.cwd(), CONTENT_ROOT, "resume.mdx");
  if (!fs.existsSync(file)) {
    throw new ContentError(
      `content/resume.mdx is missing. Create it (see docs/CONTENT-GUIDE.md, section 10) or copy it from a backup.`,
    );
  }
  const parsed = matter(fs.readFileSync(file, "utf8"));
  const check = resumeSchema.safeParse(parsed.data);
  if (!check.success) {
    const errors = check.error.issues
      .map((issue) => {
        const where = issue.path.length > 0 ? `the setting "${issue.path.join(".")}"` : "the settings block";
        return `  - ${where}: ${issue.message}`;
      })
      .join("\n");
    throw new ContentError(
      `content/resume.mdx has a problem (nothing is published until it is fixed):\n${errors}\n` +
        `Open the file, fix the setting and save. Guide: docs/CONTENT-GUIDE.md`,
    );
  }
  return check.data;
}

export async function getProject(slug: string): Promise<Project | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getArticle(slug: string): Promise<Article | null> {
  const all = await getAllArticles();
  return all.find((a) => a.slug === slug) ?? null;
}

/** The raw Markdown body of one entry (for heading extraction), or null. */
export function getRawBody(kind: Kind, slug: string): string | null {
  const found = loadKind(kind, (kind === "projects" ? projectSchema : articleSchema) as never).find((e) => e.slug === slug);
  return found ? found.body : null;
}

/** Count of tags across projects — drives the filter chips on /work. */
export function tagCounts(projects: { tags: string[] }[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of projects) {
    for (const t of p.tags) counts[t] = (counts[t] ?? 0) + 1;
  }
  return counts;
}
