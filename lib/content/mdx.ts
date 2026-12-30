import { evaluate } from "@mdx-js/mdx";
import * as jsxRuntime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { Root } from "hast";
import { highlightCodeBlocks } from "./highlight";
import { ContentError } from "./errors";
import { mdxComponents } from "@/components/content/mdx-components";

/**
 * MDX renderer — compiles Markdown/MDX to a React tree on the server at
 * build time. No client JS is shipped for content.
 *
 *   remark-gfm     tables, task lists, autolinks (GitHub-flavoured Markdown)
 *   rehype-slug    id attributes on headings (linkable, table of contents)
 *   highlight.ts   syntax-highlighted code blocks (light + dark tokens)
 */

/** Turns a parser error into a message that names the file and the fix. */
function explain(file: string, error: unknown): ContentError {
  const reason = error instanceof Error ? error.message : String(error);
  let hint: string;
  if (/U\+0021|before name|<!/.test(reason)) {
    hint = "MDX files cannot contain HTML comments (<!-- ... -->). Replace them with {/* ... */} on their own line.";
  } else if (/Could not find the closing tag|Unexpected end of file/i.test(reason)) {
    hint = "A tag or component is not closed. Check that every <Tag> has a matching </Tag> or ends with />.";
  } else if (/before self-closing|U\+002F|U\+003C|Unexpected character/i.test(reason)) {
    hint = "A raw < or { in the text confuses MDX. Write &lt; and &#123; instead, or wrap the text in code with `backticks`.";
  } else {
    hint = "Check the Markdown near the reported position: common causes are an HTML comment (use {/* */}), an unclosed tag, a raw < or { in text, or a component name that is not imported.";
  }
  return new ContentError(
    `Could not render ${file}.\n  Reason: ${reason}\n  Fix: ${hint}\n  Run "npm run validate:content" for plain-English checks on every content file.`,
  );
}

export async function renderMdx(source: string, file = "the content file"): Promise<React.ReactElement> {
  let MDXBody: (props: { components?: typeof mdxComponents }) => React.ReactElement;
  try {
    ({ default: MDXBody } = await evaluate(source, {
      ...jsxRuntime,
      remarkPlugins: [remarkGfm],
      // A plain async transformer in @mdx-js/mdx's own plugin shape
      rehypePlugins: [rehypeSlug, () => (tree: Root) => highlightCodeBlocks(tree)],
    }));
  } catch (error) {
    throw explain(file, error);
  }
  return MDXBody({ components: mdxComponents });
}
