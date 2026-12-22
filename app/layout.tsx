import type { Metadata } from "next";
import "./globals.css";
import "./fonts/fonts.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CommandPalette } from "@/components/layout/command-palette";

/**
 * v1.0.4: fonts are SELF-HOSTED (app/fonts/*.woff2 + fonts.css).
 * The previous next/font/google setup silently fell back to system
 * fonts whenever the build machine could not reach
 * fonts.googleapis.com -- which is exactly what the production log
 * showed (41 "Failed to download" warnings): every font on the site
 * was a fallback, so the whole design read as generic. Local
 * variable fonts load from the repo at build time, need no network,
 * and render identically on every machine.
 *
 * The CSS variables (--font-space-grotesk / --font-inter /
 * --font-jetbrains-mono) keep the same names the @theme tokens in
 * globals.css already bind to, so no token or utility changes.
 */

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
  ),
  title: {
    default: "Bekalu Tamene — AI Engineer",
    template: "%s — Bekalu Tamene",
  },
  description:
    "Bekalu Tamene is an AI Engineer specializing in intelligent systems, agentic AI, and automation. Engineering Intelligence. Building What Matters.",
  keywords: [
    "Bekalu Tamene",
    "AI Engineer",
    "Intelligent Systems",
    "Agentic AI",
    "AI Automation",
  ],
  authors: [{ name: "Bekalu Tamene" }],
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName: "Bekalu Tamene — AI Engineer",
    title: "Bekalu Tamene — AI Engineer",
    description:
      "Intelligent systems, agentic AI, and automation -- engineered end to end, with the reasoning visible.",
    url: "/",
    images: [
      {
        url: "/icons/og.svg",
        width: 1200,
        height: 630,
        alt: "Bekalu Tamene — AI Engineer portfolio",
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bekalu Tamene — AI Engineer",
    description:
      "Intelligent systems, agentic AI, and automation -- engineered end to end, with the reasoning visible.",
    images: ["/icons/og.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        {/* v1.0.5: film-grain overlay -- one fixed, pointer-transparent
            layer that gives the flat navy surfaces a physical texture.
            Decorative only; aria-hidden, no reduced-motion concerns. */}
        <div className="grain-overlay" aria-hidden="true" />
        {/* Skip link: the first focusable element on every page, for
            keyboard users (spec s43 -- the site must be usable
            without a mouse). */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-(--z-overlay) focus:rounded-card focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-ice"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        {/* v1.0.4: K / Ctrl-K command palette (site-wide), rendered
            once here so every page gets keyboard navigation. */}
        <CommandPalette />
      </body>
    </html>
  );
}
