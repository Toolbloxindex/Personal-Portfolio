import type { ProofClassification } from "./proof-catalogue";

const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });

export function plainProse(value: string) {
  const math: Record<string, string> = {
    ge: " ≥ ", geq: " ≥ ", le: " ≤ ", leq: " ≤ ", ne: " ≠ ", neq: " ≠ ", cdot: "·", times: "×",
    in: " ∈ ", to: " → ", ldots: "…", dots: "…", rho: "ρ", pi: "π", alpha: "α", beta: "β",
  };
  return value
    .replace(/^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)[^\n]*$/gm, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\$`([^`]+)`\$/g, "$1")
    .replace(/[`$]|\*\*/g, "")
    .replace(/\\(?:operatorname|mathrm|mathbb|text)\{([^{}]*)\}/g, "$1")
    .replace(/\\([a-z]+)/gi, (token, name) => math[name] ?? token)
    .replace(/\s+/g, " ").trim();
}

const metadataProse = /\b(?:(?=[a-f0-9]*[0-9])(?=[a-f0-9]*[a-f])[a-f0-9]{12,40}|upstream Lean repository|statement (?:credit|author)|statement (?:is )?credited|official checker verified|claim.status|AI[ -](?:assisted|generated|disclosure)|human expert (?:check|review))\b|\bauthor\s*:/i;

export function validateShortDescription(value: unknown, address: string): asserts value is string {
  const end = /[.!?][”’"')\]]*$/;
  const ellipsis = /(?:…|\u2025|\.{2,})[.!?\s”’"')\]]*$/;
  const abbreviation = /\b(?:e\.g|i\.e|i\.i\.d|cf|vs|Mr|Ms|Dr|Prof|St|Fig|Eq|No|et al)\.(?=\s)/gi;
  const boundary = /[.!?][”’"')\]]*\s+/;
  if (typeof value !== "string" || value !== value.trim() || [...value].length > 220 ||
      !/\p{L}/u.test(value) || /[\p{Cc}\\`$]|https?:\/\/|<\/?[A-Za-z][\w-]*(?:\s[^<>]*)?\/?>|\[[^\]]+\]\(/u.test(value) ||
      metadataProse.test(value) || !end.test(value) || ellipsis.test(value) ||
      boundary.test(value.replace(abbreviation, "abbr")) || Array.from(segmenter.segment(value.replace(abbreviation, "abbr"))).length !== 1) {
    throw new Error(`${address}: short_description must be one complete plain-language sentence of at most 220 characters, without a trailing ellipsis`);
  }
}

export function publicationTime(value: string) {
  return new Date(value).toISOString();
}

export function newestFirst(a: { published_at: string }, b: { published_at: string }) {
  return b.published_at.localeCompare(a.published_at);
}

export function verificationBadge(assurance?: ProofClassification["assurance"]) {
  switch (assurance) {
    case "lean_full": return "Lean-verified";
    case "lean_partial": return "Partly Lean-verified";
    case "exact_computation": return "Computer-verified";
    case "written_reviewed": return "Written, reviewed";
    case "written_only": return "Written proof";
  }
}

export function researchUrl(url?: string) {
  return url?.replace(/^(https?:\/\/(?:www\.)?tomdco\.com)\/proofs(?=\/|[?#]|$)/, "$1/research");
}
