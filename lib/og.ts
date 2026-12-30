import "server-only";
import fs from "node:fs";
import path from "node:path";

const DEFAULT_CARD = "/icons/og/home.png";

/**
 * Share-card image for a page. A project only gets its own card when
 * `public/icons/og/<slug>.png` exists (see `npm run og`); otherwise every
 * page falls back to the default card instead of pointing at a missing file.
 */
export function ogImage(slug?: string): string {
  if (!slug) return DEFAULT_CARD;
  try {
    const file = path.join(process.cwd(), "public", "icons", "og", `${slug}.png`);
    if (fs.existsSync(file)) return `/icons/og/${slug}.png`;
  } catch {
    // unreadable filesystem (unlikely) — fall through to the default card
  }
  return DEFAULT_CARD;
}
