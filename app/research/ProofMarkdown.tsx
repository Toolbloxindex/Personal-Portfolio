import Markdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import type { Root } from "mdast";
import { cleanProofText } from "@/lib/proof-catalogue";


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

// Reader text can come from older tagged proof editions.
function useReaderWording() {
  return (tree: Root) => {
    function visit(node: Root["children"][number] | Root) {
      if (node.type === "text") {
        node.value = node.value.replace(/\bPrior work\b/g, "Related results")
          .replace(/\bprior work\b/g, "earlier research")
          .replace(/\bvertical precedence\b/g, "vertical order")
          .replace(/\bin question\b/g, "under consideration")
          .replace(/\bquestions?\b/gi, word => {
            const problem = word.toLowerCase().endsWith("s") ? "problems" : "problem";
            if (word === word.toUpperCase()) return problem.toUpperCase();
            return word[0] === word[0].toUpperCase() ? problem[0].toUpperCase() + problem.slice(1) : problem;
          });
      }
      if ("children" in node) node.children.forEach(child => visit(child as Root["children"][number]));
    }
    visit(tree);
  };
}

function addProofAnchors(prefix?: string) {
  return (tree: Root) => {
    if (!prefix) return;
    const anchors = new Map<string, string>();
    const repeats = new Map<string, number>();
    for (const child of tree.children) {
      if (child.type !== "heading") continue;
      const slug = child.children.map(part => "value" in part ? part.value : "").join("")
        .toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").trim().replace(/ +/g, "-");
      if (!slug) continue;
      const count = repeats.get(slug) ?? 0;
      repeats.set(slug, count + 1);
      const anchor = count ? `${slug}-${count}` : slug;
      const id = `${prefix}-${anchor}`;
      anchors.set(`#${anchor}`, `#${id}`);
      child.data = { ...child.data, hProperties: { id } };
    }
    function updateLinks(node: Root["children"][number] | Root) {
      if (node.type === "link" && anchors.has(node.url)) node.url = anchors.get(node.url)!;
      if ("children" in node) node.children.forEach(child => updateLinks(child as Root["children"][number]));
    }
    updateLinks(tree);
  };
}

// Keep body headings inside the surrounding section and avoid skipped levels.
function nestHeadings() {
  return (tree: Root) => {
    function headingsIn(node: Root | Root["children"][number]): Extract<Root["children"][number], { type: "heading" }>[] {
      if (node.type === "heading") return [node];
      return "children" in node ? node.children.flatMap(child => headingsIn(child as Root["children"][number])) : [];
    }
    const headings = headingsIn(tree);
    const minimum = Math.min(...headings.map(heading => heading.depth));
    let previous = 2;
    for (const heading of headings) {
      const level = Math.min(heading.depth - minimum + 3, previous + 1, 6);
      heading.depth = level as typeof heading.depth;
      previous = level;
    }
  };
}

export default function ProofMarkdown({ children, inline = false, source, documentLinks, nestedHeadings = true, anchorPrefix, preserveWording, keepLeanCode }: {
  children: string; inline?: boolean; source?: string; documentLinks?: Record<string, string>; nestedHeadings?: boolean; anchorPrefix?: string;
  preserveWording?: boolean; keepLeanCode?: boolean;
}) {
  return <Markdown remarkPlugins={[remarkGfm, remarkMath, ...(keepLeanCode ? [] : [omitLeanCode]), [addProofAnchors, anchorPrefix],
    ...(preserveWording ? [] : [useReaderWording]), ...(nestedHeadings && !inline ? [nestHeadings] : [])]} rehypePlugins={[rehypeKatex]}
    components={{
    ...(inline ? { p: "span", h1: "span", h2: "span", h3: "span", h4: "span", h5: "span", h6: "span" } as const : {}),
    code: ({ children, className }) => {
      const text = !preserveWording && typeof children === "string" && displayLeanTerm(children);
      return text || <code className={className}>{children}</code>;
    },
    a: ({ href, children }) => {
      if (inline) return <span>{children}</span>;
      const local = href && documentLinks?.[href.replace(/^\.\//, "")];
      const target = local ?? (source && href && !href.startsWith("#") ? new URL(href, source).href : href);
      const canonical = target?.replace(/^(https?:\/\/(?:www\.)?tomdco\.com)?\/proofs(?=[/?#]|$)/, "$1/research");
      return <a href={canonical}>{children}</a>;
    },
  }}>{normalizeMath(preserveWording ? children : cleanProofText(children))}</Markdown>;
}
