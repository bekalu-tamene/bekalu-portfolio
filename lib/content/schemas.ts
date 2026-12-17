import { z } from "zod";

/**
 * Content schemas -- the single source of truth for what a valid
 * project or journal article is. Every .mdx file's frontmatter is
 * parsed and validated against these at build time; a broken file
 * fails the build with a precise, readable error instead of shipping
 * a broken page.
 *
 * Zod 4. strictObject: unknown keys are errors (typo protection).
 */

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be a YYYY-MM-DD date");

export const projectSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),
  status: z.enum(["completed", "active", "planned"]),
  role: z.string().min(1),
  timeline: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  links: z
    .strictObject({
      repo: z.url().optional(),
      live: z.url().optional(),
    })
    .optional(),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(99),
  draft: z.boolean().default(false),
});

export const articleSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),
  date: dateString,
  tags: z.array(z.string().min(1)).min(1),
  readingTime: z.number().int().min(1).max(120).optional(),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectSchema>;
export type ArticleFrontmatter = z.infer<typeof articleSchema>;
