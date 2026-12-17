import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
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
      </body>
    </html>
  );
}
