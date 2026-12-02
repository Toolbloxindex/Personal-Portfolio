import Markdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import type { Root } from "mdast";
import { cleanProofText } from "@/lib/proof-catalogue";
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

const leanTerms: Record<string, string> = {
  "G : Graffiti392.Graph n": "graph G on n vertices",
  "G.Connected": "connectedness of G",
  "G.Matches U s": "the matching for U and s",
  "G.degree v": "the degree of v in G",
  "G.exceptional": "the exceptional vertices of G",
  "G.gammaTwo": "the 2-domination number of G",
  "G.minimum": "a minimum 2-dominating set of G",
  "G.nbr v": "the neighbors of v in G",
  "G.two": "the 2-domination condition on G",
  "M : Fin 4 → Fin n → ℕ": "a four-by-n matrix M of natural numbers",
  "(ascPochhammer ℚ m).eval x": "the product of m successive factors beginning with x",
  "(descPochhammer ℚ k).eval x / k!": "the falling factorial at x of length k divided by k!",
  "ℚ_[p]": "the p-adic number field",
  "𝓝ˢ (Set.diagonal X)": "of the diagonal of X",
  "[propext, Classical.choice, Quot.sound]": "propositional extensionality, classical choice, and quotient soundness",
  "propext": "propositional extensionality",
  "p < ⊤": "the condition that p is finite",
  "EuclideanSpace ℝ (Fin d)": "d-dimensional real Euclidean space",
  "Module.rank ℤ": "the rank as an integer module",
  "ℝ≥0": "the nonnegative reals",
  "ENNReal": "the extended nonnegative reals",
  "Finset": "finite set",
  "Filtration": "filtration",
  "T2Space": "Hausdorff space",
};

function displayLeanTerm(value: string) {
  if (Object.hasOwn(leanTerms, value)) return leanTerms[value];
  if (/^Fin [a-z0-9]+$/i.test(value)) return `the ${value.slice(4)} indices starting at zero`;
  if (/^[a-z] : ℕ$/.test(value)) return `a natural number ${value[0]}`;
  if (/^M i (?:j|\(j\+1\)) < M (?:i|\(i\+1\)) (?:j|\(j\+1\))$/.test(value)) {
    return value.replace(/M (i|\(i\+1\)) (j|\(j\+1\))/g, (_, i, j) =>
      `M(${i.replace(/[()]/g, "")}, ${j.replace(/[()]/g, "")})`);
  }
  const identifier = /^(?:[A-Z][\w]*\.)+([a-zA-Z][\w]*)$/.exec(value)?.[1];
  if ((identifier && !/\.(?:lean|json|md|txt|py)$/i.test(value)) ||
      /^(?:[A-Z][a-z]+[A-Z]\w+|\w+_\w+|[a-z]+[A-Z]\w+|Dense|Infinite|Multiplicative|Subgroup)$/.test(value)) {
    return (identifier ?? value).replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("_", " ").toLowerCase();
  }
}

function omitLeanCode() {
  return (tree: Root) => {
    function strip(node: { children: Root["children"] }) {
      node.children = node.children.filter(child => {
        if (child.type === "code") {
          const lean = /^(?:lean[34]?|lean-lang)$/i.test(child.lang ?? "") ||
            !child.lang && /^\s*(?:import Mathlib\b|(?:private |noncomputable )?(?:theorem|lemma|def|abbrev|example|namespace)\s|#(?:check|print|eval)\s)/m.test(child.value) ||
            /^\s*(?:lake env )?lean\s+/m.test(child.value);
          return !lean;
        }
        if ("children" in child) strip(child as { children: Root["children"] });
        return true;
      });
    }
    strip(tree);
  };
}

export default function ProofMarkdown({ children, inline = false, source, documentLinks, nestedHeadings = false }: {
  children: string; inline?: boolean; source?: string; documentLinks?: Record<string, string>; nestedHeadings?: boolean;
}) {
  return <Markdown remarkPlugins={[remarkGfm, remarkMath, omitLeanCode]} rehypePlugins={[rehypeKatex]} components={{
    ...(inline ? { p: "span" as const } : {}),
    ...(nestedHeadings ? { h1: "h3", h2: "h4", h3: "h5", h4: "h6", h5: "h6" } as const : {}),
    code: ({ children, className }) => {
      const text = typeof children === "string" && displayLeanTerm(children);
      return text || <code className={className}>{children}</code>;
    },
    a: ({ href, children }) => {
      const local = href && documentLinks?.[href.replace(/^\.\//, "")];
      const target = local ?? (source && href && !href.startsWith("#") ? new URL(href, source).href : href);
      return <a href={target}>{children}</a>;
    },
  }}>{normalizeMath(cleanProofText(children))}</Markdown>;
}
