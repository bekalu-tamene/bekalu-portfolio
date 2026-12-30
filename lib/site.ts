/**
 * ============================================================================
 *  YOUR INFO — edit this file to change who you are across the whole site.
 * ============================================================================
 *  Everything about YOU that is not a project or an article lives here:
 *  name, headline, links, contact channels and the headline numbers.
 *  Save the file and the dev server (`npm run dev`) reloads instantly.
 *
 *  Projects live in   content/projects/<slug>/project.mdx
 *  Articles live in   content/journal/<slug>/article.mdx
 *  Longer bio/résumé  → lib/profile.ts
 * ============================================================================
 */

export const site = {
  name: "Bekalu Tamene",
  initials: "BT",
  role: "AI Engineer",
  specialization: "Intelligent Systems & Automation",
  /** Brand headline (homepage h1). */
  headline: "Engineering Intelligent Systems for Real-World Problems.",
  /** One-sentence positioning statement used in meta descriptions. */
  statement:
    "I build intelligent systems that turn complex workflows, information, and real-world problems into practical AI-powered solutions.",
  /** Homepage supporting introduction. */
  intro:
    "I'm Bekalu Tamene, an AI Engineer building agentic workflows, knowledge-grounded LLM applications, and full-stack AI products. I work across the system — from model integration and data retrieval to APIs, evaluation, security, and deployment — turning technical ideas into software people can actually use.",
  /** The meta description of the home page (search results show about 155 characters). */
  searchDescription:
    "Bekalu Tamene is an AI Engineer building agentic workflows, knowledge-grounded LLM applications and full-stack AI products for real-world problems.",
  /** The line above the headline: role · focus · place (joined with "·" by the hero). */
  eyebrow: ["AI Engineer", "Applied AI & Agentic Systems", "Addis Ababa, Ethiopia"],
  /** What the work centres on; shown under the hero calls to action. */
  specializations: [
    "Agentic AI & Workflows",
    "RAG & Knowledge Systems",
    "AI Product Engineering",
    "Business Process Automation",
  ],
  location: {
    city: "Addis Ababa",
    country: "Ethiopia",
    timeZone: "Africa/Addis_Ababa",
  },
  /** Shown as a status line in the hero, résumé and contact pages. */
  availability: "Open to AI engineering roles, internships, and selected automation projects.",
  /** Short version for badges, e.g. on the home-page portrait. */
  availabilityShort: "Open to work",
} as const;

/** Primary and secondary calls to action on the homepage. */
export const homeCtas = {
  primary: { label: "Explore Selected Work", href: "/work" },
  secondary: { label: "View Résumé", href: "/resume" },
} as const;

export const navItems = [
  { href: "/work", label: "Work" },
  { href: "/journal", label: "Journal" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
] as const;

/**
 * Contact channels. GitHub and LinkedIn are the primary professional
 * platforms (shown everywhere); Facebook is secondary (footer/contact).
 */
export const contactChannels = [
  {
    key: "github",
    label: "GitHub",
    handle: "github.com/bekalu-tamene",
    href: "https://github.com/bekalu-tamene",
    primary: true,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/bekalu-tamene-81057a343",
    href: "https://www.linkedin.com/in/bekalu-tamene-81057a343",
    primary: true,
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "web.facebook.com/bekaluai",
    href: "https://web.facebook.com/bekaluai",
    primary: false,
  },
] as const;

export const email = "bekalutamene160@gmail.com";

/**
 * Headline numbers ("proof strip"). Each is a fact from the public
 * repositories or the live deployments, with a short note saying exactly
 * what is counted. `note` is optional. `href` links the number to the page
 * where it can be checked. Update them when things grow.
 */
export const heroStats = [
  { value: 4, label: "Selected engineering systems", note: "ATLAS, OpsMesh, MarketPulse AI and UAT Prep Pro", href: "/work" },
  { value: 4, label: "Live project deployments", note: "public demos you can open today", href: "/work" },
  { value: 2282, suffix: "", label: "Passing automated tests", note: "across OpsMesh (970) and MarketPulse AI (1,203 + 109)", href: "/work/opsmesh" },
  { value: 29, label: "Architecture decision records", note: "written down in MarketPulse AI", href: "/work/marketpulse-ai" },
] as const;

/**
 * The public address of the site, in this order:
 *   1. NEXT_PUBLIC_SITE_URL — your setting (set it on Vercel; see .env.example)
 *   2. Vercel's own address for the deployment (found automatically on Vercel)
 *   3. a placeholder (local work only)
 * It drives the sitemap, RSS, canonical links and structured data, so it must
 * be the real address in production. A trailing slash is tolerated.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "https://example.com")
).replace(/\/+$/, "");

/**
 * The token for the google-site-verification meta tag, read from
 * NEXT_PUBLIC_GOOGLE_VERIFICATION.
 *
 * Search Console shows a complete tag
 * (`<meta name="google-site-verification" content="TOKEN" />`) and it is easy
 * to paste that whole line into a variable. Emitted as-is, the page would carry
 * an escaped tag inside its content attribute and verification would fail
 * without saying why. So both forms are accepted: the bare token, or the whole
 * tag (only its content is used). Anything else yields no tag at all.
 */
export function verificationToken(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  const quoted = value.includes("<") ? value.match(/content\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i) : null;
  const candidate = (quoted ? quoted[1] ?? quoted[2] ?? quoted[3] : value)?.trim() ?? "";
  return /^[A-Za-z0-9_-]{16,}$/.test(candidate) ? candidate : undefined;
}
