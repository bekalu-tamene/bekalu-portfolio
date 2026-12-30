/**
 * ============================================================================
 *  ABOUT (long form) + PRINCIPLES — edit this file to change them.
 *  Plain text between the quotes. Keep claims true and specific — every
 *  number can be checked in the public repositories.
 *
 *  The résumé itself lives in content/resume.mdx (beginner-editable).
 *  Identity / links / headline numbers → lib/site.ts
 * ============================================================================
 */

export const about = {
  /** Paragraphs for the About page (first person). */
  paragraphs: [
    "I'm Bekalu Tamene, an AI engineer in Addis Ababa. I design and build software systems around large language models: agentic workflows that stay under human control, retrieval-grounded applications that show their evidence, and the full-stack products around them.",
    "Reliability, security and evaluation are design constraints in my work, not afterthoughts. My systems (ATLAS, OpsMesh, MarketPulse AI and UAT Prep Pro) were built end to end and in public: the repositories carry their tests, evaluation suites and decision records, so every claim on this site can be checked against the code.",
    "I'm pursuing a B.Sc. in Mechanical Engineering at Addis Ababa University. The engineering habit behind it — understand the process and its failure modes before you automate it — is how I approach every intelligent system.",
  ],
} as const;

/** How the work gets done — used on About, Capabilities and the résumé. */
export const principles = [
  {
    title: "Evidence before claims",
    body: "Every number on this site traces to a repository, an evaluation file or a CI badge. If I can't show it, I don't say it.",
  },
  {
    title: "Ground first, generate second",
    body: "Retrieval, deterministic computation and validation come before the model's prose. The model explains; the system decides.",
  },
  {
    title: "Guardrails are the product",
    body: "Autonomy runs inside budgets, approval gates and audit trails. The constraint is what makes an agent deployable.",
  },
  {
    title: "Build for inspection",
    body: "Run traces, checkpoints and evaluation fixtures ship with the feature, not after it.",
  },
] as const;

