/**
 * Site configuration -- the single place where global, non-content
 * facts about the site live: identity, navigation, and contact
 * channels. Pages and components read from here; nothing hardcodes
 * nav items in a component.
 *
 * Spec Part I s3-4: personal identity of the owner; tagline is fixed
 * ("Engineering Intelligence. Building What Matters.") and must not
 * compete with invented slogans.
 */

export const site = {
  name: "Bekalu Tamene",
  role: "AI Engineer",
  specializations: ["Intelligent Systems", "Agentic AI", "Automation"],
  tagline: "Engineering Intelligence. Building What Matters.",
  location: "Addis Ababa, Ethiopia",
  availability: "Open to international freelance and engineering roles",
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
] as const;
