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
    "I'm Bekalu Tamene, an AI Engineer focused on intelligent systems and automation. I build practical AI-powered systems spanning research intelligence, agentic workflows, business automation, and market intelligence.",
  location: {
    city: "Addis Ababa",
    country: "Ethiopia",
    timeZone: "Africa/Addis_Ababa",
  },
  /** Shown as a status line in the hero, résumé and contact pages. */
  availability: "Open to AI engineering roles and automation projects",
} as const;

/** Primary and secondary calls to action on the homepage. */
export const homeCtas = {
  primary: { label: "Explore My Work", href: "/work" },
  secondary: { label: "Contact Me", href: "/contact" },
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
 * Headline numbers ("proof strip"). Each is a verifiable fact from the
 * public repositories (as of December 2026). Update them when things grow.
 */
export const heroStats = [
  { value: 4, suffix: "", label: "flagship systems built end to end" },
  { value: 3, suffix: "", label: "live deployments in production" },
  { value: 2500, suffix: "+", label: "automated tests across my repos" },
  { value: 29, suffix: "", label: "architecture decision records" },
] as const;

/** Tool/stack marquee for the homepage. */
export const stackTicker = [
  "Python", "FastAPI", "Pydantic", "PostgreSQL", "SQLite", "React 19",
  "Next.js 16", "TypeScript", "Tailwind v4", "Docker", "Groq gpt-oss",
  "Jina Embeddings", "Redis", "Supabase", "GitHub Actions", "OpenTelemetry",
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
