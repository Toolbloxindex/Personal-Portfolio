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
    "slug": "geodetic-blocks-diameter-three",
    "title": "A computer-verified census of geodetic blocks of diameter three beyond order 25",
    "date": "2026-12-04",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24845422",
    "claim_note": "Computer-verified, two independent implementations, no human expert check.",
    "summary": "We exhaust all possible shortest-path trees and same-layer edge completions at orders 26, 27, 28, and 29, finding no finite simple 2-connected geodetic graph of diameter exactly three and minimum degree at least three. Computer-verified, two independent implementations, no human expert check.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the search and coverage audit, ran both implementations and the controls, checked the references, and drafted the paper. Claude scoped the research and continuation. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2d2ac70fad919e26b5bf7bfe4d8f5c875a27a213/research/geodetic-blocks-diameter-three",
    "certificateSha256": "77c939102b37ce3747e9fc3099fc0244608431ea28341899e43a189bf388ec5d",
    "importance_tier": "C",
    "status_before": "conjecture",
    "source": "literature",
    "source_url": "https://doi.org/10.1016/j.ejc.2023.103886",
    "result_type": "bound",
    "scope": "partial",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "geodetic graphs, graph census, unique shortest paths, diameter three, exhaustive search",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24845422/files/geodetic-blocks-diameter-three-certificates.tar.gz?download=1"
      },
      {
        "label": "Download the LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24845422/files/geodetic-blocks-diameter-three-sources.tar.gz?download=1"
      }
    ],
    "theorem": "At each of orders 26, 27, 28, and 29, there are zero isomorphism classes of finite simple 2-connected geodetic graphs of diameter exactly three and minimum degree at least three. In combination with the prior census, any such graph has at least 30 vertices.",
    "importance_reason": "Partial result of a Tier B problem under §2. The source asks whether such a minimum-degree-three diameter-three block exists. The exact census extends Stober and Weiß (10.1016/j.ejc.2023.103886) through order 29 for the stated graph class."
  },
  {
    "slug": "negami-fold14",
    "title": "A computer-assisted exclusion of planar covers of K₁,₂,₂,₂ below fold 20",
    "date": "2026-12-04",
    "edition": "3.0",
    "doi": "10.5281/zenodo.24849683",
    "previousDoi": "10.5281/zenodo.24845436",
    "importance_tier": "B",
    "importance_reason": "Improves the published lower bound from 18 to 20 for the base graph of Negami’s conjecture.",
    "status_before": "conjecture",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/s00373-025-02983-w",
    "result_type": "bound",
    "scope": "partial",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "Negami planar cover semi-cover Tomás Correia",
    "claim_note": "Computer-assisted result. The finite search is machine-checked by two implementations with replayable certificates. An independent AI red-team found no gap. Human expert review of the mathematical reduction and its code correspondence is pending.",
    "summary": "We exclude 18-fold planar covers of K₁,₂,₂,₂ and hence all positive folds below 20. A tighter perimeter bound reduces the semi-cover search to 858 quota-feasible cases. Two implementations verify every disk decision and reject all 544 candidate port joins. Human expert review of the reduction and its implementation is pending.",
    "theorem": "There is no $18$-fold planar cover of $K_{1,2,2,2}$. Consequently, $K_{1,2,2,2}$ has no planar cover of positive fold less than $20$.",
    "aiUse": "OpenAI Codex (GPT-6 family) derived the perimeter bound, implemented and ran the search, and drafted the exposition. An independent Codex session audited the previous checker bug, checked the cited results, reviewed the argument, replayed the certificates and performed independent spot tests. Claude directed the research stages. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/bbf2b9abe79d51c70b304abc5c943c3346722ffc/research/negami-fold14",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24849683/files/negami-fold18-certificates.tar.gz?download=1"
      },
      {
        "label": "Download the LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24849683/files/negami-below-fold20-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "cd15961e9d955e238944773323205830518c731de5faa3b552e3ab1c65f88798"
  },
  {
    slug: "integer-complexity-a52",
    title: "Integer complexity of 2ᵃ 3ᵇ through a = 52 (computer-verified)",
    date: "2026-12-04",
    publishedBeforeLicenseLine: true,
    edition: "1.0",
    doi: "10.5281/zenodo.24842952",
    importance_tier: "C",
    importance_reason: "Partial result of a Tier B problem under §2. Altman’s conjecture asks for the formula at all exponents of 2 and 3. Two exact computations extend Altman’s all-b result from a ≤ 48 to a ≤ 52 (arXiv:1606.03635v2, Theorem 1.6).",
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
