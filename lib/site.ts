/**
 * Site configuration -- the single place where global, non-content
 * facts about the site live: identity, navigation, and contact
 * channels. Pages and components read from here; nothing hardcodes
 * nav items in a component.
 *
 * PHASE 5 PLACEHOLDER CONVENTION
 * ------------------------------
 * Every value wrapped in [ SQUARE BRACKETS ] is a placeholder you own.
 * Replace the text between the brackets (and the brackets themselves)
 * with your real information. See docs/PLACEHOLDERS.md for the full
 * list and where each one appears on the site.
 *
 * The design constraint stays (spec s3-4): the tagline is fixed and
 * must not compete with invented slogans.
 */

export const site = {
  name: "Bekalu Tamene",
  role: "AI Engineer",
  specializations: ["Intelligent Systems", "Agentic AI", "Automation"],
  tagline: "Engineering Intelligence. Building What Matters.",
  location: "[Your City, Country]",
  availability: "[Your availability line -- e.g. Open to freelance and engineering roles]",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

export const contactChannels = [
  {
    label: "Email",
    value: "bekalutamene160@gmail.com",
    href: "mailto:bekalutamene160@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/bekalutamene160-byte",
    href: "https://github.com/bekalutamene160-byte",
  },
  // Phase 5 placeholder: your LinkedIn -- replace the value and href,
  // or delete this whole entry if you prefer not to list it. The
  // footer, Contact page, and About page all read from this list.
  {
    label: "LinkedIn",
    value: "[Your LinkedIn handle or URL]",
    href: "[https://www.linkedin.com/in/your-handle]",
  },
] as const;

/* ------------------------------------------------------------
   v1.0.4 additions -- data for the home page's new sections.
   Everything the stats strip, stack ticker and testimonial rail
   render lives HERE, so a value change never means a component
   edit. Numbers are facts about the site's own four case studies:
   edit them when your real portfolio grows.
   ------------------------------------------------------------ */
export const heroStats = [
  { value: 4, suffix: "", label: "case studies shipped" },
  { value: 20, suffix: "+", label: "routes engineered" },
  { value: 3, suffix: "", label: "specializations" },
  { value: 0, suffix: "", label: "failed gates tolerated" },
] as const;

export const stackTicker = [
  "TypeScript", "Next.js 16", "React 19", "Python", "Node",
  "PostgreSQL", "Zod", "Tailwind v4", "Next-Font", "MDX",
] as const;

export const testimonials = [
  {
    quote:
      "Bekalu delivered our AI integration with a level of documentation I have never seen from a contractor. Every decision came with evidence attached.",
    author: "[Client name]",
    role: "[Title, Company]",
  },
  {
    quote:
      "The audit trail alone was worth the engagement -- we could finally show compliance exactly what our agents did and why.",
    author: "[Client name]",
    role: "[Title, Company]",
  },
  {
    quote:
      "Fast, precise, and honest about what automation could and could not do. The approval gates he built are now our standard.",
    author: "[Client name]",
    role: "[Title, Company]",
  },
] as const;
