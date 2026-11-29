import Markdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";

// Preserve code examples while translating GitHub-specific and legacy math delimiters.
function normalizeMath(text: string) {
  return text.replace(/\$`([\s\S]*?)`\$|(`+)[\s\S]*?\2|~~~[\s\S]*?~~~|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
    (original, protectedInline, code, inline, block) => {
      if (code || original.startsWith("~~~")) return original;
      if (block === undefined) return "$" + (protectedInline ?? inline).trim() + "$";
      // Restore the missing escape in the published \!left(...\right) typo.
      const formula = block.trim().replaceAll("\\!left(", "\\!\\left(");
      return "\n\n$$\n" + formula + "\n$$\n\n";
    });
}

export default function ProofMarkdown({ children, inline = false, source, documentLinks, nestedHeadings = false }: {
  children: string; inline?: boolean; source?: string; documentLinks?: Record<string, string>; nestedHeadings?: boolean;
}) {
  return <Markdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]} components={{
    ...(inline ? { p: "span" as const } : {}),
    ...(nestedHeadings ? { h1: "h3", h2: "h4", h3: "h5", h4: "h6", h5: "h6" } as const : {}),
    a: ({ href, children }) => {
      const local = href && documentLinks?.[href.replace(/^\.\//, "")];
      const target = local ?? (source && href && !href.startsWith("#") ? new URL(href, source).href : href);
      return <a href={target}>{children}</a>;
    },
  }}>{normalizeMath(children)}</Markdown>;
}
