#!/usr/bin/env node
/**
 * build-og.mjs — `npm run og`
 *
 * Draws the 1200x630 share cards (public/icons/og/*.png) that social networks
 * show when a link to the site is posted — one default card, one for the
 * journal, and one per published project — using the titles and numbers from content/.
 *
 * Needs Playwright's bundled browser once:
 *   npm install --save-dev playwright
 *   npx playwright install chromium
 * Everything else (fonts, text) comes from the project; nothing is downloaded
 * when the script runs.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "icons", "og");
const W = 1200;
const H = 630;

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error("[og] Playwright is not installed. Run these two commands once, then retry:");
  console.error("      npm install --save-dev playwright");
  console.error("      npx playwright install chromium");
  process.exit(1);
}

// ---- data (frontmatter only) ------------------------------------------------
const read = (dir, file) => {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
    .map((d) => ({ slug: d.name, ...matter(fs.readFileSync(path.join(abs, d.name, file), "utf8")).data }));
};
const projects = read("content/projects", "project.mdx");
const articles = read("content/journal", "article.mdx");
const sortKey = (p) => [
  p.tier === "flagship" || p.tier === undefined ? 0 : 1,
  p.featured ? 0 : 1,
  p.order ?? 99,
  -Number(p.year ?? 0),
];
// drafts are not public, so they get no share card
const publicProjects = projects.filter((p) => !p.draft);
publicProjects.sort((a, b) => {
  const ka = sortKey(a);
  const kb = sortKey(b);
  for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
  return 0;
});

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const font = (name) => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, "public", "fonts", name)).toString("base64")}`;

const css = `
@font-face { font-family: "Instrument Sans"; font-weight: 400 700; font-stretch: 75% 100%; src: url("${font("InstrumentSans-Variable.woff2")}") format("woff2"); }
@font-face { font-family: "Instrument Serif"; font-style: italic; font-weight: 400; src: url("${font("InstrumentSerif-Italic.woff2")}") format("woff2"); }
@font-face { font-family: "JetBrains Mono"; font-weight: 100 800; src: url("${font("JetBrainsMono-Variable.woff2")}") format("woff2"); }
* { box-sizing: border-box; }
html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
body { background: #0b0c0e; color: #f3f0ea; font-family: "Instrument Sans", "Segoe UI", system-ui, sans-serif; position: relative; }
.bg { position: absolute; inset: 0; background:
  radial-gradient(760px 420px at 84% 8%, GLOW66 0%, transparent 66%),
  radial-gradient(560px 380px at 6% 100%, GLOW2a 0%, transparent 70%),
  linear-gradient(160deg, #15161a 0%, #0b0c0e 70%); }
.grid { position: absolute; inset: 0; background-image:
  linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px); background-size: 60px 60px;
  -webkit-mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 75%); }
.wrap { position: absolute; inset: 0; padding: 56px 64px; display: flex; flex-direction: column; }
.kicker { font: 500 17px/1.2 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .16em; text-transform: uppercase; color: #ffb224; max-width: 760px; white-space: nowrap; }
.kicker .dim { color: #807c75; }
h1 { font: 600 74px/1 "Instrument Sans", sans-serif; font-stretch: 82%; letter-spacing: -0.035em; margin: 22px 0 0; max-width: 1070px; text-wrap: balance; }
h1 .i { font: italic 400 84px/1 "Instrument Serif", serif; font-stretch: 100%; letter-spacing: -0.01em; }
p.lede { font: 400 24px/1.4 "Instrument Sans", sans-serif; color: #b8b4ac; margin: 22px 0 0; max-width: 940px; }
.tags { display: flex; gap: 10px; margin-top: 26px; flex-wrap: wrap; max-width: 760px; }
.chips { display: flex; gap: 12px; margin-top: auto; flex-wrap: wrap; }
.chip { display: inline-flex; align-items: center; gap: 10px; height: 44px; padding: 0 18px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); font: 600 17px "Instrument Sans", sans-serif; }
.chip b { font: 700 26px "Instrument Sans", sans-serif; font-stretch: 85%; color: #f3f0ea; }
.tag { display: inline-flex; align-items: center; height: 38px; padding: 0 16px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,.14); font: 500 15px/1 "JetBrains Mono", ui-monospace, monospace; color: #cfcac1; }
.brand { position: absolute; right: 64px; top: 56px; display: flex; align-items: center; gap: 12px; font: 600 20px "Instrument Sans", sans-serif; }
.mark { width: 40px; height: 40px; border-radius: 10px; background: #f3f0ea; display: grid; place-items: center; }
.mark svg { width: 26px; height: 26px; }
.big { position: absolute; right: 48px; bottom: 96px; font: 700 300px/1 "Instrument Sans", sans-serif; font-stretch: 80%; letter-spacing: -0.06em;
  color: transparent; -webkit-text-stroke: 1.5px rgba(255,255,255,.10); }
`;
const MARK = '<svg viewBox="0 0 32 32"><path d="M8 7h8.5a5 5 0 0 1 0 10H8zm0 10h10a5 5 0 0 1 0 10H8z" fill="none" stroke="#0b0c0e" stroke-width="2.6" stroke-linejoin="round"/></svg>';
const BRAND = `<div class="brand"><span class="mark">${MARK}</span>Bekalu Tamene</div>`;
const page = (body, glow) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css.replace(/GLOW(?=66|2a)/g, glow)}</style></head><body><div class="bg"></div><div class="grid"></div>${body}</body></html>`;

const GLOWS = { atlas: "#7c8cff", opsmesh: "#6366f1", "marketpulse-ai": "#8b5cf6", "uat-prep-pro": "#a855f7", "legacy-portal-automator": "#2dd4bf" };
const cards = new Map();
cards.set(
  "home",
  page(
    `${BRAND}<div class="wrap">
      <div class="kicker">AI Engineer <span class="dim">— Intelligent Systems &amp; Automation</span></div>
      <h1>Engineering <span class="i">Intelligent</span> Systems for <span class="i">Real-World</span> Problems.</h1>
      <p class="lede">Evidence-grounded research agents, human-supervised workflow agents, and market-intelligence platforms — built so that what an AI system did can always be inspected.</p>
      <div class="chips"><span class="chip"><b>4</b> flagship systems</span><span class="chip"><b>3</b> live deployments</span><span class="chip"><b>2,500+</b> tests</span></div>
    </div>`,
    "#ffb224",
  ),
);
cards.set(
  "journal",
  page(
    `${BRAND}<div class="wrap">
      <div class="kicker">Engineering journal</div>
      <h1>Notes from the <span class="i">build</span>.</h1>
      <p class="lede">Field notes on designing intelligent systems: what worked, what failed, and the reasoning in between — grounded in real repositories.</p>
      <div class="tags"><span class="tag">critic loops</span><span class="tag">approval gates</span><span class="tag">evals</span><span class="tag">grounding</span></div>
      <div class="chips"><span class="chip"><b>${articles.length}</b> articles</span></div>
    </div>`,
    "#6ee7d8",
  ),
);
publicProjects.forEach((p, i) => {
  const metrics = (p.metrics ?? []).slice(0, 4).map((m) => `<span class="chip"><b>${esc(m.value)}</b>${esc(String(m.label).toLowerCase())}</span>`).join("");
  const tags = (p.tags ?? []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  cards.set(
    p.slug,
    page(
      `${BRAND}<div class="wrap">
        <div class="kicker">Case study <span class="dim">· ${esc(p.status ?? "active")} · ${esc(p.timeline ?? "")}</span></div>
        <h1>${esc(p.title)}</h1>
        <p class="lede">${esc(p.summary ?? "")}</p>
        <div class="tags">${tags}</div>
        <div class="chips">${metrics}</div>
      </div>
      <div class="big">0${i + 1}</div>`,
      GLOWS[p.slug] ?? "#ffb224",
    ),
  );
});

// ---- render -----------------------------------------------------------------
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox"] });
const pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const written = [];
for (const [slug, html] of cards) {
  await pg.setContent(html, { waitUntil: "load" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(300);
  const file = path.join(OUT, `${slug}.png`);
  await pg.screenshot({ path: file });
  written.push(file);
  console.log(`[og] ${slug}.png`);
}
await browser.close();
for (const name of fs.readdirSync(OUT)) {
  const file = path.join(OUT, name);
  if (name.endsWith(".png") && !written.includes(file)) {
    fs.rmSync(file, { force: true });
    console.log(`[og] removed old card ${name}`);
  }
}
console.log(`[og] OK — ${written.length} card(s) in public/icons/og.`);
