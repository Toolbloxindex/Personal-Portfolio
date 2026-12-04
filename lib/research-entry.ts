import { cleanProofText, type ProofClassification } from "./proof-catalogue";

const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });

export function plainProse(value: string) {
  const math: Record<string, string> = {
    ge: " ≥ ", geq: " ≥ ", le: " ≤ ", leq: " ≤ ", ne: " ≠ ", neq: " ≠ ", cdot: "·", times: "×",
    in: " ∈ ", to: " → ", ldots: "…", dots: "…", rho: "ρ", pi: "π", alpha: "α", beta: "β",
  };
  return cleanProofText(value)
    .replace(/^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)[^\n]*$/gm, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\$`([^`]+)`\$/g, "$1")
    .replace(/[`$]|\*\*/g, "")
    .replace(/\\(?:operatorname|mathrm|mathbb|text)\{([^{}]*)\}/g, "$1")
    .replace(/\\([a-z]+)/gi, (token, name) => math[name] ?? token)
    .replace(/\s+/g, " ").trim();
}

const metadataProse = /\b(?:[a-f0-9]{12,40}|upstream Lean repository|statement (?:credit|author)|statement (?:is )?credited|official checker verified|claim.status|AI[ -](?:assisted|generated|disclosure)|human expert (?:check|review))\b|\bauthor\s*:/i;

export function entryDescription(entry: { title: string; summary?: string; what_this_settles?: string }) {
  const title = plainProse(entry.title);
  for (const value of [entry.what_this_settles, entry.summary, title]) {
    if (!value) continue;
    for (const { segment } of segmenter.segment(plainProse(value))) {
      const text = segment.trim().replace(/, with human expert review.*$/i, "");
      if (!text || metadataProse.test(text) || (/\\[a-z]+/i.test(text) && value !== title)) continue;
      if (text.length > 160) return `${text.slice(0, 159).replace(/\s+\S*$/, "").replace(/[ ,;:.]+$/, "")}…`;
      return /[.!?]$/.test(text) ? text : `${text}.`;
    }
  }
  return "See the mathematical statement and its scope.";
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
