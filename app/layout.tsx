import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { site, siteUrl, contactChannels, email, navItems, verificationToken } from "@/lib/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CommandPalette } from "@/components/layout/command-palette";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { getArticleIndex, getProjectIndex } from "@/lib/content/registry";

/**
 * Runs before first paint: applies the saved theme (or the system
 * preference), flags JS availability, reduced-motion and View
 * Transition support on <html>. Nothing here ever throws.
 */
const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.className+=" js";try{var m=window.matchMedia;var s=localStorage.getItem("theme");var t=s==="light"||s==="dark"?s:(m&&m("(prefers-color-scheme: light)").matches?"light":"dark");d.setAttribute("data-theme",t);if(m&&m("(prefers-reduced-motion: reduce)").matches)d.className+=" no-motion";if(document.startViewTransition)d.className+=" vt";}catch(e){d.setAttribute("data-theme","dark")}})();`;

// Google Search Console ownership check. The simplest method needs no
// variable: the HTML file Search Console gives you sits in public/ and is
// served at the site root. The meta-tag method uses
// NEXT_PUBLIC_GOOGLE_VERIFICATION, which may hold the bare token or the whole
// <meta> tag (see verificationToken). When neither is set no tag is emitted.
const googleVerification = verificationToken(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  title: {
    default: `${site.name} · ${site.role} | ${site.specialization}`,
    template: `%s · ${site.name}`,
  },
  description: site.searchDescription,
  keywords: [
    site.name,
    "AI Engineer",
    "Intelligent Systems",
    "Automation",
    "Agentic AI",
    "RAG",
    "Ethiopia",
    "Addis Ababa",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  icons: { icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }] },
  openGraph: {
    type: "website",
    siteName: `${site.name} · ${site.role}`,
    title: `${site.name} · ${site.role}`,
    description: site.statement,
    url: "/",
    images: [{ url: "/icons/og/home.png", width: 1200, height: 630, alt: `${site.name} · ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.statement,
    images: ["/icons/og/home.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.statement,
  url: siteUrl,
  email: `mailto:${email}`,
  image: `${siteUrl}/images/portrait.jpg`,
  address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
  sameAs: contactChannels.map((c) => c.href),
  knowsAbout: ["Intelligent Systems", "Automation", "Agentic AI", "Retrieval-Augmented Generation"],
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [projects, articles] = await Promise.all([getProjectIndex(), getArticleIndex()]);
  const paletteItems = [
    ...[
      { href: "/", label: "Home" },
      ...navItems.map((n) => ({ href: n.href, label: n.label })),
    ].map((p) => ({ id: `page-${p.href}`, group: "Pages" as const, label: p.label, hint: p.href, href: p.href })),
    ...projects.map((p) => ({ id: `project-${p.slug}`, group: "Projects" as const, label: p.title, hint: p.timeline, href: `/work/${p.slug}` })),
    ...articles.map((a) => ({ id: `article-${a.slug}`, group: "Writing" as const, label: a.title, hint: a.date, href: `/journal/${a.slug}` })),
  ];
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <CommandPalette items={paletteItems} />
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
