import type { ProofClassification } from "./proof-catalogue";

export type ResearchPaper = Pick<ProofClassification,
  "importance_tier" | "importance_reason" | "status_before" | "source" | "source_url" | "result_type" |
  "scope" | "assurance" | "subject_area" | "subject"
> & {
  slug: string;
  title: string;
  date: string;
  edition: string;
  doi: string;
  claim_note: string;
  summary: string;
  theorem: string;
  aiUse: string;
  repository: string;
  files: { label: string; url: string }[];
  keywords?: string;
  previousDoi?: string;
  publishedBeforeLicenseLine?: true;
  certificateSha256?: string;
};

export const researchPapers: ResearchPaper[] = [
  {
    slug: "negami-fold14",
    title: "A computer-assisted exclusion of 14-fold planar covers of K₁,₂,₂,₂",
    date: "2026-12-04",
    publishedBeforeLicenseLine: true,
    edition: "1.2",
    doi: "10.5281/zenodo.24843416",
    previousDoi: "10.5281/zenodo.24842695",
    importance_tier: "C",
    importance_reason: "Raises the lower bound on the fold of a planar cover of this graph to 16.",
    status_before: "conjecture",
    source: "literature",
    source_url: "https://doi.org/10.1007/s00373-025-02983-w",
    result_type: "bound",
    scope: "partial",
    assurance: "exact_computation",
    subject_area: "05 Combinatorics",
    subject: "Graph theory",
    keywords: "Negami planar cover semi-cover Tomás Correia",
    claim_note: "Computer-assisted result. The finite search is machine-checked by two implementations with replayable certificates. The mathematical reduction and its correspondence to the code await human expert review.",
    summary: "We give a computer-assisted exclusion of 14-fold planar covers of K₁,₂,₂,₂, raising the lower bound on any planar cover of this graph to 16 by reducing to an exhaustive search over finite disk semi-covers whose certificates are machine-checked, with the reduction and its correspondence to the code awaiting human expert review.",
    theorem: "There is no 14-fold planar cover of $K_{1,2,2,2}$. Consequently, $K_{1,2,2,2}$ has no planar cover of positive fold less than 16.",
    aiUse: "OpenAI Codex (GPT-6 family) developed the mathematical reduction, implemented the search and independent checker, and drafted the exposition. A separate Codex session reviewed the reduction and replayed the certificates. Codex also revised the exposition and checked the bibliography for version 1.1. Codex corrected the release checker for version 1.2. The author takes responsibility for the content as published.",
    repository: "https://github.com/Toolbloxindex/solved-problems/tree/79677c7ed5321865344065fb13a5b61be3b8f022/research/negami-fold14",
    files: [
      { label: "Download certificates and replay code", url: "https://zenodo.org/records/24843416/files/negami-fold14-certificates.tar.gz?download=1" },
      { label: "Download the LaTeX and BibTeX sources", url: "https://zenodo.org/records/24843416/files/negami-fold14-sources.tar.gz?download=1" },
    ],
    certificateSha256: "0f5bc92efc2953aa68667128c3cbad4e15ddf6357966c2efd40dc19ee59a019e",
  },
  {
    slug: "integer-complexity-a52",
    title: "Integer complexity of 2ᵃ 3ᵇ through a = 52 (computer-verified)",
    date: "2026-12-04",
    publishedBeforeLicenseLine: true,
    edition: "1.0",
    doi: "10.5281/zenodo.24842952",
    importance_tier: "C",
    importance_reason: "Extends Harry Altman’s published all-b bound from a ≤ 48 to a ≤ 52.",
    status_before: "conjecture",
    source: "arxiv",
    source_url: "https://arxiv.org/abs/1606.03635v2",
    result_type: "exact_values",
    scope: "partial",
    assurance: "exact_computation",
    subject_area: "11 Number theory",
    subject: "Number theory (general)",
    keywords: "integer complexity a52 low-defect polynomials Altman Tomás Correia",
    claim_note: "Computer-verified result: two independently implemented pipelines agree on all 3,672,706 frontier records, with replayable certificates. Not Lean-formalized; not yet checked by a human expert. AI-assisted (OpenAI Codex); author: Tomás Correia.",
    summary: "We prove that the integer complexity of 2ᵃ 3ᵇ is 2a + 3b for integers 0 ≤ a ≤ 52 and b ≥ 0 with a + b > 0. The calculation extends Harry Altman’s published all-b bound a ≤ 48 using his low-defect polynomial covers and two independently implemented exhaustive searches with matching replayable certificates.",
    theorem: "For all nonnegative integers $a$ and $b$ with $a \\leq 52$ and $a+b>0$, the integer complexity of $2^a3^b$ is $2a+3b$. The paper extends Harry Altman’s published bound using his low-defect polynomial method. [Altman, Theorem 1.6 (arXiv v2)](https://arxiv.org/abs/1606.03635v2).",
    aiUse: "OpenAI Codex derived the specialized reduction from Altman’s method, implemented and cross-checked the computation, drafted the exposition, and reviewed the replay evidence. Tomás Correia takes responsibility for the content as published.",
    repository: "https://github.com/Toolbloxindex/solved-problems/tree/a1387ffa3b0333b090622b8e158a1e00a6de6f83/research/integer-complexity-a52",
    files: [
      { label: "Download certificates and replay code", url: "https://zenodo.org/records/24842952/files/integer-complexity-a52-certificates.tar.gz?download=1" },
    ],
  },
];

export function researchPaperPath({ slug }: ResearchPaper) {
  return `/proofs/${slug}`;
}

export function researchPaperPdf(paper: ResearchPaper) {
  return `${researchPaperPath(paper)}.pdf`;
}
