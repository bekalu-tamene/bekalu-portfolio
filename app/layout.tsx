import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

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
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
