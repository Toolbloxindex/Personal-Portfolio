import {
  classifyDomain,
  classifyImpact,
  classifyOutcome,
  classifyVerification,
  domainLabels,
  impactLabels,
  isSelectedHighlight,
  outcomeLabels,
  selectedHighlightLabel,
  verificationLabels,
  type ImpactClassifiable,
} from "./research-impact";

export const catalogueName = "Agentic Research";
export const graffiti138Formalization = "https://github.com/EvanDashRust/Conjecture-Killers/tree/5ea46d1651c936693b8332082de8b45f9c670fab/Results/Graffiti138";
export const proofRepository = "https://github.com/Toolbloxindex/solved-problems";

export function proofPath({ version, result }: { version: string; result: string }) {
  return `/research/${version}/${result}`;
}

export function cleanProofText(text: string) {
  return text.replace(/(?:\*\*)?Publication status(?:\*\*)?(?:\s*[:.]\s*|\s+is\s+)[^\n.!?]*[.!?]?\s*/gi, "")
    .replace(/(?:The\s+)?(?:LeftToSolve\s+)?catalogue (?:label|kind)(?:\s*[:.]\s*|\s+is\s+)[^\n.!?]*[.!?]?\s*/gi, "")
    .replace(/The timestamp records this audit\. Precedence is assessed from the public evidence available at publication\./g, "")
    .trim();
}

export function formalizationPath(id: string) {
  return `/research/formalizations/${encodeURIComponent(id)}`;
}

export const labels = {
  domain: { math: "Mathematics", physics: "Physics", biology: "Biology", cs: "Computer Science" },
  impact: { major: "Major Breakthrough", flagship: "Flagship", standard: "Standard", note: "Note" },
  outcome: { full_resolution: "Full Resolution", disproof: "Disproof", partial_progress: "Partial Progress" },
  verification: { lean4: "Lean 4 Verified", tri_family: "Tri-Family Audited", cross_family: "Cross-Family Checked" },
  importance_tier: { A: "Flagship", B: "Standard", C: "Note", D: "Note" },
  status_before: { open_problem: "Open problem", conjecture: "Conjecture", known_result: "Known result", exercise: "Exercise" },
  problem_status: { open_problem: "Open problem", conjecture: "Conjecture", known_result: "Known result" },
  proof_status: { none: "No proof listed", proved: "Proved", disproved: "Disproved", partial: "Partially proved" },
  acceptance: { accepted: "Accepted", superseded: "Superseded", published: "Published" },
  source: { oeis: "OEIS", mathoverflow: "MathOverflow", arxiv: "arXiv", erdos: "Erdős Problems", literature: "Literature", original: "Original work", other: "Other" },
  result_type: { proof_of_conjecture: "Proof of conjecture", disproof_counterexample: "Counterexample", construction: "Construction", bound: "Bound", exact_values: "Exact values", correction: "Correction", new_proof_of_known: "New proof of known result", formalization_of_known: "Formalization of known result" },
  scope: { full: "Full", partial: "Partial", supporting: "Auxiliary", special_case: "Special case", degenerate: "Degenerate case" },
  precedence: { first_known: "First known", independent: "Independent", superseded: "Superseded" },
  assurance: { lean_full: "Lean (full)", lean_partial: "Lean (partial)", exact_computation: "Exact computation", written_reviewed: "AI cross-reviewed", written_only: "Written" },
} as const;

type Categories = { [K in keyof typeof labels]: keyof (typeof labels)[K] };
export type ProofClassification = Omit<Categories, "problem_status" | "proof_status" | "acceptance" | "domain" | "impact" | "outcome" | "verification"> & {
  domain?: Categories["domain"];
  impact?: Categories["impact"];
  importance_reason: string;
  source_url: string;
  subject_area: string;
  subject: string;
  claim_note?: string;
};

export const categoryFilters = [
  ["domain", "Domain"],
  ["impact", "Impact"],
  ["outcome", "Outcome"],
  ["verification", "Verification"],
  ["source", "Source"],
] as const;

export const formalizationFilters = [
  ["impact", "Impact"], ["problem_status", "Problem status"], ["source", "Source"],
  ["proof_status", "Proof status"],
] as const;

export type Formalization = Pick<ProofClassification,
  "importance_tier" | "importance_reason" | "source" | "source_url" | "subject_area" | "subject">
  & Pick<Categories, "problem_status" | "proof_status" | "acceptance"> & {
  id: string;
  title: string;
  short_description: string;
  date: string;
  published_at: string;
  date_modified?: string;
  lean_file: string;
  authored_by_us?: boolean;
  conventions: string;
  result_url?: string;
  reading?: string;
  publication_license?: boolean;
  publication?: {
    source_problem: string;
    source_year: string;
    formal_statement: string;
    scope_notes: string;
    checker_revision: string;
    statement_sha256: string;
    status: "open" | "proved_by_us" | "proved_elsewhere" | "lefttosolve_pr" | "merged_upstream";
    pr_url?: string;
    upstream_url?: string;
    external_proof_url?: string;
  };
};

export function categoryLabel<K extends keyof Categories>(key: K, value?: Categories[K]) {
  const options: Record<string, string> = labels[key];
  return value ? options[value] : undefined;
}

export function classificationLabels(entry: ImpactClassifiable) {
  const out = entry.scope || entry.result_type ? outcomeLabels[classifyOutcome(entry)] : undefined;
  return [
    ...(isSelectedHighlight(entry) ? [selectedHighlightLabel] : []),
    impactLabels[classifyImpact(entry)],
    domainLabels[classifyDomain(entry)],
    ...(out ? [out] : []),
    verificationLabels[classifyVerification(entry)],
  ];
}

export function searchable(text: string) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
