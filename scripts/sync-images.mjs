#!/usr/bin/env node
/**
 * sync-images.mjs — copies pictures from content/ folders into public/.
 *
 * You never run this by hand: `npm run dev`, `npm run build` and
 * `npm run check` call it automatically.
 *
 *   content/projects/<slug>/cover.png      -> public/images/projects/<slug>/cover.png
 *   content/projects/<slug>/gallery/a.jpg  -> public/images/projects/<slug>/gallery/a.jpg
 *   content/journal/<slug>/cover.png       -> public/images/journal/<slug>/cover.png
 *
 * Only the files inside content/ are yours to edit; the copies in
 * public/ are generated and safe to delete at any time.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const PUBLIC = path.join(ROOT, "public", "images");
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

let copied = 0;
let removed = 0;

function copyIfChanged(src, dest) {
  const destDir = path.dirname(dest);
  fs.mkdirSync(destDir, { recursive: true });
  if (fs.existsSync(dest)) {
    const a = fs.statSync(src);
    const b = fs.statSync(dest);
    if (a.size === b.size && a.mtimeMs <= b.mtimeMs) return;
  }
  fs.copyFileSync(src, dest);
  copied += 1;
}

for (const kind of ["projects", "journal"]) {
  const kindDir = path.join(CONTENT, kind);
  const targetRoot = path.join(PUBLIC, kind);
  if (!fs.existsSync(kindDir)) continue;
  // Remove generated folders for slugs that no longer exist in content/
  if (fs.existsSync(targetRoot)) {
    for (const existing of fs.readdirSync(targetRoot)) {
      if (!fs.existsSync(path.join(kindDir, existing))) {
        fs.rmSync(path.join(targetRoot, existing), { recursive: true, force: true });
        removed += 1;
      }
    }
  }
  for (const slug of fs.readdirSync(kindDir, { withFileTypes: true })) {
    if (!slug.isDirectory() || slug.name.startsWith("_") || slug.name.startsWith(".")) continue;
    const slugDir = path.join(kindDir, slug.name);
    const targetDir = path.join(targetRoot, slug.name);
    const expected = new Set();
    // cover image next to the .mdx file
    for (const name of fs.readdirSync(slugDir)) {
      const ext = path.extname(name).toLowerCase();
      if (IMAGE_EXT.has(ext) && name.toLowerCase().startsWith("cover")) {
        const dest = path.join(targetDir, `cover${ext}`);
        copyIfChanged(path.join(slugDir, name), dest);
        expected.add(dest);
      }
    }
    // optional gallery folder
    const gallery = path.join(slugDir, "gallery");
    if (fs.existsSync(gallery) && fs.statSync(gallery).isDirectory()) {
      for (const name of fs.readdirSync(gallery)) {
        if (IMAGE_EXT.has(path.extname(name).toLowerCase())) {
          const dest = path.join(targetDir, "gallery", name);
          copyIfChanged(path.join(gallery, name), dest);
          expected.add(dest);
        }
      }
    }
    // Remove generated files that no longer have a source in content/
    if (fs.existsSync(targetDir)) {
      for (const existing of fs.readdirSync(targetDir, { withFileTypes: true })) {
        const full = path.join(targetDir, existing.name);
        if (existing.isDirectory()) {
          for (const g of fs.readdirSync(full)) {
            const gf = path.join(full, g);
            if (!expected.has(gf)) {
              fs.rmSync(gf, { force: true });
              removed += 1;
            }
          }
        } else if (!expected.has(full)) {
          fs.rmSync(full, { force: true });
          removed += 1;
        }
      }
    }
  }
}

console.log(`[sync-images] OK — ${copied} image(s) copied, ${removed} stale folder(s)/file(s) removed.`);
