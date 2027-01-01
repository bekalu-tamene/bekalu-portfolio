import { z } from "zod";

/**
 * ============================================================================
 *  CONTENT RULES — what a valid project or article looks like.
 * ============================================================================
 *  Every content file has a "frontmatter" block (settings between two
 *  `---` lines). These rules check that block at build time, so a typo
 *  can never reach the public site — you get a clear message instead.
 *  The friendly explanation of every field is in docs/CONTENT-GUIDE.md.
 * ============================================================================
 */

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be a date written as YYYY-MM-DD, e.g. 2026-12-29");

export const PROJECT_STATUSES = ["live", "active", "completed", "archived"] as const;
export const PROJECT_TIERS = ["flagship", "experiment"] as const;

/**
 * A setting left empty (`links:` with nothing under it, `metrics: []`)
 * counts as "not given" instead of an error, so beginners are never blocked
 * by an empty line.
 */
/** Setting left empty (null or "") = not given. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === null || value === "" ? undefined : value), schema);


/** One number in the "proof" strip of a case study, e.g. tests in CI. */
const metricSchema = z.strictObject({
  label: z.string().min(1),
  value: z.string().min(1),
  note: z.string().optional(),
});

const gallerySchema = z.strictObject({
  src: z.string().min(1),
  alt: z.string().min(1),
});

/**
 * A recorded live-demo video that ships with the site (public/videos/…),
 * with its poster and a note on what a viewer should know about the recording.
 */
const demoSchema = z.strictObject({
  /** Path under public/, e.g. /videos/atlas.mp4 */
  src: z.string().min(1).regex(/^\/videos\/[a-z0-9-]+\.mp4$/, "use /videos/<name>.mp4"),
  /** Poster frame, e.g. /videos/atlas-poster.jpg */
  poster: z.string().min(1).regex(/^\/videos\/[a-z0-9-]+\.jpg$/, "use /videos/<name>.jpg"),
  /** Length in whole seconds, as shown on the page and in structured data. */
  seconds: z.number().int().min(1).max(3600),
  /** Recording date, ISO (2026-12-31); YAML reads a bare date as a Date, which is accepted. */
  recorded: z.preprocess(
    (value) => (value instanceof Date && !Number.isNaN(value.getTime()) ? value.toISOString().slice(0, 10) : value),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use the ISO date, e.g. 2026-12-31"),
  ),
  /** What a viewer should know: cuts, the deployment's mode. Shown under the player. */
  note: z.string().min(1).max(500),
});

/**
 * Architecture diagram: a short list of stages and the arrows between them.
 * Stages display left → right; a "loop" edge is drawn as an arrow that
 * goes back to an earlier stage (e.g. the critic sending work back).
 */
export const pipelineSchema = z.strictObject({
  title: z.string().optional(),
  stages: z
    .array(
      z.strictObject({
        id: z.string().min(1),
        label: z.string().min(1),
        detail: z.string().optional(),
        kind: z.enum(["model", "tool", "human", "data", "gate", "io"]).default("tool"),
      }),
    )
    .min(2)
    .max(10),
  edges: optional(
    z.array(
      z.strictObject({
        from: z.string().min(1),
        to: z.string().min(1),
        label: z.string().optional(),
        kind: z.enum(["flow", "loop"]).default("flow"),
      }),
    ).default([]),
  ),
});

export const projectSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),
  /** Search-result title, without the site name (keep it under 43 characters). */
  seoTitle: optional(z.string().min(1).max(60).optional()),
  /** Search-result description (Google shows about 155 characters). */
  seoDescription: optional(z.string().min(1).max(160).optional()),
  status: z.enum(PROJECT_STATUSES),
  role: z.string().min(1),
  timeline: z.string().min(1),
  year: z.number().int().min(2000).max(2100),
  tags: z.array(z.string().min(1)).min(1),
  stack: optional(z.array(z.string().min(1)).default([])),
  links: optional(
    z
      .strictObject({
        repo: z.url("must be a full URL starting with https://").optional(),
        live: z.url("must be a full URL starting with https://").optional(),
        docs: z.url("must be a full URL starting with https://").optional(),
      })
      .optional(),
  ),
  metrics: optional(z.array(metricSchema).default([])),
  pipeline: optional(pipelineSchema.optional()),
  gallery: optional(z.array(gallerySchema).default([])),
  demo: optional(demoSchema.optional()),
  /** Short category line on the home-page card, e.g. "Agentic Workflow Automation". */
  category: optional(z.string().min(1).optional()),
  /** Exact status shown on the cards, e.g. "Live demo" or "Live demo · account required". */
  statusNote: optional(z.string().min(1).optional()),
  /** Up to four short highlights listed on the home-page card. */
  highlights: optional(z.array(z.string().min(1)).max(4).default([])),
  /** "flagship" = one of the main case studies; "experiment" = a smaller build. */
  tier: z.enum(PROJECT_TIERS).default("flagship"),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(99),
  draft: z.boolean().default(false),
});

export const resumeLinkSchema = z.strictObject({
  repo: z.url("must be a full URL starting with https://").optional(),
  live: z.url("must be a full URL starting with https://").optional(),
});

export const resumeContactLinksSchema = z.strictObject({
  github: z.url("must be a full URL starting with https://").optional(),
  linkedin: z.url("must be a full URL starting with https://").optional(),
  website: z.url("must be a full URL starting with https://").optional(),
});

/** content/resume.mdx — the whole résumé in one editable file. */
export const resumeSchema = z.strictObject({
  name: z.string().min(1),
  headline: z.string().min(1),
  summary: z.string().min(1),
  location: z.string().min(1),
  email: z.string().min(3),
  phone: z.string().optional(),
  links: resumeContactLinksSchema,
  skills: z
    .array(
      z.strictObject({
        group: z.string().min(1),
        items: z.array(z.string().min(1)).min(1),
      }),
    )
    .min(1),
  projects: z
    .array(
      z.strictObject({
        title: z.string().min(1),
        tagline: z.string().min(1),
        caseStudy: z.string().min(1),
        links: resumeLinkSchema.optional(),
        bullets: z.array(z.string().min(1)).min(1),
      }),
    )
    .min(1),
  education: z.array(
    z.strictObject({
      school: z.string().min(1),
      degree: z.string().min(1),
      details: z.string().optional(),
      period: z.string().optional(),
    }),
  ),
});

export const articleSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(300),
  date: dateString,
  tags: z.array(z.string().min(1)).min(1),
  readingTime: optional(z.number().int().min(1).max(120).optional()),
  /** Optional search-result title (max 95 characters). Without it the title is used. */
  seoTitle: optional(z.string().min(1).max(95).optional()),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectSchema>;
export type ArticleFrontmatter = z.infer<typeof articleSchema>;
export type Pipeline = z.infer<typeof pipelineSchema>;
export type ResumeFrontmatter = z.infer<typeof resumeSchema>;
