import type { MetadataRoute } from "next";

/**
 * Web app manifest (Phase 6). Minimal, honest entry: name, theme
 * color from the design tokens, and the icon set. Makes the site
 * installable / bookmark-friendly on mobile without pretending to
 * be an offline app.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bekalu Tamene — AI Engineer",
    short_name: "BT",
    description:
      "Personal AI engineering portfolio: intelligent systems, agentic AI, automation.",
    start_url: "/",
    display: "browser",
    background_color: "#0a0f1a",
    theme_color: "#0a0f1a",
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
