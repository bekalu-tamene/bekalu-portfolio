import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawn } from "node:child_process";

/**
 * Shared helpers for the "add new content" wizards. Everything here is
 * written for people who have never edited a project before: plain questions,
 * sensible defaults, and the file opened for editing at the end.
 */

export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "new-entry";

export const isValidSlug = (slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

/** True when the script can ask questions (a real terminal, not a pipe). */
export const canPrompt = () => process.stdin.isTTY && process.stdout.isTTY;

const rl = () => readline.createInterface({ input: process.stdin, output: process.stdout });

/**
 * ask(question, { default, validate }) — one question, Enter accepts the default.
 * Returns the answer (or the default) and re-asks until validate() returns null.
 */
export async function ask(question, { default: fallback = "", validate = () => null } = {}) {
  const interface$ = rl();
  try {
    for (;;) {
      const hint = fallback ? ` [${fallback}]` : "";
      const answer = (await interface$.question(`? ${question}${hint}: `)).trim();
      const value = answer || fallback;
      const problem = validate(value);
      if (!problem) return value;
      console.log(`  ✗ ${problem}\n`);
    }
  } finally {
    interface$.close();
  }
}

export async function confirm(question, fallback = true) {
  const answer = await ask(`${question} (y/n)`, {
    default: fallback ? "y" : "n",
    validate: (v) => (/^[yn]$/i.test(v) ? null : "Answer y or n."),
  });
  return answer.toLowerCase() === "y";
}

export function list(value, fallback) {
  if (!value) return fallback;
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

export function writeEntry(dir, file, content) {
  const target = path.join(process.cwd(), dir, file);
  if (fs.existsSync(target)) fail(`Refusing to overwrite ${path.join(dir, file)} — it already exists.`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
  return target;
}

export function printNext(steps) {
  console.log("\nNext steps:");
  steps.forEach((s, i) => console.log(`  ${i + 1}. ${s}`));
}

/** Opens the new file in the default editor (Notepad on Windows). */
export function offerToOpen(target) {
  if (!canPrompt()) return null;
  return confirm("Open the file now to start writing?").then((yes) => {
    if (!yes) return;
    const absolute = path.resolve(target);
    const [cmd, args] =
      process.platform === "win32"
        ? ["notepad", [absolute]]
        : process.platform === "darwin"
          ? ["open", [absolute]]
          : ["xdg-open", [absolute]];
    try {
      spawn(cmd, args, { detached: true, stdio: "ignore" }).unref();
    } catch {
      /* no editor available: the path was printed above */
    }
  });
}
