import type { Element, ElementContent, Root } from "hast";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import langPython from "shiki/langs/python.mjs";
import langTs from "shiki/langs/tsx.mjs";
import langJs from "shiki/langs/javascript.mjs";
import langBash from "shiki/langs/bash.mjs";
import langJson from "shiki/langs/json.mjs";
import langYaml from "shiki/langs/yaml.mjs";
import langSql from "shiki/langs/sql.mjs";
import langPowershell from "shiki/langs/powershell.mjs";
import themeDark from "shiki/themes/github-dark-high-contrast.mjs";
import themeLight from "shiki/themes/github-light-high-contrast.mjs";

/**
 * Syntax highlighting for Markdown code blocks, written directly against the
 * highlighter (no plugin package needed, so it works with @mdx-js/mdx's own
 * unified version). Output carries light colours as the default and dark
 * colours as `--shiki-dark` CSS variables; globals.css switches between them.
 *
 * ```python title="path/to/file.py"  →  highlighted, with a file label
 * ```bash                          →  highlighted
 * ```unknown-language              →  left as plain code
 */
const LIGHT = "github-light-high-contrast";
const DARK = "github-dark-high-contrast";

let highlighterPromise: Promise<HighlighterCore> | null = null;
function getHighlighter() {
  highlighterPromise ??= createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    themes: [themeLight, themeDark],
    langs: [langPython, langTs, langJs, langBash, langJson, langYaml, langSql, langPowershell],
  });
  return highlighterPromise;
}

const ALIASES: Record<string, string> = {
  py: "python",
  tsx: "tsx",
  ts: "tsx",
  jsx: "tsx",
  js: "javascript",
  mjs: "javascript",
  sh: "bash",
  shell: "bash",
  console: "bash",
  yml: "yaml",
  ps1: "powershell",
  "": "text",
};

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

function isElement(node: unknown): node is Element {
  return typeof node === "object" && node !== null && (node as { type?: string }).type === "element";
}
function isRoot(node: unknown): node is Root {
  return typeof node === "object" && node !== null && (node as { type?: string }).type === "root";
}

/** Collect every <pre><code> block in the tree (the <code> elements). */
function findCodeBlocks(node: unknown, found: Element[]) {
  if (isElement(node) && node.tagName === "pre") {
    const code = node.children.find((c) => isElement(c) && c.tagName === "code");
    if (code && isElement(code)) found.push(code);
    return;
  }
  if (!isElement(node) && !isRoot(node)) return;
  for (const child of (node as { children?: unknown[] }).children ?? []) findCodeBlocks(child, found);
}

/** Every <pre> in a document (code blocks can scroll horizontally on phones). */
function findPres(node: unknown, found: Element[]) {
  if (isElement(node) && node.tagName === "pre") found.push(node);
  if (!isElement(node) && !isRoot(node)) return;
  for (const child of (node as { children?: unknown[] }).children ?? []) findPres(child, found);
}

export async function highlightCodeBlocks(tree: Root): Promise<Root> {
  // Keyboard users must be able to focus a horizontally scrolling code block.
  const pres: Element[] = [];
  findPres(tree, pres);
  for (const pre of pres) pre.properties.tabIndex = 0;

  const blocks: Element[] = [];
  findCodeBlocks(tree, blocks);
  if (blocks.length === 0) return tree;

  const highlighter = await getHighlighter();
  for (const code of blocks) {
    const classes = code.properties.className;
    const classList = Array.isArray(classes) ? classes.map(String) : typeof classes === "string" ? [classes] : [];
    const langClass = classList.find((c) => c.startsWith("language-"));
    const rawLang = langClass ? langClass.slice("language-".length) : "";
    const lang = ALIASES[rawLang] ?? rawLang;
    const meta = String(code.properties.meta ?? code.properties.dataMeta ?? "");
    const title = /(?:^|\s)title="([^"]+)"/.exec(meta)?.[1] ?? /(?:^|\s)title=([^\s"]+)/.exec(meta)?.[1];

    if (!lang || !highlighter.getLoadedLanguages().includes(lang)) {
      code.properties.className = [...classList, "language-" + (rawLang || "text")];
      if (title) code.properties.dataTitle = title;
      continue;
    }

    const source = textOf(code);
    // codeToHast returns a hast <root>; its first child is the highlighted <pre>
    const root = highlighter.codeToHast(source, { lang, themes: { light: LIGHT, dark: DARK } });
    const pre = root.children.find((c): c is Element => isElement(c) && c.tagName === "pre");
    if (!pre) continue;
    code.children = pre.children;
    code.properties.className = [...classList.filter((c) => c !== langClass), `language-${lang}`, "shiki"];
    code.properties.style = String(pre.properties.style ?? "");
    if (title) code.properties.dataTitle = title;
  }
  return tree;
}
