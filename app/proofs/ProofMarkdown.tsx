import Markdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import "katex/dist/katex.min.css";

// Preserve Markdown code examples while translating the legacy TeX delimiters.
function normalizeMath(text: string) {
  return text.replace(/(`+)[\s\S]*?\1|~~~[\s\S]*?~~~|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g,
    (original, code, inline, block) => {
      if (code || original.startsWith("~~~")) return original;
      if (block === undefined) return "$" + inline.trim() + "$";
      // Restore the missing escape in the published \!left(...\right) typo.
      const formula = block.trim().replaceAll("\\!left(", "\\!\\left(");
      return "\n\n$$\n" + formula + "\n$$\n\n";
    });
}

export default function ProofMarkdown({ children, inline = false, source, documentLinks }: {
  children: string; inline?: boolean; source?: string; documentLinks?: Record<string, string>;
}) {
  return <Markdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]} components={{
    ...(inline ? { p: "span" as const } : {}),
    a: ({ href, children }) => {
      const local = href && documentLinks?.[href.replace(/^\.\//, "")];
      const target = local ?? (source && href && !href.startsWith("#") ? new URL(href, source).href : href);
      return <a href={target}>{children}</a>;
    },
  }}>{normalizeMath(children)}</Markdown>;
}
