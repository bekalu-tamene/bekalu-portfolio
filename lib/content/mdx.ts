import { evaluate } from "@mdx-js/mdx";
import * as jsxRuntime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

/**
 * MDX renderer -- compiles MDX source to a React element tree inside a
 * server component, at build time. No client JS is shipped for content.
 *
 * The pipeline (see PHASE-02-LEARNING.md):
 *   MDX string
 *     -> remark-gfm (GitHub-flavored markdown: tables, autolinks, task lists)
 *     -> rehype-slug (adds id attributes to headings so headings are linkable)
 *     -> evaluate() with React 19's jsx-runtime
 *     -> a React element the page component can place in the tree
 */

export async function renderMdx(source: string): Promise<React.ReactElement> {
  const { default: MDXBody } = await evaluate(source, {
    ...jsxRuntime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return MDXBody({});
}
