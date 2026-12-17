import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  articleSchema,
  projectSchema,
  type ArticleFrontmatter,
  type ProjectFrontmatter,
} from "./schemas";
import { renderMdx } from "./mdx";

/**
 * Content registry -- the ONLY module that knows where content lives
 * on disk. Pages ask it for data; they never touch fs directly.
 *
 *   content/
 *   ├── projects/<slug>/project.mdx
 *   └── journal/<slug>/article.mdx
 *
 * All of this runs at build time (server components), so a content
 * error fails `next build` with the file name and the exact problem,
 * and the production site can never ship a broken page.
 */

const CONTENT_ROOT = "content";

type ContentKind = "projects" | "journal";

const SCHEMAS = {
  projects: { schema: projectSchema, file: "project.mdx" },
  journal: { schema: articleSchema, file: "article.mdx" },
} as const;

export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentError";
  }
}

function readKind(kind: ContentKind) {
  const { schema, file } = SCHEMAS[kind];
  const dir = path.join(process.cwd(), CONTENT_ROOT, kind);

  if (!fs.existsSync(dir)) {
    return [];
  }

  const results: { slug: string; frontmatter: unknown; body: string }[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const mdxFile = path.join(dir, entry.name, file);
    if (!fs.existsSync(mdxFile)) continue;

    const raw = fs.readFileSync(mdxFile, "utf8");
    const parsed = matter(raw);
    const slug = entry.name;

    const check = schema.safeParse(parsed.data);
    if (!check.success) {
      const issues = check.error.issues
        .map((i) => `  - ${slug}/${file}: ${i.path.join(".")}: ${i.message}`)
        .join("\n");
      throw new ContentError(
        `Content validation failed:\n${issues}\n` +
          `Fix the frontmatter of "${slug}/${file}" and rebuild.`
      );
    }
    results.push({ slug, frontmatter: check.data, body: parsed.content });
  }
  return results;
}

export type Project = ProjectFrontmatter & {
  slug: string;
  body: React.ReactElement;
};

export type Article = ArticleFrontmatter & {
  slug: string;
  body: React.ReactElement;
};

// Drafts are visible in `next dev` (so you can preview work in progress)
// but hidden from production builds (no half-written pages on the site).
const isDev = process.env.NODE_ENV === "development";

export async function getAllProjects(): Promise<Project[]> {
  const items = readKind("projects");
  const rendered = await Promise.all(
    items.map(async (item) => ({
      slug: item.slug,
      ...(item.frontmatter as ProjectFrontmatter),
      body: await renderMdx(item.body),
    }))
  );
  return rendered
    .filter((p) => isDev || !p.draft)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.order - b.order;
    });
}

export async function getAllArticles(): Promise<Article[]> {
  const items = readKind("journal");
  const rendered = await Promise.all(
    items.map(async (item) => ({
      slug: item.slug,
      ...(item.frontmatter as ArticleFrontmatter),
      body: await renderMdx(item.body),
    }))
  );
  return rendered
    .filter((a) => isDev || !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getProject(slug: string): Promise<Project | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getArticle(slug: string): Promise<Article | null> {
  const all = await getAllArticles();
  return all.find((a) => a.slug === slug) ?? null;
}
