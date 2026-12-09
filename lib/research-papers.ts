import { publicationTime, validateShortDescription } from "./research-entry";
import type { ProofClassification } from "./proof-catalogue";

export type ResearchPaper = Pick<ProofClassification,
  "importance_tier" | "importance_reason" | "status_before" | "source" | "source_url" | "result_type" |
  "scope" | "assurance" | "subject_area" | "subject"
> & {
  slug: string;
  title: string;
  date: string;
  published_at: string;
  edition: string;
  doi: string;
  compendiumCitation?: string;
  markdownOnly?: boolean;
  claim_note: string;
  summary: string;
  short_description: string;
  theorem: string;
  aiUse: string;
  repository: string;
  proofSource?: string;
  files: { label: string; url: string }[];
  keywords?: string;
  previousDoi?: string;
  sourceCredit: string;
  remainsOpen: string;
  references: { label: string; url: string }[];
  certificateSha256?: string;
};

const papers: ResearchPaper[] = [
  {
    "slug": "bona-lackner-sagan-skew-merged-lis",
    "title": "Strict log-concavity of the longest increasing subsequence distribution of skew-merged permutations",
    "date": "2026-12-09",
    "published_at": "2026-12-09T16:59:36.566845Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25018800",
    "summary": "For every size, the counts of skew-merged permutations by longest increasing subsequence length are strictly log-concave.",
    "short_description": "For every size, the counts of skew-merged permutations by longest increasing subsequence length are strictly log-concave.",
    "theorem": "Let $s_{n,k}$ count permutations of $[n]$ that can be partitioned into one increasing and one decreasing subsequence and whose longest increasing subsequence has length $k$. For every $n\\ge1$ and $2\\le k\\le n-1$, we prove $s_{n,k}^2>s_{n,k-1}s_{n,k+1}$.",
    "claim_note": "The written proof was independently reviewed by Gemini 4 Neon. Human expert review and full Lean formalization are pending. Lean checks the auxiliary correction bound and the final elementary comparison under explicit hypotheses. The all-length enumeration and coefficient derivation are written proofs. Exact Python replay checks the formula against direct enumeration through length 10 and all 19,701 interior inequalities through length 200.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed the proof, replay code and exposition and prepared the publication. Gemini 4 Neon independently reviewed the mathematics and ran separately implemented exact checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/5748aab6cc422ad2e3e6353ddf5b06ed1722dda2/research/bona-lackner-sagan-skew-merged-lis",
    "source": "literature",
    "source_url": "https://users.math.msu.edu/users/bsagan/Papers/Old/lis%20jour.pdf#page=9",
    "sourceCredit": "Miklós Bóna, Marie-Louise Lackner and Bruce E. Sagan, Longest Increasing Subsequences and Log Concavity, Conjecture 3.3, p. 541 (2017)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Enumerative combinatorics",
    "importance_tier": "A",
    "importance_reason": "The strict inequalities establish Bóna, Lackner and Sagan’s Conjecture 3.3 for every length and every interior index.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem covers every positive length and every interior index in Conjecture 3.3.",
    "proofSource": "PROOF.md",
    "keywords": "skew-merged permutations, longest increasing subsequence, strict log-concavity, pattern avoidance, hypergeometric distribution",
    "certificateSha256": "7f7f9f8a255f15d236669b7631ce12f3f73f2c1eccc06789e3dc02aac36dd7b4",
    "references": [
      {
        "label": "Miklós Bóna, Marie-Louise Lackner and Bruce E. Sagan, Conjecture 3.3, p. 541 (2017)",
        "url": "https://users.math.msu.edu/users/bsagan/Papers/Old/lis%20jour.pdf#page=9"
      },
      {
        "label": "Bóna, Lackner and Sagan, Conjecture 3.3, p. 7 (2015 preprint)",
        "url": "https://arxiv.org/pdf/1511.08653v1#page=7"
      },
      {
        "label": "Zvezdelina E. Stankova, Forbidden subsequences (1994), skew-merged characterization",
        "url": "https://doi.org/10.1016/0012-365X(94)90242-9"
      },
      {
        "label": "M. D. Atkinson, Theorem 2 and Lemmas 8–9 (1998)",
        "url": "https://doi.org/10.37236/1344"
      },
      {
        "label": "Volker Strehl, comment to Atkinson, equations (1)–(2) (1998)",
        "url": "https://www.combinatorics.org/ojs/index.php/eljc/article/download/v5i1r6/comment/#page=1"
      },
      {
        "label": "C. Schensted, Longest Increasing and Decreasing Subsequences (1961), pp. 180–181",
        "url": "https://doi.org/10.4153/CJM-1961-015-3"
      }
    ],
    "files": [
      {
        "label": "Verification code and exact data",
        "url": "https://zenodo.org/records/25018800/files/bona-lackner-sagan-skew-merged-lis-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25018800/files/bona-lackner-sagan-skew-merged-lis-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "banaji-fully-open-crn-no-imaginary-eigenvalues",
    "title": "Positive hyperbolic periodic orbits in fully open reaction paths with everywhere Hurwitz Jacobians",
    "date": "2026-12-09",
    "published_at": "2026-12-09T15:05:25.217728Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25015730",
    "previousDoi": "10.5281/zenodo.25013108",
    "summary": "Fully open reaction paths admit positive hyperbolic periodic orbits despite everywhere Hurwitz Jacobians for all positive general kinetics.",
    "short_description": "Fully open reaction paths admit positive hyperbolic periodic orbits despite everywhere Hurwitz Jacobians for all positive general kinetics.",
    "theorem": "For every integer $n\\ge4$, take a separate inflow and outflow for each species $X_i$ and, for $1\\le i<n$, include the reactions\n\n$$\nX_{i+1}\\to X_{i+1}+X_i,\\qquad X_i+X_{i+1}\\to X_i.\n$$\n\nAt every positive concentration, every Jacobian in the complete positive general kinetic family has eigenvalues with strictly negative real parts. Some smooth admissible rates give a positive hyperbolic periodic orbit on which every species varies. These rates also meet the boundary requirement that a rate vanish exactly when a reactant is absent.\n\nIn two planar classes the spectral implication holds. It excludes periodic orbits when every reactant slope can be prescribed independently or when freely scalable mixed rates share a monomial and consuming unary rates satisfy the corresponding logarithmic slope condition. The corresponding complete kinetic families with at most two species in each strongly connected component also satisfy the implication, with the mixed reactant coefficients equal to one in the mass-action case. In the complete physical power-law and positive general families under this graph hypothesis, periodic-orbit capacity is equivalent to local Hopf capacity.",
    "claim_note": "Machine-reviewed only. Independent AI review by Gemini 4 Neon covered the consolidated proof and the three-species construction. Human specialist review and Lean 4 formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) assisted with the literature search, mathematical derivation, replay code, verification, writing and release preparation. Separate Codex sessions checked the component proofs. Gemini 4 Neon independently reviewed the consolidated proof and the three-species construction and ran separate mathematical and numerical checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/24396b03d8b158d9607d6ea30e449f00e14a4270/research/banaji-fully-open-crn-no-imaginary-eigenvalues",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1706.00684v2#page=16",
    "sourceCredit": "Murad Banaji, Conjecture 5.2, p. 16 (2018)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "37 Dynamical systems and ergodic theory",
    "subject": "Chemical reaction network dynamics",
    "importance_tier": "A",
    "importance_reason": "Disproves Banaji’s Conjecture 5.2 for fully open paths with every species count of at least four.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The path construction uses nonmonomial rates. The general mass-action and physical power-law restrictions remain open here. The three-species construction uses marginal scaling.",
    "proofSource": "PROOF.md",
    "keywords": "chemical reaction networks, periodic orbits, Hurwitz Jacobians, resonant averaging, Bendixson–Dulac criterion, Hopf bifurcation",
    "certificateSha256": "a22393915b9ec6411bb369d27940d1fdf46535b42a5852f097a431657fad4051",
    "references": [
      {
        "label": "Banaji, Conjecture 5.2, p. 16",
        "url": "https://arxiv.org/pdf/1706.00684v2#page=16"
      },
      {
        "label": "Jeffries, Klee and van den Driessche, Theorems 1 and 2",
        "url": "https://doi.org/10.4153/CJM-1977-035-3"
      },
      {
        "label": "Kaszkurewicz and Hsu, equation (3.6), p. 611",
        "url": "https://doi.org/10.1016/0005-1098(79)90009-8"
      },
      {
        "label": "Castañeda and Rebollo-Perdomo, equation (6) and Lemmas 1 through 3",
        "url": "https://arxiv.org/abs/2610.09176v1"
      },
      {
        "label": "Correia, preceding edition, Theorems 1 and 4 and Corollary 5",
        "url": "https://doi.org/10.5281/zenodo.25013108"
      }
    ],
    "files": [
      {
        "label": "Verification replay",
        "url": "https://zenodo.org/records/25015730/files/banaji-fully-open-crn-no-imaginary-eigenvalues-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25015730/files/banaji-fully-open-crn-no-imaginary-eigenvalues-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "behrend-fischer-gangl-gog-magog-pentagons",
    "title": "Gog and Magog pentagon counts agree for every parameter triple in Gangl's Conjecture 6.6",
    "date": "2026-12-09",
    "published_at": "2026-12-09T14:45:41.154399Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25015301",
    "previousDoi": "10.5281/zenodo.25013006",
    "summary": "Gog and Magog pentagons have equal counts for every order, width and cutoff in Gangl's formulation of Behrend's conjecture.",
    "short_description": "Gog and Magog pentagons have equal counts for every order, width and cutoff in Gangl's formulation of Behrend's conjecture.",
    "theorem": "Let $n\\in\\mathbb N$ and let $l,r$ be integers satisfying $1\\le l\\le n-2<r\\le 2n-3$, $l+r<2n-2$ and $r-l>n-3$. The number of $(n,r+2-n,r-l)$-Magog pentagons equals the number of $(n,r+2-n,l+1)$-Gog pentagons, with pentagons as in Gangl's Definitions 2.6 and 6.5.",
    "claim_note": "Written proofs independently reviewed by Gemini 4 Neon and supported by exact finite checks. Human expert review and Lean 4 verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) assisted with the mathematical derivation, source checks, exposition and arithmetic replay. Gemini 4 Neon via Antigravity independently reviewed the proof and implemented separate exact checks. OpenAI Codex (GPT-6) prepared and checked the publication edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/75cc9ece8f1535694cd93a07d111a2030692279e/research/behrend-fischer-gangl-gog-magog-pentagons",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2309.15043v2#page=24",
    "sourceCredit": "Roger E. Behrend, posed in Ilse Fischer (2019), §8, and stated by Moritz Gangl (2025), Conjecture 6.6, p. 24 of the preprint",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Enumerative combinatorics",
    "importance_tier": "A",
    "importance_reason": "Proves the unweighted equality of Gog and Magog pentagon counts for every parameter triple in Gangl's Conjecture 6.6.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "Theorem 1 proves the unweighted equality in Gangl's Conjecture 6.6 over its entire stated domain. The stronger joint-statistic conjecture recorded by Fischer remains open here.",
    "proofSource": "PROOF.md",
    "keywords": "Gog pentagons, Magog pentagons, alternating sign matrices, alternating sign triangles, constant terms, enumerative combinatorics",
    "references": [
      {
        "label": "Moritz Gangl (2025), Definitions 2.6 and 6.5 and Conjecture 6.6, p. 24",
        "url": "https://arxiv.org/pdf/2309.15043v2#page=24"
      },
      {
        "label": "Ilse Fischer (2019), §8, pp. 20–21 of the preprint",
        "url": "https://arxiv.org/pdf/1804.03630v1#page=21"
      },
      {
        "label": "Doron Zeilberger (1996), Lemma 1 and Sublemmas 1.2–1.5",
        "url": "https://arxiv.org/pdf/math/9407211"
      },
      {
        "label": "Tomás Correia (9 December 2026), version 1, Theorem 1 and Proposition 2",
        "url": "https://doi.org/10.5281/zenodo.25013006"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic checks",
        "url": "https://zenodo.org/records/25015301/files/behrend-fischer-gangl-gog-magog-pentagons-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25015301/files/behrend-fischer-gangl-gog-magog-pentagons-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "wyderka-guhne-sector-length-binomial",
    "title": "Linear bounds for Pauli sector thresholds and the exact fourth-order threshold of eight qubits",
    "date": "2026-12-09",
    "published_at": "2026-12-09T13:20:55.597215Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25012788",
    "summary": "The universal Pauli sector threshold grows linearly with the order, equals eight at order four and is at most thirteen at order six.",
    "short_description": "The universal Pauli sector threshold grows linearly with the order, equals eight at order four and is at most thirteen at order six.",
    "theorem": "For an $n$-qubit density matrix $\\rho$, let $A_k(\\rho)$ be the sum of squared expectations of all Pauli strings with exactly $k$ nonidentity factors. Let $n_0(k)$ be the least size from which $A_k(\\rho)\\le\\binom{n}{k}$ holds for every state at every $n\\ge n_0(k)$. For every integer $k\\ge 2$,\n$$\n2k-1\\le n_0(k)\\le 4k-5.\n$$\nThe fourth-sector threshold is exactly $n_0(4)=8$, and the sixth-sector threshold satisfies $n_0(6)\\le 13$.",
    "claim_note": "Written proof with independent AI mathematical review and exact rational certificate checks. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, searched the literature and wrote the exposition and checks on 9 December 2026. A separate Codex (GPT-6) session independently reviewed the proofs, checked the literature and wrote and ran a separate exact replay. Another Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8c59afc54e1eb2e6688dcbb9806b1c7e9f4edf2d/research/wyderka-guhne-sector-length-binomial",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2507.12680v2#S5.SS3",
    "sourceCredit": "Eduardo Serrano-Ensástiga, Olivier Giraud and John Martin, §V.3 after Theorem 2 (2026).",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "81 Quantum theory",
    "subject": "Quantum information and correlations",
    "importance_tier": "B",
    "importance_reason": "The paper determines the exact fourth-sector threshold, proves linear estimates in every order and gives a sufficient threshold of thirteen at order six.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "The bounds apply to every density matrix. The exact threshold at order six and the general exact threshold function remain open.",
    "proofSource": "PROOF.md",
    "keywords": "Pauli sector thresholds, quantum correlations, Lovasz theta function, nonbinary Johnson scheme",
    "certificateSha256": "c7522a543348057a2ef7fe15d47c4c0c8445bb0eaff18df66255e4de81c26f2e",
    "references": [
      {
        "label": "Wyderka and Gühne, Conjecture 6, PDF p. 7",
        "url": "https://arxiv.org/pdf/1905.06928v3#page=7"
      },
      {
        "label": "Wyderka and Gühne, Lemma 1 and Proposition 2",
        "url": "https://arxiv.org/pdf/1905.06928v3#page=4"
      },
      {
        "label": "Anschuetz, Chen, Kiani and King, Theorem B.1 in the August 2024 preprint",
        "url": "https://arxiv.org/html/2408.15699v1"
      },
      {
        "label": "Anschuetz, Chen, Kiani and King, published supplement, Proposition II.1 and §§II.B–II.C",
        "url": "https://journals.aps.org/prl/supplemental/10.1103/cbqf-d24r/supp.pdf#page=3"
      },
      {
        "label": "Serrano-Ensástiga, Giraud and Martin, §V.3 after Theorem 2 and Table 3",
        "url": "https://arxiv.org/html/2507.12680v2#S5.SS3"
      },
      {
        "label": "Serrano-Ensástiga, Giraud and Martin, Eq. (135)",
        "url": "https://arxiv.org/html/2507.12680v2#A5"
      },
      {
        "label": "Tarnanen, Aaltonen and Goethals, pp. 279–285",
        "url": "https://doi.org/10.1016/S0195-6698(85)80039-1"
      },
      {
        "label": "Bannai, Kurihara, Zhao and Zhu, §3.2, Eq. (3.8)",
        "url": "https://arxiv.org/html/2403.05169v1#S3.SS2"
      }
    ],
    "files": [
      {
        "label": "Computational replay",
        "url": "https://zenodo.org/records/25012788/files/wyderka-guhne-sector-length-binomial-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25012788/files/wyderka-guhne-sector-length-binomial-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
    "title": "Determinant-normalized spin-one-half evaluation of an existing universal K-matrix for the centrally extended q-Onsager algebra",
    "date": "2026-12-09",
    "published_at": "2026-12-09T12:59:52.713653Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25012300",
    "summary": "For the q-Onsager central extension, the normalized current operator equals the spin-one-half evaluation of an existing universal K-matrix.",
    "short_description": "For the q-Onsager central extension, the normalized current operator equals the spin-one-half evaluation of an existing universal K-matrix.",
    "theorem": "For each non-root-of-unity $q\\in\\mathbb C^*$ and nonzero boundary parameters, assume a nonzero universal $K$-matrix for the alternating central extension $\\mathcal A_q$ with the twist of Lemarthe, Baseilhac and Gainutdinov in a completion admitting the source evaluations. Its spin-one-half evaluation is $\\nu(u)K^{(1/2)}(u)$, where $K^{(1/2)}(u)$ is the fundamental current operator and $\\nu(u)$ is the invertible central series in $u^{-2}$ fixed up to sign by the quantum determinant.",
    "claim_note": "Machine-reviewed only. Independent AI review and exact rational checks support the algebraic proof. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) derived the proof, drafted the paper and wrote the arithmetic replay. A separate Codex session produced an independent mathematical audit and rational replay. Gemini 4 Neon performed an independent cross-family mathematical audit and clean-room exact verification. OpenAI Codex prepared the release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/4bc47ad26612b2c129cf4a44ad0a2e4b1ceb6316/research/baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2511.15876v3#page=23",
    "sourceCredit": "Pascal Baseilhac, Azat M. Gainutdinov and Guillaume Lemarthe, Conjecture 3.1 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "81 Quantum theory",
    "subject": "Quantum algebras and integrable systems",
    "importance_tier": "A",
    "importance_reason": "Proves the unrestricted evaluation and determinant normalization in Conjecture 3.1 under its universal-existence hypothesis.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "Existence of a universal K-matrix for the specified twist in a completion admitting the source evaluations remains a hypothesis.",
    "proofSource": "PROOF.md",
    "keywords": "q-Onsager algebra, universal K-matrices, quantum determinants, quantum loop algebras, transfer matrices",
    "certificateSha256": "ccaf22d2a24d6c196cfb563f0ef843f27ecd81e8bf92419f22541c01ca798b20",
    "references": [
      {
        "label": "Baseilhac, Gainutdinov and Lemarthe (2026), Conjecture 3.1, Corollary 3.2 and Theorem 3.3",
        "url": "https://arxiv.org/pdf/2511.15876v3#page=23"
      },
      {
        "label": "Lemarthe, Baseilhac and Gainutdinov (2026), Conjecture 6.1 and Lemma 6.2",
        "url": "https://sigma-journal.com/2026/026/sigma26-026.pdf#page=51"
      },
      {
        "label": "Lemarthe, Baseilhac and Gainutdinov (2023), Section 7",
        "url": "https://arxiv.org/abs/2301.00781v1"
      },
      {
        "label": "Terwilliger (2021), Definition 2.4 and Theorems 10.2–10.4",
        "url": "https://doi.org/10.1007/s00220-021-04171-2"
      },
      {
        "label": "Baseilhac and Gainutdinov (2026), Section 7.3",
        "url": "https://arxiv.org/abs/2611.12874v1"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/25012300/files/baseilhac-gainutdinov-lemarthe-q-onsager-universal-k-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25012300/files/baseilhac-gainutdinov-lemarthe-q-onsager-universal-k-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "three-qubit-two-body-sector-lengths",
    "title": "The exact two-body Pauli sector-length region of three-qubit states",
    "date": "2026-12-09",
    "published_at": "2026-12-09T11:13:04.470842Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25011173",
    "summary": "Three sharp inequalities and a total-length bound characterize all triples of pairwise Pauli correlation norms for three-qubit states.",
    "short_description": "Three sharp inequalities and a total-length bound characterize all triples of pairwise Pauli correlation norms for three-qubit states.",
    "theorem": "Let $a,b,c$ be the Frobenius norms of the Pauli correlation matrices for the pairs $AB,BC,CA$. A nonnegative triple is attainable by a three-qubit density matrix exactly when $a^2+b^2+c^2\\le3$ and each of $a+b-c,\\ a+c-b,\\ b+c-a$ is at most $\\sqrt3$.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex derived the proof, wrote the campaign replays and drafted the exposition on 9 December 2026. Gemini independently rederived the argument and ran separate exact and numerical checks. A separate OpenAI Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/three-qubit-two-body-sector-lengths",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2309.09549v1",
    "sourceCredit": "Shravan Shravan, Simon Morelli, Otfried Gühne and Satoya Imai, Conjecture 3 in the preprint and Conjecture 1 in the journal article (2024).",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "81 Quantum theory",
    "subject": "Quantum information and correlations",
    "importance_tier": "A",
    "importance_reason": "The theorem settles all three inequalities conjectured for arbitrary three-qubit states and gives the exact attainable region.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The characterization covers general three-qubit density matrices at every rank. It concerns the three pairwise Pauli sector lengths.",
    "proofSource": "PROOF.md",
    "keywords": "two-body Pauli sector lengths, three-qubit states, quantum correlations, spin reversal, quantum marginals",
    "references": [
      {
        "label": "Shravan, Morelli, Gühne and Imai, Conjecture 3, Eqs. (9a)–(9c), p. 4",
        "url": "https://arxiv.org/pdf/2309.09549v1#page=4"
      },
      {
        "label": "Shravan, Morelli, Gühne and Imai, Conjecture 1 in the journal edition",
        "url": "https://doi.org/10.1103/PhysRevA.110.062419"
      },
      {
        "label": "Wyderka and Gühne, Proposition 2",
        "url": "https://arxiv.org/abs/1905.06928v3"
      },
      {
        "label": "Higuchi, Sudbery and Szulc, Eq. (3) and the three-qubit construction, p. 2",
        "url": "https://arxiv.org/pdf/quant-ph/0209085v2#page=2"
      },
      {
        "label": "Butterley, Sudbery and Szulc, Theorem 3.2 and Eqs. (3.4)–(3.8)",
        "url": "https://arxiv.org/pdf/quant-ph/0407227v3#page=14"
      },
      {
        "label": "Schwemmer et al., Constructing no-correlation states",
        "url": "https://arxiv.org/pdf/1410.2367v2#page=2"
      }
    ],
    "files": [
      {
        "label": "Computational replay",
        "url": "https://zenodo.org/records/25011173/files/three-qubit-two-body-sector-lengths-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25011173/files/three-qubit-two-body-sector-lengths-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "crampe-frappat-vinet-bannai-ito-osp12-centralizer",
    "title": "A single quadratic relation presents the threefold equal-spin osp(1|2) centralizer",
    "date": "2026-12-09",
    "published_at": "2026-12-09T15:41:57.995858Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25016815",
    "summary": "A single quadratic relation gives the threefold equal-spin centralizer of osp(1|2) and explains why the conjectured presentation fails at infinitely many spins.",
    "short_description": "A single quadratic relation gives the threefold equal-spin centralizer of osp(1|2) and explains why the conjectured presentation fails at infinitely many spins.",
    "theorem": "For each positive integer $n=2j$, the map from the spectral quotient in Conjecture 4.1 onto the endomorphism centralizer of three copies of the spin-$j$ bosonic irreducible is surjective. Its kernel is generated by $(X-\\tfrac12)^2+(Y-\\tfrac12)^2+(Z-\\tfrac12)^2-t+\\tfrac14-(t/(2n+1)-(2n+1))^2$, where $t=\\omega+1$. If $n=m(4m+3)$ for a positive integer $m$, the original quotient also has the scalar character $X=Y=Z=-2m$, $\\omega=2n$, which violates that relation.",
    "claim_note": "Written proof with independent AI mathematical review, exact algebraic cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) derived the proof, wrote the initial replay and drafted the text. A separate Codex session produced an independent audit and rational replay. Gemini 4 Neon independently audited the proof and ran separate exact checks. OpenAI Codex prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/crampe-frappat-vinet-bannai-ito-osp12-centralizer",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1906.03936v1#page=8",
    "sourceCredit": "Nicolas Crampé, Luc Frappat and Luc Vinet, Conjecture 4.1 (2019)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "17 Nonassociative rings and algebras",
    "subject": "Lie superalgebras and tensor centralizers",
    "importance_tier": "A",
    "importance_reason": "Disproves Crampé, Frappat and Vinet’s Conjecture 4.1 at infinitely many spins and identifies the exact kernel of the proposed map at every positive spin.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "A classification of the spins for which the original spectral quotient is already isomorphic to the centralizer remains open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "Bannai–Ito algebra, osp(1|2), tensor centralizers, spectral quotients, representation theory",
    "certificateSha256": "9ddc8e2d05852d9f06c096f0d9627bfe18e628c31fe7a97a96f648cd7399de9e",
    "references": [
      {
        "label": "Crampé, Frappat and Vinet (2019), Conjecture 4.1 and Eqs. (52)–(54)",
        "url": "https://arxiv.org/pdf/1906.03936v1#page=8"
      },
      {
        "label": "Crampé, Frappat and Vinet (2019), Theorem 2.1 and Corollary 3.1",
        "url": "https://doi.org/10.1088/1751-8121/ab433f"
      },
      {
        "label": "Genest, Vinet and Zhedanov (2014), Eqs. (3.9)–(3.10)",
        "url": "https://arxiv.org/pdf/1205.4215v4#page=9"
      },
      {
        "label": "Genest, Vinet and Zhedanov (2014), journal article",
        "url": "https://doi.org/10.1090/S0002-9939-2014-11970-8"
      },
      {
        "label": "Crampé, Vinet and Zaimi (2020), Propositions 3.1 and 4.1",
        "url": "https://doi.org/10.1007/s11005-019-01249-w"
      },
      {
        "label": "Huang (2020), Theorems 2.5 and 2.8",
        "url": "https://doi.org/10.1007/s11005-020-01306-9"
      },
      {
        "label": "Crampé, Poulain d’Andecy, Vinet and Zaimi (2022), Theorem 2.2, Section 4 and Remark 4.6",
        "url": "https://arxiv.org/pdf/2206.11150v1#page=5"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/25016815/files/crampe-frappat-vinet-bannai-ito-osp12-centralizer-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25016815/files/crampe-frappat-vinet-bannai-ito-osp12-centralizer-sources.tar.gz?download=1"
      },
      {
        "label": "Polished v2.0 LaTeX bundle",
        "url": "https://zenodo.org/records/25016815/files/crampe-frappat-vinet-bannai-ito-osp12-centralizer-polished-tex.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "crampe-vinet-zaimi-askey-wilson-centralizer",
    "title": "Three-spin centralizers: generic Askey–Wilson presentations, a Casimir repair, and counterexamples to the quantum block and classical Racah conjectures",
    "date": "2026-12-09",
    "published_at": "2026-12-09T09:30:52.697754Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25004900",
    "summary": "Two quantum centralizer presentations hold generically, a Casimir relation repairs the failing block presentation, and the classical Racah conjecture fails.",
    "short_description": "Two quantum centralizer presentations hold generically, a Casimir relation repairs the failing block presentation, and the classical Racah conjecture fails.",
    "theorem": "For any three nonnegative integer or half-integer spins, both quantum quotient presentations give the diagonal centralizer over $\\mathbb C(q)$ and outside a finite exceptional set for each fixed triple. For each integer $m\\ge 3$, the block presentation fails at some real $q>1$ for three spins $m+\\tfrac12$. Adding the Casimir relation (4.17) repairs it at every nonzero complex non-root of unity. For three spins $7/2$, there is a positive real parameter where Conjecture 4.1 holds and Conjecture 4.2 fails. The classical Racah presentation fails for the infinite equal-spin family with $(4s+2)+(2x+1)\\sqrt3=(2+\\sqrt3)^n$ for odd $n\\ge3$, starting at $(s,x)=(6,7)$.",
    "claim_note": "Written proofs with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) assisted with the mathematical search, derivations, computations, drafting and release preparation. Gemini 4 Neon independently reviewed the proofs and repeated symbolic, finite-field and exact-arithmetic checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c824877ef4090b7c8e779e30b9e59a778f943446/research/crampe-vinet-zaimi-askey-wilson-centralizer",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2008.04905v1",
    "sourceCredit": "Nicolas Crampé, Luc Vinet and Meri Zaimi, Conjectures 4.1 and 4.2; Nicolas Crampé, Loïc Poulain d’Andecy and Luc Vinet, Conjecture 2.1",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "16 Associative rings and algebras",
    "subject": "Quantum groups and centralizer algebras",
    "importance_tier": "A",
    "importance_reason": "An infinite equal-spin family refutes Crampé, Vinet and Zaimi’s block conjecture at positive real parameters greater than one.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The behavior of Conjecture 4.1 across the full exceptional parameter set is outside the results of this paper.",
    "proofSource": "PROOF.md",
    "keywords": "Askey–Wilson centralizer conjectures, Askey–Wilson algebra, Racah algebra, quantum sl(2), centralizer presentations, Pell equation",
    "certificateSha256": "bd24f4a1b5f067eb69921a3891505569721640bbdd47954e319bb058166097ba",
    "references": [
      {
        "label": "Nicolas Crampé, Luc Vinet and Meri Zaimi, Conjectures 4.1 and 4.2, Definitions 4.1 and 4.2, and equation (4.17)",
        "url": "https://arxiv.org/abs/2008.04905v1"
      },
      {
        "label": "Nicolas Crampé, Loïc Poulain d’Andecy and Luc Vinet, Conjecture 2.1 and equations (19)–(26)",
        "url": "https://arxiv.org/abs/1905.06346v1"
      },
      {
        "label": "Hau-Wen Huang, universal Askey–Wilson modules, Lemmas 4.3 and 5.1 and Theorem 4.7",
        "url": "https://arxiv.org/abs/1210.1740v2"
      },
      {
        "label": "Nicolas Crampé, Loïc Poulain d’Andecy, Luc Vinet and Meri Zaimi, braid presentation, Theorem 2.2",
        "url": "https://arxiv.org/abs/2206.11150v1"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/25004900/files/crampe-vinet-zaimi-askey-wilson-centralizer-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25004900/files/crampe-vinet-zaimi-askey-wilson-centralizer-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "tang-wang-sequestration-three-steady-states",
    "title": "A sharp maximum of three positive steady states and equivalence of multistationarity and bistability in fully open sequestration networks of odd order at least three and integer production factor at least two",
    "date": "2026-12-09",
    "published_at": "2026-12-09T09:28:14.521467Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.25012074",
    "summary": "Fully open odd-order sequestration networks with production factor at least two have at most three positive steady states, and the bound is sharp.",
    "short_description": "Fully open odd-order sequestration networks with production factor at least two have at most three positive steady states, and the bound is sharp.",
    "theorem": "For every odd number of species at least three and integer production factor at least two, fully open sequestration networks have at most three distinct positive steady states at any positive mass-action rates. When three occur, all are nondegenerate, with two locally exponentially stable outer states and an unstable middle state when ordered by first concentration. Positive rates attain three for each order and factor in this range. Multistationarity and bistability are equivalent.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) derived the proof, wrote and ran the exact checks, reviewed the literature and prepared the exposition. An independent OpenAI Codex session checked the proof and wrote a separate exact replay. Gemini 4 Neon independently audited the argument and checked the induction identities. OpenAI Codex prepared the final paper and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/tang-wang-sequestration-three-steady-states",
    "source": "literature",
    "source_url": "https://wangjie212.github.io/jiewang/research/seqnetworks.pdf#page=9",
    "sourceCredit": "Xiaoxian Tang and Jie Wang, Bistability of sequestration networks (2021), Conjecture 1, PDF p. 9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "92 Biology and other natural sciences",
    "subject": "Chemical reaction network theory",
    "importance_tier": "A",
    "importance_reason": "The sharp bound and the equivalence of multistationarity and bistability resolve Tang and Wang’s Conjecture 1 for every odd order and production factor in its scope.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem concerns fully open networks with an odd number of species at least three, an integer production factor at least two, and strictly positive mass-action rate constants.",
    "proofSource": "PROOF.md",
    "keywords": "sequestration networks, positive steady states, mass-action kinetics, multistationarity, chemical reaction network theory",
    "certificateSha256": "41ef6baac661a2b6133f6685fecedb0c3cd893c07b699049bbf7bebb61198384",
    "references": [
      {
        "label": "Badal Joshi and Anne Shiu (2015), Theorem 6.4",
        "url": "https://arxiv.org/abs/1412.5257v3"
      },
      {
        "label": "Bryan Félix, Anne Shiu and Zev Woodstock (2016), Theorems 4.5 and 5.1",
        "url": "https://doi.org/10.1016/j.amc.2016.04.030"
      },
      {
        "label": "Xiaoxian Tang and Jie Wang (2021), Theorem 4.4",
        "url": "https://wangjie212.github.io/jiewang/research/seqnetworks.pdf#page=6"
      },
      {
        "label": "Xiaoxian Tang and Jie Wang (2021), Theorems 4.5–4.6 and Section 5.2",
        "url": "https://wangjie212.github.io/jiewang/research/seqnetworks.pdf#page=18"
      },
      {
        "label": "Xiaoxian Tang and Jie Wang (2021), Conjecture 1",
        "url": "https://wangjie212.github.io/jiewang/research/seqnetworks.pdf#page=9"
      },
      {
        "label": "Tomás Correia (9 December 2026), The sharp maximum of three positive steady states in fully open five-species sequestration networks",
        "url": "https://doi.org/10.5281/zenodo.25002955"
      },
      {
        "label": "Gheorghe Craciun, Badal Joshi, Casian Pantea and Ike Tan (2022), Eq. (5) and Theorems 4.5 and 5.1",
        "url": "https://doi.org/10.1007/s11538-022-01021-7"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25012074/files/tang-wang-sequestration-three-steady-states-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25012074/files/tang-wang-sequestration-three-steady-states-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "conradi-obatake-shiu-tang-erk-three-steady-states",
    "title": "The minimally bistable ERK network has at most three positive steady states per compatibility class",
    "date": "2026-12-09",
    "published_at": "2026-12-09T13:58:53.571878Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25013917",
    "summary": "The minimally bistable ERK model can have at most three positive steady states with the same conserved totals, and three occur.",
    "short_description": "The minimally bistable ERK model can have at most three positive steady states with the same conserved totals, and three occur.",
    "theorem": "For all positive rates and totals, the minimally bistable ERK model has at most three distinct positive steady states per stoichiometric compatibility class, including degenerate states, and three occur. The full network with kinase rebinding removed has sharp maxima of three positive and two exponentially stable positive steady states per class. With both rebinding reactions present, the upper bound is five.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) derived the proof, wrote the rational arithmetic replay and drafted the manuscript. Gemini 4 Neon independently reviewed the proof and ran separate exact checks. OpenAI Codex (GPT-6) prepared the paper and website edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/conradi-obatake-shiu-tang-erk-three-steady-states",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/1910.14452v2#page=19",
    "sourceCredit": "Carsten Conradi, Nida Obatake, Anne Shiu and Xiaoxian Tang, Conjecture 6.2, arXiv v2 (3 September 2020), p. 19",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "92 Biology and other natural sciences",
    "subject": "Chemical reaction network theory",
    "importance_tier": "A",
    "importance_reason": "The sharp bound of three positive steady states per class settles Conjecture 6.2 of Conradi, Obatake, Shiu and Tang.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The exact positive and exponentially stable maxima for the full network with both rebinding reactions present remain open.",
    "proofSource": "PROOF.md",
    "keywords": "ERK phosphorylation, positive steady states, mass-action kinetics, multistationarity, chemical reaction networks",
    "certificateSha256": "018d595ea915e73da5bdf4abc67d5bc9388783f46e9dfda965ae055738561c10",
    "references": [
      {
        "label": "Carsten Conradi, Nida Obatake, Anne Shiu and Xiaoxian Tang (2021), Conjecture 6.2",
        "url": "https://arxiv.org/pdf/1910.14452v2#page=19"
      },
      {
        "label": "Nida Obatake, Anne Shiu, Xiaoxian Tang and Angélica Torres (2019), Table 4 and Conjecture 5.10",
        "url": "https://arxiv.org/pdf/1903.02617v1#page=26"
      },
      {
        "label": "Nida Obatake, Anne Shiu, Xiaoxian Tang and Angélica Torres (2019), Proposition 3.1",
        "url": "https://arxiv.org/pdf/1903.02617v1#page=11"
      },
      {
        "label": "Nida Obatake, Anne Shiu, Xiaoxian Tang and Angélica Torres (2019), Theorem 4.6 and Eq. (28)",
        "url": "https://arxiv.org/pdf/1903.02617v1#page=22"
      },
      {
        "label": "Nida Kazi Obatake and Elise Walker (2024), Table 1",
        "url": "https://doi.org/10.1016/j.aam.2024.102672"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25013917/files/conradi-obatake-shiu-tang-erk-three-steady-states-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25013917/files/conradi-obatake-shiu-tang-erk-three-steady-states-sources.tar.gz?download=1"
      },
      {
        "label": "Polished v2.0 LaTeX bundle",
        "url": "https://zenodo.org/records/25013917/files/conradi-obatake-shiu-tang-erk-three-steady-states-polished-tex.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "ayyer-banerjee-rs-shape-inversions",
    "title": "Counting permutations of fixed Robinson–Schensted shape with inversion excess below the shortest column height",
    "date": "2026-12-09",
    "published_at": "2026-12-09T09:35:54.781624Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25005215",
    "summary": "A colored-partition formula counts permutations at each fixed Robinson–Schensted shape for inversion excess below its shortest column height.",
    "short_description": "A colored-partition formula counts permutations at each fixed Robinson–Schensted shape for inversion excess below its shortest column height.",
    "theorem": "For a nonempty Robinson–Schensted shape $\\lambda$ with column heights $h_1,\\ldots,h_M$, let $m_1,\\ldots,m_k$ be the multiplicities of its distinct column heights. For every integer $0\\le d<\\min_i h_i$, the number of permutations of shape $\\lambda$ with $\\sum_i\\binom{h_i}{2}+d$ inversions is $\\binom{M}{m_1,\\ldots,m_k}p_{2(M-1)}(d)$, where $p_c(d)$ counts partitions of $d$ whose parts come in $c$ colors. With zero colors, only the empty partition is counted.",
    "claim_note": "Machine-reviewed only. Human expert and Lean verification are pending. The paper gives the deductive proofs and documents the independent inverse-tableau census and replay.",
    "aiUse": "OpenAI Codex (GPT-6 family, 9 December 2026) assisted with the proofs, code, exposition, independent review and publication preparation. Gemini 4 Neon independently audited the consolidated proof and replayed the two-word check. Exact Codex model variants were unavailable. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/9f6a1807f95fd90d3ea73a56af3e38d3ce36d3a1/research/ayyer-banerjee-rs-shape-inversions/v2",
    "source": "literature",
    "source_url": "https://ecajournal.haifa.ac.il/Volume2022/ECA2022_S4PP1.pdf#page=4",
    "sourceCredit": "Arvind Ayyer and Naya Banerjee, The Number of Inversions of Permutations With Fixed Shape (2022), Conjecture 2.1, p. 4",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Enumerative combinatorics",
    "importance_tier": "A",
    "importance_reason": "The formula proves Ayyer and Banerjee’s Conjecture 2.1 at every shape and every inversion excess in the conjectured range.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The formula covers all nonnegative inversion excesses below the shortest column height. The count at or above that height lies outside the conjecture.",
    "proofSource": "PROOF.md",
    "keywords": "fixed-shape inversion excess, Robinson–Schensted correspondence, permutation inversions, patience sorting, colored partitions",
    "certificateSha256": "c6771bd83b49e6e8cb7de7acf567574376d14528f7ade55b864a1a9c01b9a9b7",
    "references": [
      {
        "label": "Arvind Ayyer and Naya Banerjee, The Number of Inversions of Permutations With Fixed Shape (2022), Theorem 2.2, p. 3",
        "url": "https://ecajournal.haifa.ac.il/Volume2022/ECA2022_S4PP1.pdf#page=3"
      },
      {
        "label": "Arvind Ayyer and Naya Banerjee, The Number of Inversions of Permutations With Fixed Shape (2022), Theorem 2.3 and Conjecture 2.1, p. 4",
        "url": "https://ecajournal.haifa.ac.il/Volume2022/ECA2022_S4PP1.pdf#page=4"
      },
      {
        "label": "Christophe Hohlweg, Minimal and maximal elements in two-sided cells of Sₙ and Robinson–Schensted correspondence (2005), Theorem 1.1 and §2",
        "url": "https://arxiv.org/pdf/math/0304059v4#page=2"
      },
      {
        "label": "C. Schensted, Longest Increasing and Decreasing Subsequences (1961), p. 183, Lemmas 4–5",
        "url": "https://sites.math.washington.edu/~billey/classes/561.fall.2019/articles/schensted.1961.pdf#page=5"
      },
      {
        "label": "Alexander Burstein and Isaiah Lankham, Combinatorics of patience sorting piles (2006), Algorithm 3.1 and Theorem 3.9",
        "url": "https://www.mat.univie.ac.at/~slc/s/s54Aburlank.pdf#page=11"
      },
      {
        "label": "Michael Albert, Young classes of permutations (2012), Proposition 5, p. 54",
        "url": "https://ajc.maths.uq.edu.au/pdf/54/ajc_v54_p049.pdf#page=6"
      },
      {
        "label": "Tomás Correia, Permutations one inversion above the minimum for Robinson–Schensted shapes with column heights at least two (9 December 2026), Theorems 1–2 and Corollary 3",
        "url": "https://doi.org/10.5281/zenodo.25002063"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25005215/files/ayyer-banerjee-rs-shape-inversions-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25005215/files/ayyer-banerjee-rs-shape-inversions-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "degier-pyatov-tl-qkz-separation",
    "title": "Signed-coordinate formulas and sharp sign support for all Type B Temperley–Lieb qKZ truncations",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:53:16.198877Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25000420",
    "summary": "Every Type B Temperley–Lieb truncation is a weighted sum of coordinate sign changes with a sharp bound on how many signs can flip.",
    "short_description": "Every Type B Temperley–Lieb truncation is a weighted sum of coordinate sign changes with a sharp bound on how many signs can flip.",
    "theorem": "For $N\\ge1$ and $1\\le k\\le n=\\lfloor(N+1)/2\\rfloor$, put $r=n-k+1$ and $m=N-r+1$. On the full base ansatz of Eq. (3.20), the Type B truncation is a weighted sum of evaluations with at most $r$ coordinate sign changes among the first $m$ coordinates. Every $r$-element subset has a generically nonzero coefficient and is necessary on that ansatz.",
    "claim_note": "Written proof with independent AI review and exact rational and finite-field corroboration. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed the proof, replay code and first draft. A separate OpenAI Codex (GPT-6) session independently reviewed the argument and wrote an independent checker. OpenAI Codex prepared the paper and website edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2ef3defd5e8ff13dfa56144fb2c63eb9a63fef35/research/degier-pyatov-tl-qkz-separation",
    "source": "arxiv",
    "source_url": "https://intlpress.com/site/pub/files/_fulltext/journals/atmp/2010/0014/0003/ATMP-2010-0014-0003-a002.pdf#page=31",
    "sourceCredit": "Jan de Gier and Pavel Pyatov, Eqs. (3.20) and (4.6), and §4.3.2 (2010)",
    "result_type": "construction",
    "assurance": "written_reviewed",
    "subject_area": "82 Statistical mechanics",
    "subject": "Integrable systems and Hecke algebras",
    "importance_tier": "B",
    "importance_reason": "The explicit sign-change coefficients cover all Type B truncations on the full base ansatz, with a sharp bound on simultaneous sign changes.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "The formulas cover every Type B truncation on the full base ansatz at generic parameters, before the vanishing conditions are imposed. The terminal conjecture is included. The original odd-size initial single-sandwich identity and the Type A formulas are outside this paper’s scope.",
    "proofSource": "PROOF.md",
    "keywords": "Temperley-Lieb algebra, quantum Knizhnik-Zamolodchikov equations, Type B Hecke algebra, Yang-Baxter equation, coordinate sign changes",
    "certificateSha256": "25be443f923d03066a66d7a454d78b653848bb05ea27afa2d083d0dec82f456f",
    "references": [
      {
        "label": "De Gier and Pyatov (2010), Eq. (3.20), p. 819",
        "url": "https://intlpress.com/site/pub/files/_fulltext/journals/atmp/2010/0014/0003/ATMP-2010-0014-0003-a002.pdf#page=25"
      },
      {
        "label": "De Gier and Pyatov (2010), Eq. (4.6), pp. 825–826",
        "url": "https://intlpress.com/site/pub/files/_fulltext/journals/atmp/2010/0014/0003/ATMP-2010-0014-0003-a002.pdf#page=31"
      },
      {
        "label": "De Gier and Pyatov (2010), §4.3.2 and Conjecture 4.2, p. 828",
        "url": "https://intlpress.com/site/pub/files/_fulltext/journals/atmp/2010/0014/0003/ATMP-2010-0014-0003-a002.pdf#page=34"
      },
      {
        "label": "De Gier and Pyatov (2010), Proposition 6.1 and Eq. (6.3)",
        "url": "https://doi.org/10.4310/ATMP.2010.v14.n3.a2"
      },
      {
        "label": "Kirillov and Lascoux (2000), Lemma 1(i), Eq. (5) and Proposition 4",
        "url": "https://arxiv.org/pdf/math/9902072v1#page=3"
      },
      {
        "label": "Caley Finn (2014), thesis, Eqs. (5.54)–(5.55), Lemma 5.4 and Proposition 5.1",
        "url": "https://hdl.handle.net/11343/50419"
      },
      {
        "label": "Keiichi Shigechi (2014), Theorem 23 and Remark 24",
        "url": "https://arxiv.org/pdf/1412.6740v1#page=16"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25000420/files/degier-pyatov-tl-qkz-separation-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25000420/files/degier-pyatov-tl-qkz-separation-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "vippathalla-chan-kashyap-fls-omniscience",
    "title": "Secure omniscience duality for finite linear sources with independent user annihilators and a four-direction separation for source-field linear discussion",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:52:12.120242Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.25000331",
    "summary": "Secure omniscience is dual to key agreement on triangle networks with linear wiretappers, and a separate family shows limits of fixed linear discussion.",
    "short_description": "Secure omniscience is dual to key agreement on triangle networks with linear wiretappers, and a separate family shows limits of fixed linear discussion.",
    "theorem": "For a finite linear source with $m\\ge 2$ terminals, write $A$ for the joint form space, $U_i$ for terminal $i$'s form space and $E$ for the wiretapper's form space intersected with $A$. If the annihilators of the $U_i$ in the dual of $A$ have direct sum, put $L=\\sum_i(U_i\\cap E)$, $a_i=\\operatorname{codim}_A(U_i+L)$ and $t=\\max\\{\\max_i a_i,\\sum_i a_i/(m-1)\\}$. In units of $\\log_2 q$ bits for a field with $q$ elements, the wiretap key capacity is $C_W=\\dim A-\\dim L-t$ and minimum omniscience leakage is $R_L=t-\\dim E+\\dim L$. Hence $R_L=H(Z_V\\mid Z_w)-C_W$, where $Z_V$ denotes the joint legitimate observations and $Z_w$ the wiretapper's observation. This covers every triangle pairwise independent network, with arbitrary edge dimensions and arbitrary linear wiretapper.\n\nFor independent uniform $X,Y$ over a field with $q\\ge 3$ elements, let the three terminals observe $X,Y,X+Y$ and the wiretapper observe $X+\\lambda Y$ for $\\lambda\\notin\\{0,1\\}$. Fixed-coefficient linear discussion over that field with independent uniform private field symbols has zero asymptotic key capacity, even with nonlinear key extraction, and minimum leakage $\\log_2 q$ bits per sample. Unrestricted discussion has key capacity at least $2/q^2$ bits per sample and achieves leakage at most $\\log_2 q-2/q^2$ bits per sample.",
    "claim_note": "Machine-reviewed only. Independent AI review checked the written proofs and separately tested finite cases. Human specialist review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, Sol high launch profile) developed the proofs, literature review and replay code on 9 December 2026. Gemini 4 Neon via Antigravity independently reviewed the proofs and checked finite instances the same day. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/fc5c213399a7d65034c321852cb14af31d4a76f1/research/vippathalla-chan-kashyap-fls-omniscience",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2112.00394v2#page=13",
    "sourceCredit": "Praneeth Kumar Vippathalla, Chung Chan, Navin Kashyap and Qiaoqiao Zhou, Conjecture 1, pp. 13 and 23 (2023)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication",
    "subject": "Information theory",
    "importance_tier": "B",
    "importance_reason": "Proves secure omniscience duality for an infinite class including every triangle PIN and separates fixed source-field linear discussion from unrestricted discussion.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 1 remains open outside the proved classes. The exact unrestricted rates for the four-direction family are undetermined here. The linear converse uses fixed coefficients over the source field and independent uniform private field symbols.",
    "proofSource": "PROOF.md",
    "keywords": "secure omniscience, wiretap secret-key capacity, finite linear sources, pairwise independent networks, public discussion",
    "certificateSha256": "737cb415f344ed34ea2c1ccd078dbe950833dee1ef45fbcf7785c6412bc0bbea",
    "references": [
      {
        "label": "Vippathalla, Chan, Kashyap and Zhou (2023), Conjecture 1, pp. 13 and 23",
        "url": "https://arxiv.org/pdf/2112.00394v2#page=13"
      },
      {
        "label": "Vippathalla, Chan, Kashyap and Zhou (2023), Introduction, pp. 3–4",
        "url": "https://arxiv.org/pdf/2112.00394v2#page=3"
      },
      {
        "label": "Csiszár and Narayan (2004), Proposition 1 and Theorems 2–4, pp. 3050–3051",
        "url": "https://doi.org/10.1109/TIT.2004.838380"
      },
      {
        "label": "Chan, Kashyap, Vippathalla and Zhou (2020), two-terminal result, abstract",
        "url": "https://ieeexplore.ieee.org/document/9174231/"
      },
      {
        "label": "Vippathalla, Chan, Kashyap and Zhou (2021), tree-PIN result, Theorem 1",
        "url": "https://arxiv.org/abs/2102.01771v1"
      },
      {
        "label": "Vippathalla, Chan, Kashyap and Zhou (2022), positivity and minimally connected hypergraphs, abstract",
        "url": "https://doi.org/10.1109/ITW54588.2022.9965830"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25000331/files/vippathalla-chan-kashyap-fls-omniscience-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25000331/files/vippathalla-chan-kashyap-fls-omniscience-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kieburg-polya-hard-edge-kernel",
    "title": "Signed hard-edge kernels for Ginibre congruence and a disproof of Kieburg's Conjecture 5.1",
    "date": "2026-12-09",
    "published_at": "2026-12-09T09:15:15.298633Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25004129",
    "summary": "Ginibre congruences can have different signed hard-edge densities at the same population Green value, disproving Kieburg’s Conjecture 5.1.",
    "short_description": "Ginibre congruences can have different signed hard-edge densities at the same population Green value, disproving Kieburg’s Conjecture 5.1.",
    "theorem": "For every $\\delta>0$ there is a full-rank Hermitian polynomial population with uniform limiting rescaled spectrum on $[1,5/4]$, limiting Green value $-4\\log(5/4)$, limiting signed reciprocal sum $4\\log(5/4)$, vanishing largest absolute reciprocal, and limiting sum of squared reciprocals $\\delta$. Its one-factor Ginibre congruence has positive limiting eigenvalue density on a negative interval. For $\\delta=1$, the expected limiting count on $(-1/5000,-1/10000)$ is at least $1/2{,}000{,}000$, where Kieburg’s Eq. (130) predicts zero. The paper derives a signed kernel limit for fixed products of square Ginibre matrices under the stated reciprocal-spectrum hypotheses, proves the formula for the stated shifted Jacobi ensembles, and gives a separate positive-definite counterexample.",
    "claim_note": "Analytic proofs with independent AI mathematical review, exact arithmetic checks, and floating-point diagnostics. Human specialist review and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, session variant undisclosed, 9 December 2026) developed and drafted the proofs and replay and prepared the publication. Gemini 4 Neon independently reviewed the signed-kernel results and ran separate computations. Separate OpenAI Codex sessions independently reviewed the Jacobi and positive-definite results. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/5d76811582100953ddb26b2dec24a9b253d81685/research/kieburg-polya-hard-edge-kernel/v2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1909.04593v4#page=40",
    "sourceCredit": "Mario Kieburg (2022), Conjecture 5.1 and Eq. (130), pp. 40–41 of arXiv v4",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "60 Probability theory and stochastic processes",
    "subject": "Random matrix theory",
    "importance_tier": "A",
    "importance_reason": "Disproves Kieburg’s Conjecture 5.1 with a family of full-rank polynomial populations that have the same Green value and a positive limiting density where the proposed formula gives zero.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The replacement kernel covers fixed products of square Ginibre matrices and the stated reciprocal-spectrum hypotheses. Other multiplicative Pólya factors and populations outside those hypotheses remain open.",
    "proofSource": "PROOF.md",
    "keywords": "signed reciprocal population spectra, Ginibre congruence, hard-edge kernel, polynomial ensembles, random matrix products",
    "references": [
      {
        "label": "Mario Kieburg (2022), Theorem 3.2, Eq. (61), Conjecture 5.1 and Eq. (130)",
        "url": "https://arxiv.org/pdf/1909.04593v4#page=40"
      },
      {
        "label": "Mario Kieburg (2020), Theorem IV.5 and Corollary IV.6",
        "url": "https://arxiv.org/abs/1908.09408v2"
      },
      {
        "label": "Grigori Olshanski and Anatoli Vershik (1996), Theorem 4.1 and Eqs. (4.8)–(4.9)",
        "url": "https://arxiv.org/abs/math/9601215v1"
      },
      {
        "label": "Yanik-Pascal Förster, Mario Kieburg and Holger Kösters (2021), Corollary 2.6(2)",
        "url": "https://arxiv.org/abs/1710.08794v4"
      },
      {
        "label": "Arno B. J. Kuijlaars and Maarten Vanlessen (2002), Theorem 1.1",
        "url": "https://arxiv.org/abs/math-ph/0204006v1"
      },
      {
        "label": "Walid Hachem, Adrien Hardy and Jamal Najim (2016), Proposition 6.1",
        "url": "https://arxiv.org/abs/1409.7548v2"
      },
      {
        "label": "Tomás Correia (9 December 2026), version 1.0, Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24999304"
      }
    ],
    "files": [
      {
        "label": "Numerical diagnostics",
        "url": "https://zenodo.org/records/25004129/files/kieburg-polya-hard-edge-kernel-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25004129/files/kieburg-polya-hard-edge-kernel-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "swanepoel-minkowski-k-distance-sets",
    "title": "An upper bound of 37 for two-distance sets in three-dimensional normed spaces",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:18:03.238772Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24998762",
    "summary": "Every finite set with at most two nonzero pairwise distances in a three-dimensional real normed space has at most 37 points.",
    "short_description": "Every finite set with at most two nonzero pairwise distances in a three-dimensional real normed space has at most 37 points.",
    "theorem": "Every finite set with at most two distinct nonzero pairwise distances in a three-dimensional real normed space has at most 37 points. If exactly two distances occur and their ratio is at most three, the bound is 27. Equality forces a parallelotope unit ball and a distance ratio of two. Every parallelotope norm attains equality.\n\nThe same sharp bound and equality conclusions hold at every ratio for polytopal unit balls with at most four pairs of facets. More generally, if the norm is the maximum of the absolute values of m linear functionals and the distance ratio exceeds two, the set has at most 2 to the power m points.",
    "claim_note": "Written proof with independent AI mathematical review. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 9 December 2026) developed the proof, carried out supplementary lattice experiments, and prepared the paper and website summary. Gemini 4 Neon independently reviewed the proofs and reported separate exact rational checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/20e12c9d6718d07d1c3334c9e63c10081b95cc62/research/swanepoel-minkowski-k-distance-sets",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/0712.0953v1#page=2",
    "sourceCredit": "Konrad J. Swanepoel, Conjecture 1, 1999",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "importance_tier": "B",
    "importance_reason": "Improves the upper bound from 49 to 37 toward Swanepoel’s conjecture in three dimensions.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The unrestricted bound of 27 and its equality statement remain open for three-dimensional real norms, as does the conjecture in higher dimensions.",
    "proofSource": "PROOF.md",
    "keywords": "two-distance sets, Minkowski spaces, equilateral sets, convex geometry, packing",
    "certificateSha256": "d1e1574ddfa24468dbf85c12f315851339d7f057c46a0a2d90a82f7a8ba67af2",
    "references": [
      {
        "label": "Konrad J. Swanepoel (1999), Conjecture 1 and Theorem 5",
        "url": "https://arxiv.org/pdf/0712.0953v1#page=2"
      },
      {
        "label": "Konrad J. Swanepoel (1999), proof of Lemma 3",
        "url": "https://arxiv.org/pdf/0712.0953v1#page=3"
      },
      {
        "label": "Clinton M. Petty (1971), Theorem 4",
        "url": "https://doi.org/10.1090/S0002-9939-1971-0275294-8"
      },
      {
        "label": "Achill Schürmann and Konrad J. Swanepoel (2006), Theorem 2.4",
        "url": "https://msp.org/pjm/2006/228-2/pjm-v228-n2-p08-p.pdf#page=6"
      },
      {
        "label": "Helmut Groemer (1961), Hilfssatz 2",
        "url": "https://doi.org/10.1007/BF01322659"
      },
      {
        "label": "Jan Draisma, Tyrrell B. McAllister and Benjamin Nill (2012), Theorem 3.2",
        "url": "https://pure.tue.nl/ws/files/3382205/615903033247057.pdf#page=4"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24998762/files/swanepoel-minkowski-k-distance-sets-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24998762/files/swanepoel-minkowski-k-distance-sets-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "warnaar-zudilin-qrious-positivity-unimodality",
    "title": "Negative coefficients in Landau-admissible q-factorial ratios and their products with 1 + q at every sufficiently large dilation (computer-assisted proof)",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:01:53.555880Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24997906",
    "summary": "Infinitely many Landau-admissible pairs have negative coefficients in their q-factorial ratios and in their products with 1 + q at every large dilation.",
    "short_description": "Infinitely many Landau-admissible pairs have negative coefficients in their q-factorial ratios and in their products with 1 + q at every large dilation.",
    "theorem": "There are infinitely many distinct balanced, coprime Landau-admissible pairs of positive-integer tuples such that, for each fixed pair, both its scaled q-factorial ratio and the product of that ratio with one plus the variable have a negative coefficient at every sufficiently large integral scale. Both polynomials fail unimodality at all those scales.",
    "claim_note": "Written proof with independent machine review and a reproduced exact arithmetic certificate. Human expert review and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed the scaling argument, implemented the arithmetic checks and drafted the exposition. A separate Codex session reviewed the proof and wrote an independent checker. Codex prepared the publication edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/916fbd54ee06da9199748f29c993e4dcf067182e/research/warnaar-zudilin-qrious-positivity-unimodality",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2502.03993v2#page=6",
    "sourceCredit": "S. Ole Warnaar and Wadim Zudilin, q-rious unimodality, p. 6 Problem, items 1–2",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "q-series and factorial ratios",
    "importance_tier": "B",
    "importance_reason": "The theorem rules out eventual positivity and unimodality for infinitely many fixed pairs in the problem of Warnaar and Zudilin.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "Which other pairs have eventual positivity or unimodality remains open. The counterexample thresholds are existential.",
    "proofSource": "PROOF.md",
    "certificateSha256": "6b1d8760d0e0916d9afe46cdd98625d2a0aa4227da1fb16f7237ac814c11459c",
    "keywords": "eventual negativity of q-factorial ratios, Landau criterion, q-factorial ratio, unimodality, Gaussian binomial coefficients, Davenport estimate",
    "references": [
      {
        "label": "S. Ole Warnaar and Wadim Zudilin, q-rious unimodality, p. 6 Problem, items 1–2",
        "url": "https://arxiv.org/pdf/2502.03993v2#page=6"
      },
      {
        "label": "S. Ole Warnaar and Wadim Zudilin, A q-rious positivity, Conjecture 1",
        "url": "https://arxiv.org/pdf/1003.1999#page=3"
      },
      {
        "label": "Fabián Levicán-Santibáñez, Atsuro Yoshida, GPT-6 Astra and GPT-6.1 Sol, A q-rious counterexample, Eq. (2), Theorem 1.1 and Corollary 6.1",
        "url": "https://projectdiderot.com/papers/ae0f59f5-0adf-4644-8fc3-9962ffac8876"
      },
      {
        "label": "Régis de la Bretèche and Gérald Tenenbaum, Séries trigonométriques à coefficients arithmétiques, Eq. (1.7)",
        "url": "https://tenenb.perso.math.cnrs.fr/PPP/Davenport.pdf#page=4"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24997906/files/warnaar-zudilin-qrious-positivity-unimodality-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24997906/files/warnaar-zudilin-qrious-positivity-unimodality-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "pyber-kourovka-14-74-sylow-classes",
    "title": "A Sylow and prime-to-p conjugacy class bound from an abelian normal p-subgroup of small Sylow index and p-group centralizer",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:01:41.547069Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24997954",
    "summary": "An abelian normal p-subgroup of small Sylow index gives a bound on conjugacy classes by the Sylow and prime-to-p class counts.",
    "short_description": "An abelian normal p-subgroup of small Sylow index gives a bound on conjugacy classes by the Sylow and prime-to-p class counts.",
    "theorem": "Let $G$ be finite, let $p$ divide $|G|$, and let $P$ be a Sylow $p$-subgroup of $G$. Suppose $A$ is an abelian normal $p$-subgroup whose centralizer is a $p$-group. Let $e$ be the least multiplicative order of $p$ modulo a different prime dividing $|G|$. If $[P:A]\\le p^e$, then $k(G)\\le k_{p\\prime}(G)k(P)$, where $k(G)$ and $k(P)$ count conjugacy classes and $k_{p\\prime}(G)$ counts the classes of elements of order prime to $p$. For a $p$-group the index condition is vacuous and equality holds. In Navarro’s $p$-solvable setting with trivial normal $p\\prime$-core, the bound applies when $O_p(G)$ is abelian and satisfies the index cutoff. For solvable groups satisfying the theorem, Pyber’s inequality follows whenever it holds for a Hall $p\\prime$-subgroup, including when $|G|$ has exactly two prime divisors.",
    "claim_note": "Written proof with independent AI mathematical review and separate exact Python checks of the finite examples. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) assisted with the literature search, written proof, exposition and code. A separate Codex session reviewed the proof and checked the examples with independent code. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/5bd43aa8c3945eff9c0dda9466b8dc9a0f083930/research/pyber-kourovka-14-74-sylow-classes",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=83",
    "sourceCredit": "László Pyber, Kourovka Notebook, Problem 14.74, p. 83, and Gabriel Navarro, Problem 2.3, p. 178",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "importance_tier": "B",
    "importance_reason": "The small-index bound gives partial progress on Pyber’s Sylow class-product question and Navarro’s prime-to-p class bound.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Navarro’s bound is proved here in the abelian small-index case, and Pyber’s bound under the stated solvable Hall subgroup criterion. Both questions remain open in general.",
    "proofSource": "PROOF.md",
    "keywords": "conjugacy classes, Sylow subgroups, p-regular elements, finite groups, coprime action",
    "certificateSha256": "b2a8b960b70e3fd8df762410360d2b802ccb8af58d14abfdbd2b736043c2b5fd",
    "references": [
      {
        "label": "László Pyber, Kourovka Notebook, Problem 14.74, p. 83",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=83"
      },
      {
        "label": "Gabriel Navarro (2023), Problem 2.3, p. 178",
        "url": "https://doi.org/10.5565/PUBLMAT6712304"
      },
      {
        "label": "Attila Maróti and Hung Ngoc Nguyen (2014), Proposition 5(1), p. 3 of the preprint",
        "url": "https://arxiv.org/pdf/1306.0747v4#page=3"
      },
      {
        "label": "Colin Reid (2008), Theorem A and Proposition 1.4",
        "url": "https://arxiv.org/pdf/0810.5494v1#page=4"
      },
      {
        "label": "Bret Benesh and Cong Tuan Son Van (2016), Theorem 2.5",
        "url": "https://arxiv.org/pdf/1607.06456v1#page=2"
      },
      {
        "label": "Philip Hall (1928), Theorem 2, pp. 99–100",
        "url": "https://doi.org/10.1112/jlms/s1-3.2.98"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24997954/files/pyber-kourovka-14-74-sylow-classes-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24997954/files/pyber-kourovka-14-74-sylow-classes-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "willems-malle-brauer-character-squares",
    "title": "Brauer degree-square bounds for finite groups at three and faithful defining-characteristic sectors: a computer-assisted proof",
    "date": "2026-12-09",
    "published_at": "2026-12-09T06:49:00.123573Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24997443",
    "summary": "Brauer degree squares meet Willems’ bound at three for all finite groups, and the faithful bound in defining characteristic.",
    "short_description": "Brauer degree squares meet Willems’ bound at three for all finite groups, and the faithful bound in defining characteristic.",
    "theorem": "For every finite group $G$, $\\sum_{\\varphi\\in\\operatorname{IBr}_3(G)}\\varphi(1)^2\\ge |G|_{3\\prime}$. If $p$ is any prime and $G$ is quasi-simple with simple quotient of Lie type in characteristic $p$ and centre of order prime to $p$, then for every faithful central character $\\theta$, $\\sum_{\\varphi\\in\\operatorname{IBr}_p(G\\mid\\theta)}\\varphi(1)^2\\ge |G/Z(G)|_{p\\prime}$.",
    "claim_note": "Computer-assisted proof with independent AI mathematical review and exact arithmetic replay. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed and drafted the arguments and implemented the finite computations. A separate Codex session reviewed the proof and replayed the finite checks with independently written code. A third Codex session prepared the paper and website edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3271d05b7dc91a02b74a72195d5d8ced596b55aa/research/willems-malle-brauer-character-squares",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=193",
    "sourceCredit": "Wolfgang Willems, §1, equation (3), and Kourovka Notebook, Problem 21.91, p. 193",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Modular representation theory",
    "importance_tier": "B",
    "importance_reason": "The global Brauer degree-square bound is proved at three, and the faithful central-character bound is proved in defining characteristic at every prime.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The global inequality is proved at three. The faithful central-character inequality is proved in defining characteristic at every prime under the prime-to-characteristic centre hypothesis. The general alternating-cover case at primes at least five remains open in the literature checked.",
    "proofSource": "PROOF.md",
    "keywords": "Brauer character degrees, modular representation theory, finite groups, alternating groups, defining characteristic, Steinberg representation",
    "certificateSha256": "614df40a07d1af5e94cd415789a43324ef9a00ccf9d9941ea18faf577822d387",
    "references": [
      {
        "label": "Khukhro and Mazurov (eds.), Kourovka Notebook, Problem 21.91, p. 193",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=193"
      },
      {
        "label": "Willems (2005), §1, equation (3), and Example 2.3(a)",
        "url": "https://doi.org/10.1090/S0002-9947-04-03561-5"
      },
      {
        "label": "Tong-Viet (2020), Propositions 1.1 and 2.1",
        "url": "https://doi.org/10.1016/j.jalgebra.2020.01.008"
      },
      {
        "label": "Malle (2021), Conjectures 1 and 3, Theorems 2 and 4.3, and §§3 and 5",
        "url": "https://arxiv.org/pdf/2012.08765v1#page=1"
      },
      {
        "label": "Steinberg (2016), §13, Theorem 43",
        "url": "https://doi.org/10.1090/ULECT/066"
      },
      {
        "label": "Fayers and Morotti (2023), §2.4, Proposition 3.2(3), and the paragraph after Conjecture 3.7",
        "url": "https://doi.org/10.1090/ert/654"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24997443/files/willems-malle-brauer-character-squares-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24997443/files/willems-malle-brauer-character-squares-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "feliu-helmer-fewnomial-crnt-three",
    "title": "At most three positive steady states in fully open mass-action networks with one reversible reaction",
    "date": "2026-12-09",
    "published_at": "2026-12-09T06:28:09.908644Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25010412",
    "summary": "With inflows and outflows for every species, one reversible mass-action reaction yields at most three positive steady states, and three are attainable.",
    "short_description": "With inflows and outflows for every species, one reversible mass-action reaction yields at most three positive steady states, and three are attainable.",
    "theorem": "Let $n\\ge1$ and let $a,b\\in\\mathbb Z_{\\ge0}^n$. Give each direction of $a_1X_1+\\cdots+a_nX_n\\rightleftharpoons b_1X_1+\\cdots+b_nX_n$ and each flow pair $0\\rightleftharpoons X_i$ positive rate constants. The network has at most three distinct positive mass-action steady states, including degenerate states. Three occur for one species with $2X\\rightleftharpoons3X$.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed the proof, example code and first draft. Gemini 4 Neon independently reviewed the argument and ran separate rational checks. OpenAI Codex (GPT-6) prepared the paper and website edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/feliu-helmer-fewnomial-crnt-three",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/1807.02991v2#page=19",
    "sourceCredit": "Elisenda Feliu and Martin Helmer, Conjecture 4.1, arXiv v2 (3 December 2018), p. 19",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "92 Biology and other natural sciences",
    "subject": "Chemical reaction network theory",
    "importance_tier": "A",
    "importance_reason": "The sharp bound of three positive steady states holds in every dimension, settling Feliu and Helmer’s Conjecture 4.1.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem gives the sharp maximum over the stated network family, including degenerate steady states. It addresses steady-state counts; stability and networks with more than one additional reaction are outside its scope.",
    "proofSource": "PROOF.md",
    "keywords": "mass-action kinetics, positive steady states, fully open reaction networks, multistationarity, fewnomials",
    "certificateSha256": "6538c6bc698c66c9f8d0702f585638ae9167593bc6b77eac861c482cb3565ade",
    "references": [
      {
        "label": "Elisenda Feliu and Martin Helmer (2019), Eq. (30) and Conjecture 4.1",
        "url": "https://arxiv.org/pdf/1807.02991v2#page=19"
      },
      {
        "label": "Feliu and Helmer (2019), Eq. (38)",
        "url": "https://arxiv.org/pdf/1807.02991v2#page=20"
      },
      {
        "label": "Feliu and Helmer (2019), Proposition 4.4",
        "url": "https://arxiv.org/pdf/1807.02991v2#page=21"
      },
      {
        "label": "Feliu and Helmer (2019), Proposition 4.6",
        "url": "https://arxiv.org/pdf/1807.02991v2#page=23"
      },
      {
        "label": "Badal Joshi (2013), Theorem 4.1(2)",
        "url": "https://arxiv.org/pdf/1207.6018v3#page=11"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25010412/files/feliu-helmer-fewnomial-crnt-three-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25010412/files/feliu-helmer-fewnomial-crnt-three-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "koornwinder-cauchy-two-boundaries",
    "title": "The four-boundary refined Koornwinder Cauchy series and the exact locus of its proposed determinant",
    "date": "2026-12-09",
    "published_at": "2026-12-09T07:06:25.663156Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24998181",
    "summary": "A transfer evaluates the four-boundary Koornwinder series and identifies where the conjectured determinant agrees with it.",
    "short_description": "A transfer evaluates the four-boundary Koornwinder series and identifies where the conjectured determinant agrees with it.",
    "theorem": "In every positive rank and at arbitrary refinement, an exact transfer evaluates the lifted Hall–Littlewood Cauchy series of Betea, Wheeler and Zinn-Justin with four independent Koornwinder boundary parameters. At regular characteristic-zero specializations with nonzero Hall–Littlewood parameter, refinement and product of zero-part weights, the proposed determinant agrees with this series exactly when at least two boundaries vanish. The double-U-turn specialization has a nonzero quadratic discrepancy in every rank.",
    "claim_note": "Algebraic proofs with independent AI review and exact rational checks at selected inputs. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified) developed the arguments, drafted the paper and wrote the campaign checks. Gemini 4 Neon independently reviewed the proofs and checked them with a separate exact implementation. An OpenAI Codex session prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/6e29391db59c78e3d685d1d5d90ee843c8234f32/research/koornwinder-cauchy-two-boundaries/v2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/1405.7035v1#page=32",
    "sourceCredit": "Dan Betea, Michael Wheeler and Paul Zinn-Justin, Conjecture 2, Eq. (66), p. 32 (2014 preprint)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Symmetric functions",
    "importance_tier": "A",
    "importance_reason": "Evaluates the series and determines the exact regular validity locus of the proposed determinant in every rank, including its failure at the double-U-turn specialization.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The determinant classification covers regular characteristic-zero specializations with nonzero Hall–Littlewood parameter, refinement and product of zero-part weights. The unrefined case remains the product identity.",
    "proofSource": "PROOF.md",
    "keywords": "four-boundary Koornwinder Cauchy series, Koornwinder polynomials, Hall–Littlewood polynomials, refined Cauchy identity, six-vertex model",
    "certificateSha256": "7174930bc64ea18ae243bd322c64ec87e46c64d8a4400e06882ea0232d78a591",
    "references": [
      {
        "label": "Dan Betea, Michael Wheeler and Paul Zinn-Justin (2015), Conjecture 2, Eq. (66), p. 32 of the preprint",
        "url": "https://arxiv.org/pdf/1405.7035v1#page=32"
      },
      {
        "label": "Michael Wheeler and Paul Zinn-Justin (2016), §6, Theorem 6, Eq. (85)",
        "url": "https://arxiv.org/pdf/1508.02236v2#page=28"
      },
      {
        "label": "Eric M. Rains (2005), Definition 5, Theorem 7.1 and Proposition 7.4",
        "url": "https://arxiv.org/pdf/math/0112035v4#page=43"
      },
      {
        "label": "Vidya Venkateswaran (2013 preprint), Eqs. (1), (5) and Theorems 2.6, 2.8",
        "url": "https://arxiv.org/pdf/1209.2933v2#page=3"
      },
      {
        "label": "Ian G. Macdonald (1995), Ch. VI, (6.24)(iv), printed pp. 340–341",
        "url": "https://math.berkeley.edu/~corteel/MATH249/macdonald.pdf#page=352"
      },
      {
        "label": "First edition, Theorem 1 (9 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24995199"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24998181/files/koornwinder-cauchy-two-boundaries-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24998181/files/koornwinder-cauchy-two-boundaries-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "abin-gohari-xor-source-key-capacity",
    "title": "The constrained secret-key bound for binary XOR sources equals mutual information",
    "date": "2026-12-09",
    "published_at": "2026-12-09T05:57:49.108036Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24995057",
    "summary": "For binary XOR sources, the constrained secret-key bound equals mutual information at every admissible threshold, including on independent-copy blocks.",
    "short_description": "For binary XOR sources, the constrained secret-key bound equals mutual information at every admissible threshold, including on independent-copy blocks.",
    "theorem": "For any binary pair $X,Y$ and $Z=X\\oplus Y$, $\\Psi_\\Delta(X;Y\\|Z)=I(X;Y)$ for $0\\leq\\Delta\\leq H(Z)$. On $n$ independent copies the bound is $nI(X;Y)$ for $0\\leq\\Delta_n\\leq nH(Z)$, with arbitrary block comparison channels.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 9 December 2026) assisted the derivation, implementation and exposition. Gemini 4 Neon independently reviewed the argument and repeated symbolic and finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1844201cc4b9a776998ec5fc11a8acd1281cf5f9/research/abin-gohari-xor-source-key-capacity",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2502.00294v3",
    "sourceCredit": "Hamidreza Abin and Amin Gohari, §4.1 item 3 and Theorem 6, equations (29)–(30)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication",
    "subject": "Information theory",
    "importance_tier": "B",
    "importance_reason": "The proof evaluates Abin and Gohari’s constrained converse on the entire binary XOR family, including independent-copy blocks and every admissible threshold.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "The two-way XOR capacity question and the coupling inequality in Conjectures 2 and 1 remain open.",
    "proofSource": "PROOF.md",
    "keywords": "constrained secret-key bound for binary XOR sources, source model key agreement, mutual information, residual entropy, product decomposition",
    "references": [
      {
        "label": "Hamidreza Abin and Amin Gohari, On the Source Model Key Agreement Problem, §4.1 item 3 and Theorem 6, equations (29)–(30)",
        "url": "https://arxiv.org/abs/2502.00294v3"
      },
      {
        "label": "Amin Aminzadeh Gohari and Venkat Anantharam, Information-Theoretic Key Agreement of Multiple Terminals, Part I, Corollary 2",
        "url": "https://doi.org/10.1109/TIT.2010.2050832"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24995057/files/abin-gohari-xor-source-key-capacity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24995057/files/abin-gohari-xor-source-key-capacity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "nadimpalli-yuen-qac0-pauli",
    "title": "Stretched-exponential Choi-Pauli tail bounds at entangling depth two with arbitrary auxiliary states",
    "date": "2026-12-09",
    "published_at": "2026-12-09T05:47:24.724771Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24994701",
    "summary": "At entangling depth two, a single-output quantum channel has square-root exponential Choi-Pauli tail decay with arbitrarily many auxiliary qubits.",
    "short_description": "At entangling depth two, a single-output quantum channel has square-root exponential Choi-Pauli tail decay with arbitrarily many auxiliary qubits.",
    "theorem": "Let $U$ act on $n\\ge1$ input qubits and any finite number of auxiliary qubits in a fixed joint state independent of the input. Use at most two layers of disjoint generalized controlled-phase gates, arbitrary one-qubit gates before, between and after, and retain one output qubit. Let $s$ count the generalized controlled-phase gates. Write $\\Phi$ for the unnormalized Choi matrix of the resulting channel and $\\widehat\\Phi(P)=2^{-(n+1)}\\operatorname{Tr}(P\\Phi)$ for its coefficient on a Pauli string $P$, whose weight $|P|$ counts nonidentity factors. For every integer $1\\le k\\le n+1$, the sum of $|\\widehat\\Phi(P)|^2$ over $|P|>k$ is at most $(48s+27)2^{-\\sqrt{k}}$.",
    "claim_note": "Written proof with independent machine review. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026 UTC) developed the proof, code and draft and prepared this edition. Gemini 4 Neon via Antigravity independently reviewed the argument and ran separate finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/067e60322b35a9cefbb84f863fcb0cc7af9623e4/research/nadimpalli-yuen-qac0-pauli",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2311.09631v4#S1.SS5",
    "sourceCredit": "Shivam Nadimpalli, Natalie Parham, Francisca Vasconcelos and Henry Yuen, §1.5, Conjecture 1 (STOC 2024)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "68 Computer science",
    "subject": "Quantum circuit complexity",
    "importance_tier": "B",
    "importance_reason": "Establishes the depth-two case of the Choi-Pauli concentration conjecture uniformly over arbitrary finite auxiliary states.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The all-cutoff bound in Conjecture 1 remains open at higher entangling depths.",
    "proofSource": "PROOF.md",
    "keywords": "Choi-Pauli tails, QAC0, quantum circuit complexity, Pauli spectrum, quantum advice",
    "certificateSha256": "59680ed7889acc820baaee03dae5a45da7585fd53b86104097af3f2be421bd98",
    "references": [
      {
        "label": "Nathan Linial, Yishay Mansour and Noam Nisan, Constant Depth Circuits, Fourier Transform, and Learnability (1993), main theorem",
        "url": "https://doi.org/10.1145/174130.174138"
      },
      {
        "label": "Shivam Nadimpalli, Natalie Parham, Francisca Vasconcelos and Henry Yuen, On the Pauli Spectrum of QAC0 (STOC 2024), §1.5, Conjecture 1 and Theorem 18",
        "url": "https://arxiv.org/html/2311.09631v4#S1.SS5"
      },
      {
        "label": "Malvika Raj Joshi, Avishay Tal, Francisca Vasconcelos and John Wright, Improved Lower Bounds for QAC0 (STOC 2026), Theorem 5.1 and Corollary 5.7",
        "url": "https://arxiv.org/html/2512.14643v4#S5.Thmtheorem1"
      },
      {
        "label": "Xiaoming Sun and Jingheng Wang, AC0 Not Contained in BQAC0/qpoly via Sublinear-Degree Pauli Approximation (2026), Theorem 1.2",
        "url": "https://arxiv.org/html/2611.34803v1"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24994701/files/nadimpalli-yuen-qac0-pauli-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24994701/files/nadimpalli-yuen-qac0-pauli-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "garoufalidis-norin-vuong-stable-jones",
    "title": "Induced-subgraph degree bounds and the fourth and fifth Euler exponents of stable colored Jones tails",
    "date": "2026-12-09",
    "published_at": "2026-12-09T06:56:14.943921Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24997668",
    "previousDoi": "10.5281/zenodo.24994370",
    "summary": "Every Euler exponent of the stable colored Jones tail depends only on small induced subgraphs, with explicit formulas for the fourth and fifth.",
    "short_description": "Every Euler exponent of the stable colored Jones tail depends only on small induced subgraphs, with explicit formulas for the fourth and fifth.",
    "theorem": "For a nonempty finite simple planar graph $G$, write $R(G)=(1-q)^{|V(G)|-|E(G)|-1}\\Phi_G(q)$ for its normalized stable colored Jones tail. Put $R(\\varnothing)=1$. Let $i(H,G)$ count subsets inducing $H$, and define its universal factor by $\\Psi_H=\\prod_{W\\subseteq V(H)}R(H[W])^{(-1)^{|V(H)|-|W|}}$. Write $C_k(G)$ for the exponent of $1-q^k$ in the Euler expansion of $R(G)$. A connected graph is irreducible if it has no vertex or edge connected-sum decomposition into proper graphs.\n\n**Theorem 1 (Induced-subgraph locality).** For every nonempty connected planar graph $H$, the factor $\\Psi_H$ belongs to $1+q^{|V(H)|-1}\\mathbb Z[[q]]$. The universal product\n$$\nR(G)=\\prod_{H\\ {\\rm connected,\\ irreducible}}\\Psi_H^{i(H,G)}\n$$\nholds for every planar graph $G$, with the product indexed by isomorphism classes. For each $k\\ge2$, the exponent $C_k(G)$ is an integer linear combination of the induced counts of irreducible planar graphs on at most $k+1$ vertices. Together with the vertex and edge gluing laws for $\\Phi_G$, this proves Conjectures 1.7 and 1.8. [Garoufalidis, Norin and Vuong, Conjectures 1.7–1.8 and Eq. (11)](https://arxiv.org/pdf/1309.5867v2#page=6)\n\n**Theorem 2 (Fourth and fifth exponents).** For every planar graph $G$, let $c_3$ count induced triangles and let $c_{j,i}=i(Gv^j_i,G)$, where the graphs $Gv^j_i$ are indexed as in Figures 1, 10 and 11 of Garoufalidis, Norin and Vuong. Then\n$$\n\\begin{aligned}\n C_4 &= c_3-c_{4,1}+5c_{4,2}+c_{5,1}-c_{5,2}-2c_{5,3}-3c_{5,4},\\\\\n C_5 &= c_3-c_{4,1}+12c_{4,2}+c_{5,1}-4c_{5,3}-9c_{5,4}\\\\\n     &\\quad-c_{6,1}+c_{6,2}-2c_{6,3}-c_{6,4}+2c_{6,5}+3c_{6,6}\\\\\n     &\\quad+4c_{6,8}-4c_{6,9}+2c_{6,10}+c_{6,11}-3c_{6,12}+4c_{6,13}\n                   +c_{6,14}\\\\\n     &\\quad-5c_{6,16}-16c_{6,18}+c_{6,19}.\n\\end{aligned}\n$$\nThese are Eqs. (9) and (10) of Conjecture 1.5. [Garoufalidis, Norin and Vuong, Conjecture 1.5](https://arxiv.org/pdf/1309.5867v2#page=5)\n\n**Theorem 3 (Clique separators).** The factors in (1) give the unique isomorphism-invariant assignment $\\Psi_H\\in 1+q^2\\mathbb Z[[q]]$, with $\\Psi_\\varnothing=1$, satisfying $R(G)=\\prod_{H\\ne\\varnothing}\\Psi_H^{i(H,G)}$ for every planar graph $G$. If $H$ is disconnected, or deleting a clique of $H$ leaves at least two nonempty components, then $\\Psi_H=1$.\n\n**Theorem 4 (Sharpness).** For every integer $r\\ge2$, the factor of the complete bipartite graph with parts of size two and $r$ satisfies\n$$\n\\Psi_{K_{2,r}}(q)=1+q^{r+1}+O(q^{r+2}).\n$$",
    "claim_note": "Machine-reviewed written proofs with exact integer computation for the finite census. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) assisted with proofs, code, literature checks, drafting and an independent review with separate computations. Gemini 4 Neon independently audited the proofs and replayed the exact checks. A further Codex session prepared this release.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/851d48d1ab18d0dc66eb8b98a246e24531d840a9/research/garoufalidis-norin-vuong-stable-jones/v2.0",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1309.5867v2#page=6",
    "sourceCredit": "Stavros Garoufalidis, Sergey Norin and Thao Vuong, Conjectures 1.5, 1.7 and 1.8, pp. 168–169 (2016)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "importance_tier": "A",
    "importance_reason": "The all-orders size bound gives the universal tail product and certifies the two conjectured exponent formulas.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The paper proves Conjectures 1.5, 1.7 and 1.8 for finite simple planar graphs. The exact scope of Garoufalidis and Norin’s unavailable 2014 preprint remains unresolved.",
    "proofSource": "PROOF.md",
    "keywords": "colored Jones polynomial, stable tail, induced subgraph counts, Euler product, planar graphs",
    "certificateSha256": "685394fd757f3ceb5bb557627dabfb8153d213e482a32a95779c8839be054953",
    "references": [
      {
        "label": "Garoufalidis, Norin and Vuong, Conjecture 1.5",
        "url": "https://arxiv.org/pdf/1309.5867v2#page=5"
      },
      {
        "label": "Garoufalidis, Norin and Vuong, Conjectures 1.7 and 1.8",
        "url": "https://arxiv.org/pdf/1309.5867v2#page=6"
      },
      {
        "label": "Garoufalidis and Lê, Theorem 2, Corollary 2, §1.9 and reference 42",
        "url": "https://link.springer.com/article/10.1186/2197-9847-2-1"
      },
      {
        "label": "Garoufalidis and Vuong, Remark 2.2(b), Eq. (8)",
        "url": "https://arxiv.org/pdf/1304.1071v3#page=8"
      },
      {
        "label": "Hajij, Corollary 6.5",
        "url": "https://arxiv.org/pdf/1308.2369v4#page=29"
      },
      {
        "label": "Elhamdadi and Hajij, Proposition 6.2",
        "url": "https://arxiv.org/pdf/1512.00129v4#page=19"
      },
      {
        "label": "Correia, version 1.0, Theorems 1 and 2",
        "url": "https://doi.org/10.5281/zenodo.24994370"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24997668/files/garoufalidis-norin-vuong-stable-jones-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24997668/files/garoufalidis-norin-vuong-stable-jones-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "fradelizi-marsiglietti-eventual-concavity",
    "title": "Eventual concavity of outer parallel volume roots for polytopal summands and globally subanalytic pairs",
    "date": "2026-12-09",
    "published_at": "2026-12-09T05:37:14.608227Z",
    "edition": "0.1",
    "doi": "10.5281/zenodo.24994332",
    "summary": "At large radii, parallel volume roots are concave for polytopal summands and globally subanalytic pairs, with polynomial volume for polytopal summands.",
    "short_description": "At large radii, parallel volume roots are concave for polytopal summands and globally subanalytic pairs, with polynomial volume for polytopal summands.",
    "theorem": "Let $n\\geq 1$, let $A\\subset\\mathbb R^n$ be nonempty and compact, and let $B\\subset\\mathbb R^n$ be a convex body. The $n$-th root of the Lebesgue volume of $A+tB$ is concave for all sufficiently large $t$ if $B$ is a polytope or if both $A$ and $B$ are globally subanalytic. When $B$ is a polytope, the volume is a polynomial in $t$ of degree $n$ for all sufficiently large $t$.",
    "claim_note": "Partial result with written proofs reviewed independently by AI and ancillary exact finite checks. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, session model variant undisclosed) developed the proofs, code, literature search and draft. Gemini 4 Neon independently reviewed the proofs and replayed the finite checks. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/be210e4683ddc31967352448ffe6b2466e2a4be6/research/fradelizi-marsiglietti-eventual-concavity",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1302.6093v1#page=11",
    "sourceCredit": "Matthieu Fradelizi and Arnaud Marsiglietti, Conjecture 3.5 (2014)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Outer parallel volume",
    "importance_tier": "B",
    "importance_reason": "Proves eventual concavity for every polytopal summand and every globally subanalytic compact-convex pair, in every dimension.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The unrestricted conjecture remains open in the literature surveyed. In particular, the case of an arbitrary compact source and the three-dimensional Euclidean ball remains open there.",
    "proofSource": "PROOF.md",
    "keywords": "outer parallel volume, Brunn-Minkowski inequality, Minkowski sum, convex polytope, globally subanalytic set",
    "certificateSha256": "fd766f6f13806090f4db24f6f523b495f8c6f2894a57be5c760aac0da2c5db4b",
    "references": [
      {
        "label": "Max H. M. Costa and Thomas M. Cover, §V, p. 839",
        "url": "https://isl.stanford.edu/~cover/papers/transIT/0837cost.pdf#page=3"
      },
      {
        "label": "Matthieu Fradelizi and Arnaud Marsiglietti, Conjecture 3.5, preprint p. 11",
        "url": "https://arxiv.org/pdf/1302.6093v1#page=11"
      },
      {
        "label": "Igors Gorbovickis, Theorem 4.1",
        "url": "https://arxiv.org/pdf/1006.0531v2#page=11"
      },
      {
        "label": "Jürgen Kampf and Markus Kiderlen, Proposition 1, Theorems 2 and 5",
        "url": "https://doi.org/10.4171/dm/397"
      },
      {
        "label": "Matthias Heveling, Daniel Hug and Günter Last, Theorem 1 and §4",
        "url": "https://doi.org/10.1007/s00208-003-0497-7"
      },
      {
        "label": "Rolf Schneider, §5.1",
        "url": "https://doi.org/10.1017/CBO9781139003858"
      },
      {
        "label": "Jürgen Kampf, Theorem 1.1(i)",
        "url": "https://journalofconvexanalysis.com/articles/jca21050/jca21050.pdf#page=3"
      },
      {
        "label": "G. Comte, J.-M. Lion and J.-P. Rolin, Théorème 1",
        "url": "https://doi.org/10.1215/ijm/1255984698"
      },
      {
        "label": "Raf Cluckers and Daniel J. Miller, Theorem 1.3 and §1.2",
        "url": "https://arxiv.org/pdf/0911.4373v1#page=3"
      },
      {
        "label": "Lou van den Dries and Chris Miller, §2.5(6) and Theorem 4.1",
        "url": "https://people.math.osu.edu/miller.1987/newg.pdf"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24994332/files/fradelizi-marsiglietti-eventual-concavity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24994332/files/fradelizi-marsiglietti-eventual-concavity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "nicol-filaseta-cyclotomic-sum-irreducibility",
    "title": "Non-cyclotomic irreducibility for prime-multiple shifted cyclotomic products on almost all ternary supports and large-prime extensions",
    "date": "2026-12-09",
    "published_at": "2026-12-09T05:34:54.342349Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24994245",
    "summary": "Shifted cyclotomic products with prime-ratio indices have irreducible remainders for almost all three-prime supports and large-prime extensions.",
    "short_description": "Shifted cyclotomic products with prime-ratio indices have irreducible remainders for almost all three-prime supports and large-prime extensions.",
    "theorem": "Let $\\Phi_n$ denote the $n$th cyclotomic polynomial and let the odd radical of an integer be the product of its distinct odd prime factors. The non-cyclotomic part is the quotient by all monic cyclotomic factors counted with multiplicity. For positive integers $s,t$ put $K(s)=2(s+1)3^s$ and $S_t=2^{2+2^t}$.\n\n**Theorem 1.** Let $d$ be an odd squarefree positive integer. If $d>1$, assume $\\Phi_d(x)+1$ is irreducible over $\\mathbb Q$. Let $v>1$ be odd and squarefree, with $\\gcd(d,v)=1$, and let $t$ be the number of primes dividing $dv$. If the least prime dividing $v$ is greater than $2^{t-1}dK(S_t)$, then the non-cyclotomic part of $\\Phi_m\\Phi_{\\ell m}+1$ is irreducible over $\\mathbb Q$ for every $m>1$ of odd radical $dv$ and every prime $\\ell\\nmid m$.\n\n**Theorem 2.** Let $m>1$ have odd radical $pqr$, where $p<q<r$ are odd primes and $C=K(38)$. The non-cyclotomic part of $\\Phi_m\\Phi_{\\ell m}+1$ is irreducible over $\\mathbb Q$ for every prime $\\ell\\nmid m$ whenever at least one of the following holds.\n\n1. $p\\ge 4C$ or $q\\ge 3pC$.\n2. All five inequalities hold:\n   $$r\\ne pq+1-p,\\qquad r\\ne pq+1-q,\\qquad r\\ne pq-p-q,$$\n   $$r(q-p)\\ne pq+1,\\qquad r(q-p)\\ne pq-1.$$\n\nConsequently every possible exceptional triple has $p<4C$, $q<3pC$ and $r\\le pq+1$, and satisfies at least one of the five corresponding equalities.\n\n**Corollary 3.** For every fixed $k\\ge 1$ and all distinct primes $s_1,\\ldots,s_k$ greater than $105\\cdot 2^{k+2}K(S_{k+3})$, the non-cyclotomic part of $\\Phi_m\\Phi_{\\ell m}+1$ is irreducible for every $m$ of odd radical $105s_1\\cdots s_k$ and every prime $\\ell\\nmid m$. For each of these radicals $a$, two nonempty subsets of divisors, one from each of the lists with Möbius sign $\\mu(a/e)=1$ and $\\mu(a/e)=-1$, have equal sums. For $k=1$ the cutoff can be taken to be $120K(584)$.",
    "claim_note": "Written proof with independent AI review and an independently reproduced exact modular seed check.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified) developed the proof, searched the literature, wrote the certificate and prepared the exposition. An independent OpenAI Codex session reviewed the argument and implemented the separate modular check.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/02a25b24c04426c1e0f074968aa36752eb0a83ab/research/nicol-filaseta-cyclotomic-sum-irreducibility",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2610.05568v1#page=3",
    "sourceCredit": "Michael Filaseta, Lilit Martirosyan and London Cameron Swan, Conjecture 1.5 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "Cyclotomic polynomials and irreducibility",
    "importance_tier": "B",
    "importance_reason": "Proves a prime-multiple family of Conjecture 1.5 that includes persistent divisor subset-sum collisions.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The full shifted-product conjecture, the conjecture about sums and the ternary cases left by the stated exception set remain outside these results. Human expert review and Lean kernel verification are pending.",
    "proofSource": "PROOF.md",
    "keywords": "prime-multiple shifted cyclotomic products, cyclotomic polynomials, polynomial irreducibility, lacunary polynomials, number theory",
    "certificateSha256": "ea0398b64624e5318a845aa6de916ff257a4beb5e474818519250887d817b667",
    "references": [
      {
        "label": "Filaseta, Martirosyan and Swan, Conjecture 1.5, p. 3",
        "url": "https://arxiv.org/pdf/2610.05568v1#page=3"
      },
      {
        "label": "Schinzel, Reducibility of lacunary polynomials I, Lemmas 7 and 12",
        "url": "https://doi.org/10.4064/aa-16-2-123-160"
      },
      {
        "label": "Filaseta, Ford and Konyagin, Theorem 2 and §4",
        "url": "https://doi.org/10.1215/ijm/1256060421"
      },
      {
        "label": "Filaseta, Theorems 3.1 and 4.1",
        "url": "https://doi.org/10.4064/aa220723-16-5"
      }
    ],
    "files": [
      {
        "label": "Modular replay and data",
        "url": "https://zenodo.org/records/24994245/files/nicol-filaseta-cyclotomic-sum-irreducibility-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24994245/files/nicol-filaseta-cyclotomic-sum-irreducibility-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "malle-robinson-block-sectional-rank",
    "title": "Sylow 2-defect groups of type G₂ and at most 14 Brauer characters in two unipotent 2-block families of E₈(q) for odd q",
    "date": "2026-12-09",
    "published_at": "2026-12-09T05:26:40.036421Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24994005",
    "summary": "Two unipotent 2-block families of E₈(q) for odd q have Sylow 2-defect groups of G₂(q) and at most 14 irreducible Brauer characters each.",
    "short_description": "Two unipotent 2-block families of E₈(q) for odd q have Sylow 2-defect groups of G₂(q) and at most 14 irreducible Brauer characters each.",
    "theorem": "Let $q$ be an odd prime power, and let $B$ be a unipotent $2$-block of $E_8(q)$ in row $3$ or $8$ of Enguehard’s table on p. 358. A defect group $D$ of $B$ is isomorphic to a Sylow $2$-subgroup of $G_2(q)$, has centre of order $2$, and has sectional rank $s(D)=4$. The number $\\ell(B)$ of irreducible Brauer characters in $B$ satisfies $\\ell(B)\\le14<2^{s(D)}$.",
    "claim_note": "Written proof with independent AI review and exact Python cross-checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) developed the written proof and Python checks. A separate Codex session independently reviewed the argument and enumerated the small extension models with a separate program. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/269aab478face21e37765b788a2b5b125e127fa9/research/malle-robinson-block-sectional-rank",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1512.05991v2#page=1",
    "sourceCredit": "Gunter Malle and Geoffrey R. Robinson, Conjecture 1 (2017)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Modular representation theory",
    "importance_tier": "B",
    "importance_reason": "Proves the Malle–Robinson inequality for two unipotent block families left open in Hollenbach’s Theorem 6.2 and identifies the defect groups proposed by Kessar and Malle.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The exact Brauer character counts in these blocks and the general Malle–Robinson conjecture remain open.",
    "proofSource": "PROOF.md",
    "keywords": "modular representation theory, Malle–Robinson conjecture, Brauer characters, defect groups, sectional rank, finite groups of Lie type",
    "certificateSha256": "678ab6954efbd2091c90575f1d283743f2d2dda7fa5f23a68f255bedafbf65e2",
    "references": [
      {
        "label": "Malle and Robinson, Conjecture 1",
        "url": "https://arxiv.org/pdf/1512.05991v2#page=1"
      },
      {
        "label": "Enguehard, Théorème A and the table on p. 358",
        "url": "https://doi.org/10.1006/jabr.2000.8318"
      },
      {
        "label": "Hollenbach, Table 1 and Theorems 6.1–6.2 in the 2019 preprint",
        "url": "https://arxiv.org/pdf/1907.10353v1#page=17"
      },
      {
        "label": "Kessar and Malle, Theorem 1, §4.2, Proposition 7.2 and Table 10",
        "url": "https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70076"
      },
      {
        "label": "Ruhstorfer, Lemmas 7.1, 7.2 and 7.4 in the 2022 preprint",
        "url": "https://arxiv.org/html/2204.06373v1#S7"
      },
      {
        "label": "Oliver, Notation 4.1 and Proposition 4.2(c)",
        "url": "https://www.math.univ-paris13.fr/~bobol/rk4.pdf#page=56"
      },
      {
        "label": "Tang, Proposition 17.1, pp. 96–98",
        "url": "https://hexagonmath.org/pdf/2611.00426v2#page=96"
      }
    ],
    "files": [
      {
        "label": "Exact Python replay",
        "url": "https://zenodo.org/records/24994005/files/malle-robinson-block-sectional-rank-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24994005/files/malle-robinson-block-sectional-rank-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kaufman-soule-crnt-multistationarity",
    "title": "Three-species counterexamples to Kaufman and Soulé’s Conjecture 1 on multistationarity",
    "date": "2026-12-09",
    "published_at": "2026-12-09T04:34:18.074588Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24993086",
    "summary": "An open family of three-species reaction networks disproves Kaufman and Soulé’s conjectured graphical condition for multiple steady states.",
    "short_description": "An open family of three-species reaction networks disproves Kaufman and Soulé’s conjectured graphical condition for multiple steady states.",
    "theorem": "For every $a>h>0$, $b>a^2$, and $T>a+h+1$, a three-species network of stoichiometric rank two with positive continuously differentiable rates has two positive nondegenerate steady states on $x+y+z=T$. Its polynomial formation map satisfies Kaufman and Soulé’s condition (C). At each positive concentration there is at most one admissible two-vertex hooping, and every such labelled hooping has fixed edge signs. Both alternatives of their Conjecture 1 fail.",
    "claim_note": "Complete written proof with independent AI mathematical review and exact rational replay. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) constructed the proof and wrote the replay. Gemini performed independent AI mathematical review and separate exact checks. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/733e37d5356d50c547ea068bfd34398e3ace1f3f/research/kaufman-soule-crnt-multistationarity",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1903.06499v1#page=7",
    "sourceCredit": "Marcelle Kaufman and Christophe Soulé (2019), Conjecture 1",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "37 Dynamical systems and ergodic theory",
    "subject": "Chemical reaction network theory",
    "importance_tier": "A",
    "importance_reason": "An open family of positive differentiable three-species kinetics with a polynomial formation map and two nondegenerate steady states on one class disproves both alternatives in the conjecture.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem concerns the conjecture as stated for differentiable kinetics on the positive orthant. The construction fails an analogous overlap condition on the rate derivatives and leaves the version with real-analytic rates outside its scope.",
    "proofSource": "PROOF.md",
    "keywords": "chemical reaction network theory, multistationarity, reaction-labelled influence graph, conservation law, nondegenerate steady states",
    "certificateSha256": "b4758a9be37c3e89c682d31c20c86d37dde733c0bc17b1df6a2254fe1e8bc2ba",
    "references": [
      {
        "label": "Marcelle Kaufman and Christophe Soulé (2019), Conjecture 1",
        "url": "https://arxiv.org/pdf/1903.06499v1#page=7"
      },
      {
        "label": "Marcelle Kaufman and Christophe Soulé (2019), Theorem 3",
        "url": "https://arxiv.org/pdf/1903.06499v1#page=8"
      },
      {
        "label": "Elisenda Feliu and Carsten Wiuf (2015), “The polynomial and circuits”",
        "url": "https://link.springer.com/article/10.1186/s12918-015-0164-0"
      },
      {
        "label": "Marcelle Kaufman, Christophe Soulé and René Thomas (2007), Theorem 2 and §4.2",
        "url": "https://www.ihes.fr/~soule/documents/kst2.pdf#page=8"
      },
      {
        "label": "Carsten Wiuf and Elisenda Feliu (2013), Definition 3.3",
        "url": "https://arxiv.org/pdf/1202.3621v3#page=6"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24993086/files/kaufman-soule-crnt-multistationarity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24993086/files/kaufman-soule-crnt-multistationarity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "himelfarb-schwartz-dual-melas-poisson",
    "title": "Exact maxima for cyclic zero windows of length at least the field degree in nonzero binary dual Melas codewords",
    "date": "2026-12-09",
    "published_at": "2026-12-09T04:28:50.037666Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24993011",
    "summary": "An exact formula gives the largest cyclic zero-window count in a nonzero binary dual Melas codeword, with a sharp two-term asymptotic.",
    "short_description": "An exact formula gives the largest cyclic zero-window count in a nonzero binary dual Melas codeword, with a sharp two-term asymptotic.",
    "theorem": "Let $k\\ge3$ be the field extension degree and $k+s$ the cyclic window length, where $0\\le s<k$. Put $m=k-s$. Over nonzero binary dual Melas codewords the maximum multiplicity of the zero window is $H(m)=\\max (m-\\sum_R d_R e_R)\\prod_R(1+e_R)$, where the maximum runs over nonnegative integer exponents $e_R$ with $\\sum_R d_R e_R<m$. Each $R$ is an unordered pair of distinct monic reciprocal irreducibles with nonzero constant coefficient, of common degree $d_R$. As $N=m-1$ tends to infinity, write $J=\\log_2 N$ and $\\theta=\\lceil J\\rceil-J$. Then $\\log_2 H(m)=N/J+(2^\\theta-\\theta)N/J^2+O(N/J^3)$ uniformly in the choice of primitive element. A length-$k$ pattern satisfying a nontrivial binary recurrence of order at most $s$ occurs at most $2^s H(k+s)$ times in any nonzero word.",
    "claim_note": "Written proof with independent AI review and exact finite checks of 52 maxima. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (December 2026) developed the reductions and proof, wrote and ran the finite checks, and prepared the manuscript and website summary. A separate OpenAI Codex session independently reviewed the proof and ran separate computations.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1170921f46641441ccf53ea896df312624005110/research/himelfarb-schwartz-dual-melas-poisson",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2610.38017v1#S3.SS1",
    "sourceCredit": "Gabriel Sac Himelfarb and Moshe Schwartz, Theorem 19 and Conjecture 22 (2026)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication, circuits",
    "subject": "Coding theory and finite fields",
    "importance_tier": "B",
    "importance_reason": "Determines the exact maximum and its periodic second-order term for cyclic zero windows. It gives the sharp constant in this case of the pattern-count conjecture.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The upper bound in Conjecture 22 of Sac Himelfarb and Schwartz remains open for arbitrary patterns.",
    "proofSource": "PROOF.md",
    "keywords": "dual Melas codes, cyclic zero windows, reciprocal polynomials, finite fields, pattern multiplicity",
    "certificateSha256": "29087959521faaeb5ed5f00231fda01b310680d993ddd78d01493eea30e3ae9a",
    "references": [
      {
        "label": "Sac Himelfarb and Schwartz, Theorem 12, Lemma 18, Theorems 19 and 23, Conjecture 22 and Corollary 24",
        "url": "https://arxiv.org/html/2610.38017v1#S3.SS1"
      },
      {
        "label": "Niedbala Giraudin, Lemma 2 and Proposition 5",
        "url": "https://hexagonmath.org/pdf/2611.00246v1"
      },
      {
        "label": "Berman and Roth, Theorem 4",
        "url": "https://arxiv.org/abs/2004.03058v2"
      },
      {
        "label": "Afshar, Theorems 2–3",
        "url": "https://doi.org/10.1007/s11139-020-00299-2"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24993011/files/himelfarb-schwartz-dual-melas-poisson-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24993011/files/himelfarb-schwartz-dual-melas-poisson-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "shigechi-two-boundary-tl-ground-state",
    "title": "Ground-state sum rules at bulk parameter one for Shigechi’s two-boundary Temperley–Lieb Hamiltonian",
    "date": "2026-12-09",
    "published_at": "2026-12-09T04:16:05.867948Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992840",
    "summary": "At bulk parameter one, matching and involution formulas give Shigechi’s two-boundary Temperley–Lieb ground-state sums for every chain length.",
    "short_description": "At bulk parameter one, matching and involution formulas give Shigechi’s two-boundary Temperley–Lieb ground-state sums for every chain length.",
    "theorem": "For each chain length $N\\geq 1$, the normalized type A and BIII ground-state sums at bulk parameter one are $F_N(Q)$ and $F_N(Q+Q^{-1})$, where $F_N(t)$ counts symmetric binary matrices with at most one one per row by their number of ones on or above the diagonal. The shared coefficients are palindromic and have monic integer polynomial factors after binomial normalization. At unit parameters, the equal-parameter BI sum counts quarter-turn orbits of bisymmetric permutation matrices of side $2(N+1)$.",
    "claim_note": "Written all-size proofs with independent AI review and exact finite checks through chain lengths nine and eleven. Lean formalization and human specialist review are pending.",
    "aiUse": "OpenAI Codex (9 December 2026) derived the proofs, wrote the exposition and implemented the first replay. A separate OpenAI Codex session audited the mathematics and prior work and implemented an independent exact replay. Gemini reviewed the arguments and replayed the checks. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/25fc40da434c6ca3b9453d86ebbf201a784f97db/research/shigechi-two-boundary-tl-ground-state",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1412.7617v1#page=51",
    "sourceCredit": "Keiichi Shigechi, Conjectures 6.5–6.7 and 6.31 (2014)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "82 Statistical mechanics",
    "subject": "Temperley–Lieb ground-state sums",
    "importance_tier": "A",
    "importance_reason": "Proves Shigechi’s equal-parameter type BI sum for every chain length and establishes the corresponding matching and coefficient formulas in types A and BIII.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The results use Shigechi’s normalization at bulk parameter one. The signed-permutation statistic in Conjecture 6.8 and generic bulk parameter remain open here.",
    "proofSource": "PROOF.md",
    "keywords": "two-boundary Temperley-Lieb algebra, Kazhdan-Lusztig bases, ground-state sum rules, partial matchings, involutions",
    "certificateSha256": "0712031e3898d0661036235e982ea77e1112f1f6377e8aede3e0b1613cba1a37",
    "references": [
      {
        "label": "Keiichi Shigechi, Conjectures 6.5–6.7 and Table 1, pp. 51–52",
        "url": "https://arxiv.org/pdf/1412.7617v1#page=51"
      },
      {
        "label": "Keiichi Shigechi, Conjecture 6.31, p. 32",
        "url": "https://arxiv.org/pdf/1412.7285v1#page=32"
      },
      {
        "label": "Paweł Błasiak and Philippe Flajolet, Propositions 1–2 and Eq. (27)",
        "url": "https://arxiv.org/pdf/1010.0354v3#page=15"
      },
      {
        "label": "Anna Varvak, Theorems 3.2 and 5.1",
        "url": "https://arxiv.org/pdf/math/0402376v2#page=7"
      },
      {
        "label": "Jan de Gier, Anita Ponsaing and Keiichi Shigechi, §5.4 and Eq. (5.36)",
        "url": "https://arxiv.org/abs/0901.2961v3"
      },
      {
        "label": "Andy Hardt and Justin M. Troyka, Theorem 4.2",
        "url": "https://ericegge.net/sproj/rssp.pdf#page=15"
      },
      {
        "label": "OEIS A005425, Formula",
        "url": "https://oeis.org/A005425"
      },
      {
        "label": "OEIS A000902, Comments and Formula",
        "url": "https://oeis.org/A000902"
      },
      {
        "label": "OEIS A083886, Comments and Formula",
        "url": "https://oeis.org/A083886"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24992840/files/shigechi-two-boundary-tl-ground-state-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992840/files/shigechi-two-boundary-tl-ground-state-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kalfagianni-tran-strong-slope",
    "title": "The unique nonintegral boundary slope and its Euler spectrum in a family of mixed-parity pretzel knots",
    "date": "2026-12-09",
    "published_at": "2026-12-09T04:12:26.146255Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992791",
    "summary": "For a family of mixed-parity pretzel knots, every essential surface at the unique nonintegral slope has the same Euler characteristic per sheet.",
    "short_description": "For a family of mixed-parity pretzel knots, every essential surface at the unique nonintegral slope has the same Euler characteristic per sheet.",
    "theorem": "Let $r,c\\ge3$ be odd and $b\\ge2$ even. Put $B=b-1$, $C=c-1$ and $H=BC/(B+C)$. If $r-1>H$, $r>\\min(B,C)$ and $B+C\\nmid2C^2$, then $P(-r,b,c)$ has unique nonintegral finite boundary slope $R=2C^2/(B+C)$, and every essential surface at $R$ has Euler characteristic per sheet $2-r$. The maximum degree of the zero-framed unreduced colored Jones polynomial has sole Jones slope $R$. Twice its linear coefficient equals $2-r$ except on colors divisible by $(B+C)/\\gcd(B,C)$, where it equals $2-r-2\\min(B,C)/(B+C)$. This proves the maximum-degree assertion of Kalfagianni and Tran on this family. The exceptional colors fail Lee and van der Veen’s residue-by-residue condition.",
    "claim_note": "Symbolic proof with independent AI review and supplementary exact finite checks. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed the proof, wrote and ran the finite checks, and prepared the manuscript and website summary. Gemini 4 Neon independently reviewed the proof, attribution and scope and ran separate computations.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/182e7ca9f4b30d62ffe4bbb459f1e3580ed59dfc/research/kalfagianni-tran-strong-slope",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2006.01303v1#page=4",
    "sourceCredit": "Christine Ruey Shan Lee and Roland van der Veen, Theorem 1.3 and Example 1.1 (2021)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory and quantum topology",
    "importance_tier": "B",
    "importance_reason": "Classifies the complete Euler characteristic spectrum at the unique nonintegral boundary slope across an infinite three-parameter pretzel family, explaining the periodic mismatch identified by Lee and van der Veen.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "Kalfagianni and Tran’s Strong Slope Conjecture remains open for general knots.",
    "proofSource": "PROOF.md",
    "keywords": "pretzel knots, boundary slopes, essential surfaces, colored Jones polynomial, Strong Slope Conjecture",
    "certificateSha256": "588d7438715d67f3759d947e7a84f216df93c740ddc774802ff20c9682212537",
    "references": [
      {
        "label": "Lee and van der Veen, Theorem 1.3, Example 1.1 and following paragraph",
        "url": "https://arxiv.org/pdf/2006.01303v1#page=4"
      },
      {
        "label": "Kalfagianni and Tran, Conjecture 1.6",
        "url": "https://nyjm.albany.edu/j/2015/21-41v.pdf#page=4"
      },
      {
        "label": "Lee and van der Veen, Conjecture 1.4(b)",
        "url": "https://nyjm.albany.edu/j/2016/22-59v.pdf#page=4"
      },
      {
        "label": "Baker, Motegi and Takata, credit to Christine Lee, p. 679",
        "url": "https://nyjm.albany.edu/j/2021/27-26v.pdf#page=4"
      },
      {
        "label": "Hatcher and Oertel, §1, Proposition 1.1",
        "url": "https://pi.math.cornell.edu/~hatcher/Papers/MontesinosKnots.pdf#page=7"
      },
      {
        "label": "Ichihara and Mizushima, §3, Equations (3.1), (3.2) and (3.5)",
        "url": "https://arxiv.org/pdf/math/0503190v3#page=10"
      },
      {
        "label": "Garoufalidis, §4.7, Equation (25)",
        "url": "https://guests.mpim-bonn.mpg.de/stavros/publications/printed/the_jones_slopes_of_a_knot.pdf#page=22"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24992791/files/kalfagianni-tran-strong-slope-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992791/files/kalfagianni-tran-strong-slope-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "chapuy-brownian-voronoi-dirichlet",
    "title": "A computer-assisted proof of the Dirichlet(1,1,1) law for three-site Voronoi masses on the Brownian map",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:58:16.342439Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992504",
    "summary": "The three Voronoi cell masses of independent volume-sampled sites on the unit-area Brownian map are jointly uniform on the simplex.",
    "short_description": "The three Voronoi cell masses of independent volume-sampled sites on the unit-area Brownian map are jointly uniform on the simplex.",
    "theorem": "Let $(M,d,\\mu)$ be the unit-area Brownian map. Conditional on it, sample $X_0,X_1,X_2$ independently with law $\\mu$. Let $Y_i$ be the mass of the points strictly closer to $X_i$ than to either other site. The annealed joint law of $(Y_0,Y_1,Y_2)$ is $\\operatorname{Dirichlet}(1,1,1)$, the uniform law on the simplex. In particular, $\\mathbb E[Y_0^2]=1/6$ and $\\mathbb E[Y_0Y_1]=1/12$.",
    "claim_note": "Written proof with independent AI review and exact computer verification of the algebra. Human expert review and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (9 December 2026) derived the proof, wrote and ran the exact-arithmetic programs, and prepared the exposition. A separate Codex session independently reviewed the argument, replayed the exact arithmetic, and produced independent scheme enumeration and quadrature checks. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/137c4f6d572babffbf9396118f121a8c660be6c4/research/chapuy-brownian-voronoi-dirichlet",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1603.07714v2#page=4",
    "sourceCredit": "Guillaume Chapuy, Conjecture 4, arXiv p. 4",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "60 Probability theory and stochastic processes",
    "subject": "Random geometry and planar maps",
    "importance_tier": "B",
    "importance_reason": "Proves the full three-site joint mass law on the Brownian map, the genus-zero, three-site case of Guillaume Chapuy’s Conjecture 4.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem settles the planar three-site case. Chapuy’s conjecture for four or more planar sites and for positive genus remains open in the literature searched.",
    "proofSource": "PROOF.md",
    "keywords": "Brownian map, Voronoi cell volumes, Dirichlet distribution, Green functions, planar maps",
    "certificateSha256": "6d16a008d538f2bb9a3315b908212fa50c6c68d49a968fd86f491cdf3cdb9ca3",
    "references": [
      {
        "label": "Guillaume Chapuy (2019), Theorem 3 and Conjecture 4",
        "url": "https://arxiv.org/pdf/1603.07714v2#page=4"
      },
      {
        "label": "Emmanuel Guitter (2017), Eq. (17), §4.3, and Appendices A and C",
        "url": "https://arxiv.org/abs/1703.02781v1"
      },
      {
        "label": "Zhenyao Sun (2026), critical limit, Theorem 1.1 and Proposition 2.2",
        "url": "https://arxiv.org/abs/2610.25322v1"
      },
      {
        "label": "Zhenyao Sun (2026), volume-transform representation, Theorem 1.1 and Lemma 2.2",
        "url": "https://arxiv.org/abs/2610.34255v1"
      }
    ],
    "files": [
      {
        "label": "Verification replay",
        "url": "https://zenodo.org/records/24992504/files/chapuy-brownian-voronoi-dirichlet-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992504/files/chapuy-brownian-voronoi-dirichlet-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "speyer-sutton-bihook-specht",
    "title": "Degree-two dual numbers for equal-charge row and column Specht modules of two hooks of shape (e+1, 1^e)",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:55:49.319768Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992461",
    "summary": "For two equal-charge hooks with row and column lengths one more than the quantum characteristic, both Specht modules have dual-number endomorphism algebras.",
    "short_description": "For two equal-charge hooks with row and column lengths one more than the quantum characteristic, both Specht modules have dual-number endomorphism algebras.",
    "theorem": "Let $F$ be any field and $e\\geq 3$ any finite quantum characteristic. In the equal-charge level-two cyclotomic quiver Hecke algebra over $F$ of affine type $A_{e-1}^{(1)}$ on $4e+2$ strands, the row and column Specht modules of shape $((e+1,1^e),(e+1,1^e))$ each have graded endomorphism algebra $F[\\varepsilon]/(\\varepsilon^2)$ with $\\deg\\varepsilon=2$. Both modules are indecomposable as ungraded modules.",
    "claim_note": "Written proof with exact finite checks and independent AI review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified) developed the proof, programs and draft. A separate Codex session independently audited the proof and wrote and ran a separate checker. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/0a1bfb3c533e5008079e3f7102e085343163f3de/research/speyer-sutton-bihook-specht",
    "source": "literature",
    "source_url": "https://doi.org/10.2140/pjm.2020.304.655",
    "sourceCredit": "Liron Speyer and Louise Sutton, Conjecture 4.2 (p. 667), 2020",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Representation theory",
    "importance_tier": "B",
    "importance_reason": "Determines the graded endomorphism algebra and proves indecomposability for an infinite family in Speyer and Sutton’s Conjecture 4.2.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem covers two identical hooks of the displayed shape at equal charges. The general classification of decomposable bihook Specht modules remains open.",
    "proofSource": "PROOF.md",
    "keywords": "bihook Specht modules, graded endomorphism algebras, cyclotomic quiver Hecke algebras, type B Hecke algebras, algebraic combinatorics",
    "certificateSha256": "32d3e4ea686b6ae1c25f96ab73b1031e3ecae1c4dad795d61aedee372d1a4e5c",
    "references": [
      {
        "label": "Liron Speyer and Louise Sutton (2020), Theorems 3.8 and 4.1, Conjecture 4.2 (p. 667) and following GAP remark, Proposition 4.5",
        "url": "https://doi.org/10.2140/pjm.2020.304.655"
      },
      {
        "label": "Robert Muth, Liron Speyer and Louise Sutton (2023), Corollary 5.16 and following remark",
        "url": "https://doi.org/10.1007/s10468-021-10093-3"
      },
      {
        "label": "Alexander S. Kleshchev, Andrew Mathas and Arun Ram (2012), Definitions 5.8 and 5.9, Corollaries 6.24 and 6.27, Theorem 7.25",
        "url": "https://doi.org/10.1112/plms/pds019"
      },
      {
        "label": "Jonathan Brundan and Alexander Kleshchev (2009), Main Theorem",
        "url": "https://doi.org/10.1007/s00222-009-0204-8"
      }
    ],
    "files": [
      {
        "label": "Verification replay",
        "url": "https://zenodo.org/records/24992461/files/speyer-sutton-bihook-specht-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992461/files/speyer-sutton-bihook-specht-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "domokos-langi-equilibrium-robustness",
    "title": "Exact downward robustness and strict local maximality of regular polygons with at least four sides, and the square comparison for four-stable parallelograms",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:50:44.296639Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992395",
    "summary": "Exact values and local maximality hold for regular polygons from four sides onward, and the square beats all four-stable nonsquare parallelograms.",
    "short_description": "Exact values and local maximality hold for regular polygons from four sides onward, and the square beats all four-stable nonsquare parallelograms.",
    "theorem": "For a homogeneous regular $n$-gon $P_n$ with $n\\ge4$, put $x=\\pi/n$. Let $r_n\\in(1,21/20)$ be the unique root there of $r_n-1=(1-\\cos(2x))r_n^3/(6n)$. Its full downward robustness is $(\\tan x-x)r_n^2/(n\\tan x)$, with the infimum over admissible convex retained bodies having fewer stable equilibria at their own centroids. Admissibility requires a piecewise smooth boundary and nondegenerate equilibria. In a Hausdorff neighborhood of $P_n$, every convex $n$-gon has $n$ stable equilibria and every nonsimilar one has strictly smaller robustness. The square has strictly greater robustness than every nonsquare homogeneous parallelogram with four nondegenerate stable equilibria.",
    "claim_note": "Written proofs with independent AI mathematical review and exact rational checks of scalar inequalities. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unreported) developed the proofs, code and draft under human research direction on 9 December 2026. A separate Codex session reviewed the proofs and wrote an independent checker. Codex prepared the publication edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/4e5d312b6295d43ed721fa758bc7f17b5a81f06d/research/domokos-langi-equilibrium-robustness",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1301.4031v1#page=17",
    "sourceCredit": "Gábor Domokos and Zsolt Lángi, Definition 1 and §7.2, Conjecture 1 (2014)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Equilibria of planar convex bodies",
    "importance_tier": "B",
    "importance_reason": "Gives exact regular-polygon values and proves two strict comparisons toward Domokos and Lángi’s Conjecture 1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 1 remains open here for general convex bodies, including arbitrary four-stable quadrilaterals. The exact equilateral-triangle value and the three-dimensional Conjectures 3 and 4 also remain open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "Full downward robustness, Convex geometry, Stable equilibria, Regular polygons, Centroids, Parallelograms",
    "certificateSha256": "aaa39910dc31f9b0dfb6fa8ea88e240ccbc3bde2a26594f5b6dbc7545e6de90d",
    "references": [
      {
        "label": "Domokos and Lángi, The robustness of equilibria on convex solids, Definition 1",
        "url": "https://arxiv.org/pdf/1301.4031v1#page=4"
      },
      {
        "label": "Domokos and Lángi, The robustness of equilibria on convex solids, proof of Theorem 1",
        "url": "https://arxiv.org/pdf/1301.4031v1#page=6"
      },
      {
        "label": "Domokos and Lángi, The robustness of equilibria on convex solids, §7.2, Conjecture 1",
        "url": "https://arxiv.org/pdf/1301.4031v1#page=17"
      },
      {
        "label": "Lángi and Várkonyi, Centroids and equilibrium points of convex bodies, §3.3",
        "url": "https://arxiv.org/html/2407.19177v2#S3.SS3"
      }
    ],
    "files": [
      {
        "label": "Numerical replay and data",
        "url": "https://zenodo.org/records/24992395/files/domokos-langi-equilibrium-robustness-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992395/files/domokos-langi-equilibrium-robustness-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "mann-praeger-fpf-p-group-exponent",
    "title": "Exponent five for nontrivial finite transitive 5-groups of class at most nine with all derangements of order five",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:36:08.241191Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24992140",
    "summary": "A nontrivial finite 5-group of class at most nine acting faithfully and transitively has exponent five if all its derangements have order five.",
    "short_description": "A nontrivial finite 5-group of class at most nine acting faithfully and transitively has exponent five if all its derangements have order five.",
    "theorem": "Let $G$ be a nontrivial finite $5$-group of nilpotency class at most nine with a faithful transitive permutation action. If every element without fixed points has order $5$, then every element has fifth power one, and $G$ has exponent $5$.",
    "claim_note": "Written proofs with independent AI mathematical review and two independent Python checks of the finite-field arithmetic. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed and drafted the proof and wrote the first arithmetic check. A separate Codex session reviewed both proofs and independently checked the arithmetic. A further Codex session prepared the paper and ran the publication replay. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/9bcda76f7101e2d515a6d675d0c73958867c6e10/research/mann-praeger-fpf-p-group-exponent",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=99",
    "sourceCredit": "Avinoam Mann and Cheryl E. Praeger, 1996, question after Proposition 2",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Group theory",
    "importance_tier": "B",
    "importance_reason": "Extends the uniform class-eight exponent result to class nine at the prime five for Kourovka Notebook Problem 15.95.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The exponent conclusion covers the prime five through nilpotency class nine. The question at five in classes above nine and the unrestricted cases at higher primes remain open in the sources checked.",
    "proofSource": "PROOF.md",
    "keywords": "derangements in finite transitive 5-groups, finite p-groups, group exponent, Lazard correspondence, splitting automorphisms, Kourovka Notebook Problem 15.95",
    "references": [
      {
        "label": "Mann and Praeger (1996), Proposition 2 and the following question, pp. 905–906",
        "url": "https://doi.org/10.1006/jabr.1996.0152"
      },
      {
        "label": "Kourovka Notebook, 21st ed., Problem 15.95, p. 99",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=99"
      },
      {
        "label": "Khukhro (1983), Theorem 2, p. 233",
        "url": "https://doi.org/10.1070/SM1983v044n02ABEH000963"
      },
      {
        "label": "Garaialde Ocaña and González-Sánchez (2017), Theorem 1 and §2",
        "url": "https://doi.org/10.1142/S0219498817501195"
      },
      {
        "label": "Macdonald (1969), theorem and Corollaries 1–3, pp. 478–479",
        "url": "https://doi.org/10.1017/S1446788700007746"
      },
      {
        "label": "Havas and Vaughan-Lee (2009), §4",
        "url": "https://staff.itee.uq.edu.au/havas/hughes/hpp.pdf#page=12"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/24992140/files/mann-praeger-fpf-p-group-exponent-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24992140/files/mann-praeger-fpf-p-group-exponent-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "clark-laugesen-riesz-brunn-minkowski",
    "title": "Riesz capacity is superadditive on planar ellipse pairs for exponents between zero and one",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:02:22.526672Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24991699",
    "summary": "For every Riesz exponent between zero and one, the capacity of the sum of two planar ellipses is at least the sum of their capacities.",
    "short_description": "For every Riesz exponent between zero and one, the capacity of the sum of two planar ellipses is at least the sum of their capacities.",
    "theorem": "Fix $0<p<1$. If $K,L\\subset\\mathbb R^2$ are translates of linear images of the closed unit disk, then $C_p(K+L)\\ge C_p(K)+C_p(L)$. If both capacities are positive, equality holds exactly when $L=cK+b$ for $c>0$ and $b\\in\\mathbb R^2$. If a summand is a point, equality holds.",
    "claim_note": "Written analytic proof with independent AI review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) developed the proof, drafted the text and wrote the replay code. Gemini 4 Neon independently audited the proof and ran separate numerical checks. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d07e4720ad36c19204b747e8a2602fad1a63d0d7/research/clark-laugesen-riesz-brunn-minkowski",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2611.19258v2#S1",
    "sourceCredit": "Carrie Clark and Richard S. Laugesen, Conjecture 3, 18 November 2026",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "31 Potential theory",
    "subject": "Riesz capacity",
    "importance_tier": "B",
    "importance_reason": "Proves the ellipse-pair case of Clark and Laugesen’s Conjecture 3 throughout the planar exponent range.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The capacity inequality is proved for two planar ellipses, including segments and points. Conjecture 3 for arbitrary planar compact pairs and the higher-dimensional conjectured range remain open.",
    "proofSource": "PROOF.md",
    "keywords": "Riesz capacity, Brunn-Minkowski inequality, planar ellipses, equilibrium measures, Minkowski addition",
    "certificateSha256": "5b83d9773a356b96706b8c90041a5ed9b2915c3448e0a6c83e3149feda0cdfac",
    "references": [
      {
        "label": "Carrie Clark and Richard S. Laugesen (2026), Theorem 2, Conjecture 3, and Theorem 13",
        "url": "https://arxiv.org/html/2611.19258v2#S1"
      },
      {
        "label": "Carrie Clark and Richard S. Laugesen (2026), Theorems 1 and 2",
        "url": "https://arxiv.org/html/2611.17640v2#S1"
      },
      {
        "label": "Matteo Novaga and Berardo Ruffini (2015), Theorem 1.1 and Conjecture 3.3",
        "url": "https://doi.org/10.68381/jca22059"
      },
      {
        "label": "Murat Akman (2026), Theorems A and B",
        "url": "https://arxiv.org/html/2610.28421v1#S1"
      },
      {
        "label": "Marcel Riesz (1938), Section 16, equation (1)",
        "url": "https://acta.bibl.u-szeged.hu/13487/1/math_009_001-042.pdf#page=16"
      },
      {
        "label": "Sergiy V. Borodachov, Douglas P. Hardin, and Edward B. Saff (2019), Proposition 4.6.1",
        "url": "https://doi.org/10.1007/978-0-387-84808-2"
      }
    ],
    "files": [
      {
        "label": "Verification replay",
        "url": "https://zenodo.org/records/24991699/files/clark-laugesen-riesz-brunn-minkowski-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24991699/files/clark-laugesen-riesz-brunn-minkowski-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "ivanov-viola-symmetric-mod-correlation",
    "title": "All maximizers of complex mod-five correlation on n bits at degree at most n−1 when n is a positive multiple of thirty",
    "date": "2026-12-09",
    "published_at": "2026-12-09T02:46:46.580353Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25011546",
    "summary": "For positive multiples of thirty variables, every mod-five correlation maximizer at degree at most one less than the dimension is asymmetric.",
    "short_description": "For positive multiples of thirty variables, every mod-five correlation maximizer at degree at most one less than the dimension is asymmetric.",
    "theorem": "Let $n$ be a positive multiple of $30$. Among multilinear polynomials over $\\mathbb F_2$ of degree at most $n-1$, consider the maximum of $|\\mathbb E_x[(-1)^{p(x)}e^{2\\pi i|x|/5}]|$, where $x$ is uniform on $\\{0,1\\}^n$ and $|x|$ counts its ones. For each input $a$ of weight $2\\bmod 5$, the indicator of weights $0$ or $1\\bmod 5$, with its value toggled at $a$, is a maximizer. Output complementation and complementation of all input bits give all other maximizers. Every maximizer has exact degree $n-1$ and strictly beats every symmetric polynomial of degree at most $n-1$.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 9 December 2026) developed the proof, code and draft and ran the checks. Gemini 4 Neon independently reviewed the proof and repeated exact computations with separate code. OpenAI Codex prepared the publication edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/ivanov-viola-symmetric-mod-correlation",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2311.09370v1#page=4",
    "sourceCredit": "Peter Ivanov, Liam Pavlovic and Emanuele Viola, Conjecture 2, p. 3:4 (CCC 2023)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "68 Computer science",
    "subject": "Computational complexity",
    "importance_tier": "A",
    "importance_reason": "The classification gives an infinite family with no symmetric maximizer, disproving Conjecture 2 of Ivanov, Pavlovic and Viola.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The degree in the counterexamples grows with the number of variables. Symmetric attainment for arbitrary cubics at fixed phase and sufficiently large dimension remains open in the literature surveyed.",
    "proofSource": "PROOF.md",
    "keywords": "complex mod-five correlation, Boolean polynomials, symmetric polynomials, correlation bounds",
    "certificateSha256": "41c2ba4e32a762d6cf32f7d7eac5ed8a0bdc9b6c5e4fee3aeb53f89e81aa7ce9",
    "references": [
      {
        "label": "Peter Ivanov, Liam Pavlovic and Emanuele Viola (2023), Definition 1 and Conjecture 2, p. 3:4, and Theorems 5 and 44",
        "url": "https://arxiv.org/pdf/2311.09370v1#page=4"
      },
      {
        "label": "Frederic Green, Daniel Kreymer and Emanuele Viola (2011), §2.1, p. 3",
        "url": "https://eccc.weizmann.ac.il/report/2011/039/download/#page=3"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25011546/files/ivanov-viola-symmetric-mod-correlation-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25011546/files/ivanov-viola-symmetric-mod-correlation-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "hagendorf-fendley-eight-vertex-susy",
    "title": "Reflection-odd spectra lie in reflection-even spectra at zero momentum in odd periodic XYZ chains",
    "date": "2026-12-09",
    "published_at": "2026-12-09T02:45:17.991759Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006045",
    "summary": "At zero momentum, every reflection-odd eigenvalue of an odd periodic XYZ chain occurs with at least the same multiplicity at even reflection parity.",
    "short_description": "At zero momentum, every reflection-odd eigenvalue of an odd periodic XYZ chain occurs with at least the same multiplicity at even reflection parity.",
    "theorem": "For every odd length $N\\geq 1$, at zero momentum and each fixed spin parity, the characteristic polynomial of the reflection-odd restriction of the periodic spin-one-half XYZ Hamiltonian divides that of the reflection-even restriction in $\\mathbb{Q}[J_x,J_y,J_z][\\lambda]$. Thus the spectral inclusion holds with algebraic multiplicities for all complex couplings.",
    "claim_note": "Written algebraic proof with independent AI mathematical review and exact arithmetic corroboration. Human specialist review and Lean formalization are pending.",
    "aiUse": "On 9 December 2026, Google Gemini 4 Neon proposed the transfer-matrix approach. OpenAI Codex (GPT-6) independently reconstructed the proof, developed the reference checks and drafted the manuscript. A separate Codex session reviewed the algebraic proof and wrote the independent exact checks. Anthropic Claude Opus 5.5 reviewed the approach. This edition and its website summary were prepared with OpenAI Codex.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/7b5bfeb46a246a06067cd0b9b2ae32b92ce459d9/research/hagendorf-fendley-eight-vertex-susy",
    "source": "literature",
    "source_url": "https://access.archive-ouverte.unige.ch/access/metadata/2d3c566a-6a1c-473e-b1c1-d5f3cd4b6d2f/download#page=13",
    "sourceCredit": "Christian Hagendorf and Paul Fendley, §2.4, Conjecture 2, p. 1133 (2012)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "82 Statistical mechanics",
    "subject": "Quantum spin chains",
    "importance_tier": "A",
    "importance_reason": "The theorem proves Hagendorf and Fendley’s Conjecture 2 and extends the spectral inclusion to every complex coupling, with algebraic multiplicities at each spin parity.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem concerns periodic odd-length chains at zero momentum. It compares algebraic multiplicities independently in each spin-parity sector.",
    "proofSource": "PROOF.md",
    "keywords": "XYZ spin chain, eight-vertex model, spatial reflection, spectral inclusion, free fermions",
    "certificateSha256": "8fd309d85f4ede5fd36238e06dc2818d36a44fecfa6a85c13e52c6cfa976120c",
    "references": [
      {
        "label": "Christian Hagendorf and Paul Fendley (2012), §2.4, Conjecture 2, p. 1133",
        "url": "https://access.archive-ouverte.unige.ch/access/metadata/2d3c566a-6a1c-473e-b1c1-d5f3cd4b6d2f/download#page=13"
      },
      {
        "label": "Bill Sutherland (1970), §III, Eqs. (3)–(5)",
        "url": "https://doi.org/10.1063/1.1665111"
      },
      {
        "label": "Christian Hagendorf (2013), §2.5",
        "url": "https://arxiv.org/abs/1207.0357v2"
      },
      {
        "label": "Christian Hagendorf and Jean Liénardy (2018), Theorems 1.1 and 2.2",
        "url": "https://arxiv.org/abs/1711.04397v2"
      },
      {
        "label": "Paul A. Pearce and Alessandra Vittorini-Orgeas (2017), §§3.2–3.3",
        "url": "https://arxiv.org/abs/1612.09477v2"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25006045/files/hagendorf-fendley-eight-vertex-susy-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006045/files/hagendorf-fendley-eight-vertex-susy-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "rauh-jost-unique-info-keyrate",
    "title": "Positive unique information at zero two-way secret-key rate: a computer-assisted ternary counterexample family",
    "date": "2026-12-09",
    "published_at": "2026-12-09T02:40:46.347445Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24991411",
    "summary": "An interval of full-support ternary sources has zero two-way secret-key rate and unique information above 0.0000008 bits per sample.",
    "short_description": "An interval of full-support ternary sources has zero two-way secret-key rate and unique information above 0.0000008 bits per sample.",
    "theorem": "There is an explicit strictly positive rational law of $S,Y,Z$ on $\\{0,1,2\\}^3$. For every $0\\le t\\le1/1000$, replace $Z$ by an independent uniform trit with probability $t$ to produce $Z_t$. Then $S_\\leftrightarrow(S;Y\\Vert Z_t)=0$, while the minimum of $I_Q(S;Y\\mid Z_t)$ over laws $Q$ with the original $SY$ and $SZ_t$ marginals exceeds $80/10^8$ bits per sample. Distinct rational $t$ give distinct full-support rational laws. A second full-support ternary source has zero rate and positive unique information and factors both the actual and auxiliary channels through a common ternary latent variable. A six-symbol rational source has zero rate and unique information above $40/10^8$ bits per sample in both directions.",
    "claim_note": "Written proof with independent AI mathematical review and independent exact-arithmetic replay. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) assisted with discovery, proof, certification and drafting. A separate Codex session reviewed the proof and novelty and independently verified the finite inequalities. Google Gemini supplied an additional independent exact check. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/b5921edc6fc38ba9b802bcb818d6baa92c6219f6/research/rauh-jost-unique-info-keyrate",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1901.08007#page=5",
    "sourceCredit": "Johannes Rauh, Pradeep Kr. Banerjee, Eckehard Olbrich and Jürgen Jost, Conjecture 8, p. 5 (2019)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication",
    "subject": "Information theory",
    "importance_tier": "A",
    "importance_reason": "A full-support ternary interval with zero two-way secret-key rate and fixed-marginal unique information above 80/100000000 bits per sample refutes Rauh, Banerjee, Olbrich and Jost’s Conjecture 8.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The counterexamples resolve the universal conjecture in the passive, independent-sample source model with authenticated public discussion. They do not characterize all laws with zero key rate.",
    "proofSource": "PROOF.md",
    "keywords": "unique information, secret-key agreement, less-noisy order, partial information decomposition, information theory",
    "certificateSha256": "5ad55dc4105c4ece41de8866d4a7977e7dff804595f2334a0fbdcec19131d36b",
    "references": [
      {
        "label": "Johannes Rauh, Pradeep Kr. Banerjee, Eckehard Olbrich and Jürgen Jost (2019), Conjecture 8, p. 5",
        "url": "https://arxiv.org/pdf/1901.08007#page=5"
      },
      {
        "label": "Nils Bertschinger, Johannes Rauh, Eckehard Olbrich, Jürgen Jost and Nihat Ay (2014), §2 and Lemma 6",
        "url": "https://www.mdpi.com/1099-4300/16/4/2161"
      },
      {
        "label": "Amin Gohari, Onur Günlü and Gerhard Kramer (2020), Appendix A, Proposition 1",
        "url": "https://arxiv.org/pdf/1709.05174v7#page=33"
      },
      {
        "label": "Pradeep Kr. Banerjee (2025), §5.5, Conjecture 1",
        "url": "https://www.mdpi.com/1099-4300/27/1/29"
      },
      {
        "label": "Jef Pauwels, Nicolas Gisin and Renato Renner (2026), Theorem 1, Table 1 and Appendix C",
        "url": "https://arxiv.org/html/2607.25838v2"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24991411/files/rauh-jost-unique-info-keyrate-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24991411/files/rauh-jost-unique-info-keyrate-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "joshi-shiu-crnt-nondegeneracy",
    "title": "Equality of finite positive and nondegenerate steady-state capacities in mass-action networks with at least two species, one conservation law, and at most one more distinct reactant than species",
    "date": "2026-12-09",
    "published_at": "2026-12-09T02:33:28.532332Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24991191",
    "summary": "With one conservation law and at most one more distinct reactant than species, finite positive steady-state capacity equals nondegenerate capacity.",
    "short_description": "With one conservation law and at most one more distinct reactant than species, finite positive steady-state capacity equals nondegenerate capacity.",
    "theorem": "For a mass-action network on $n\\ge2$ species of stoichiometric rank $n-1$ with at most $n+1$ distinct reactant complexes, finite positive steady-state capacity equals nondegenerate positive steady-state capacity. Both capacities maximize distinct positive steady states over all positive rates and one stoichiometric class, restricting the second count to invertible linearizations along the class. With exactly $n$ directed reactions and rank $n-1$, a sign-variation classifier gives the finite capacities and also detects infinite positive capacity. For each $n\\ge2$ there is an $n$-species, $n$-reaction network of rank $n-1$ with both capacities equal to $n$ and reactant molecularities at most $2n$.",
    "claim_note": "Written analytic proofs with independent AI mathematical review and exact rational example checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) developed the derivations, replay and draft. A separate Codex session reviewed the proofs and implemented independent exact checks. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c51795b31c7a03f3c37ea0ceb50b28652a9cdb70/research/joshi-shiu-crnt-nondegeneracy",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1603.06441v2#page=5",
    "sourceCredit": "Badal Joshi and Anne Shiu, Conjecture 2.3 (2017)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "37 Dynamical systems and ergodic theory",
    "subject": "Chemical reaction network theory",
    "importance_tier": "B",
    "importance_reason": "Equal finite capacities are proved for one-conservation networks with at most one more distinct reactant than species. An explicit family also attains the sparse bound asked about by Banaji and Feliu in Remark 4.23.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The full conjecture for arbitrary networks and the minimum reactant molecularity for attainment in the sharpness construction remain open.",
    "proofSource": "PROOF.md",
    "keywords": "chemical reaction network theory, mass-action kinetics, multistationarity, positive steady states, nondegeneracy, Descartes rule of signs",
    "certificateSha256": "7157c3e0cd3cad4e66e41344d8392b6905411674595c612c4cf7f475c28ddc63",
    "references": [
      {
        "label": "Badal Joshi and Anne Shiu (2017), Conjecture 2.3 and Example 2.4",
        "url": "https://arxiv.org/pdf/1603.06441v2#page=5"
      },
      {
        "label": "Anne Shiu and Timo de Wolff (2019), Conjecture 2.4",
        "url": "https://arxiv.org/pdf/1802.00306v2#page=5"
      },
      {
        "label": "Anne Shiu and Timo de Wolff (2019), Theorems 3.5–3.6",
        "url": "https://arxiv.org/pdf/1802.00306v2#page=8"
      },
      {
        "label": "Xiaoxian Tang and Zhishuo Zhang (2022), Theorem 6.1",
        "url": "https://arxiv.org/pdf/2012.15437v3#page=15"
      },
      {
        "label": "Xiaoxian Tang and Zhishuo Zhang (2022), Lemma 6.3",
        "url": "https://arxiv.org/pdf/2012.15437v3#page=16"
      },
      {
        "label": "Xiaoxian Tang and Zhishuo Zhang (2022), Lemma 6.4",
        "url": "https://arxiv.org/pdf/2012.15437v3#page=17"
      },
      {
        "label": "Elisenda Feliu, Oskar Henriksson and Beatriz Pascual-Escudero (2026), Theorem 5.2",
        "url": "https://arxiv.org/pdf/2412.17798v3#page=21"
      },
      {
        "label": "Elisenda Feliu, Oskar Henriksson and Beatriz Pascual-Escudero (2026), Corollary 5.3",
        "url": "https://arxiv.org/pdf/2412.17798v3#page=23"
      },
      {
        "label": "Murad Banaji, Balázs Boros and Josef Hofbauer (2024), Equations (2)–(3)",
        "url": "https://arxiv.org/pdf/2406.13451v1#page=5"
      },
      {
        "label": "Murad Banaji and Elisenda Feliu (2026), Theorem 3.14",
        "url": "https://link.springer.com/content/pdf/10.1007/s00285-026-02429-8.pdf#page=17"
      },
      {
        "label": "Murad Banaji and Elisenda Feliu (2026), Theorem 3.21",
        "url": "https://link.springer.com/content/pdf/10.1007/s00285-026-02429-8.pdf#page=22"
      },
      {
        "label": "Murad Banaji and Elisenda Feliu (2026), Corollary 4.21(i)",
        "url": "https://link.springer.com/content/pdf/10.1007/s00285-026-02429-8.pdf#page=38"
      },
      {
        "label": "Murad Banaji and Elisenda Feliu (2026), the existence question in Remark 4.23",
        "url": "https://link.springer.com/content/pdf/10.1007/s00285-026-02429-8.pdf#page=39"
      },
      {
        "label": "Murad Banaji and Casian Pantea (2018), Section 3, network R0",
        "url": "https://arxiv.org/pdf/1608.08400v3#page=4"
      },
      {
        "label": "Frédéric Bihan, Francisco Santos and Pierre-Jean Spaenlehauer (2018), Theorem 3.4",
        "url": "https://arxiv.org/pdf/1804.05683v1#page=9"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24991191/files/joshi-shiu-crnt-nondegeneracy-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24991191/files/joshi-shiu-crnt-nondegeneracy-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "mulcahy-sinclair-malnormal-matrices",
    "title": "Uniform malnormality of contractions from two independent Haar unitaries",
    "date": "2026-12-09",
    "published_at": "2026-12-09T02:18:59.525553Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006209",
    "summary": "A contraction built from two independent Haar unitaries has a uniform commutator gap for all traceless self-adjoint matrices with high probability.",
    "short_description": "A contraction built from two independent Haar unitaries has a uniform commutator gap for all traceless self-adjoint matrices with high probability.",
    "theorem": "Let $U_n,V_n$ be independent Haar unitaries of size $n$ and set $J_n=(\\operatorname{Re}U_n+i\\operatorname{Im}V_n)/2$, with Hermitian real and imaginary parts. For each fixed $0<c<(1-\\sqrt{3}/2)/(4\\sqrt{2})$, with probability tending to one as $n\\to\\infty$, $\\|[J_n,B]\\|_2\\ge c\\|B\\|_2$ simultaneously for every traceless self-adjoint $B\\in M_n(\\mathbb C)$. Here $\\|\\cdot\\|_2$ is the Hilbert–Schmidt norm and $[J_n,B]=J_nB-BJ_n$. In particular $c=1/50$ works.",
    "claim_note": "Written analytic proof with independent AI mathematical review. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, session identification) developed and wrote the proof, implemented the numerical checks and prepared the release. Independent AI reviewers checked the proof and replayed selected computations, with additional checks using Google Gemini and Anthropic Claude Opus 5.5.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/79c1a7c73a317251a1e4cb33c9acce70f832020b/research/mulcahy-sinclair-malnormal-matrices",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2009.11139v2#page=2",
    "sourceCredit": "Garrett Mulcahy and Thomas Sinclair, Conjecture 1.2 (2022)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "46 Functional analysis",
    "subject": "Random matrices and quantum expanders",
    "importance_tier": "A",
    "importance_reason": "Proves Mulcahy and Sinclair’s Conjecture 1.2 with an explicit dimension-independent commutator bound.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 4.2 on the limiting mean and concentration for the orthogonal experiment remains open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "Malnormal matrices, Haar unitary matrices, Quantum expanders, Commutator inequalities, Eigenvalue coupling",
    "certificateSha256": "6e3a557be2bcf890f68ec679f2d40a2fafbda03ff3544d3f6f8b50bc18dcc3c0",
    "references": [
      {
        "label": "Mulcahy and Sinclair, Malnormal matrices, Theorem 1.1 and Conjecture 1.2",
        "url": "https://arxiv.org/pdf/2009.11139v2#page=2"
      },
      {
        "label": "Hastings, Random Unitaries Give Quantum Expanders, Hermitian theorem and equation (3)",
        "url": "https://arxiv.org/pdf/0706.0556v1#page=2"
      },
      {
        "label": "Diaconis and Evans, Linear Functionals of Eigenvalues of Random Matrices, Theorem 2.1(b)",
        "url": "https://statistics.berkeley.edu/sites/default/files/tech-reports/577.pdf#page=3"
      },
      {
        "label": "Collins and Male, Strong asymptotic freeness of Haar and deterministic matrices, Lemma 3.1 and Proposition 6.1",
        "url": "https://numdam.org/item/10.24033/asens.2211.pdf"
      },
      {
        "label": "Bordenave and Collins, Strong asymptotic freeness on compact groups, Theorem 2",
        "url": "https://arxiv.org/pdf/2012.08759v2#page=6"
      },
      {
        "label": "Kesten, Symmetric random walks on groups, Theorem 3",
        "url": "https://doi.org/10.1090/S0002-9947-1959-0109367-6"
      }
    ],
    "files": [
      {
        "label": "Numerical replay and data",
        "url": "https://zenodo.org/records/25006209/files/mulcahy-sinclair-malnormal-matrices-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006209/files/mulcahy-sinclair-malnormal-matrices-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "stanley-zanello-gorenstein-interval",
    "title": "Middle-entry intervals with a prescribed deficit in Gorenstein Hilbert functions",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:57:16.456516Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24990826",
    "summary": "A prescribed-deficit theorem fills middle-entry intervals of Gorenstein Hilbert functions, including nonunimodal lower endpoints.",
    "short_description": "A prescribed-deficit theorem fills middle-entry intervals of Gorenstein Hilbert functions, including nonunimodal lower endpoints.",
    "theorem": "Let $e\\ge6$ be the socle degree, $d=\\lfloor e/2\\rfloor$, and $r\\ge1$ the codimension of a standard graded Artinian Gorenstein algebra. Write $N_i(s)=\\binom{s+i-1}{i}$. Prescribe $h_i=N_i(r)$ for $0\\le i<d-1$ and $h_{d-1}=a=N_{d-1}(r)-c$, with $0\\le c\\le r-1$, and fix the upper half by symmetry. Set $U=N_d(r)-cr+\\binom{c}{2}$. Over an algebraically closed characteristic-zero field, if $N_d(r-c)\\ge a$, every attainable middle entry $b=h_d$ extends to the full integer interval $[b,U]$. In odd socle degree the two middle entries vary together. Over every characteristic-zero field all entries in $[a,U]$ occur. If a standard graded Artinian Gorenstein algebra of the same socle degree and codimension $s$ has middle drop $\\delta=h_{d-1}-h_d>0$, then for $r\\ge s+1$ the attainable entries contain $[a-\\delta\\lfloor(r-1)/s\\rfloor,U]$ for every allowed $c$. One can take $s=3+\\binom{e+1}{2}$ and $\\delta=e-2d+1$.",
    "claim_note": "Written proofs with independent AI mathematical review and exact rational rank checks of examples. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed the written proofs, replay code and exposition. A separate Codex session reviewed the proofs and implemented independent rank checks. Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/419e70b23b4d41bb4c68d8503452dad6369135e9/research/stanley-zanello-gorenstein-interval",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1804.08745v2#page=2",
    "sourceCredit": "Sung Gi Park, Richard P. Stanley and Fabrizio Zanello, Conjecture 1.1 (2019), first posed by Zanello in Conjecture 1.1(ii) (2007 preprint)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Artinian Gorenstein algebras",
    "importance_tier": "B",
    "importance_reason": "The middle-direction interval assertion holds for the stated near-maximal profiles, including nonunimodal lower endpoints.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The Gorenstein Interval Conjecture remains open in general. Closure from every attainable middle value is proved under a binomial condition over algebraically closed characteristic-zero fields. The existence bands hold over every characteristic-zero field.",
    "proofSource": "PROOF.md",
    "keywords": "Gorenstein Interval Conjecture, Hilbert functions, apolarity, Artinian Gorenstein algebras, catalecticants",
    "certificateSha256": "7d07a838ae5fdb21b1771cc1b5389d8f823a53fef860c2214fc6abdaeeba819b",
    "references": [
      {
        "label": "Fabrizio Zanello, Conjecture 1.1(ii) (2007 preprint)",
        "url": "https://arxiv.org/pdf/0705.0806v2#page=3"
      },
      {
        "label": "Fabrizio Zanello, Theorem 2.3(i)–(ii) (2009)",
        "url": "https://arxiv.org/pdf/0705.0806v2#page=6"
      },
      {
        "label": "Sung Gi Park, Richard P. Stanley and Fabrizio Zanello, Conjecture 1.1 (2019)",
        "url": "https://arxiv.org/pdf/1804.08745v2#page=2"
      },
      {
        "label": "Park, Stanley and Zanello, Corollary 3.5 (2019)",
        "url": "https://arxiv.org/pdf/1804.08745v2#page=6"
      },
      {
        "label": "Tadahito Harima, Theorem 1.2 (1995)",
        "url": "https://doi.org/10.1090/S0002-9939-1995-1307527-7"
      },
      {
        "label": "Juan C. Migliore and Uwe Nagel, Theorem 1.1 (2001 preprint)",
        "url": "https://arxiv.org/pdf/math/0103197v1#page=3"
      },
      {
        "label": "Anthony Iarrobino, Lemma 2.1 and Theorem 2.2 (2004 preprint)",
        "url": "https://arxiv.org/pdf/math/0412361v1#page=6"
      },
      {
        "label": "Lenin Bezerra, Rodrigo Gondim, Giovanna Ilardi and Giuseppe Zappalà, Definition 2.2 and Proposition 2.3 (2024 issue)",
        "url": "https://doi.org/10.1007/s13398-023-01523-6"
      },
      {
        "label": "The Stacks Project, Lemma 10.60.13",
        "url": "https://stacks.math.columbia.edu/tag/00KW"
      },
      {
        "label": "The Stacks Project, Theorem 10.34.1",
        "url": "https://stacks.math.columbia.edu/tag/00FV"
      }
    ],
    "files": [
      {
        "label": "Exact rank replay",
        "url": "https://zenodo.org/records/24990826/files/stanley-zanello-gorenstein-interval-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24990826/files/stanley-zanello-gorenstein-interval-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "insko-yong-peterson-tangent-cone",
    "title": "Completed local rings on two-block cells of complex Peterson varieties",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:53:03.729901Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24990711",
    "summary": "A polynomial-factor curve gives the completed local rings and multiplicities on all two-block cells of complex Peterson varieties.",
    "short_description": "A polynomial-factor curve gives the completed local rings and multiplicities on all two-block cells of complex Peterson varieties.",
    "theorem": "Let $a,b\\ge 1$ with $n=a+b\\ge 3$. Let $J_{a,b}$ be the cell of the complex type-A Peterson variety $\\operatorname{Pet}_n$ indexed by the permutation $(a,a-1,\\ldots,1,n,n-1,\\ldots,a+1)$. Write $C_{n,b}$ for the scheme of degree-$b$ monic factors $Q(t)$ of $t^n-z$ as the scalar $z$ varies, cut out by the polynomial remainder. At every $p\\in J_{a,b}$ the completed local ring is\n$$\n\\widehat{\\mathcal O}_{\\operatorname{Pet}_n,p}\n\\cong \\widehat{\\mathcal O}_{C_{n,b},(t^b,0)}[[y_1,\\ldots,y_{n-2}]].\n$$\nThe associated graded rings are isomorphic throughout each cell. The Hilbert numerator is coefficientwise upper semicontinuous on the union of these cells in its relative Zariski topology. The Hilbert–Samuel multiplicity is $n^{-1}\\sum_{S} d(S)$, where $S$ runs through the $b$-element subsets of the $n$th roots of unity and $d(S)$ is the first positive index of a nonzero elementary symmetric function of $S$. For $\\min(a,b)=3$ it is $(n-1)(n-2)/6+(2/3)\\mathbf{1}_{3\\mid n}$. For prime $n$ it is $\\binom{n}{b}/n$. When $\\min(a,b)=2$, put $q=\\lfloor n/2\\rfloor$. The tangent ideal in degree-one coordinates is $(x_2^q)$ if $n=2q+1$ and $(x_1x_2^{q-1})$ if $n=2q$, with $n-2$ free coordinates. These cones are Cohen–Macaulay with Hilbert numerator $1+\\eta+\\cdots+\\eta^{q-1}$. When $\\min(a,b)=1$ the cone is linear.",
    "claim_note": "Written proofs with independent AI mathematical review and exact computational cross-checks. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed the arguments, code and draft. Gemini 4 Neon via Antigravity independently reviewed the proofs and checked finite cases with separate code. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/59fe6a6fced7648d815e019cb73067c707d151ca/research/insko-yong-peterson-tangent-cone",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1101.3255v2#page=17",
    "sourceCredit": "Erik Insko and Alexander Yong, Question 6.1 and Conjecture 6.7 (2012)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Schubert geometry",
    "importance_tier": "B",
    "importance_reason": "The local ring formula answers the constancy question on every two-block cell and gives partial progress on the tangent-cone conjecture.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The upper semicontinuity result concerns the union of the two-block cells with its relative Zariski topology. Cohen–Macaulayness for larger block lengths and both assertions on the full variety remain open here.",
    "proofSource": "PROOF.md",
    "keywords": "Peterson varieties, tangent cones, Hilbert–Samuel multiplicity, flag varieties",
    "certificateSha256": "693c5214f5e1fd43808ef0ecd6a2c2f3ed91288105df71748709d4e653143b29",
    "references": [
      {
        "label": "Erik Insko and Alexander Yong (2012), §6.2, Question 6.1",
        "url": "https://arxiv.org/pdf/1101.3255v2#page=16"
      },
      {
        "label": "Erik Insko and Alexander Yong (2012), §6.2, Table 1 and Conjecture 6.7",
        "url": "https://arxiv.org/pdf/1101.3255v2#page=17"
      },
      {
        "label": "Alexander Woo and Alexander Yong (2023), Problem 9.7",
        "url": "https://arxiv.org/pdf/2303.01436v1#page=49"
      },
      {
        "label": "Konstanze Rietsch (2003), Theorem 4.2",
        "url": "https://arxiv.org/pdf/math/0112024v1#page=12"
      },
      {
        "label": "Konstanze Rietsch (2001), Theorem 3.4, §3.1 and Corollary 5.2",
        "url": "https://arxiv.org/pdf/math/0112022v1#page=5"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24990711/files/insko-yong-peterson-tangent-cone-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24990711/files/insko-yong-peterson-tangent-cone-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "carlson-chebolu-minac-tate-fg",
    "title": "An ordinary cup-product criterion for finite generation of Tate cohomology",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:52:48.161309Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24990733",
    "summary": "An ordinary cup-product pairing detects when Tate cohomology is finitely generated and constrains which support components can occur.",
    "short_description": "An ordinary cup-product pairing detects when Tate cohomology is finitely generated and constrains which support components can occur.",
    "theorem": "Let $G$ be finite, let $k$ have characteristic $p\\mid |G|$, and let $M$ be a finite-dimensional $kG$-module. The Tate cohomology of $M$ is finitely generated over the scalar Tate ring if and only if the ordinary evaluation cup pairing of the positive-degree cohomologies of $M$ and its linear dual has finite-dimensional right radical. For a nonprojective module in the thick subcategory generated by the trivial module, finite generation forces each irreducible support component to be defined by an associated prime of the ordinary scalar ring over its commutative cohomology subring, which is the whole ring at $p=2$ and the even part at odd $p$. The thick-subcategory condition holds for every module of a finite $p$-group in characteristic $p$.",
    "claim_note": "Machine-reviewed only. The all-degree written proof received independent AI mathematical review. Two exact finite calculations check examples in the stated degrees.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) assisted with the proof, calculations, exposition and release. A separate Codex (GPT-6) session independently reviewed the mathematics and ran the tensor-resolution check.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/74238f6bf1ca304d3a23ec8485d15ad302c0e0f4/research/carlson-chebolu-minac-tate-fg",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/0804.4246v5#page=2",
    "sourceCredit": "Jon F. Carlson, Sunil K. Chebolu and Ján Mináč, Conjecture 1.1 and the following paragraph (2011)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Tate cohomology of finite groups",
    "importance_tier": "B",
    "importance_reason": "Characterizes finite generation for arbitrary finite-dimensional coefficients and restricts support components in the thick subcategory generated by the trivial module.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The full-support implication proved here assumes the specified thick subcategory, irreducible ambient support, and minimal scalar associated primes. Which allowable support components can occur in general remains open. Human specialist review and Lean verification are pending.",
    "proofSource": "PROOF.md",
    "keywords": "Tate cohomology, finite groups, cup products, support varieties, associated primes, transfer",
    "certificateSha256": "4789bc04d12eb57be6509a8e1f203dbcce0bb708769a86372b030c0520d817b0",
    "references": [
      {
        "label": "Carlson, Chebolu and Mináč (2011), Conjecture 1.1 and the following paragraph",
        "url": "https://arxiv.org/pdf/0804.4246v5#page=2"
      },
      {
        "label": "Carlson, Chebolu and Mináč (2011), Lemma 3.5",
        "url": "https://arxiv.org/pdf/0804.4246v5#page=5"
      },
      {
        "label": "Evens (1961), Theorem 7.1",
        "url": "https://doi.org/10.1090/S0002-9947-1961-0137742-1"
      },
      {
        "label": "Benson (2004), Theorem 6.2.1",
        "url": "https://library.slmath.org/books/Book51/files/01benson.pdf#page=17"
      },
      {
        "label": "Brown (1982), Chapters III and VI",
        "url": "https://doi.org/10.1007/978-1-4684-9327-6"
      },
      {
        "label": "Dai, Deng, Shi, Wu and Yang (2026), Theorem 2.1 and Appendix A.1",
        "url": "https://arxiv.org/pdf/2607.23732v1#page=3"
      }
    ],
    "files": [
      {
        "label": "Exact verification calculations",
        "url": "https://zenodo.org/records/24990733/files/carlson-chebolu-minac-tate-fg-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24990733/files/carlson-chebolu-minac-tate-fg-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "herr-rehn-schurmann-core-points",
    "title": "Core-point finiteness modulo all-ones translations characterizes 2-homogeneity for transitive permutation groups",
    "date": "2026-12-09",
    "published_at": "2026-12-09T03:04:21.403121Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.25010771",
    "summary": "A transitive permutation group has finitely many core points modulo all-ones translations exactly when it is transitive on unordered coordinate pairs.",
    "short_description": "A transitive permutation group has finitely many core points modulo all-ones translations exactly when it is transitive on unordered coordinate pairs.",
    "theorem": "An integral vector is a core point if its orbit hull contains only orbit points as integral points. For a finite transitive permutation group on at least two coordinates, the core points form finitely many classes under integer all-ones translations if and only if the action is transitive on unordered pairs of distinct coordinates. Every other such action has infinitely many core points of coordinate sum one.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 9 December 2026) developed and consolidated the proofs, drafted the paper and wrote and replayed the example checks. Separate OpenAI Codex sessions independently reviewed the affine proof and the consolidated proof and ran separate exact example checks. Gemini 4 Neon independently reviewed the general proof. OpenAI Codex prepared this release.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/herr-rehn-schurmann-core-points",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.3638v2#page=17",
    "sourceCredit": "Katrin Herr, Thomas Rehn and Achill Schürmann, Conjecture 21, 2015",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Lattice orbit polytopes",
    "importance_tier": "A",
    "importance_reason": "The finiteness equivalence holds for every transitive action on at least two coordinates. Every action in the infinite case has infinitely many core points of coordinate sum one.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The translation-equivalence result covers all transitive degrees at least two. The result on normalizer equivalence covers primitive affine actions. The general normalizer-equivalence conjecture remains open.",
    "proofSource": "PROOF.md",
    "keywords": "core points, lattice orbit polytopes, transitive permutation groups, 2-homogeneity, empty simplices",
    "certificateSha256": "9b5c7083df9f186c0cd18081000d9b3808bdc9b6b2061a729b3396404a893c5d",
    "references": [
      {
        "label": "Herr, Rehn and Schürmann (2015), Conjecture 21",
        "url": "https://arxiv.org/pdf/1401.3638v2#page=17"
      },
      {
        "label": "Herr, Rehn and Schürmann (2015), Corollary 10",
        "url": "https://arxiv.org/pdf/1401.3638v2#page=6"
      },
      {
        "label": "Herr, Rehn and Schürmann (2015), §5.3",
        "url": "https://arxiv.org/pdf/1401.3638v2#page=24"
      },
      {
        "label": "Rehn (2013), §5.4 and Proposition 5.37",
        "url": "https://rosdok.uni-rostock.de/file/rosdok_disshab_0000001151/rosdok_derivate_0000005285/Dissertation_Rehn_2014.pdf#page=81"
      },
      {
        "label": "Ladisch and Schürmann (2018), Conjecture 5.12",
        "url": "https://arxiv.org/pdf/1703.01152v3#page=20"
      },
      {
        "label": "Dixon (2005), Theorem 12 and its proof",
        "url": "https://doi.org/10.1017/S0004972700038508"
      },
      {
        "label": "Brouwer and van Lint (1984), §C(i)",
        "url": "https://pure.tue.nl/ws/files/2394798/595248.pdf#page=29"
      },
      {
        "label": "Haemers and Tonchev (1996), Theorem 8.1",
        "url": "https://research.tue.nl/files/4236970/439377.pdf#page=15"
      },
      {
        "label": "Ladisch and Schürmann (2018), Theorem 4.1 and Remark 4.6",
        "url": "https://arxiv.org/pdf/1703.01152v3#page=11"
      },
      {
        "label": "Shahverdi, Banihashemi and Bremner, §7",
        "url": "https://arxiv.org/pdf/2007.10863v7#page=27"
      },
      {
        "label": "Correia, first edition, 9 December 2026",
        "url": "https://doi.org/10.5281/zenodo.24990407"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25010771/files/herr-rehn-schurmann-core-points-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25010771/files/herr-rehn-schurmann-core-points-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "blachere-hollander-steif-scenery",
    "title": "No bad configurations above four-fifths bias in one-dimensional random walk in random scenery",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:29:44.017846Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25009795",
    "summary": "Every future color record is a point of continuity above four-fifths rightward bias, for any holding probability below one.",
    "short_description": "Every future color record is a point of continuity above four-fifths rightward bias, for any holding probability below one.",
    "theorem": "Let a walk start at zero and, independently at each step, hold with probability $\\varepsilon\\in[0,1)$ or move one site, choosing right with probability $p$ conditional on moving. Give each integer an independent fair binary color, independently of the walk, and write $Y_i$ for the color seen at time $i$. For $4/5<p\\leq 1$, there is $c>0$ depending only on the bias and holding probability such that\n$$\n\\left|\\mathbb P(Y_0=1\\mid Y_{1:n}=w)-\n\\mathbb P(Y_0=1\\mid Y_{1:n}=w')\\right|\\le e^{-cm}\n$$\nfor every $n\\ge m\\ge 1$ and every two length-$n$ records $w,w'$ with the same first $m$ colors.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) derived the proof, implemented the finite diagnostics and prepared the exposition. Gemini 4 Neon independently reviewed the argument and ran separate diagnostics.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/blachere-hollander-steif-scenery",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1103.1780v3#page=6",
    "sourceCredit": "Sébastien Blachère, Frank den Hollander and Jeffrey E. Steif, Conjecture 1.4 and (EG2) (2011)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "60 Probability theory and stochastic processes",
    "subject": "Random walk in random scenery",
    "importance_tier": "A",
    "importance_reason": "Proves the full high-bias conjecture of Blachère, den Hollander and Steif for every holding probability below one.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The endpoint p = 4/5 and the low-bias regime with positive holding probability remain open here.",
    "proofSource": "PROOF.md",
    "keywords": "random walk in random scenery, conditional probabilities, quasilocality, cut times, path unfolding",
    "certificateSha256": "b01fd9a6efd1238a917ad08de5562d4de1bced3084b1de8aa5cd6555231209a0",
    "references": [
      {
        "label": "Blachère, den Hollander and Steif (2011), Theorem 1.3, Conjecture 1.4 and (EG2)",
        "url": "https://arxiv.org/pdf/1103.1780v3#page=6"
      },
      {
        "label": "Steif (2020), §2, Question B, p. 632",
        "url": "https://ems.press/content/serial-article-files/46847#page=32"
      },
      {
        "label": "Hammersley and Welsh (1962), pp. 108–110",
        "url": "https://doi.org/10.1093/qmath/13.1.108"
      },
      {
        "label": "Duminil-Copin, Ganguly, Hammond and Manolescu (2020), §2.1",
        "url": "https://doi.org/10.1214/19-AOP1400"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25009795/files/blachere-hollander-steif-scenery-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25009795/files/blachere-hollander-steif-scenery-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "krause-zahlten-cross-number",
    "title": "Exact cross numbers under an elementary Sylow 2-rank bound and low-rank transfer",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:17:01.450010Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24990320",
    "summary": "Character and divisor bounds give both cross-number formulas for families with an elementary Sylow 2-subgroup.",
    "short_description": "Character and divisor bounds give both cross-number formulas for families with an elementary Sylow 2-subgroup.",
    "theorem": "Let $C_n$ denote a cyclic group of order $n$. For a finite abelian group $G$, the little and large cross numbers $k(G)$ and $K(G)$ maximize the sum of reciprocal term orders over zero-sum-free sequences and minimal zero-sum sequences, respectively. Let $k^*(G)$ sum $1-1/n$ over the orders $n$ of the cyclic prime-power summands, and let $K^*(G)=k^*(G)+1/\\exp(G)$. Both equalities $k(G)=k^*(G)$ and $K(G)=K^*(G)$ hold for $G=C_2^r\\oplus H$ when $H$ is a nontrivial finite abelian $q$-group for odd prime $q$, $r\\ge 1$, and $2^{r-1}\\le r(q-1)$. Both also hold for $r=5$ when $H$ has exponent three. If both equalities hold in a nontrivial group $H$ of exponent dividing $3q^b$ for a prime $q\\ge5$ and $b\\ge1$, they hold in $C_2^r\\oplus H$ for $r=1,2$. When $r=1$, the transfer holds for odd $\\exp(H)$ with at most two distinct prime divisors.",
    "claim_note": "Written proofs with independent AI mathematical review and exact computational spot checks. Human specialist review and Lean formalization are pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed the arguments, code and draft. A separate Codex session reviewed both proofs and independently checked finite boundary cases. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/5a76f9032e92a4da96f41a7c144e8775d6ef077b/research/krause-zahlten-cross-number",
    "source": "literature",
    "source_url": "https://imsc.uni-graz.at/geroldinger/55-zero-sum-problems-survey.pdf#page=25",
    "sourceCredit": "Weidong Gao and Alfred Geroldinger, Conjecture 9.4, p. 361 (2006)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "Zero-sum theory",
    "importance_tier": "B",
    "importance_reason": "Both cross-number equalities predicted by Gao and Geroldinger hold on the stated elementary Sylow 2-subgroup families.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The formulas remain conjectural for general finite abelian groups. In particular the rank-five theorem at the prime three here requires odd exponent three. The separate conjecture about unique factorization indexed sequences is outside the result.",
    "proofSource": "PROOF.md",
    "keywords": "cross number, zero-sum sequences, finite abelian groups, group algebra",
    "certificateSha256": "788de6acbbfcf7938f737eae3571b44a08d449c5d1d6dd805fbfd266d6279c45",
    "references": [
      {
        "label": "Weidong Gao and Alfred Geroldinger (2006), Definition 9.3 and Conjecture 9.4, p. 361",
        "url": "https://imsc.uni-graz.at/geroldinger/55-zero-sum-problems-survey.pdf#page=25"
      },
      {
        "label": "Xiaoyu He (2014), Conjecture 1 and Theorem 7",
        "url": "https://arxiv.org/pdf/1308.3896v2#page=5"
      },
      {
        "label": "Bumsoo Kim (2015), Theorems 2, 7 and 8",
        "url": "https://arxiv.org/pdf/1410.6867v3#page=6"
      },
      {
        "label": "Alfred Geroldinger and Rudolf Schneider (1994), Theorems 1 and 2",
        "url": "https://doi.org/10.1006/eujc.1994.1043"
      },
      {
        "label": "Alfred Geroldinger and Rudolf Schneider (1997), Theorem and Corollary 1",
        "url": "https://combinatorialpress.com/article/ars/Volume%20046/volume-46-paper-24.pdf#page=2"
      },
      {
        "label": "Aqsa Bashir, joint work with Wolfgang A. Schmid (25 January 2024), Remarks II, items 1 and 2",
        "url": "https://imsc.uni-graz.at/AlgNTh/slides/Slides_Bashir_250124.pdf#page=29"
      },
      {
        "label": "Aqsa Bashir and Wolfgang A. Schmid (2024 preprint), Proposition 6.2",
        "url": "https://arxiv.org/pdf/2403.07138v1#page=14"
      },
      {
        "label": "Benjamin Girard (2009), Theorem 2.1 and Corollary 2.2",
        "url": "https://arxiv.org/pdf/0712.0331#page=8"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24990320/files/krause-zahlten-cross-number-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24990320/files/krause-zahlten-cross-number-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kazarin-sangroniz-coprime-classes",
    "title": "The conjugacy-class inequality for coprime factorizations of finite almost-simple groups",
    "date": "2026-12-09",
    "published_at": "2026-12-09T01:03:22.720411Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24990126",
    "summary": "In a coprime factorization of a finite almost-simple group, the group has at most the product of the factors’ conjugacy-class numbers.",
    "short_description": "In a coprime factorization of a finite almost-simple group, the group has at most the product of the factors’ conjugacy-class numbers.",
    "theorem": "Let $L$ be a finite nonabelian simple group and let $L\\le G\\le\\operatorname{Aut}(L)$. If $A,B\\le G$, $G=AB$ and $\\gcd(|A|,|B|)=1$, then $k(G)\\le k(A)k(B)$, where $k(X)$ is the number of conjugacy classes of $X$.",
    "claim_note": "Written proof with independent AI mathematical review and finite computational cross-checks. Human specialist review is pending. The theorem has no Lean formalization.",
    "aiUse": "OpenAI Codex developed the proof, searched the literature and prepared the computation code and exposition. Gemini 4 Neon independently reviewed the proof and recomputed selected cases in Python. A separate Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1b65d48d92dc4175d2598a8a37e48f2619fd0e1b/research/kazarin-sangroniz-coprime-classes",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=80",
    "sourceCredit": "Lev S. Kazarin and Josu Sangroniz, The Kourovka Notebook, Problem 14.44 (1999)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "importance_tier": "B",
    "importance_reason": "Proves the conjugacy-class inequality in Kourovka Notebook Problem 14.44 for every finite almost-simple group.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The unrestricted question for finite groups remains open.",
    "proofSource": "PROOF.md",
    "keywords": "coprime factorizations, almost-simple groups, conjugacy classes, finite groups",
    "certificateSha256": "c8134c89e89849d8161685c2ef07a22f247848042f0b2b5fb94902e996d5a7dd",
    "references": [
      {
        "label": "Kazarin and Sangroniz, The Kourovka Notebook, Problem 14.44, 21st edition, p. 80",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=80"
      },
      {
        "label": "Gallagher (1970), pp. 175–179",
        "url": "https://doi.org/10.1007/BF01113339"
      },
      {
        "label": "Reid (2008), Theorems A and F",
        "url": "https://arxiv.org/abs/0810.5494v1"
      },
      {
        "label": "Feng, Li, Li, Wang, Xia and Zou (2025), Theorem 1.2",
        "url": "https://arxiv.org/abs/2407.12416v2"
      },
      {
        "label": "Fulman and Guralnick (2012), Lemma 2.1 and Proposition 3.6(1)",
        "url": "https://doi.org/10.1090/S0002-9947-2012-05427-4"
      },
      {
        "label": "Malle and Navarro (2011), Proposition 3.2 and its proof",
        "url": "https://doi.org/10.4171/DM/355"
      },
      {
        "label": "Burness and Li (2021), Theorem 3 and Tables 4–5",
        "url": "https://arxiv.org/abs/1910.00644v2"
      },
      {
        "label": "Li, Wang and Xia (2023), Table 1.1, rows 4–23",
        "url": "https://arxiv.org/abs/2012.09551v6"
      },
      {
        "label": "ATLAS of Finite Group Representations, outer automorphism group of A6",
        "url": "https://brauer.maths.qmul.ac.uk/Atlas/v3/alt/A6/"
      },
      {
        "label": "ATLAS of Finite Group Representations, M11 conjugacy classes",
        "url": "https://brauer.maths.qmul.ac.uk/Atlas/v3/group/M11"
      },
      {
        "label": "ATLAS of Finite Group Representations, M23 conjugacy classes",
        "url": "https://brauer.maths.qmul.ac.uk/Atlas/v3/group/M23"
      }
    ],
    "files": [
      {
        "label": "Computational cross-checks",
        "url": "https://zenodo.org/records/24990126/files/kazarin-sangroniz-coprime-classes-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24990126/files/kazarin-sangroniz-coprime-classes-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "banuelos-kim-discrete-riesz-norms",
    "title": "Exact ℓ² norms and maximizing frequencies of sampled diagonal Riesz-transform differences",
    "date": "2026-12-09",
    "published_at": "2026-12-09T00:48:20.488402Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24989970",
    "summary": "The exact square-summable norm of the sampled diagonal Riesz-transform difference occurs at two half-period frequencies and grows with dimension.",
    "short_description": "The exact square-summable norm of the sampled diagonal Riesz-transform difference occurs at two half-period frequencies and grows with dimension.",
    "theorem": "For every integer $d\\ge 2$, let $T_d$ be convolution on $\\mathbb Z^d$ with $\\Gamma(d/2+1)(n_1^2-n_2^2)/(\\pi^{d/2}|n|^{d+2})$ for $n\\ne 0$, and zero coefficient at the origin. Put $A(t,x)=\\sum_{n\\in\\mathbb Z} e^{-tn^2}e^{inx}$, $q(t)=A(t,0)$ and $h(t)=\\sqrt{t/\\pi}\\,q(t)$ for $t>0$. Then\n$$\n\\|T_d\\|_{\\ell^2\\to\\ell^2}\n=1+\\int_0^\\infty (h(t)^d)'\\left(1-\\frac{A(t,\\pi)}{q(t)}\\right)dt>1.\n$$\nThis norm strictly increases with $d$. Off the origin, the continuous representative of the absolute Fourier multiplier reaches its maximum exactly at $(0,\\pi,0,\\ldots,0)$ and $(\\pi,0,0,\\ldots,0)$ modulo $2\\pi$. Permuting the two selected coordinates gives the corresponding result for any diagonal difference.",
    "claim_note": "Written analytic proof with independent AI mathematical review.",
    "aiUse": "OpenAI Codex developed the proof, code and exposition. Gemini 4 Neon independently reviewed the analytic argument and cross-checked the multiplier with separate numerical code.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/f1ef073b447d07ced1935accd830835efa385216/research/banuelos-kim-discrete-riesz-norms",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2504.18739v2#page=6",
    "sourceCredit": "Rodrigo Bañuelos and Daesung Kim, Conjecture 1.4, equation (1.23) (2026)",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "42 Harmonic analysis",
    "subject": "Discrete Fourier multipliers",
    "importance_tier": "B",
    "importance_reason": "Determines the exact norm and maximizing frequencies in every dimension, sharpening the bounds of Tang and Xu.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "Human specialist review and Lean formalization remain pending. The theorem covers the directly sampled diagonal difference on square-summable sequences. Exact norms for other exponents and for the sampled off-diagonal transform lie outside its scope.",
    "proofSource": "PROOF.md",
    "keywords": "Discrete Riesz transforms, Fourier multipliers, Jacobi theta functions, Harmonic analysis",
    "certificateSha256": "b662ecf5a2fbae212d48fa75d58f049912a981dc5885484b64f45595ae1e2d6e",
    "references": [
      {
        "label": "Bañuelos and Kim (2026), Theorem 1.1 and Conjecture 1.4, equation (1.23)",
        "url": "https://arxiv.org/pdf/2504.18739v2#page=6"
      },
      {
        "label": "Tang and Xu (2026), Theorem 1.4",
        "url": "https://arxiv.org/pdf/2609.09770v1#page=6"
      },
      {
        "label": "Tang and Xu (2026), §5.2, half-period lower bound",
        "url": "https://arxiv.org/pdf/2609.09770v1#page=21"
      },
      {
        "label": "Walker (2012), equation (4), Jacobi product",
        "url": "https://doi.org/10.6028/jres.117.017"
      }
    ],
    "files": [
      {
        "label": "Numerical replay and data",
        "url": "https://zenodo.org/records/24989970/files/banuelos-kim-discrete-riesz-norms-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24989970/files/banuelos-kim-discrete-riesz-norms-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "andruskiewitsch-post-nichols-noetherian",
    "title": "Exponential growth of both order-two Cartan A2 pre-Nichols covers",
    "date": "2026-12-09",
    "published_at": "2026-12-09T00:22:31.055964Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24989688",
    "summary": "Both order-two Cartan A2 covers proconsidered by Andruskiewitsch and Sanmarco have exponential growth and infinite Gelfand–Kirillov dimension.",
    "short_description": "Both order-two Cartan A2 covers proconsidered by Andruskiewitsch and Sanmarco have exponential growth and infinite Gelfand–Kirillov dimension.",
    "theorem": "Let $k$ be algebraically closed of characteristic zero and let $V=kx_1\\oplus kx_2$ have diagonal Cartan type $A_2$ braiding with $q_{11}=q_{22}=-1$ and $q_{12}q_{21}=-1$. Each of $T(V)/(x_{221},x_{11112})$ and $T(V)/(x_{112},x_{22221})$, with subscripts denoting iterated braided adjoints, has a graded algebra quotient containing a free algebra on two generators of degrees $2$ and $5$. Consequently both covers have exponential growth and infinite Gelfand–Kirillov dimension.",
    "claim_note": "Written proof with independent AI review and an exact Python replay of the relator expansions and finite block transitions. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) derived the proof, developed the checker and drafted the mathematical note. Claude Opus via Antigravity independently reviewed the proof and ran separate computations on 9 December 2026. A separate Codex session prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/261681e8f6349808e6a8d98586558ed46fd029d0/research/andruskiewitsch-post-nichols-noetherian",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2002.11087v1#page=32",
    "sourceCredit": "Nicolás Andruskiewitsch and Guillermo Sanmarco, §5.1, Question 5.2 (2020 preprint, 2021 journal article)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "16 Associative rings and algebras",
    "subject": "Nichols algebras",
    "importance_tier": "B",
    "importance_reason": "Both candidate covers in a published question of Andruskiewitsch and Sanmarco have infinite Gelfand–Kirillov dimension.",
    "scope": "full",
    "status_before": "open_problem",
    "remainsOpen": "The result settles Question 5.2 for the two specified covers. The existence of an eminent pre-Nichols algebra for this braiding and the general post-Nichols Noetherianity equivalences remain open.",
    "proofSource": "PROOF.md",
    "keywords": "order-two Cartan A2, pre-Nichols algebras, Gelfand–Kirillov dimension, exponential growth, monomial algebras",
    "references": [
      {
        "label": "Andruskiewitsch and Sanmarco (2021), §5.1, Question 5.2",
        "url": "https://arxiv.org/pdf/2002.11087v1#page=32"
      },
      {
        "label": "Angiono, Campagnolo and Sanmarco (2021 preprint), introduction",
        "url": "https://arxiv.org/html/2110.11217v1"
      },
      {
        "label": "Andruskiewitsch, Heckenberger and Vendramin (2026), Conjectures 5 and 22 and Problem 57",
        "url": "https://arxiv.org/html/2608.15856v1"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24989688/files/andruskiewitsch-post-nichols-noetherian-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24989688/files/andruskiewitsch-post-nichols-noetherian-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "four-punctured-sphere-mutation-fan",
    "title": "The real mutation fan of the four-punctured sphere and its equality with the cluster scattering fan",
    "date": "2026-12-09",
    "published_at": "2026-12-09T00:23:50.332661Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24989701",
    "summary": "The four-punctured sphere’s mutation and scattering fans agree, with irrational rays precisely the irrational directions in a two-dimensional plane.",
    "short_description": "The four-punctured sphere’s mutation and scattering fans agree, with irrational rays precisely the irrational directions in a two-dimensional plane.",
    "theorem": "For the Figure 1 exchange matrix of Barnard, Meehan, Reading, and Viel, the rational quasi-lamination fan and the irrational rays in $P=\\{(x,y,z,x,y,z):x+y+z=0\\}$ form the complete mutation fan in $\\mathbb R^6$. The rational fan covers the complement of the nonzero parts of those rays. Adding one nonzero vector on each irrational ray to all allowable-curve shear rows gives universal geometric coefficients over $\\mathbb R$. In Reading’s conventions, the complete cluster scattering and mutation fans agree for every tagged triangulation of the four-punctured sphere.",
    "claim_note": "Written proof with independent AI review and targeted exact Python checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the proof, checked source conventions and wrote the first arithmetic replay. A separate Codex session reviewed the exact proof and implemented independent arithmetic checks. Codex prepared the article and website summary on 9 December 2026. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/773095d03766a03e8a5d99d8d4fb68003034a479/research/four-punctured-sphere-mutation-fan",
    "source": "literature",
    "source_url": "https://arxiv.org/html/1602.03448v2#S11",
    "sourceCredit": "Emily Barnard, Emily Meehan, Nathan Reading, and Shira Viel, Universal Geometric Coefficients for the Four-Punctured Sphere, Conjectures 11.1–11.3 (2018)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Cluster algebras and scattering diagrams",
    "importance_tier": "A",
    "importance_reason": "Determines the complete real mutation fan and universal geometric coefficients in Conjectures 11.1–11.3 of Barnard, Meehan, Reading, and Viel.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The general classification for connected exchange matrices remains open.",
    "proofSource": "PROOF.md",
    "keywords": "cluster algebras, cluster scattering fans, mutation fans, four-punctured sphere, universal coefficients",
    "certificateSha256": "95592516ceb7cdee84f7850b3b61d6d6a082701e0edf10effee1a32a715fd106",
    "references": [
      {
        "label": "Barnard, Meehan, Reading, and Viel, Figure 1, Theorem 3.10, and Conjectures 11.1–11.3",
        "url": "https://arxiv.org/html/1602.03448v2#S11"
      },
      {
        "label": "Reading, Scattering Fans, Theorem 4.10 and Conjecture 4.11",
        "url": "https://arxiv.org/pdf/1712.06968v3#page=23"
      },
      {
        "label": "Yurikusa, Theorems 1.2 and 2.10 and Proposition 2.14",
        "url": "https://arxiv.org/html/1904.12479v3#S2"
      },
      {
        "label": "Fomin, Shapiro, and Thurston, Proposition 7.10 and Theorem 7.11",
        "url": "https://doi.org/10.1007/s11511-008-0030-7"
      },
      {
        "label": "Reading, A Combinatorial Approach to Scattering Diagrams, Corollary 2.6",
        "url": "https://doi.org/10.5802/alco.107"
      },
      {
        "label": "Gross, Hacking, Keel, and Kontsevich, Theorem 0.8",
        "url": "https://doi.org/10.1090/jams/890"
      },
      {
        "label": "Correia, once-punctured torus comparison, Theorem 1 (8 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24988576"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24989701/files/four-punctured-sphere-mutation-fan-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24989701/files/four-punctured-sphere-mutation-fan-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "milojevic-sudakov-weighted-bernoulli",
    "title": "Weighted Bernoulli sums exceed their mean with probability at least the bias at and just above one quarter",
    "date": "2026-12-08",
    "published_at": "2026-12-08T23:37:04.583887Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24989193",
    "summary": "Weighted Bernoulli sums exceed their mean with probability at least the common bias on a fixed interval starting at one quarter.",
    "short_description": "Weighted Bernoulli sums exceed their mean with probability at least the common bias on a fixed interval starting at one quarter.",
    "theorem": "There is an absolute $0<\\varepsilon\\le1/40$ such that for every $p\\in[1/4,1/4+\\varepsilon]$, every finite positive probability vector $(w_i)$ and independent Bernoulli($p$) variables $B_i$ satisfy $\\Pr(\\sum_i w_iB_i>p)\\ge p$, with equality exactly when $\\max_i w_i\\ge1-p$. Also, there is an absolute $c\\in(3,4)$ such that for each fixed integer $C\\ge1$, for all sufficiently large $n$ and all integers $k\\ge1$ with $n\\ge ck$, every real zero-sum length-$n$ sequence with at most $C$ nonnegative entries and identical negative entries has at least $\\binom{n-1}{k-1}$ nonnegative $k$-sums.",
    "claim_note": "Written proofs with independent AI review and exact Python cross-checks of finite cases. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the proof, code and draft. A separate Codex session reviewed the proofs and wrote the independent finite checks. A further Codex session prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/225dfcf28a2f2e3d68f03a4c4b2821ce0ef79958/research/milojevic-sudakov-weighted-bernoulli",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2606.30287v1#page=1",
    "sourceCredit": "Aleksa Milojević and Benny Sudakov, Conjectures 1 and 3, pp. 1–2 (2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "60 Probability theory and stochastic processes",
    "subject": "Weighted Bernoulli sums",
    "importance_tier": "B",
    "importance_reason": "A sharp mean-tail bound and its equality cases extend to a whole interval above one quarter. The same estimate gives the full restricted subset-sum count below ratio four.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The proof gives no explicit interval width, ratio improvement or sequence-length threshold. Conjectures 1 and 3 of Milojević and Sudakov remain open at their full scopes.",
    "proofSource": "PROOF.md",
    "keywords": "weighted Bernoulli sums, mean-tail probability, exponential tilting, Manickam–Miklós–Singhi conjecture, sampling without replacement",
    "references": [
      {
        "label": "Milojević and Sudakov (2026), Conjecture 1",
        "url": "https://arxiv.org/pdf/2606.30287v1#page=1"
      },
      {
        "label": "Milojević and Sudakov (2026), Conjecture 3",
        "url": "https://arxiv.org/pdf/2606.30287v1#page=2"
      },
      {
        "label": "Fokkink, Meester and Pelekis (2023), Proposition 4.5",
        "url": "https://alea.impa.br/articles/v20/20-07.pdf#page=8"
      },
      {
        "label": "Fan and Chen (2026), Corollary 5.2",
        "url": "https://arxiv.org/pdf/2611.41040v1#page=22"
      },
      {
        "label": "Fan and Chen (2026), Theorem 1.1",
        "url": "https://arxiv.org/pdf/2611.41040v1#page=2"
      },
      {
        "label": "Iarovikova, Kupavskii and Tian (2026), Theorems 4–5",
        "url": "https://arxiv.org/pdf/2612.08455v1#page=2"
      },
      {
        "label": "Barritz (2026), Theorem 1 and Corollary 7",
        "url": "https://doi.org/10.5281/zenodo.23779015"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24989193/files/milojevic-sudakov-weighted-bernoulli-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24989193/files/milojevic-sudakov-weighted-bernoulli-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "bachmann-yu-schur-eisenstein-nonvanishing",
    "title": "Schur Eisenstein transition coefficients are nonzero for skew differences of at most four boxes",
    "date": "2026-12-08",
    "published_at": "2026-12-08T23:28:06.284649Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24989095",
    "summary": "Schur Eisenstein transition coefficients are nonzero whenever the difference between the two partitions has at most four boxes.",
    "short_description": "Schur Eisenstein transition coefficients are nonzero whenever the difference between the two partitions has at most four boxes.",
    "theorem": "For partitions $\\nu\\subseteq\\lambda$, let $D_j$ be the edge-connected components of $\\lambda/\\nu$. Write $r=|\\lambda|-|\\nu|$ and $w=\\sum_j s_2(|D_j|)$, where $s_2$ counts ones in binary. The rational number $2^{-w}16^r d_\\lambda(\\nu)$ has odd denominator in lowest terms, and its residue modulo two is the product of the standard Young tableau counts of the $D_j$. When all counts are odd, $v_2(d_\\lambda(\\nu))=w-4r$. If the even-count components consist of $b$ two-by-two squares and $a\\le1$ three-box corners, then $v_2(d_\\lambda(\\nu))=w+a+b-4r$. Thus $d_\\lambda(\\nu)\\ne0$ whenever $r\\le4$, for partitions of arbitrary size.",
    "claim_note": "Written symbolic proof with independent AI review and supplementary exact rational checks. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed and wrote the proofs and replay code. A separate OpenAI Codex (GPT-6) session reviewed the proof and wrote and ran an independent exact check. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/66a832b180d5c849caece330797ddc2475ede040/research/bachmann-yu-schur-eisenstein-nonvanishing",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2607.27702v1#page=24",
    "sourceCredit": "Henrik Bachmann and Jinbo Yu, Conjecture 2.19, p. 24 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Algebraic combinatorics",
    "importance_tier": "B",
    "importance_reason": "Proves the four-box case of Bachmann and Yu’s Conjecture 2.19 with no bound on either partition, and gives exact valuations for two infinite families.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Bachmann and Yu’s Conjecture 2.19 remains open for inclusions outside the proved families.",
    "proofSource": "PROOF.md",
    "keywords": "Schur Eisenstein series, symmetric functions, skew Schur functions, standard Young tableaux, 2-adic valuation",
    "certificateSha256": "6ad556933dde57fee4ba19de55d77ddb6530adf260f4d125f0685be516f704f1",
    "references": [
      {
        "label": "Bachmann and Yu (2026), §2.6 and Conjecture 2.19, p. 24",
        "url": "https://arxiv.org/pdf/2607.27702v1#page=24"
      },
      {
        "label": "Bachmann and Yu (2026), equation (2.32) and Lemma 2.14, pp. 20–21",
        "url": "https://arxiv.org/pdf/2607.27702v1#page=20"
      },
      {
        "label": "Macdonald (1995), Symmetric Functions and Hall Polynomials, 2nd ed., ch. I",
        "url": "https://doi.org/10.1093/oso/9780198534891.001.0001"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24989095/files/bachmann-yu-schur-eisenstein-nonvanishing-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24989095/files/bachmann-yu-schur-eisenstein-nonvanishing-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "khoroshkin-bishuffle-noetherian",
    "title": "Noetherian quotients by ideals with nonzero augmentation in the mixed bishuffle algebra A(1,1)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T23:07:58.969422Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24988851",
    "summary": "In Khoroshkin’s mixed bishuffle algebra, ideals with nonzero trivial or signed augmentation are finitely generated and have Noetherian quotients.",
    "short_description": "In Khoroshkin’s mixed bishuffle algebra, ideals with nonzero trivial or signed augmentation are finitely generated and have Noetherian quotients.",
    "theorem": "Over a characteristic-zero field, a bishuffle ideal $K\\subseteq A_{1,1}$ containing a positive-arity homogeneous element with nonzero trivial or signed augmentation is finitely generated. The quotient is Noetherian, with bounded positive-arity annihilator. If $K(m)$ contains an element with both augmentations nonzero, the quotient vanishes in arities $n\\ge m^2+2m-1$. A permutation image of arity $m$ gives the cutoff $n\\ge3m-1$. The images of $a_2,\\ldots,a_8$ generate the antichain ideal of Example 3.1.",
    "claim_note": "Written proof with independent AI review and exact arithmetic spot checks. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) derived the proof, developed the exact checks and drafted the exposition. A separate Codex session reviewed the proof and wrote independent tensor-matrix checks. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/674c2fc43f06dc4bfa503feb6bcd1ad808b32b1d/research/khoroshkin-bishuffle-noetherian",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2611.29782v1#page=18",
    "sourceCredit": "Anton Khoroshkin, Conjecture 3.10 and Example 3.1, 22 November 2026",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "16 Associative rings and algebras",
    "subject": "Commutative bishuffle algebras",
    "importance_tier": "B",
    "importance_reason": "For the first mixed case of Khoroshkin’s Conjecture 3.10, the augmentation criterion gives finitely generated ideals and Noetherian quotients, with explicit arity cutoffs including a seven-term prefix for the antichain in Example 3.1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Noetherianity of the mixed algebra remains open. Any non-finitely-generated ideal must lie in the common kernel of the trivial and signed augmentations. The prefix bound is sufficient.",
    "proofSource": "PROOF.md",
    "keywords": "bishuffle algebras, equivariant Noetherianity, permutation patterns, super Schur–Weyl duality",
    "certificateSha256": "a563749c4e9368b36fa1d10c6ef39908c7fcb54a00543c205eeb77a53ae4d197",
    "references": [
      {
        "label": "Anton Khoroshkin (2026), Example 3.1 and Theorem 2.8, p. 15",
        "url": "https://arxiv.org/pdf/2611.29782v1#page=15"
      },
      {
        "label": "Anton Khoroshkin (2026), Theorem 3.4 and Remark 3.6(1), pp. 16–17",
        "url": "https://arxiv.org/pdf/2611.29782v1#page=16"
      },
      {
        "label": "Anton Khoroshkin (2026), Conjecture 3.10, p. 18",
        "url": "https://arxiv.org/pdf/2611.29782v1#page=18"
      },
      {
        "label": "Anton Khoroshkin (2026), discussion following Proposition 4.22, p. 24",
        "url": "https://arxiv.org/pdf/2611.29782v1#page=24"
      },
      {
        "label": "A. N. Sergeev (1985), §2.1, Theorem 1 and Proposition 6, pp. 424–425",
        "url": "https://doi.org/10.1070/SM1985v051n02ABEH002867"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24988851/files/khoroshkin-bishuffle-noetherian-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24988851/files/khoroshkin-bishuffle-noetherian-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "faifman-funk-hanner-volume",
    "title": "A sharp computer-assisted pairing-moment bound and small-radius Funk comparisons for symmetric 3-polytopes with at most eight vertices or facets",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:50:29.220619Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24988660",
    "summary": "At small radii, symmetric 3-polytopes with at most eight vertices or facets have Funk ball volumes and volume ratios bounded below by Hanner values.",
    "short_description": "At small radii, symmetric 3-polytopes with at most eight vertices or facets have Funk ball volumes and volume ratios bounded below by Hanner values.",
    "theorem": "For a full-dimensional origin-symmetric 3-polytope $K$ with at most eight vertices or at most eight facets, let $X,Y$ be independent and uniform in $K,K^\\circ$. Then $\\mu(K)=\\mathbb E\\langle X,Y\\rangle^2\\ge1/10$, with equality exactly for linear cubes or octahedra. Let $V_K(R)$ be the centered forward Funk Holmes–Thompson volume and $H$ a 3-dimensional Hanner polytope. The two volumes agree for every $R>0$ in the equality cases. Otherwise put $R_K=-\\log(1-\\sqrt{\\min\\{1/100,(\\mu(K)-1/10)/10\\}})$. Then $V_K(R)>V_H(R)$ for $0<R\\le R_K$, and $V_K(R)/V_K(r)>V_H(R)/V_H(r)$ for $0<r<R\\le R_K$. Both comparisons extend to bodies formed from these polytopes and centered ellipsoids by finite products, polars and invertible linear maps on the common radius interval. With centered ellipsoid and Hanner factors the interval is all positive radii. A non-Hanner polytopal factor or an ellipsoid factor of dimension at least two gives strict comparisons on the applicable interval.",
    "claim_note": "Written proof with independent AI review and independently reproduced exact rational certificates for the two polynomial sign claims. Human specialist review is pending. No part is formalized in Lean.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the proof, code and draft. A separate Codex session reviewed the exact statements and proof and reconstructed both coefficient arrays with independent code. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/daf37322e38c0c0bafafd33ee5a5c1a3b27b0f0a/research/faifman-funk-hanner-volume",
    "source": "literature",
    "source_url": "https://msp.org/gt/2025/29-7/gt-v29-n7-p06-p.pdf#page=38",
    "sourceCredit": "Dmitry Faifman, Constantin Vernicos and Cormac Walsh, Conjecture 10.2, p. 3808, and symmetric clause of Conjecture 1.1, p. 3774 (2025)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Funk geometry",
    "importance_tier": "B",
    "importance_reason": "An explicit small-radius interval verifies both conjectured centered Funk comparisons for origin-symmetric 3-polytopes with at most eight vertices or facets and for generated bodies.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The all-radius comparisons for arbitrary origin-symmetric convex bodies remain open. The bound for the stated polytopes depends on the body. The all-radius application here uses centered ellipsoids and Hanner factors.",
    "proofSource": "PROOF.md",
    "keywords": "Funk geometry, Hanner polytopes, Holmes–Thompson volume, convex polytopes, Bernstein coefficients",
    "certificateSha256": "2e7995e18fec80b0b9377f166e76ab0781ebd368d3078d735fc887decf7c57f0",
    "references": [
      {
        "label": "Dmitry Faifman, Constantin Vernicos and Cormac Walsh (2025), Conjecture 10.2, p. 3808",
        "url": "https://msp.org/gt/2025/29-7/gt-v29-n7-p06-p.pdf#page=38"
      },
      {
        "label": "Dmitry Faifman, Constantin Vernicos and Cormac Walsh (2025), Conjecture 1.1, p. 3774, and Theorem 1.3, p. 3775",
        "url": "https://msp.org/gt/2025/29-7/gt-v29-n7-p06-p.pdf#page=4"
      },
      {
        "label": "Bo’az Klartag (2018), Equation (8) and Proposition 1.5",
        "url": "https://doi.org/10.1016/j.aim.2018.03.009"
      },
      {
        "label": "Hiroshi Iriyeh and Masataka Shibata (2020), Theorem 1.1",
        "url": "https://doi.org/10.1215/00127094-2019-0072"
      },
      {
        "label": "Dmitry Faifman (2024), Lemmas 7.1, 7.4 and 8.1",
        "url": "https://doi.org/10.4310/jdg/1717356157"
      },
      {
        "label": "Martin Winter (2026), Corollary 2",
        "url": "https://arxiv.org/abs/2610.09990v1"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24988660/files/faifman-funk-hanner-volume-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24988660/files/faifman-funk-hanner-volume-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "reading-cluster-scattering-mutation-fan",
    "title": "Equality of the cluster scattering and mutation fans of the Markov quiver",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:44:10.427648Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24988576",
    "summary": "The complete cluster scattering and mutation fans coincide for both labelled exchange matrices of the once-punctured torus.",
    "short_description": "The complete cluster scattering and mutation fans coincide for both labelled exchange matrices of the once-punctured torus.",
    "theorem": "Let $B=\\left(\\begin{smallmatrix}0&2&-2\\\\-2&0&2\\\\2&-2&0\\end{smallmatrix}\\right)$. For each $M\\in\\{B,-B\\}$, in Reading’s conventions $\\operatorname{ScatFan}(M)=\\mathcal F_M$ as fans in $\\mathbb R^3$, including every real cone.",
    "claim_note": "Written proof with independent AI review and targeted exact Python checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed and revised the proof and drafted the mathematical exposition. Separate Codex sessions checked the coordinate calculations, identified a gap in an earlier draft, and independently reviewed the revised proof and implemented additional exact checks. A separate Codex session prepared the paper and accompanying website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/38e06fe36ac3d6d307b9dff795cbe450d89e02d8/research/reading-cluster-scattering-mutation-fan",
    "source": "literature",
    "source_url": "https://doi.org/10.1093/imrn/rny260",
    "sourceCredit": "Nathan Reading, Scattering Fans, Conjecture 4.11 (IMRN 2020)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Cluster algebras and scattering diagrams",
    "importance_tier": "B",
    "importance_reason": "The equality of the complete fans proves the once-punctured torus case of Reading’s Conjecture 4.11.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general classification for connected exchange matrices remains open.",
    "proofSource": "PROOF.md",
    "keywords": "cluster algebras, cluster scattering fans, mutation fans, Markov quiver, once-punctured torus",
    "certificateSha256": "13a5f7d37bb91da18988e716835a78f3a021160861f7e1bbc3f39931784876d6",
    "references": [
      {
        "label": "Reading, Scattering Fans, Conjecture 4.11 and Theorem 4.10",
        "url": "https://doi.org/10.1093/imrn/rny260"
      },
      {
        "label": "Reading, once-punctured torus, Theorem 7.1 and Corollary 7.3",
        "url": "https://arxiv.org/html/1212.1351v4#S7"
      },
      {
        "label": "Reading, A Combinatorial Approach to Scattering Diagrams, Corollary 2.6",
        "url": "https://doi.org/10.5802/alco.107"
      },
      {
        "label": "Zhou, §§3.3–4.1",
        "url": "https://doi.org/10.3842/SIGMA.2020.013"
      },
      {
        "label": "Reading and Stella, Theorem 2.10",
        "url": "https://arxiv.org/html/2205.05125v5#Thmtheorem2.10"
      },
      {
        "label": "Gross, Hacking, Keel and Kontsevich, Theorem 0.8",
        "url": "https://doi.org/10.1090/jams/890"
      },
      {
        "label": "Akagi and Chen, Theorem 1.4 and §8",
        "url": "https://arxiv.org/html/2605.10072v1"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24988576/files/reading-cluster-scattering-mutation-fan-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24988576/files/reading-cluster-scattering-mutation-fan-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "letellier-nam-unipotent-tensor-square",
    "title": "The first-row criterion for full support and Steinberg vanishing in unipotent tensor squares of finite general linear groups",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:27:31.910090Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006271",
    "summary": "A unipotent tensor square of GL(n,q) has full unipotent support exactly when its first row has length at most the ceiling of n/2.",
    "short_description": "A unipotent tensor square of GL(n,q) has full unipotent support exactly when its first row has length at most the ceiling of n/2.",
    "theorem": "For every $n\\ge 1$ and prime power $q$, let $U^\\mu$ be the unipotent irreducible character of $\\mathrm{GL}_n(\\mathbb F_q)$ indexed by $\\mu\\vdash n$. If $\\mu_1\\le\\lceil n/2\\rceil$, then $U^\\mu\\otimes U^\\mu$ contains every $U^\\tau$ with $\\tau\\vdash n$. If $\\mu_1>\\lceil n/2\\rceil$, its Steinberg multiplicity is zero.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) assisted with the proof, replay code and exposition. Gemini 4 Neon independently reviewed the argument and ran separate computations. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/letellier-nam-unipotent-tensor-square",
    "source": "literature",
    "source_url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=16",
    "sourceCredit": "Emmanuel Letellier and GyeongHyeon Nam (2025), Conjectures 1.2 and 4.1, pp. 1120 and 1133",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Representation theory of finite groups",
    "importance_tier": "A",
    "importance_reason": "Proves both clauses of Letellier and Nam’s conjecture for every rank and prime power.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "Both clauses of the conjecture are settled by the theorem.",
    "proofSource": "PROOF.md",
    "keywords": "unipotent tensor squares, finite general linear groups, Steinberg character, tensor product multiplicities, symmetric functions, Harish-Chandra restriction",
    "references": [
      {
        "label": "Emmanuel Letellier and GyeongHyeon Nam (2025), Conjecture 1.2, p. 1120",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=3"
      },
      {
        "label": "Letellier and Nam (2025), Conjecture 4.1, p. 1133",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=16"
      },
      {
        "label": "Letellier and Nam (2025), Theorem 4.3, p. 1134",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=17"
      },
      {
        "label": "Letellier and Nam (2025), Proposition 2.6, p. 1125",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=8"
      },
      {
        "label": "Letellier and Nam (2025), Theorem 2.10, p. 1127",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.434.pdf#page=10"
      },
      {
        "label": "Emmanuel Letellier (2013), Theorem 4",
        "url": "https://doi.org/10.1007/s00031-013-9211-3"
      },
      {
        "label": "I. G. Macdonald (1995), Chapter I, §§5–6 and Appendix A",
        "url": "https://academic.oup.com/book/52932/chapter-abstract/421958234"
      },
      {
        "label": "I. G. Macdonald (1995), Chapter IV, §§2–3 and (6.8)",
        "url": "https://academic.oup.com/book/52932/chapter-abstract/421958256"
      },
      {
        "label": "François Digne and Jean Michel (1991), Chapter 9, pp. 72–75",
        "url": "https://www.cambridge.org/core/books/abs/representations-of-finite-groups-of-lie-type/steinberg-character/D6AA6A6A5D0AC93D14E1DE71570D08A9"
      },
      {
        "label": "Garrett Birkhoff (1935), Theorem 8.1",
        "url": "https://doi.org/10.1112/plms/s2-38.1.385"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic checks",
        "url": "https://zenodo.org/records/25006271/files/letellier-nam-unipotent-tensor-square-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006271/files/letellier-nam-unipotent-tensor-square-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "vinzant-valuated-delta-matroids",
    "title": "Principal-minor valuations form a valuated delta-matroid when A + A* has rank at most one",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:24:10.758397Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006393",
    "summary": "Principal-minor valuations form a valuated delta-matroid whenever the matrix plus its conjugate transpose has rank at most one.",
    "short_description": "Principal-minor valuations form a valuated delta-matroid whenever the matrix plus its conjugate transpose has rank at most one.",
    "theorem": "Let $K$ have a real-valued nonarchimedean valuation $\\nu$ and a valuation-preserving automorphic involution. If $A\\in K^{n\\times n}$ satisfies $\\operatorname{rank}(A+A^*)\\leq 1$, then $S\\mapsto\\nu(\\det A[S,S])$ is a valuated $\\Delta$-matroid. Here $A^*$ is the conjugate transpose. The theorem covers both rank-one matrix perturbations and yields the transversal-minor result for maximal isotropic subspaces in odd-dimensional nondegenerate Hermitian spaces of maximal Witt index with a nontrivial involution.",
    "claim_note": "Machine-reviewed only. The complete algebraic proof received independent AI review. The accompanying Lean formalization checks the theorem and corollaries in the minimizing-family formulation.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed and drafted the proof, ran the exact-arithmetic checks and prepared the release. Gemini independently reviewed the proof and replayed the arithmetic checks. Gemini also wrote and audited the Lean formalization.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/vinzant-valuated-delta-matroids",
    "source": "literature",
    "source_url": "https://doi.org/10.5802/alco.512",
    "sourceCredit": "Nathan Cheung, Tracy Chin, Gaku Liu and Cynthia Vinzant, Conjectures 6.14, 6.17 and 7.3 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Valuated delta-matroids",
    "importance_tier": "A",
    "importance_reason": "Settles Conjectures 6.14, 6.17 and 7.3 of Cheung, Chin, Liu and Vinzant by principal pivot and reduction.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The odd-dimensional Hermitian corollary assumes maximal Witt index and a nontrivial involution. Human specialist review is pending.",
    "proofSource": "PROOF.md",
    "keywords": "valuated delta-matroids, principal minors, Hermitian matrices, principal pivot, nonarchimedean valuation",
    "certificateSha256": "f924d4d930fbfb80bfac1aa4d67c0688e84d44515a6fd64d52cb236da897f0d6",
    "references": [
      {
        "label": "Cheung, Chin, Liu and Vinzant, Conjectures 6.14, 6.17 and 7.3",
        "url": "https://doi.org/10.5802/alco.512"
      },
      {
        "label": "Rincón, Sections 4 and 5, isotropical linear spaces and valuated delta-matroids",
        "url": "https://doi.org/10.1016/j.jcta.2011.08.001"
      },
      {
        "label": "Chin, Theorem 4.1, coefficient valuations over complex Puiseux series",
        "url": "https://arxiv.org/abs/2609.13501v1"
      }
    ],
    "files": [
      {
        "label": "Lean and arithmetic verification",
        "url": "https://zenodo.org/records/25006393/files/vinzant-valuated-delta-matroids-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006393/files/vinzant-valuated-delta-matroids-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "galuppi-tensor-eigenvalue-multiplicity",
    "title": "Tensor eigenvalue multiplicity is at least the scheme-theoretic span dimension",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:19:15.333516Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006241",
    "summary": "For complex tensors, each eigenvalue’s algebraic multiplicity is at least the dimension of the scheme-theoretic span of its eigenscheme.",
    "short_description": "For complex tensors, each eigenvalue’s algebraic multiplicity is at least the dimension of the scheme-theoretic span of its eigenscheme.",
    "theorem": "Let $T,t\\in\\mathbb C^n\\otimes((\\mathbb C^n)^*)^{\\otimes d}$ with $n,d\\ge1$ and $\\operatorname{Res}(t)\\ne0$. At every $\\lambda_0\\in\\mathbb C$, the order of $\\operatorname{Res}(T-\\lambda t)$ is at least $h_Z(1)$, the affine dimension of the scheme-theoretic linear span of the eigenscheme. Here $Z$ is its projectivization, and $h_Z(k)$ is the dimension of the image of the degree-$k$ forms in $H^0(Z,\\mathcal O_Z(k))$. For $d\\ge2$ the stronger bound is $h_Z(d-1)$, which also bounds the multiplicity of the universal resultant at the corresponding tuple.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) derived and drafted the proof, and wrote and ran the exact arithmetic checks. Gemini 4 Neon independently reviewed the argument and tested its key steps with separate implementations. A Codex session prepared the preprint and repeated the replays. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/galuppi-tensor-eigenvalue-multiplicity",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2607.21422v2#page=2",
    "sourceCredit": "Stefano Canino, Cosimo Flavi, Francesco Galuppi and Yuze Luan posed Conjecture 1.4 in July 2026. Corollary 2 proves it for the full eigenscheme, using Definition 2.8. Doğan, Tsigaridas and Zafeirakopoulos previously proved the component bound and the reduced-span bound in Theorem 1.7 and Corollary 1.8.",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Algebraic geometry",
    "importance_tier": "A",
    "importance_reason": "Corollary 2 proves Conjecture 1.4 of Canino, Flavi, Galuppi and Luan in full. Theorem 1 gives the stronger Hilbert-function bound for degrees at least two.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The paper covers complex tensors and nonsingular pencil directions, including embedded components of the eigenscheme. The computations verify selected rational examples.",
    "proofSource": "PROOF.md",
    "keywords": "eigenscheme span, tensor eigenvalues, resultant multiplicity, Ulrich bundles, Hilbert function",
    "references": [
      {
        "label": "Canino, Flavi, Galuppi and Luan (2026), Conjecture 1.4 and Theorem 1.6",
        "url": "https://arxiv.org/pdf/2607.21422v2#page=2"
      },
      {
        "label": "Canino, Flavi, Galuppi and Luan (2026), Definition 2.8",
        "url": "https://arxiv.org/pdf/2607.21422v2#page=5"
      },
      {
        "label": "Doğan, Tsigaridas and Zafeirakopoulos (2026), Theorem 1.7 and Corollary 1.8",
        "url": "https://arxiv.org/pdf/2609.01268v1#page=19"
      },
      {
        "label": "Eisenbud and Schreyer, with Weyman (2003), Theorem 0.3 and Section 5",
        "url": "https://arxiv.org/pdf/math/0111040v1#page=24"
      },
      {
        "label": "Ghidelli (2019), Theorem 0.1",
        "url": "https://arxiv.org/pdf/1912.04047v1#page=1"
      },
      {
        "label": "Qi (2005), Conjecture 1",
        "url": "https://doi.org/10.1016/j.jsc.2005.05.007"
      },
      {
        "label": "Hu and Ye (2016), Conjecture 1.1",
        "url": "https://arxiv.org/abs/1412.2831v1"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/25006241/files/galuppi-tensor-eigenvalue-multiplicity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006241/files/galuppi-tensor-eigenvalue-multiplicity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "moreto-picky-elements-mckay",
    "title": "An infinite family of solvable counterexamples to Moretó’s global picky conjectures",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:16:49.045392Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006345",
    "summary": "In infinitely many solvable groups, three picky elements give 1,100 irreducible characters globally and 1,148 in the Sylow normalizer.",
    "short_description": "In infinitely many solvable groups, three picky elements give 1,100 irreducible characters globally and 1,148 in the Sylow normalizer.",
    "theorem": "For each positive odd integer $m$, let $E_m$ be the extraspecial Heisenberg group of order $3^{2m+1}$, with the diagonal quaternion action on its symplectic quotient. Let $G_m=(E_m\\rtimes Q_8)^3\\rtimes C_3$, where $C_3$ cycles the factors. The elements $(z,z,i)$, $(z,z,j)$ and $(z,z,k)$, with $z=-1$ and $k=ij$ in $Q_8$, each belong to the unique Sylow $2$-subgroup $P=Q_8^3$. For their set $X$, the numbers of irreducible characters nonzero at some element of $X$ are $1100$ in $G_m$ and $1148$ in $N_{G_m}(P)$. The counts for singletons and pairs are $932$ and $1040$ on both sides. The groups are solvable and pairwise nonisomorphic.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) assisted with discovery, proof, computation and exposition. A separate Codex session independently reviewed the argument and recomputed the finite checks. Google Gemini independently formalized the result in Lean. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/moreto-picky-elements-mckay",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2605.11988v3#page=7",
    "sourceCredit": "Alexander Moretó, Alperin’s Main Problem of Block Theory, Conjectures 2.4 and 2.5, p. 7 (2026)",
    "result_type": "disproof_counterexample",
    "assurance": "lean_full",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Characters of finite groups",
    "importance_tier": "A",
    "importance_reason": "An infinite family of solvable groups has three-element character counts 1100 and 1148 at the prime 2. This disproves Moretó’s Conjectures 2.4 and 2.5.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The separate single-element conjecture is outside the scope of the family.",
    "proofSource": "PROOF.md",
    "keywords": "global picky conjecture, irreducible characters, Sylow normalizers, extraspecial groups, wreath products",
    "certificateSha256": "9fa31863f481d3cef1c9bb2f6e614b2dfe2ec20e5264e3182e5bc02da10fadfb",
    "references": [
      {
        "label": "Alexander Moretó, Alperin’s Main Problem of Block Theory (2026), Conjectures 2.4 and 2.5, p. 7",
        "url": "https://arxiv.org/pdf/2605.11988v3#page=7"
      },
      {
        "label": "Alexander Moretó, Gabriel Navarro and Noelia Rizo, Character values of p-solvable groups on picky elements (2026), Theorem 4.5 and p. 13",
        "url": "https://doi.org/10.1007/s00209-026-04011-w"
      },
      {
        "label": "Juan Martínez Madrid, The Picky and Subnormalizer Conjectures for symmetric groups (2026), Theorem A, p. 2",
        "url": "https://arxiv.org/pdf/2508.05180v2#page=2"
      },
      {
        "label": "P. X. Gallagher, Group Characters and Normal Hall Subgroups (1962), Theorems 1–3",
        "url": "https://doi.org/10.1017/S0027763000023849"
      }
    ],
    "files": [
      {
        "label": "Lean and finite verification replay",
        "url": "https://zenodo.org/records/25006345/files/moreto-picky-elements-mckay-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006345/files/moreto-picky-elements-mckay-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "csirmaz-ingleton-region-erasure",
    "title": "Stabilization strictly enlarges the Ingleton region of a fair bit",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:14:02.136434Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.25006422",
    "summary": "Two independent copies of a fair bit attain an Ingleton-region point excluded by an explicit positive gap for a single copy.",
    "short_description": "Two independent copies of a fair bit attain an Ingleton-region point excluded by an explicit positive gap for a single copy.",
    "theorem": "For a fair bit $A$ and $B=1-A$, let $W_{1/2}$ be the closed Ingleton region, with coordinates $(x,y,z)=(H(A\\mid C),H(A\\mid D),I(C;D))$ for finite auxiliaries. Every point in $W_{1/2}$ satisfies $(1-x)^2(1-y)^2\\le4\\ln(2)(x+y+2z-1)$. At $x=y=1/2$ this gives $z\\ge 1/(128\\ln 2)$ bits. The stabilized region $W^*_{1/2}$ contains $(1/2,1/2,0)$ using two independent copies, so the inclusion is strict.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the proof, wrote the replay code and drafted the text. Gemini 4 Neon via Antigravity independently reviewed the proof and ran separate checks. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/csirmaz-ingleton-region-erasure",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2612.04559v2#page=25",
    "sourceCredit": "László Csirmaz and Előd P. Csirmaz, Conjecture 3, p. 25 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication",
    "subject": "Information theory",
    "importance_tier": "A",
    "importance_reason": "Proves Conjecture 3 of László Csirmaz and Előd P. Csirmaz by a uniform single-copy bound and a two-copy witness.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The exact single-copy lower envelope in Conjecture 2 remains open in this edition.",
    "proofSource": "PROOF.md",
    "keywords": "Ingleton region, information theory, symmetric binary erasure, total variation, Pinsker inequality",
    "certificateSha256": "009ed083836ae3df12e3f750a8f7bd4ff5d6ef9b1dbaf57c17d8157a65f90655",
    "references": [
      {
        "label": "László Csirmaz and Előd P. Csirmaz (2026), Conjecture 3, p. 25",
        "url": "https://arxiv.org/pdf/2612.04559v2#page=25"
      },
      {
        "label": "László Csirmaz and Előd P. Csirmaz (2026), Claim 8 and Conjecture 2, p. 24",
        "url": "https://arxiv.org/pdf/2612.04559v2#page=24"
      },
      {
        "label": "Edward H. Simpson (1951), The Interpretation of Interaction in Contingency Tables, §11",
        "url": "https://doi.org/10.1111/j.2517-6161.1951.tb00088.x"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25006422/files/csirmaz-ingleton-region-erasure-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006422/files/csirmaz-ingleton-region-erasure-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "passman-pgroup-max-degree-kernel",
    "title": "Simultaneous separation by maximal-degree characters of finite p-groups with class and degree exponent less than p",
    "date": "2026-12-08",
    "published_at": "2026-12-08T21:03:44.767057Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24987003",
    "summary": "In a finite p-group of class below p and largest character degree p^e with e < p, one top-degree character detects any p − e prescribed nonidentity elements.",
    "short_description": "In a finite p-group of class below p and largest character degree p^e with e < p, one top-degree character detects any p − e prescribed nonidentity elements.",
    "theorem": "Let $G$ be a finite $p$-group of class less than $p$ with largest irreducible complex character degree $p^e$, where $e<p$. Given at most $p-e$ nonidentity elements, one character of degree $p^e$ has all of them outside its kernel. Thus the common kernel in largest degree is trivial. If one largest-degree character is trivial on $C\\le Z(G)$, every linear character of $C$ occurs as the scalar restriction of a largest-degree character. Every nontrivial linear character of each central subgroup of order $p$ occurs in largest degree.",
    "claim_note": "Written proofs with independent AI review and supplementary exact finite checks. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) developed the proofs, wrote the computational checks and ran the experiments. A separate Codex session independently reviewed the proofs and implemented separate exact checks. Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/76bb922d589373c7883d437780a92399b579aa0b/research/passman-pgroup-max-degree-kernel",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=134",
    "sourceCredit": "Donald S. Passman, Kourovka Notebook Problem 18.77 (2014), 21st issue",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Character theory of finite p-groups",
    "importance_tier": "B",
    "importance_reason": "Extends simultaneous kernel separation from class at most two to every class below p, settling that range of Passman’s common-kernel question.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The common-kernel question remains open here for class at least p and degree exponent at least 3 and less than p.",
    "proofSource": "PROOF.md",
    "keywords": "finite p-groups, character degrees, character kernels, Lazard correspondence, Pfaffians",
    "certificateSha256": "55a4fbf72f96c7396c07cfbfcf80c0229d32fa8b4810940123f71c284881f593",
    "references": [
      {
        "label": "Donald S. Passman, Kourovka Notebook, Problem 18.77, 21st issue",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=134"
      },
      {
        "label": "Passman (1966), Proposition 2.2, p. 477",
        "url": "https://msp.org/pjm/1966/17-3/pjm-v17-n3-p07-p.pdf#page=4"
      },
      {
        "label": "Isaacs and Passman (1968), §1, Proposition 1.4 and Theorem 1.5, pp. 470–473",
        "url": "https://msp.org/pjm/1968/24-3/pjm-v24-n3-p08-p.pdf#page=5"
      },
      {
        "label": "Passman (2010), Definition 1.1, Lemma 1.3 and Problem 1.4",
        "url": "https://people.math.wisc.edu/~passman/charprob.pdf#page=2"
      },
      {
        "label": "O'Brien and Voll (2015), §3.1 and Theorem 3.1(1)–(3)",
        "url": "https://arxiv.org/pdf/1203.3050v2#page=7"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24987003/files/passman-pgroup-max-degree-kernel-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24987003/files/passman-pgroup-max-degree-kernel-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "dolega-multivariate-qt-kostka",
    "title": "Nonnegative coefficients of all multivariate q,t-Kostka polynomials",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:48:44.266201Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24988624",
    "summary": "Every multivariate q,t-Kostka polynomial has nonnegative integer coefficients, for any number of input partitions.",
    "short_description": "Every multivariate q,t-Kostka polynomial has nonnegative integer coefficients, for any number of input partitions.",
    "theorem": "For any $r\\ge1$ and any partitions $\\lambda_1,\\ldots,\\lambda_r$, the normalized modified Macdonald cumulant is the bigraded Frobenius series of a finite-dimensional representation of $S_{\\sum_i|\\lambda_i|}$. Every coefficient $K^{(q,t)}_{\\nu;\\lambda_1,\\ldots,\\lambda_r}$ in Dołęga’s original integral-form normalization belongs to $\\mathbb Z_{\\ge0}[q,t]$.",
    "claim_note": "Written proof with independent AI review and supplementary exact arithmetic checks. Human specialist review and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed and audited the proof and wrote the finite replays. A separate Codex session reviewed the proof and literature and wrote an independent exact checker. OpenAI Codex prepared the paper and website text.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c1bbda10eb2661f6f50873181f7b85da81600f77/research/dolega-multivariate-qt-kostka/v2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1609.09686v2#page=4",
    "sourceCredit": "Maciej Dołęga, Conjecture 1.6 (2017)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Macdonald polynomials and symmetric functions",
    "importance_tier": "A",
    "importance_reason": "Proves Dołęga’s Conjecture 1.6 for every finite tuple of partitions and every Schur output.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The general cospin LLT cumulant positivity question remains open.",
    "proofSource": "PROOF.md",
    "keywords": "Macdonald cumulants, Schur positivity, Procesi algebra, Hilbert schemes, fusion products",
    "certificateSha256": "2edf7a86f38512010b133c606cb8dccbffb993dc079aa0c054a0a0642b3cd10a",
    "references": [
      {
        "label": "Maciej Dołęga (2017), Section 1.3, Theorem 1.5 and Conjecture 1.6",
        "url": "https://arxiv.org/pdf/1609.09686v2#page=4"
      },
      {
        "label": "Mark Haiman (2001), Equation (14), Propositions 3.7.2–3.7.4 and Theorem 3.2",
        "url": "https://math.berkeley.edu/~mhaiman/ftp/nfact/polygraph-jams.pdf#page=17"
      },
      {
        "label": "Maciej Dołęga (2019), Equation (4) and Theorem 6.1",
        "url": "https://arxiv.org/pdf/1707.02656v2#page=18"
      },
      {
        "label": "Maciej Dołęga and Maciej Kowalski (2022), Theorems 2.9–2.10",
        "url": "https://arxiv.org/pdf/2112.12676v2#page=11"
      },
      {
        "label": "Jim Haglund and Vasu Tewari (2026), Corollary 7.4",
        "url": "https://arxiv.org/pdf/2609.29957v1#page=25"
      },
      {
        "label": "Anton Khoroshkin and Ievgen Makedonskyi (2026), Theorem A(v)",
        "url": "https://arxiv.org/pdf/2610.07461v1#page=5"
      },
      {
        "label": "Suvrit Sra (2026), Theorem 1.2 and Equations (2.1)–(2.4)",
        "url": "https://hexagonmath.org/pdf/2610.00722v1#page=4"
      },
      {
        "label": "Maciej Kowalski (2020), text following Theorem 1",
        "url": "https://arxiv.org/pdf/2011.15080v2#page=3"
      },
      {
        "label": "Tomás Correia (8 December 2026), first edition, Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24986683"
      },
      {
        "label": "Jim Haglund, Mark Haiman and Nicholas Loehr (2005), Theorem 2.2 and Equation (60)",
        "url": "https://arxiv.org/pdf/math/0409538v1#page=17"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24988624/files/dolega-multivariate-qt-kostka-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24988624/files/dolega-multivariate-qt-kostka-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "skein-blocks-for-terminal-top-twists-of-rational-knots",
    "title": "Both knot-side HOMFLYPT skein blocks for terminal top twists of upward rational tangles",
    "date": "2026-12-08",
    "published_at": "2026-12-08T20:24:09.625734Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24986263",
    "summary": "Both terminal-twist resolutions of the stated rational knots occur as HOMFLYPT quiver blocks in every symmetric colour and genus.",
    "short_description": "Both terminal-twist resolutions of the stated rational knots occur as HOMFLYPT quiver blocks in every symmetric colour and genus.",
    "theorem": "Let $\\tau$ be an upward rational tangle obtained by positive top and right twists, of reduced slope $r/s$ with $r$ even and $s$ odd. The trivial tangle is included. For the north-south closures $K_3,L_2,K_1$ after three, two and one top twists, the two knot-side decompositions in Conjecture 4.1 hold in every symmetric colour and genus. The crossing-change and smoothing shifts are $(-2,a^{-2})$ and $(-1,a^{-1})$ for $K_3$ and $(2,a^2)$ and $(0,a)$ for $K_1$ in the marked changed diagram. The mirror diagrams exchange the sign cases, and the smoothing genus equals the ambient genus.",
    "claim_note": "Written proof with independent AI mathematical review and finite exact arithmetic checks. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex derived the proof, searched the literature and implemented the arithmetic replay on 8 December 2026. A separate Codex session reviewed the proof and wrote an independent replay. Codex prepared the publication. The proof and review sessions did not report exact model identifiers. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/306d3d2d3d9773ed9371789edf0426c6b1baef03/research/skein-blocks-for-terminal-top-twists-of-rational-knots",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2611.07455v2#page=15",
    "sourceCredit": "Sachin Chauhan, Piotr Kucharski, Lukas Nakamura, Dmitry Noshchenko, Ramadevi Pichai, Vivek Kumar Singh and Marko Stošić, Conjecture 4.1 (2026), equations (42)–(45)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "importance_tier": "B",
    "importance_reason": "Both knot-side decompositions of Chauhan et al., Conjecture 4.1, hold for terminal top twists of upward rational tangles of even numerator and odd denominator, including mirrors, in every symmetric colour and genus.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general conjecture remains open for other local orientations, crossings between distinct components and arbitrary links.",
    "proofSource": "PROOF.md",
    "keywords": "terminal top twists, HOMFLYPT polynomials, rational tangles, skein relations, symmetric quivers",
    "certificateSha256": "ba7d5dafd310a9a1a1f66f3f9ca9cba541d7b3423779bc19ad57b57da1aa5de4",
    "references": [
      {
        "label": "Chauhan et al. (2026), Conjecture 4.1 and equations (42)–(45)",
        "url": "https://arxiv.org/pdf/2611.07455v2#page=15"
      },
      {
        "label": "Chauhan et al. (2026), §6.1, equations (90)–(93)",
        "url": "https://arxiv.org/pdf/2611.07455v2#page=25"
      },
      {
        "label": "Stošić and Wedrich (2021), Theorems 4.1–4.2 and Proposition 4.4",
        "url": "https://arxiv.org/pdf/1711.03333v2#page=15"
      },
      {
        "label": "Chauhan et al. (2025), §4.1, Conjecture 4.1",
        "url": "https://arxiv.org/pdf/2508.18417v1#page=18"
      },
      {
        "label": "Higgins (2026), Theorems 4.6 and 5.4 and Lemmas 5.10–5.13",
        "url": "https://arxiv.org/pdf/2603.01312v1#page=56"
      },
      {
        "label": "Berry et al. (2026), Lemmas 5.3–5.4",
        "url": "https://arxiv.org/pdf/2611.11685v1#page=24"
      },
      {
        "label": "Berry et al. (2026), Example 6.17",
        "url": "https://arxiv.org/pdf/2611.11685v1#page=36"
      },
      {
        "label": "Tubbenhauer, Vaz and Wedrich (2017), §4.1",
        "url": "https://arxiv.org/abs/1504.05069v3"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/24986263/files/skein-blocks-for-terminal-top-twists-of-rational-knots-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24986263/files/skein-blocks-for-terminal-top-twists-of-rational-knots-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "sylow-generation-even-psl2-extensions",
    "title": "Sylow generation by multilinear commutator values over products of even-characteristic PSL2 terminal derived factors with abelian or odd nilpotent kernels, and Sylow 2-generation with odd kernels",
    "date": "2026-12-08",
    "published_at": "2026-12-08T19:45:12.346638Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24985425",
    "summary": "Multilinear commutator values generate Sylow subgroups over even-field PSL₂ products for abelian or odd nilpotent kernels, and Sylow 2-subgroups for odd kernels.",
    "short_description": "Multilinear commutator values generate Sylow subgroups over even-field PSL₂ products for abelian or odd nilpotent kernels, and Sylow 2-subgroups for odd kernels.",
    "theorem": "Let $N\\trianglelefteq G$ with $G$ finite, and suppose $R(G/N)$ is a direct product of groups $\\operatorname{PSL}_2(2^f)$ with $f\\ge2$. For any multilinear commutator word $w$, every Sylow $p$-subgroup $P$ of $w(G)$ is generated by $P\\cap X_w(G)$ if $N$ is abelian or odd nilpotent. For an arbitrary odd-order $N$, the conclusion holds at $p=2$.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the proof and code, independently reviewed the argument and recomputed finite cases, and prepared the publication in separate sessions on 8 December 2026. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/e14868e069e70772ccd5237cac3cf3f17d78bf8b/research/sylow-generation-even-psl2-extensions",
    "source": "literature",
    "source_url": "https://eprints.maths.manchester.ac.uk/2087/1/18tkt.pdf#page=141",
    "sourceCredit": "Pavel Shumyatsky, Kourovka Notebook, Problem 18.119 (2014)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Multilinear commutator word maps",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Shumyatsky’s Problem 18.119 for even-characteristic PSL₂ products with abelian or odd nilpotent kernels, and at prime 2 with arbitrary odd-order kernels.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The Sylow generation question for arbitrary finite groups remains open.",
    "proofSource": "PROOF.md",
    "keywords": "Sylow generation by multilinear commutator values, finite groups, verbal subgroups, Frattini lifting, PSL2 in characteristic two",
    "certificateSha256": "635548fdacb9fb5b5a97ced11a6083ea1750795ea33c2c911ea183d73dcde112",
    "references": [
      {
        "label": "Pavel Shumyatsky (2014), Kourovka Notebook, Problem 18.119, printed p. 140",
        "url": "https://eprints.maths.manchester.ac.uk/2087/1/18tkt.pdf#page=141"
      },
      {
        "label": "Acciarri, Fernández-Alcober and Shumyatsky (2012), Theorems A and 2.1",
        "url": "https://arxiv.org/pdf/1108.2284v3"
      },
      {
        "label": "Detomi, Morigi and Shumyatsky (2022), Proposition 1.3 and §3, p. 152",
        "url": "https://doi.org/10.1017/S1446788721000069"
      },
      {
        "label": "McCullough and Wanderley (2011), Theorem 2.2",
        "url": "https://www2.math.ou.edu/~dmccullough/research/pdffiles/commutators.pdf#page=3"
      },
      {
        "label": "Steinberg (1981), Theorem 1.1 and §2",
        "url": "https://doi.org/10.1016/0021-8693(81)90193-9"
      },
      {
        "label": "Heckenberger and Li (2025), Theorem 6.10(1)–(2)",
        "url": "https://arxiv.org/pdf/2511.15502v1#page=22"
      },
      {
        "label": "Avni, Gelander, Kassabov and Shalev (2013), Proposition 3.1",
        "url": "https://arxiv.org/pdf/1303.1161#page=6"
      },
      {
        "label": "Liebeck, O’Brien, Shalev and Tiep (2010), Theorem 1",
        "url": "https://ems.press/content/serial-article-files/31730#page=1"
      },
      {
        "label": "Zavarnitsine (2022), Theorem 1",
        "url": "https://arxiv.org/pdf/2209.04591v1#page=1"
      },
      {
        "label": "Nilradical (21 September 2026), proof of Proposition 3",
        "url": "https://kourovkanotebookorg.wordpress.com/wp-content/uploads/2026/09/nilradical-kourovka-21-35.pdf#page=3"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24985425/files/sylow-generation-even-psl2-extensions-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24985425/files/sylow-generation-even-psl2-extensions-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "chen-cheraghchi-folded-rs-list-recovery",
    "title": "The sharp list-recovery radius for folded Reed–Solomon codes with input three and output eight",
    "date": "2026-12-08",
    "published_at": "2026-12-08T19:44:14.039842Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24985379",
    "summary": "For 0 < R < 1/2, folded Reed–Solomon codes have sharp asymptotic radius 2/3 − 4R/3 with input lists of size at most three and output cap eight.",
    "short_description": "For 0 < R < 1/2, folded Reed–Solomon codes have sharp asymptotic radius 2/3 − 4R/3 with input lists of size at most three and output cap eight.",
    "theorem": "The Chen–Zhang conjecture asks when folded Reed–Solomon codes attain the radius predicted by the generalized Singleton bound. For input lists of size at most three and output cap eight, the sharp asymptotic radius is $2/3-4R/3$ at every rate $0<R<1/2$.\n\nFor every appropriate evaluation tuple and folding parameter $s\\ge8$, the mean relative error of nine distinct degree-$<k$ messages against any such table is at least $2/3-4(k-1)/(3n(s-7))$. Here appropriate means that the $sn$ unfolded evaluation points are distinct and the folding multiplier generates the multiplicative group. The average-radius guarantee holds at $2/3-4R/3-\\varepsilon$ for $\\varepsilon>0$ when this radius is nonnegative and $s\\ge\\max(8,7+\\lceil14/(3\\varepsilon)\\rceil)$. A grid of nine messages shows asymptotic sharpness even for ordinary list recovery. The proof also gives nonnegative weights of total dimension cost at most twelve for every nine-point configuration over any field, bounding the population of any three fibers by three plus the weighted kernel intersection dimensions. The grid attains the uniform cost twelve.",
    "claim_note": "Written proof with independent AI review and exact finite cross-checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, session variant unreported, December 2026) searched the literature, developed the proof, drafted the exposition and implemented the finite replays. A separate Codex session reviewed the exact proof and wrote an independent checker. A further Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8c476825f2e78c92e3679ad5acedb5d75f3c7b65/research/chen-cheraghchi-folded-rs-list-recovery",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2611.30030v1#page=2",
    "sourceCredit": "Yeyuan Chen and Zihan Zhang, Conjecture 3.6 (2025). Yeyuan Chen, Mahdi Cheraghchi, King-Siong Si and Zihan Zhang, Conjecture 1.1 (2026).",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication, circuits",
    "subject": "Coding theory",
    "importance_tier": "B",
    "importance_reason": "The paper proves the sharp positive-radius input-three, output-eight family of the Chen–Zhang list-recovery conjecture.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The sharp asymptotic radius is for input lists of size at most three, output cap eight, and 0 < R < 1/2. The average-radius guarantee uses positive slack. Other input and output sizes and recovery at the exact limiting radius for fixed finite folding are outside this result.",
    "proofSource": "PROOF.md",
    "keywords": "folded Reed–Solomon codes, list recovery, average-radius list recovery, folded Wronskian, subspace designs",
    "references": [
      {
        "label": "Yeyuan Chen and Zihan Zhang (2025), Theorem 3.1 and Conjecture 3.6",
        "url": "https://arxiv.org/pdf/2408.15925v3#page=19"
      },
      {
        "label": "Yeyuan Chen, Mahdi Cheraghchi, King-Siong Si and Zihan Zhang (2026), Conjecture 1.1 and Corollary 2.5",
        "url": "https://arxiv.org/pdf/2611.30030v1#page=2"
      },
      {
        "label": "Joshua Brakensiek, Yeyuan Chen, Manik Dhar and Zihan Zhang (2026), Theorems 1.6 and 4.1 and Remark 4.8",
        "url": "https://arxiv.org/pdf/2510.13775v2#page=12"
      },
      {
        "label": "Scott Schubr (20 November 2026), Theorems 1.3 and 1.5 and Lemma 2.9",
        "url": "https://doi.org/10.5281/zenodo.24406130"
      },
      {
        "label": "Scott Schubr (3 December 2026), Definition 1.3 and Theorem 1.4",
        "url": "https://doi.org/10.5281/zenodo.24785092"
      },
      {
        "label": "Lynn Harold Loomis and Hassler Whitney (1949), Theorem 2, p. 961",
        "url": "https://doi.org/10.1090/S0002-9904-1949-09320-5"
      }
    ],
    "files": [
      {
        "label": "Exact finite replay",
        "url": "https://zenodo.org/records/24985379/files/chen-cheraghchi-folded-rs-list-recovery-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24985379/files/chen-cheraghchi-folded-rs-list-recovery-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "liu-prasad-unipotent-restriction",
    "title": "The Liu–Prasad criterion for finite U(3) and SU(3) at q > 2 and for Sp(4) and GSp(4) at odd q > 3",
    "date": "2026-12-08",
    "published_at": "2026-12-08T19:28:26.138628Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24985025",
    "summary": "The Liu–Prasad criterion holds for all p-subgroups in U(3) and SU(3) at q > 2 and in Sp(4) and GSp(4) at odd q > 3.",
    "short_description": "The Liu–Prasad criterion holds for all p-subgroups in U(3) and SU(3) at q > 2 and in Sp(4) and GSp(4) at odd q > 3.",
    "theorem": "For every irreducible generic complex representation $\\pi$, every $p$-subgroup $N$ and every linear character $\\psi$, some rational adjoint twist gives $(\\pi^a)_{N,\\psi}\\ne 0$ unless a proper rational parabolic has radical with rational points $R\\le N$, $\\psi|_R=1$ and $\\pi_R=0$. This holds in $\\mathrm U_3(q)$ and $\\mathrm{SU}_3(q)$ for $q>2$, and in $\\mathrm{Sp}_4(q)$ and $\\mathrm{GSp}_4(q)$ for odd $q>3$. It fails at $q=2$ and $q=3$, respectively. Both restriction identities hold in the unitary groups for every finite-dimensional complex representation at every $q$.",
    "claim_note": "Written proofs with independent machine review and exact computational cross-checks. Human expert review and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) assisted with the mathematical analysis, implementation and exposition. A separate OpenAI Codex session independently reviewed the proofs and wrote the independent checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/9b76dacdfe12369afb9dcae050d335816881bd0f/research/liu-prasad-unipotent-restriction",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2611.39867v1#page=2",
    "sourceCredit": "Dongwen Liu and Dipendra Prasad (2026), Conjecture 1.1, p. 2, and Conjectures 10.2–10.3, p. 22",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Representation theory of finite groups",
    "importance_tier": "B",
    "importance_reason": "Proves the proper-parabolic criterion for all p-subgroups in two finite group families and both restriction identities for the dimension-three unitary groups.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The results cover the stated finite groups. The symplectic case in characteristic two, the local-field cases and the remaining reductive families are outside the scope of this paper.",
    "proofSource": "PROOF.md",
    "keywords": "twisted Jacquet modules, finite unitary groups, finite symplectic groups, Whittaker characters, Siegel radical, character restriction",
    "references": [
      {
        "label": "Dongwen Liu and Dipendra Prasad (2026), Conjecture 1.1 and Theorem 1.4, p. 2",
        "url": "https://arxiv.org/pdf/2611.39867v1#page=2"
      },
      {
        "label": "Liu and Prasad, equations (10.1) and (10.2), p. 22",
        "url": "https://arxiv.org/pdf/2611.39867v1#page=22"
      },
      {
        "label": "Jonathan Cohen (2026), Proposition 3.1 and Table 1, pp. 3–4",
        "url": "https://ems.press/content/serial-article-files/52071#page=4"
      },
      {
        "label": "S. Yu. Orevkov (2013), §4.1, pp. 242–243",
        "url": "https://www.numdam.org/item/10.5802/afst.1371.pdf#page=24"
      },
      {
        "label": "François Digne, Gustav I. Lehrer and Jean Michel (1992), Theorem 2.9, p. 162",
        "url": "https://doi.org/10.1515/crll.1992.425.155"
      },
      {
        "label": "Serge Lang (1956), Theorem 1 and corollary, p. 557",
        "url": "https://doi.org/10.2307/2372673"
      },
      {
        "label": "Ken-ichi Shinoda (1982), Table 5",
        "url": "https://doi.org/10.1080/00927878208822782"
      },
      {
        "label": "Mirko Andreas Rösner (2016), Tables A.2–A.3, pp. 112–113",
        "url": "https://d-nb.info/1180615417/34#page=120"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic checks",
        "url": "https://zenodo.org/records/24985025/files/liu-prasad-unipotent-restriction-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24985025/files/liu-prasad-unipotent-restriction-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "buczynski-hyperplane-apolar-hilbert",
    "title": "Compressed apolar algebras of general arrangements of six or more lines",
    "date": "2026-12-08",
    "published_at": "2026-12-08T18:12:03.280606Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24983429",
    "summary": "For every degree from six onward, the apolar algebra of a general line arrangement has the largest possible Hilbert function.",
    "short_description": "For every degree from six onward, the apolar algebra of a general line arrangement has the largest possible Hilbert function.",
    "theorem": "Let $F$ be the product of $d\\ge6$ general linear forms in three variables over an infinite or sufficiently large field of characteristic zero or greater than $d$. Then its apolar algebra $A_F$ satisfies $\\dim_k(A_F)_i=\\min\\{\\binom{i+2}{2},\\binom{d-i+2}{2}\\}$ for $0\\le i\\le d$. The apolar ideal first has a nonzero piece in degree $\\lfloor d/2\\rfloor+1$.",
    "claim_note": "Written algebraic proof with independent AI review and supplementary exact finite-field checks. Human specialist review and Lean kernel verification remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed and checked the argument, wrote the replay code and drafted the text. Gemini 4 Neon via Antigravity independently reviewed the proof and ran separate computations. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/64bdb7c1dbbfaf0a0d09a72f3b06feae97fea935/research/buczynski-hyperplane-apolar-hilbert",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2610.34517v1#page=20",
    "sourceCredit": "Jarosław Buczyński, Zach Teitler and Alexander Woo, Conjecture 6.1, p. 20 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Apolarity and line arrangements",
    "importance_tier": "B",
    "importance_reason": "Proves the ternary case of Buczyński, Teitler and Woo’s Conjecture 6.1 in every degree from six onward and over the fields specified there.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 6.1 in more than three variables and the separate Strong Lefschetz Conjecture 6.4 remain open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "apolar algebra, line arrangements, compressed Gorenstein algebras, catalecticants, Hankel matrices",
    "certificateSha256": "cf67c87e7f063b388496552ce2c97f6f08513648d2864ba3230faa28b026a50a",
    "references": [
      {
        "label": "Buczyński, Teitler and Woo (2026), Conjecture 6.1, p. 20",
        "url": "https://arxiv.org/pdf/2610.34517v1#page=20"
      },
      {
        "label": "Buczyński, Teitler and Woo (2026), Theorem 1.1, pp. 2–3",
        "url": "https://arxiv.org/pdf/2610.34517v1#page=2"
      },
      {
        "label": "DiPasquale, Flores and Peterson (2020), Proposition 4.10, p. 7",
        "url": "https://arxiv.org/pdf/2002.04818v1#page=7"
      },
      {
        "label": "DiPasquale, Flores and Peterson (2020), Theorem 5.1(*), p. 9",
        "url": "https://arxiv.org/pdf/2002.04818v1#page=9"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24983429/files/buczynski-hyperplane-apolar-hilbert-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24983429/files/buczynski-hyperplane-apolar-hilbert-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "bianchi-hilbert-scheme-cohomology-relations",
    "title": "The largest minimal relation norm for the Hilbert scheme of d plane points is d",
    "date": "2026-12-08",
    "published_at": "2026-12-08T18:02:37.763417Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24983197",
    "summary": "For d ≥ 2 plane points, the largest minimal relation norm in rational Hilbert scheme cohomology is d, attained twice for even d ≥ 4 and once otherwise.",
    "short_description": "For d ≥ 2 plane points, the largest minimal relation norm in rational Hilbert scheme cohomology is d, attained twice for even d ≥ 4 and once otherwise.",
    "theorem": "Let $r_{d,n}$ count the norm-$n$ minimal generating relations for the generators $\\gamma_2,\\ldots,\\gamma_{\\lfloor d/2\\rfloor+1}$ of $H^*(\\operatorname{Hilb}^d(\\mathbb C^2);\\mathbb Q)$. Norm is half the cohomological degree. For every $d\\ge2$, $r_{d,n}=0$ when $n>d$. In norm $d$, $r_{d,d}=2$ for even $d\\ge4$ and $r_{d,d}=1$ for odd $d\\ge3$ or $d=2$.",
    "claim_note": "Written proof with independent machine review and exact finite cross-checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) retrieved the literature, developed the proof, wrote the arithmetic checks and drafted the manuscript. A separate Codex session reviewed the proof and wrote the independent checker. A further Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d56e774f31c17e1d792cdd73c91b2aa8c311425a/research/bianchi-hilbert-scheme-cohomology-relations",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2201.13353v2#page=22",
    "sourceCredit": "Andrea Bianchi, Alexander Mangulad Christgau and Jonathan Sejr Pedersen, Conjecture 6.2 (2023)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Algebraic combinatorics",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Bianchi, Christgau and Pedersen’s Conjecture 6.2. The paper proves the sharp norm bound, gives the exact count at that norm and settles the slope-two offsets at or above that edge.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The paper settles the norm bound and slope-two stabilization for offsets at or above the top edge. The slope-two offsets below that edge are outside its scope. The slope-one and total-count assertions are outside this paper.",
    "proofSource": "PROOF.md",
    "keywords": "minimal relations in plane Hilbert scheme cohomology, Hilbert schemes, Farahat–Higman algebra, symmetric groups, Lagrange inversion",
    "references": [
      {
        "label": "Andrea Bianchi, Alexander Mangulad Christgau and Jonathan Sejr Pedersen (2023), §6.1, Conjecture 6.2",
        "url": "https://arxiv.org/pdf/2201.13353v2#page=22"
      },
      {
        "label": "Manfred Lehn and Christoph Sorger (2001), Theorem 1.1 and §2",
        "url": "https://arxiv.org/pdf/math/0009131v2"
      },
      {
        "label": "Ian P. Goulden and David M. Jackson (1992), Theorem 2.2",
        "url": "https://www-users.cse.umn.edu/~reiner/Classes/Math8680Fall2014Papers/GouldenJacksonOnCacti.pdf#page=3"
      },
      {
        "label": "Jean-Christophe Novelli and Jean-Yves Thibon (2022), §1 and Theorem 1.2",
        "url": "https://arxiv.org/pdf/2106.08257v2"
      },
      {
        "label": "Jean-Yves Thibon (2026), §§3.2 and 3.4",
        "url": "https://arxiv.org/pdf/2612.09716v1"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/24983197/files/bianchi-hilbert-scheme-cohomology-relations-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24983197/files/bianchi-hilbert-scheme-cohomology-relations-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "cameron-tournament-idempotent-length",
    "title": "A computer-assisted proof of the exact idempotent word diameter of the tournament πₙ",
    "date": "2026-12-08",
    "published_at": "2026-12-08T17:58:52.694420Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24983158",
    "summary": "For every n ≥ 3, the tournament πₙ has idempotent word diameter (n² + 3n − 6)/2, attained by the rank n − 1 reversal.",
    "short_description": "For every n ≥ 3, the tournament πₙ has idempotent word diameter (n² + 3n − 6)/2, attained by the rank n − 1 reversal.",
    "theorem": "For every $n\\ge3$, let $\\pi_n$ have the arcs $i\\to i+1$ and $j\\to i$ for $j\\ge i+2$ on $[n]$. Write $\\ell(\\pi_n,\\beta)$ for the shortest word of arc idempotents for $\\beta$, $\\ell(\\pi_n,r)$ for the maximum at rank $r$, and $\\ell(\\pi_n)$ for the maximum over singular maps. For $\\alpha=(n,n-1,\\ldots,2,n)$ in one-line notation, $$\\ell(\\pi_n,\\alpha)=\\ell(\\pi_n,n-1)=\\ell(\\pi_n)=\\frac{n^2+3n-6}{2}.$$",
    "claim_note": "Computer-assisted written proof with independent AI review. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the written proof, Python and C++ checks, and exposition. Gemini 4 Neon independently reviewed the argument and recomputed the finite base. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/f0a73390c71810fbbd303d47ed73e5c4c6123401/research/cameron-tournament-idempotent-length",
    "source": "literature",
    "source_url": "https://d-nb.info/1112979549/34#page=20",
    "sourceCredit": "Cameron, Castillo-Ramirez, Gadouleau and Mitchell, Conjecture 4.1 (2017)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Transformation semigroups",
    "importance_tier": "B",
    "importance_reason": "Proves the exact diameter and the proposed rank n − 1 witness for the fixed tournament in Cameron and coauthors’ Conjecture 4.1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The comparison across strong tournaments at ranks two and above remains open.",
    "proofSource": "PROOF.md",
    "keywords": "transformation semigroups, idempotent generators, strong tournaments, word diameter, pebble routing",
    "certificateSha256": "c57746da119ec1f1600f0b16aa4193fd4f227bd37d1ec358b82bd8486b3bb9da",
    "references": [
      {
        "label": "Cameron, Castillo-Ramirez, Gadouleau and Mitchell (2017), Conjecture 4.1, pp. 168–169",
        "url": "https://d-nb.info/1112979549/34#page=20"
      },
      {
        "label": "Cameron, Castillo-Ramirez, Gadouleau and Mitchell (2017), Lemma 3.9(1), Theorem 3.11 and Table 2",
        "url": "https://doi.org/10.1007/s10801-016-0703-9"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24983158/files/cameron-tournament-idempotent-length-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24983158/files/cameron-tournament-idempotent-length-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "berestycki-romik-percolation-dyadic",
    "title": "Dyadic integrality of every entry of the half-plane percolation kernel",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:11:08.052508Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.25006170",
    "summary": "The conjectured dyadic denominator bound holds for every entry of the half-plane percolation kernel and is sharp.",
    "short_description": "The conjectured dyadic denominator bound holds for every entry of the half-plane percolation kernel and is sharp.",
    "theorem": "Let $H_\\infty(a,b)$ be the limit of the kernel in Equation (4.7). For all integers $1\\le b<a$, $2^{2a+2b-2}H_\\infty(a,b)$ is an integer and is odd at $(a,b)=(20,12)$. For every integer $k\\ge1$, the probability of $k$ nested arches in the half-plane lies in $2^{-4k^2-2k}\\mathbb Z$.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) derived the proof, searched for prior work, and wrote and ran the primary replay. A separate Codex session reviewed the proof and ran independently implemented checks. Google Gemini performed a further mathematical audit. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/berestycki-romik-percolation-dyadic",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2611.26570v1#S6.Thmtheorem1",
    "sourceCredit": "Melda Akyazi-Zavadski, Nathanaël Berestycki and Sunil Chhita, Conjecture 6.1, 19 November 2026",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Enumerative combinatorics",
    "importance_tier": "A",
    "importance_reason": "Conjecture 6.1 of Akyazi-Zavadski, Berestycki and Chhita holds for every admissible integer pair, with sharpness at (20, 12).",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The theorem covers every admissible kernel index pair. The exact reduced denominator in Conjecture 1.4 and probabilities of general submatchings remain open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "critical percolation, inverse Kasteleyn matrix, Catalan numbers, dyadic rationality",
    "certificateSha256": "4a3f195150dcb318289c9ce3c2a1151e8e74aa3a02aec6f947f26af58e0925a1",
    "references": [
      {
        "label": "Melda Akyazi-Zavadski, Nathanaël Berestycki and Sunil Chhita (2026), Conjecture 6.1, p. 39",
        "url": "https://arxiv.org/html/2611.26570v1#S6.Thmtheorem1"
      },
      {
        "label": "Akyazi-Zavadski, Berestycki and Chhita (2026), Equations (5.3) and (5.28)",
        "url": "https://arxiv.org/pdf/2611.26570v1#page=38"
      },
      {
        "label": "Dan Romik (2014), Conjecture 1.3",
        "url": "https://arxiv.org/pdf/1303.6341v2#page=9"
      },
      {
        "label": "Tomás Correia, first edition (8 December 2026), Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24983068"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/25006170/files/berestycki-romik-percolation-dyadic-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006170/files/berestycki-romik-percolation-dyadic-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "garoufalidis-quantum-modular-cocycles",
    "title": "Strict opposite-place spectral bounds for one-dimensional state-integral cocycles with positive exponent",
    "date": "2026-12-08",
    "published_at": "2026-12-08T17:43:15.326106Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24982785",
    "summary": "An explicit opposite-place spectral bound gives unit moduli for the figure-eight arithmetic spectra when the hyperbolic matrix has trace at most seven.",
    "short_description": "An explicit opposite-place spectral bound gives unit moduli for the figure-eight arithmetic spectra when the hyperbolic matrix has trace at most seven.",
    "theorem": "Let $\\gamma\\in\\mathrm{SL}_2(\\mathbb Z)$ have trace greater than $2$ and expanding eigenvalue $\\varepsilon$. For integers $A,B$ with $B>0$ and $A(A-B)\\ne0$, let $r$ be the rank of the one-dimensional state integral. For each arithmetic eigenvalue $\\lambda$ at the attracting fixed point and each $\\sigma$ sending $\\varepsilon$ to $\\varepsilon^{-1}$, $|\\sigma(\\lambda)|\\le\\sqrt\\varepsilon(1-\\varepsilon^{-L})^{1/L}<\\sqrt\\varepsilon$, where $L=4^{r-1}$. For $(A,B)=(1,2)$ the conjugated characteristic polynomial is $X^2-uX+1$ with $u\\in\\mathbb R$ and $|u|\\le(N-1+\\varepsilon^{-1})/\\sqrt N$, where $N=\\operatorname{tr}\\gamma-2$. Both moduli are strictly between $\\varepsilon^{-1/2}$ and $\\varepsilon^{1/2}$, and equal one for $N\\le5$. In this family the half-integral-power law holds exactly when $|u|\\le2$.",
    "claim_note": "The written proof has received independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the proof, checked sources, wrote the replays and prepared this edition. A separate Codex session independently reviewed the proof and recomputed the finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/cbf13f5777cf7a44c69da337732b2e3bb31e323a/research/garoufalidis-quantum-modular-cocycles",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2611.12257v1#page=2",
    "sourceCredit": "Stavros Garoufalidis, Danylo Radchenko and Campbell Wheeler, Conjecture 1.1, p. 2 (2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "Quantum modularity and real quadratic fields",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Conjecture 1.1. The positive-exponent radius is strictly below the upper bound in equation (8), and the figure-eight trace gives unit moduli up to matrix trace seven.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general unit-modulus question and the figure-eight trace inequality beyond the proved cutoff remain open.",
    "proofSource": "PROOF.md",
    "keywords": "state-integral arithmetic spectra, quantum modular cocycles, finite quantum dilogarithms, Stark reciprocity, figure-eight knot",
    "certificateSha256": "7482a7686f27df6f935540a9a1eb7c660c0a8a501e38d85bc3cefa3e54bebc60",
    "references": [
      {
        "label": "Stavros Garoufalidis, Danylo Radchenko and Campbell Wheeler, Real quadratic fields and finite quantum dilogarithms II (2026), Conjecture 1.1, Theorem 1.2, equations (7)–(8) and Example 1.3",
        "url": "https://arxiv.org/pdf/2611.12257v1#page=3"
      },
      {
        "label": "Danylo Radchenko and Campbell Wheeler, Real quadratic fields and finite quantum dilogarithms I (2026), §2.2, Propositions 1–2 and Theorem 2",
        "url": "https://arxiv.org/pdf/2609.21892v2#page=3"
      },
      {
        "label": "Danylo Radchenko and Campbell Wheeler, Stark units for real quadratic fields and reciprocity laws (2026), Definition 1 and Proposition 7",
        "url": "https://www.danrad.net/papers/stark-reciprocity.pdf#page=17"
      },
      {
        "label": "Stavros Garoufalidis and Don Zagier, Knots and Their Related q-Series (2023), §4.1 and equations (4.2), (4.4) and (5.2)",
        "url": "https://doi.org/10.3842/SIGMA.2023.082"
      },
      {
        "label": "Stavros Garoufalidis and Campbell Wheeler, Modular q-holonomic modules (2022), Lemma 5.4 and §5.5",
        "url": "https://arxiv.org/pdf/2203.17029v1"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24982785/files/garoufalidis-quantum-modular-cocycles-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24982785/files/garoufalidis-quantum-modular-cocycles-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "bandlow-schilling-promotion-uniqueness",
    "title": "No promotion in type-A crystal products of rank at least two when the two-row gap exceeds the total single-row width",
    "date": "2026-12-08",
    "published_at": "2026-12-08T17:39:15.649462Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24982651",
    "summary": "A two-row factor rules out promotion in every rank at least two when its row-length gap exceeds the total width of the single-row factors.",
    "short_description": "A two-row factor rules out promotion in every rank at least two when its row-length gap exceeds the total width of the single-row factors.",
    "theorem": "For every rank $n\\ge2$, integers $a>b\\ge1$, and $k\\ge0$ single-row factors of positive widths $s_i$ with $\\sum_{i=1}^{k}s_i<a-b$, the type-$A_n$ tensor product $B(a,b)\\otimes B(s_1)\\otimes\\cdots\\otimes B(s_k)$ admits no promotion in any order of the factors.",
    "claim_note": "Written proofs with finite replay and independent AI review. Lean formalization and human specialist review are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) found the proofs, wrote the exposition and implemented the replay. Gemini 4 Neon independently audited the proofs and checked finite examples with a separate implementation. OpenAI Codex prepared and verified this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/aa657fe05840bcf610b78737b52a66902a73e3c5/research/bandlow-schilling-promotion-uniqueness",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/s10801-009-0182-3",
    "sourceCredit": "Jason Bandlow, Anne Schilling and Nicolas M. Thiéry, Conjecture 1.4, final sentence (2010)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "17 Nonassociative rings and algebras",
    "subject": "Crystal promotion",
    "importance_tier": "B",
    "importance_reason": "Proves the nonexistence implication of Bandlow, Schilling and Thiéry’s Conjecture 1.4 for one nonrectangular two-row factor whose row-length gap exceeds the total width of the single-row factors, in every rank at least two.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general nonexistence and uniqueness assertions in the final sentence of Conjecture 1.4 remain open.",
    "proofSource": "PROOF.md",
    "keywords": "crystal promotion, type A crystals, semistandard Young tableaux, tensor products, alphabet reduction",
    "certificateSha256": "22ed82325e736ae4f80c4f8af2d46251f9ffa6af051eb694c660eb980a139a48",
    "references": [
      {
        "label": "Bandlow, Schilling and Thiéry, Definition 1.1, Conjecture 1.4, §2.1 and Proposition 3.2",
        "url": "https://arxiv.org/abs/0806.3131v2"
      },
      {
        "label": "Henriques and Kamnitzer, §2.2, Theorem 2",
        "url": "https://arxiv.org/abs/math/0406478v3"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24982651/files/bandlow-schilling-promotion-uniqueness-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24982651/files/bandlow-schilling-promotion-uniqueness-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "hayes-random-embeddings-lf2",
    "title": "The free-tree spectral interval and single-outlier threshold for signed permutations of Haar generators",
    "date": "2026-12-08",
    "published_at": "2026-12-08T17:34:40.266524Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24982548",
    "summary": "Pairing Haar generators with a signed permutation of the same tuple gives the free-tree spectral interval, with one outlier above an explicit threshold.",
    "short_description": "Pairing Haar generators with a signed permutation of the same tuple gives the free-tree spectral interval, with one outlier above an explicit threshold.",
    "theorem": "At every finite free rank $r \\ge 2$, let $\\sigma$ be a nonidentity signed permutation of the $2r$ generator letters and let $A_N$ sum $X \\mapsto U(s)XU(\\sigma(s))^*$ over them, using the same Haar tuple on both sides. Write $q = 2r-1$ and let $f$ count fixed letters including inverses. Almost surely the spectrum converges to $I = [-2\\sqrt q,2\\sqrt q]$ if $f-1 \\le \\sqrt q$. If $f-1 > \\sqrt q$, the largest eigenvalue tends to $f-1+q/(f-1)$ and the spectrum after deleting that eigenvalue tends to $I$. The full limit equals the standard-representation spectrum. The finite-word exclusion bound holds for every scalar polynomial in $A_N$, and the associated two-unitary quadratic tests have limiting trace supremum zero.",
    "claim_note": "Written analytic proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed and wrote the proof, checked the literature and coded the finite checks. An independent Codex session reviewed the proof and recomputed the rooted-graph checks with separate code. Codex prepared this edition and replayed the checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/ac3482f1e2f0c80f410e9a21e06d7aa9b705599e/research/hayes-random-embeddings-lf2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2606.02985v1#page=2",
    "sourceCredit": "Ben Hayes, David Jekel and Srivatsav Kunnawalkam Elayavalli, Conjectures 1.1 and 1.2 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "46 Functional analysis",
    "subject": "Operator algebras and random matrices",
    "importance_tier": "B",
    "importance_reason": "The finite-word exclusion bound establishes the signed-permutation adjacency polynomial case of Hayes, Jekel and Kunnawalkam Elayavalli’s Conjecture 1.1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The estimates cover scalar polynomials in signed-permutation adjacency sums and the specified two-unitary trace tests. Both full conjectures and the unpenalized one-unitary swap optimum remain open.",
    "proofSource": "PROOF.md",
    "certificateSha256": "bd432838492ee6fa4af7260cadfd79e11f759fcd50b1c90101efc18c332b3a26",
    "keywords": "signed permutations of Haar generators, Haar random unitaries, spectral outliers, random Akemann–Ostrand estimate, free group factors, Schreier graphs",
    "references": [
      {
        "label": "Ben Hayes, David Jekel and Srivatsav Kunnawalkam Elayavalli (2026), Conjectures 1.1 and 1.2 and Theorem 2.2(i)",
        "url": "https://arxiv.org/pdf/2606.02985v1#page=2"
      },
      {
        "label": "Charles Bordenave and Benoît Collins (2024), §9.3, Theorem 9.2",
        "url": "https://arxiv.org/pdf/2304.05714v2#page=63"
      },
      {
        "label": "Charles Bordenave and Benoît Collins (2024), Corollary 3",
        "url": "https://arxiv.org/pdf/2012.08759v2"
      },
      {
        "label": "Chi-Fang Chen, Jorge Garza-Vargas, Joel A. Tropp and Ramon van Handel (2026), Lemmas 4.1–4.3",
        "url": "https://arxiv.org/pdf/2405.16026v3#page=15"
      },
      {
        "label": "Michael Magee and Doron Puder (2019), Corollary 1.13 and §2.1",
        "url": "https://arxiv.org/pdf/1802.04862v2#page=11"
      },
      {
        "label": "Harry Kesten (1959), Theorem 3 and the preceding spectral calculation",
        "url": "https://doi.org/10.1090/S0002-9947-1959-0109367-6"
      }
    ],
    "files": [
      {
        "label": "Exact-arithmetic replay code",
        "url": "https://zenodo.org/records/24982548/files/hayes-random-embeddings-lf2-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24982548/files/hayes-random-embeddings-lf2-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kanakubo-crystal-monomial-polyhedral",
    "title": "Langlands-dual monomial inequalities define Kashiwara embedding images in symmetrizable type for every adapted sequence",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:19:35.709451Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.25006372",
    "summary": "Langlands-dual fundamental monomial inequalities describe the Kashiwara embedding image in every symmetrizable type for every adapted sequence.",
    "short_description": "Langlands-dual fundamental monomial inequalities describe the Kashiwara embedding image in every symmetrizable type for every adapted sequence.",
    "theorem": "For every symmetrizable Kac–Moody algebra $\\mathfrak g$ and every adapted sequence $\\iota$, the image of the Kashiwara embedding $\\Psi_\\iota$ of $B(\\infty)$ is the set of all finitely supported integer vectors $a$ satisfying $\\varphi(a)\\ge 0$ for every $\\varphi$ in $\\bigcup_{s\\ge1,\\,k\\in I}\\operatorname{Trop}(\\mathcal M_{s,k,\\iota})$, where $\\mathcal M_{s,k,\\iota}$ is the fundamental monomial component of $\\mathfrak g^L$ with highest monomial $Y_{s,k}$.",
    "claim_note": "Written proof with independent AI mathematical review, exact computational cross-checks, and a bundled zero-sorry Lean 4 formalization against Mathlib (standard axioms only). Human specialist review is pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the proof, searched the literature, wrote the bounded checks and prepared the paper. A separate Codex session and a Gemini session independently reviewed the argument and ran separately written stress tests.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/kanakubo-crystal-monomial-polyhedral",
    "source": "literature",
    "source_url": "https://doi.org/10.5802/alco.518",
    "sourceCredit": "Yuki Kanakubo, Conjecture 4.1, p. 1217 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "17 Nonassociative rings and algebras",
    "subject": "Crystal bases",
    "importance_tier": "A",
    "importance_reason": "Proves the full equality in Kanakubo’s Conjecture 4.1.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "",
    "proofSource": "PROOF.md",
    "keywords": "Kashiwara embedding, crystal bases, monomial crystals, polyhedral realization, Langlands duality",
    "certificateSha256": "e8f16d4b62b77724bbf7429ac47dff2738421763d87e2b83da62e32ea9da8b0f",
    "references": [
      {
        "label": "Yuki Kanakubo (2026), Conjecture 4.1, p. 1217, and Theorems 4.2–4.3",
        "url": "https://doi.org/10.5802/alco.518"
      },
      {
        "label": "Yuki Kanakubo (2020), RIMS talk, slides 50–51",
        "url": "https://www.kurims.kyoto-u.ac.jp/~tshun/combrep2020/2020.10.RIMS-1.pdf#page=72"
      },
      {
        "label": "Toshiki Nakashima and Andrei Zelevinsky (1997), Theorem 3.1",
        "url": "https://doi.org/10.1006/aima.1997.1670"
      },
      {
        "label": "Yuki Kanakubo and Toshiki Nakashima (2020), Definition 2.8 and Corollary 3.9",
        "url": "https://doi.org/10.1080/00927872.2020.1770274"
      },
      {
        "label": "Bernhard Keller and Sarah Scherotzke (2014), §2.1",
        "url": "https://doi.org/10.1515/crelle-2013-0124"
      },
      {
        "label": "Joel Kamnitzer, Peter Tingley, Ben Webster, Alex Weekes and Oded Yacobi (2019), Lemma 7.9",
        "url": "https://doi.org/10.4171/JCA/32"
      },
      {
        "label": "Joel Gibson (2020), doctoral thesis, Theorem 8.5.15",
        "url": "https://www.maths.usyd.edu.au/u/joelg/joel-gibson-thesis.pdf#page=83"
      },
      {
        "label": "Ben Salisbury and Travis Scrimshaw (2018), Lemma 4.1 and Theorem 4.3",
        "url": "https://doi.org/10.3842/SIGMA.2018.103"
      },
      {
        "label": "Tomás Correia (2026), first edition, Theorem 1 and Corollary 2",
        "url": "https://doi.org/10.5281/zenodo.24981059"
      }
    ],
    "files": [
      {
        "label": "Verification replay",
        "url": "https://zenodo.org/records/25006372/files/kanakubo-crystal-monomial-polyhedral-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006372/files/kanakubo-crystal-monomial-polyhedral-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "belonogov-semiproportional-characters",
    "title": "Brauer decomposition congruences and block obstructions for semiproportional irreducible characters",
    "date": "2026-12-08",
    "published_at": "2026-12-08T16:17:07.313576Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24980711",
    "summary": "Semiproportional irreducible characters have equal degrees when each prime p ≡ 1 mod 4 in the group order has cyclic Sylow p-subgroups or a normal p-complement.",
    "short_description": "Semiproportional irreducible characters have equal degrees when each prime p ≡ 1 mod 4 in the group order has cyclic Sylow p-subgroups or a normal p-complement.",
    "theorem": "For semiproportional characters $\\varphi,\\psi\\in\\operatorname{Irr}(G)$, write their degrees as $tr,ts$ with $\\gcd(r,s)=1$, and put $\\Delta=r^2+s^2$. If $p^a\\mid\\Delta$ with $a\\ge1$, they share a $p$-block and $s d_{\\varphi\\tau}\\equiv r d_{\\psi\\tau}\\pmod{p^a}$ for every $\\tau\\in\\operatorname{IBr}_p(G)$. For every odd $p\\mid\\Delta$ the block has noncyclic defect groups. If $r\\ne s$, the block is nonnilpotent and $G$ has no normal $p$-complement at every $p\\mid\\Delta$. Thus all semiproportional irreducible characters of $G$ have equal degrees if, for every prime $p\\equiv1\\pmod4$ dividing $|G|$, a Sylow $p$-subgroup is cyclic or $G$ has a normal $p$-complement.",
    "claim_note": "Written proof with independent AI review. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the written proof and the GAP and Python checks. Gemini 4 Neon independently reviewed the argument and ran separate exact checks. OpenAI Codex prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/596c38ff3cc17f121fe343f05a27f0eb34863000/research/belonogov-semiproportional-characters",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=127",
    "sourceCredit": "V. A. Belonogov, The Kourovka Notebook, Problem 18.20 (2014)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Ordinary and modular character theory",
    "importance_tier": "B",
    "importance_reason": "The decomposition-row congruence proves local block obstructions and gives a cyclic Sylow or normal complement family for Belonogov’s conjecture.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The equal-degree conjecture for arbitrary finite groups remains open.",
    "proofSource": "PROOF.md",
    "keywords": "semiproportional characters, Brauer characters, decomposition numbers, defect groups, finite groups",
    "certificateSha256": "00c88d7877b88763686ae067c57745c92131c6913f294b9e3d5cdbd41b6706dd",
    "references": [
      {
        "label": "V. A. Belonogov, Kourovka Notebook, Problem 18.20 (2014), 21st issue, p. 127",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=127"
      },
      {
        "label": "V. A. Belonogov (2005), Proposition 1.1, Lemma 2.1, Theorems 2.1 and 5.1",
        "url": "https://doi.org/10.1007/s11202-005-0023-0"
      },
      {
        "label": "V. A. Belonogov (2004), Theorem 1",
        "url": "https://doi.org/10.1023/B:SIMJ.0000042471.30865.d2"
      },
      {
        "label": "V. A. Belonogov (2013), introduction and main theorem",
        "url": "https://doi.org/10.1134/S0081543813090022"
      },
      {
        "label": "Everett C. Dade (1966), Theorem 1, Part 2, p. 22",
        "url": "https://doi.org/10.2307/1970529"
      },
      {
        "label": "Michel Broué and Lluis Puig (1980), Theorem 1.2(2), example (1.ex.2), and proof on p. 125",
        "url": "https://doi.org/10.1007/BF01392547"
      },
      {
        "label": "I. Martin Isaacs, Definition 15.17 and Theorems 15.18 and 15.29",
        "url": "https://doi.org/10.1090/chel/359"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24980711/files/belonogov-semiproportional-characters-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24980711/files/belonogov-semiproportional-characters-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "huneke-polini-ulrich-licci-betti",
    "title": "Six-generator bounds for families of Artinian licci ideals of regularity three in three variables",
    "date": "2026-12-08",
    "published_at": "2026-12-08T16:16:40.096173Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24980653",
    "summary": "Several families of Artinian licci ideals in three variables with quotient regularity three have at most six minimal generators.",
    "short_description": "Several families of Artinian licci ideals in three variables with quotient regularity three have at most six minimal generators.",
    "theorem": "Let $S=k[x,y,z]$ over any field, and let $I$ be a homogeneous $(x,y,z)$-primary ideal that is licci in $S_{(x,y,z)}$. Suppose $\\operatorname{reg}(S/I)=3$. Then $\\mu(I)\\le T_3(S/I)=6$ in each of the following cases.\n\n1. $I$ contains a linear form or $\\dim_k I_2\\ge2$.\n2. $I_2$ is spanned by a quadric defining a geometrically smooth plane conic.\n3. $\\dim_k I_2=1$ and $\\dim_k(S/I)_3\\in\\{1,2,5,6,7\\}$.\n4. $\\dim_k I_2=1$ and over an algebraic closure the projective base locus of $I_3$ is empty or contains a finite subscheme of length $\\dim_k(S/I)_3-1$, with $2\\le\\dim_k(S/I)_3\\le4$.",
    "claim_note": "Written proof with independent AI mathematical review and exact finite arithmetic replay. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) developed the written proof and arithmetic replay. A separate Codex session independently reviewed the proof and wrote the independent checks. A further Codex session prepared the paper and website. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a059c7971c4e881afbfd64da2ee1b30eeb68f884/research/huneke-polini-ulrich-licci-betti",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2608.06019v1#page=2",
    "sourceCredit": "Craig Huneke, Claudia Polini and Bernd Ulrich, Conjecture 1.2, p. 2, August 2026",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Complete-intersection linkage",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Conjecture 1.2 of Huneke, Polini and Ulrich. The six-generator bound covers the stated regularity-three families in three variables.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The full generator conjecture remains open. For a unique geometrically singular quadric, the theorem leaves the cases b equal to 3 or 4 with a nonempty cubic base locus of length at most b minus 2.",
    "proofSource": "PROOF.md",
    "keywords": "licci ideals, complete-intersection linkage, Artinian ideals, Castelnuovo-Mumford regularity, Hilbert schemes",
    "certificateSha256": "7328987c89dd468e5f53a7718344091a3f9fd323c038cf33148b31dabeb23a0e",
    "references": [
      {
        "label": "Craig Huneke, Claudia Polini and Bernd Ulrich (2026), Conjecture 1.2, p. 2",
        "url": "https://arxiv.org/pdf/2608.06019v1#page=2"
      },
      {
        "label": "Craig Huneke, Claudia Polini and Bernd Ulrich (2026), Theorems 2.3 and 3.1 and the discussion preceding (2)",
        "url": "https://arxiv.org/pdf/2606.11467v1#page=4"
      },
      {
        "label": "Ragnar-Olaf Buchweitz (1981), (6.2.7) and (6.2.11)(2), printed pp. 201 and 207–208",
        "url": "https://utoronto.scholaris.ca/server/api/core/bitstreams/4d9da545-0d37-419f-81a2-06d7078482cd/content#page=205"
      },
      {
        "label": "Craig Huneke, Srikanth B. Iyengar and Roger Wiegand (2018), Remark 6.2 and Proposition 6.6",
        "url": "https://arxiv.org/pdf/1804.00939v1#page=13"
      },
      {
        "label": "Ritvik Ramkumar and Alessio Sammartano (2022), Lemma 2.2, pp. 6–7",
        "url": "https://arxiv.org/pdf/1910.07662v3#page=6"
      },
      {
        "label": "Gerd Gotzmann (1978), persistence theorem, p. 61",
        "url": "https://doi.org/10.1007/BF01214566"
      },
      {
        "label": "Craig Huneke and Bernd Ulrich (2007), Theorem 2.6",
        "url": "https://doi.org/10.1112/blms/bdl008"
      },
      {
        "label": "Paolo Mantero, Matthew Mastroeni and Jason McCullough (2026), Theorem C and Proposition 7.8",
        "url": "https://arxiv.org/pdf/2611.01224v1#page=34"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24980653/files/huneke-polini-ulrich-licci-betti-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24980653/files/huneke-polini-ulrich-licci-betti-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "lewis-hughes-fpf-p-group",
    "title": "Exponent p for finite algebra groups with proper Hughes subgroup under fixed-point-free prime-order actions when q does not divide p−1 or the action is algebra-induced",
    "date": "2026-12-08",
    "published_at": "2026-12-08T16:11:49.460764Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24980617",
    "summary": "With proper Hughes subgroup, a finite algebra group has exponent p under a fixed-point-free action of prime order q if q does not divide p−1 or is algebra-induced.",
    "short_description": "With proper Hughes subgroup, a finite algebra group has exponent p under a fixed-point-free action of prime order q if q does not divide p−1 or is algebra-induced.",
    "theorem": "Let $A$ be a finite-dimensional nilpotent associative algebra over $\\mathbb F_p$ and $G=1+A$. For odd $p$, $H_p(G)$ is trivial, has index $p$, or equals $G$, and the nontrivial index-$p$ case occurs for every odd $p$. Over a larger finite field of characteristic $p$, a proper Hughes subgroup is trivial. If $H_p(G)<G$ and $G$ admits a fixed-point-free automorphism of exact prime order $q$, then $G$ has exponent $p$ when $q\\nmid(p-1)$ or the automorphism is induced by $A$. For $p=2$ this holds for all $q$.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the proofs, searched the literature and wrote the example checker. OpenAI Codex independently reviewed the proofs in a fresh session and wrote a separate checker. OpenAI Codex prepared this edition and replayed the finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1a05fdf38c083d635f43a70c2cbdc449de41e500/research/lewis-hughes-fpf-p-group",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=164",
    "sourceCredit": "Mark L. Lewis, Kourovka Notebook, Problem 20.48 (2022), p. 164 of the 21st issue",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "importance_tier": "B",
    "importance_reason": "A sharp Hughes index bound yields the exponent conclusion in Lewis’s Problem 20.48 for finite algebra groups in the stated action range.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The exponent theorem covers arbitrary group automorphisms when q does not divide p−1 and algebra-induced actions for the other prime orders. It includes the known characteristic-two case. The general group question, including general groups at p=5 and q=11, remains open in this work.",
    "proofSource": "PROOF.md",
    "keywords": "Hughes subgroups of finite algebra groups, finite p-groups, fixed-point-free automorphisms, finite-field polynomial support, group exponent",
    "references": [
      {
        "label": "Mark L. Lewis, Kourovka Notebook, Problem 20.48, printed p. 164",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=164"
      },
      {
        "label": "Mark L. Lewis and Mario Sracic (2019), §4, Question and prior cases",
        "url": "https://arxiv.org/pdf/1809.07564v2#page=4"
      },
      {
        "label": "Daniel R. Hughes (1956), Lemma 4",
        "url": "https://doi.org/10.2307/2372676"
      },
      {
        "label": "I. Martin Isaacs (1995), §1",
        "url": "https://doi.org/10.1006/jabr.1995.1325"
      },
      {
        "label": "Noga Alon and Zoltán Füredi (1993), Theorem 5",
        "url": "https://kam.mff.cuni.cz/~ksemweb/clanky/AlonFuredi-covering_the_cube.pdf#page=4"
      },
      {
        "label": "George M. Bergman and I. Martin Isaacs (1973), Lemma 1.1",
        "url": "https://doi.org/10.1112/plms/s3-27.1.69"
      },
      {
        "label": "George Havas and Michael Vaughan-Lee (2009), §§1–6",
        "url": "https://doi.org/10.1016/j.jalgebra.2009.04.011"
      },
      {
        "label": "Evgenii I. Khukhro (2012), Theorem 2 and §4",
        "url": "https://doi.org/10.1007/s10469-012-9189-2"
      }
    ],
    "files": [
      {
        "label": "Example verification and replay code",
        "url": "https://zenodo.org/records/24980617/files/lewis-hughes-fpf-p-group-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24980617/files/lewis-hughes-fpf-p-group-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "cummings-graph-toric-gvd",
    "title": "Square-free lexicographic initial ideals and geometric vertex decomposability for odd cycles attached at an edge or a triangle in an augmented bipartite core",
    "date": "2026-12-08",
    "published_at": "2026-12-08T15:48:02.851556Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24979871",
    "summary": "Odd cycles attached at adjacent vertices or at a triangle formed by adding one edge to a bipartite core give geometrically vertex decomposable toric ideals.",
    "short_description": "Odd cycles attached at adjacent vertices or at a triangle formed by adding one edge to a bipartite core give geometrically vertex decomposable toric ideals.",
    "theorem": "Over an algebraically closed field of characteristic zero, let $H$ be a connected finite simple bipartite graph with distinct vertices $u,v$. Let $B$ be $H$ or $H$ with the edge $uv$ added if absent. Attach a nonempty family of odd cycles at each of $u$ and $v$, meeting $B$ only at the root and otherwise vertex-disjoint. The toric ideal has a square-free lexicographic initial ideal exactly when $uv$ is an edge of $B$. In the adjacent case it is geometrically vertex decomposable and glicci. If $u,v$ lie in the same part of $H$ with a common neighbor $w$, then starting from $H+uv$ gives the same positive conclusions with any number of odd cycles attached at each of $u,v,w$.",
    "claim_note": "Written proof with independent AI review and targeted exact Python checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) derived the proof, wrote the primary checker and drafted the mathematical exposition. Gemini 4 Neon via Antigravity independently reviewed the proof, replayed the checks and implemented separate exact checks. A separate Codex session prepared the paper and accompanying website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2cc8e6ec514b0806564f45c029c9b8f242fba4a5/research/cummings-graph-toric-gvd",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2207.06391v4#page=29",
    "sourceCredit": "Mike Cummings, Sergio Da Silva, Jenna Rajchgot and Adam Van Tuyl, Conjecture 6.1 (1.4), Algebraic Combinatorics (2023)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory and combinatorial commutative algebra",
    "importance_tier": "B",
    "importance_reason": "The two theorems prove cases of Conjecture 6.1 for arbitrary connected bipartite cores with adjacent attachments and for a three-root triangle extension.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 6.1 remains open for general finite simple graphs.",
    "proofSource": "PROOF.md",
    "keywords": "graph toric ideals, geometric vertex decomposition, Gröbner bases, bipartite graphs, odd cycles, Gorenstein liaison",
    "certificateSha256": "02cd79acc07d35cf1b9db2ae897004e50b9cc18d11bc2f0cebb3bff8af80efd6",
    "references": [
      {
        "label": "Cummings, Da Silva, Rajchgot and Van Tuyl (2023), Conjecture 6.1",
        "url": "https://arxiv.org/pdf/2207.06391v4#page=29"
      },
      {
        "label": "Cummings, Da Silva, Rajchgot and Van Tuyl (2023), Theorem 5.8",
        "url": "https://arxiv.org/pdf/2207.06391v4#page=25"
      },
      {
        "label": "Bhaskara, Van Tuyl and Zotine (2026), Theorem 1.1",
        "url": "https://arxiv.org/pdf/2504.13087v1#page=2"
      },
      {
        "label": "Wang and Lu (2025), §§3.2–3.3 in arXiv v1",
        "url": "https://arxiv.org/pdf/2309.07587v1#page=10"
      },
      {
        "label": "Ohsugi and Hibi (1998), Corollary 2.3",
        "url": "https://doi.org/10.1006/jabr.1998.7476"
      },
      {
        "label": "Klein and Rajchgot (2021), Lemma 2.8 and Proposition 2.10",
        "url": "https://doi.org/10.1017/fms.2021.53"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24979871/files/cummings-graph-toric-gvd-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24979871/files/cummings-graph-toric-gvd-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "mozgovoy-refined-b-conjecture",
    "title": "Two-parameter Jack positivity for singleton-marked marginals and the profile (n−1,1)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T15:30:51.923831Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24979412",
    "summary": "Singleton-marked Jack length sums and binary cup products with the profile (n−1,1) have nonnegative coefficients in both parameters.",
    "short_description": "Singleton-marked Jack length sums and binary cup products with the profile (n−1,1) have nonnegative coefficients in both parameters.",
    "theorem": "For every $n\\ge1$, $\\lambda,\\mu\\vdash n$ and $1\\le L\\le n$, the sum $\\frac1n\\sum_{\\rho\\vdash n,\\ \\ell(\\rho)=L}m_1(\\rho)h_{\\lambda\\mu\\rho}(b,e)$ belongs to $\\mathbb N[b,e]$, where $m_1(\\rho)$ counts the parts of size one. Thus $h_{\\lambda\\mu,(n-1,1)}/n\\in\\mathbb N[b,e]$ for $n\\ge3$. For $n\\ge2$, $c^\\nu_{\\lambda\\mu}\\in\\mathbb N[b,e]$ if any of the three profiles is $(n-1,1)$.",
    "claim_note": "Written proof with independent AI review and exact Python cross-checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, session-reported model family, 8 December 2026) derived the proof, implemented the primary check and drafted the mathematical exposition. A separate Codex session reviewed the proof and implemented independent checks. A further Codex session prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1120c00991d3216d52fa64a5c5ed56a9d1c7f7ba/research/mozgovoy-refined-b-conjecture",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2612.06115v1#page=2",
    "sourceCredit": "Sergey Mozgovoy, Conjectures 1 and 2, p. 2 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Jack symmetric functions and equivariant Hilbert schemes",
    "importance_tier": "B",
    "importance_reason": "The theorem proves independent two-parameter positivity for all singleton-marked connected length marginals and for the associated fixed-profile cup products.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Mozgovoy's unrestricted refined b-conjecture and cup-product positivity conjecture remain open.",
    "proofSource": "PROOF.md",
    "keywords": "Jack symmetric functions, refined b-conjecture, Hilbert schemes, connected correlators, cup-product positivity, catalytic recursion",
    "certificateSha256": "6c4a963c212c30cd406937442596327993e16f694823ef337bcf9a881153324d",
    "references": [
      {
        "label": "Sergey Mozgovoy (2026), Conjectures 1 and 2, p. 2",
        "url": "https://arxiv.org/pdf/2612.06115v1#page=2"
      },
      {
        "label": "Ian P. Goulden and David M. Jackson (1996), Conjecture 6.2",
        "url": "https://uwaterloo.ca/math/sites/default/files/uploads/documents/gjtams1996.pdf#page=19"
      },
      {
        "label": "Guillaume Chapuy and Maciej Dołęga (2022), equation (53) and Theorem 5.10",
        "url": "https://arxiv.org/html/2004.07824v4#S5.SS3"
      },
      {
        "label": "Jean-Yves Thibon (2026), §3.1, equation (13)",
        "url": "https://arxiv.org/html/2611.26439v2#S3.SS1"
      },
      {
        "label": "Houcine Ben Dali (2025), Theorem 1.5 and Lemma 7.1",
        "url": "https://arxiv.org/html/2402.14668v2"
      },
      {
        "label": "Maxim Nazarov and Evgeny Sklyanin (2013), Theorem 2",
        "url": "https://arxiv.org/pdf/1309.6464v2#page=8"
      },
      {
        "label": "Grigori Olshanski (2009), Proposition 4.2",
        "url": "https://arxiv.org/pdf/0902.3395v3#page=21"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24979412/files/mozgovoy-refined-b-conjecture-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24979412/files/mozgovoy-refined-b-conjecture-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "grunbaum-yaakobi-regular-coverage-stage-2",
    "title": "Slowest 2-regular graphs by edge-sampling cover-time tails and a complete-graph mean bound for sparse regular graphs",
    "date": "2026-12-08",
    "published_at": "2026-12-08T15:13:31.903771+00:00",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24979063",
    "summary": "Triangles with at most one 4- or 5-cycle give the slowest 2-regular cover, and the complete graph bounds the mean for every 2-regular graph.",
    "short_description": "Triangles with at most one 4- or 5-cycle give the slowest 2-regular cover, and the complete graph bounds the mean for every 2-regular graph.",
    "theorem": "Draw edges of a finite simple graph $G$ independently, uniformly and with replacement. Let $T_G$ count draws until every vertex has appeared.\n\n**Theorem 1.** At each order $n\\ge3$, the unique slowest 2-regular graph up to isomorphism consists of triangles and, if $n\\equiv1$ or $2\\pmod3$, one cycle of length $4$ or $5$, respectively. Call it $J_n$. For every 2-regular $G$ of order $n$ and integer $k\\ge0$,\n\n$$\\Pr(T_G>k)\\le\\Pr(T_{J_n}>k).$$\n\nIf $G\\not\\cong J_n$, the inequality is strict at every $k\\ge n-3$.\n\n**Theorem 2.** For every 2-regular $G$ of order $n\\ge3$, $\\mathbb E T_G\\le\\mathbb E T_{K_n}$, with equality only at $n=3$. More generally, for a $d$-regular $G$ of order $n\\ge3$ and degree $d\\ge1$, the comparison is strict whenever\n\n$$\\left(\\frac{n+1}{2}\\right)^{1/d}\\ge 1+\\frac32 H_n,\\qquad H_n=\\sum_{j=1}^n\\frac1j.$$\n\nThis criterion applies uniformly for all sufficiently large $n$ when $d$ is fixed, and when $1\\le d\\le (1-\\epsilon)\\log n/\\log\\log n$ for any fixed $0<\\epsilon<1$.",
    "claim_note": "Written proofs and exact finite arithmetic received independent machine review. Human expert and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 model family) assisted with the literature search, proofs, arithmetic, drafting and independent review in December 2026.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/grunbaum-yaakobi-regular-coverage-stage-2",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2510.25305v1",
    "sourceCredit": "Yitzchak Grunbaum and Eitan Yaakobi, §VII-B, Conjecture 2 (2025)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Probabilistic combinatorics",
    "importance_tier": "C",
    "importance_reason": "The mean comparison is proved for simple 2-regular graphs and simple regular graphs satisfying the degree criterion. Barak-Pelleg and Berend refuted the general hypergraph conjecture using three-element packages.",
    "scope": "special_case",
    "status_before": "conjecture",
    "markdownOnly": true,
    "remainsOpen": "The unrestricted mean comparison for simple regular graphs remains open.",
    "proofSource": "NOTE.md",
    "compendiumCitation": "@incollection{grunbaum-yaakobi-regular-coverage-stage-2,\n  author = {Correia, Tomás},\n  title = {Slowest 2-regular graphs by edge-sampling cover-time tails and a complete-graph mean bound for sparse regular graphs},\n  booktitle = {Computational Mathematics Notes and Partial Results — 2026-12},\n  year = {2026},\n  url = {https://www.tomdco.com/research/grunbaum-yaakobi-regular-coverage-stage-2},\n  doi = {10.5281/zenodo.24979063}\n}\n",
    "files": [
      {
        "label": "Exact gap table",
        "url": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/grunbaum-yaakobi-regular-coverage-stage-2/data/stage2-batch-gaps.tsv"
      },
      {
        "label": "Replay",
        "url": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/grunbaum-yaakobi-regular-coverage-stage-2/REPLAY.md"
      }
    ],
    "references": [
      {
        "label": "Grunbaum and Yaakobi (2025), §VII-B, Conjecture 2",
        "url": "https://arxiv.org/html/2510.25305v1"
      },
      {
        "label": "Barak-Pelleg and Berend (2026), Theorem 2.1 and Table 1",
        "url": "https://arxiv.org/html/2606.28216v1"
      },
      {
        "label": "Tauraso (2008), proof of Theorem 2.2 and §4",
        "url": "https://cs.uwaterloo.ca/journals/JIS/VOL11/Tauraso/tauraso18.pdf"
      },
      {
        "label": "Cutler and Radcliffe (2011), Lemma 4.11, Table 1 and Theorem 4.14",
        "url": "https://doi.org/10.37236/656"
      },
      {
        "label": "Evidence Press (2026), Proposition 6.1",
        "url": "https://github.com/ipitchford/coupon-collection-extremal-laws/blob/v0.1.0-candidate/manuscript.tex"
      }
    ]
  },
  {
    "slug": "eisenbud-codimension-two-golod",
    "title": "Golodness is determined by the closed fiber between the square and cube of a height-two coordinate prime",
    "date": "2026-12-08",
    "published_at": "2026-12-08T14:38:16.456838Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24977475",
    "summary": "Golodness is determined by the closed fiber for ideals between the square and cube of a coordinate prime in two variables.",
    "short_description": "Golodness is determined by the closed fiber for ideals between the square and cube of a coordinate prime in two variables.",
    "theorem": "Let $A$ be regular local, let $S=A[x,y]_{(\\mathfrak m_A,x,y)}$ or $A[[x,y]]$, and write $\\mathfrak p=(x,y)S$. If $\\mathfrak p^3\\subseteq I\\subseteq\\mathfrak p^2$, then $S/I$ is Golod exactly when its closed fiber over $A$ is Golod. For $\\mathfrak p$-primary $I$, the quotient is Golod exactly when $I$ is not a complete intersection. The homogeneous consequence covers coordinate-primary ideals with generic Hilbert function $(1,2)$ or $(1,2,1)$.\n\nIn a standard graded polynomial ring over a field, set $\\ell=ax+by$. The quotient by $\\mathfrak p^j+\\mathfrak p\\ell+(a\\ell+yq,b\\ell-xq)$ is Golod at the homogeneous maximal ideal for the following two families. In each, $\\operatorname{ht}(x,y,a,b)=4$.\n\n1. $j=3$, $q=cx+dy$ with $a,b,c,d$ linear, and $\\operatorname{ht}(x,y,a,b,c,d)\\ge5$.\n2. $j=4$, $q=cx^2+dxy+ey^2$ with $a,b$ homogeneous of common positive degree $t$ and $c,d,e$ homogeneous of degree $2t-2$, and $\\operatorname{ht}(x,y,a,b,c,d,e)\\ge5$. Zero coefficients are allowed subject to the height conditions.",
    "claim_note": "Written proof with independent AI mathematical review and exact finite computations. Human specialist review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) developed the proof and replay, and drafted the paper. A separate Codex session independently reviewed the proofs and implemented a separate finite check. A further Codex session prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2e405de0cc7293f26b725566d83c85f3b4935a7d/research/eisenbud-codimension-two-golod",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2611.20186v1",
    "sourceCredit": "David Eisenbud, Conjecture 0.3, November 2026",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "13 Commutative algebra",
    "subject": "Golod rings",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Eisenbud’s codimension-two conjecture. The closed-fiber criterion proves the coordinate-primary dichotomy in every projective dimension.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The unrestricted codimension-two conjecture, including general projective dimension four, remains open in the literature checked.",
    "proofSource": "PROOF.md",
    "keywords": "Golod rings, primary ideals, Koszul homology, Massey operations, closed fibers",
    "certificateSha256": "9c0de2abc8b640c41d00be269f0d9ad55101ec5139dadb346f454329960e23e0",
    "references": [
      {
        "label": "David Eisenbud (2026), Theorem 0.1 and Conjecture 0.3",
        "url": "https://arxiv.org/html/2611.20186v1"
      },
      {
        "label": "Paolo Mantero and Jason McCullough (2018), Lemma 4.5",
        "url": "https://faculty.sites.iastate.edu/jmccullo/files/inline-files/primaryIdeals.pdf#page=16"
      },
      {
        "label": "Paolo Mantero and Jason McCullough (2018), Lemma 4.14",
        "url": "https://faculty.sites.iastate.edu/jmccullo/files/inline-files/primaryIdeals.pdf#page=21"
      },
      {
        "label": "Craig Huneke, Paolo Mantero, Jason McCullough and Alexandra Seceleanu (2016), Proposition 2.7, Section 3.4 and Proposition 4.1",
        "url": "https://arxiv.org/html/1301.4147v2"
      },
      {
        "label": "Luchezar L. Avramov (1998), Theorem 5.2.2 and Proposition 5.2.4",
        "url": "https://doi.org/10.1007/978-3-0346-0329-4_1"
      },
      {
        "label": "Keller VandeBogert (2022), Theorem 2.9 and Propositions 2.10 and 2.11",
        "url": "https://arxiv.org/html/2202.04260v1#S2"
      },
      {
        "label": "Benjamin Briggs, Trung Chau and Alessandro De Stefani (2026), Theorem B and Corollary 3.8",
        "url": "https://arxiv.org/html/2605.19973v1"
      },
      {
        "label": "Jürgen Herzog, Vic Reiner and Volkmar Welker (1999), Theorem 4, linear-resolution case",
        "url": "https://doi.org/10.1307/mmj/1030132406"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24977475/files/eisenbud-codimension-two-golod-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24977475/files/eisenbud-codimension-two-golod-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "chen-larson-strata-tautological-relations",
    "title": "A degree-one tautological vanishing criterion for genus-two strata with simple zeros and prescribed poles",
    "date": "2026-12-08",
    "published_at": "2026-12-08T13:38:37.263838Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24975915",
    "summary": "An exact pole-order criterion gives two infinite families of genus-two counterexamples to Chen and Larson’s tautological vanishing conjecture.",
    "short_description": "An exact pole-order criterion gives two infinite families of genus-two counterexamples to Chen and Larson’s tautological vanishing conjecture.",
    "theorem": "Let $\\ell\\ge2$, and let $r_1,\\ldots,r_k$ be positive pole orders with $k\\ge1$ and $r_i\\ne\\ell$. The genus-two stratum with these poles and $2\\ell+\\sum_i r_i$ simple zeros is nonempty. Its rational Chow tautological class $\\eta$ survives exactly when $\\sum_i r_i(r_i+1)/(\\ell-r_i)=2(2\\ell+1)$. At equality its rational cohomology class also survives. The simple-pole family and a second family at order two refute Conjecture 1.4.",
    "claim_note": "Written proof with independent AI review and exact rational arithmetic cross-checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) found the candidate signatures, developed the proof and replay, and drafted the text. A separate Codex session reviewed the proof, derived the discriminant row independently and implemented rational checks. A further Codex session prepared the preprint and website summary.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/606cd9fd2c257b015ad5258efc2921c6dd94ea43/research/chen-larson-strata-tautological-relations",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2603.23850v1#S1",
    "sourceCredit": "Dawei Chen and Hannah Larson, Conjecture 1.4 and Equation (1.3), 25 March 2026",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Strata of differentials",
    "importance_tier": "B",
    "importance_reason": "The exact genus-two pole-order criterion gives two infinite families that refute Chen and Larson’s Conjecture 1.4. The first example follows from a published divisor formula.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The criterion covers the stated genus-two simple-zero meromorphic strata. Other signatures and higher-genus relations require separate analysis.",
    "proofSource": "PROOF.md",
    "keywords": "strata of differentials, genus two, tautological rings, Chow groups, discriminants",
    "certificateSha256": "818eabfb39a79bb36384c5a682d97e2f04711532c58e439d698f3c6bb0e9bd93",
    "references": [
      {
        "label": "Dawei Chen and Hannah Larson (2026), Equation (1.3) and Conjecture 1.4",
        "url": "https://arxiv.org/html/2603.23850v1#S1"
      },
      {
        "label": "Dawei Chen and Hannah Larson (2026), Equations (3.3)–(3.5)",
        "url": "https://arxiv.org/html/2603.23850v1#S3"
      },
      {
        "label": "Dawei Chen and Hannah Larson (2026), Equation (5.2) and Remark 5.3",
        "url": "https://arxiv.org/html/2603.23850v1#S5"
      },
      {
        "label": "Dmitry Korotkin and Peter Zograf (2022), Theorem 1.2 and Corollary 1.4",
        "url": "https://arxiv.org/pdf/2108.01419v3#page=2"
      },
      {
        "label": "Eleny-Nicoleta Ionel (2005), Proposition 1.7, Equation (1.12)",
        "url": "https://arxiv.org/abs/math/0312100v1"
      },
      {
        "label": "Dawei Chen (2019), Theorem 1.1 and Proposition 2.1(i)",
        "url": "https://arxiv.org/abs/1708.00519v1"
      },
      {
        "label": "Dawei Chen (2024), Proposition 2.1 and Section 4.3",
        "url": "https://doi.org/10.1017/S0305004123000567"
      },
      {
        "label": "Johannes Schmitt (2026), Corollary 1.4 and Section 9.1",
        "url": "https://hexagonmath.org/pdf/2609.00001v1"
      },
      {
        "label": "The Stacks Project Authors, Lemma 42.44.1",
        "url": "https://stacks.math.columbia.edu/tag/0FA9"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24975915/files/chen-larson-strata-tautological-relations-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24975915/files/chen-larson-strata-tautological-relations-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "cassaigne-smooth-words-bispecial",
    "title": "An upper factor-complexity exponent within 0.00000002 of log(3)/log(3/2) for smooth binary words",
    "date": "2026-12-08",
    "published_at": "2026-12-08T12:48:04.835816Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24974212",
    "summary": "The number of smooth binary words of length n is O(n^(ρ + 0.00000002)), where ρ = log(3)/log(3/2).",
    "short_description": "The number of smooth binary words of length n is O(n^(ρ + 0.00000002)), where ρ = log(3)/log(3/2).",
    "theorem": "Let $p(n)$ count all finite smooth words of length $n$ over $\\{1,2\\}$. Put $\\rho=\\log 3/\\log(3/2)$, $\\alpha=1/18750$ and $\\lambda=(3/2)(1-\\alpha^2)/\\sqrt{1+\\alpha^2}$. Then $p(n)=O(n^\\beta)$ with $\\beta=1+\\log 2/\\log\\lambda$ and $0<\\beta-\\rho<2\\cdot10^{-8}$. If the frequency of $2$ in sufficiently long smooth words $u$ differs from $1/2$ by $O((\\log |u|)^{-1/2-\\eta})$ uniformly for some $\\eta>0$, then $p(n)=\\Theta(n^\\rho)$.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed and drafted the argument and wrote the finite controls. A separate Codex session audited the proof and wrote the independent checks. A further Codex session prepared the paper and release and replayed both checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/6d175d999e477baaf21c114d67a3ae1e243ac710/research/cassaigne-smooth-words-bispecial",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2603.10733v6#page=6",
    "sourceCredit": "F. Michel Dekking (1981), as stated for binary alphabets by Julien Cassaigne and Raphaël Henry, Conjecture 1.19 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics on words",
    "importance_tier": "B",
    "importance_reason": "The unconditional upper exponent for the full smooth language over {1,2} improves Corollary 1.38 of Cassaigne and Henry. A weaker uniform letter-frequency hypothesis suffices for the conjectured order.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The unconditional exact order for the full finite smooth language, the all-height separation of strong bispecial lengths and equality with the language of the single Kolakoski fixed point remain open.",
    "proofSource": "PROOF.md",
    "keywords": "factor complexity of finite smooth binary words, Kolakoski sequence, bispecial words, combinatorics on words, letter frequencies",
    "certificateSha256": "225f12452e23c2eda7243630014c6b784808601c0e7d070b75d05ec9a674c988",
    "references": [
      {
        "label": "F. Michel Dekking (1981), On the structure of self-generating sequences, exposé 31, pp. 1–6",
        "url": "https://www.jstor.org/stable/44166389"
      },
      {
        "label": "Julien Cassaigne and Raphaël Henry (2026), Conjecture 1.19, Theorems 1.31 and 1.35, Corollary 1.38, Proposition 3.12 and §5.1",
        "url": "https://arxiv.org/pdf/2603.10733v6#page=6"
      },
      {
        "label": "William D. Weakley (1989), On the number of C∞-words of each length, Corollary 9",
        "url": "https://doi.org/10.1016/0097-3165(89)90076-9"
      },
      {
        "label": "Yun Bao Huang and William D. Weakley (2010), A note on the complexity of C∞-words, Theorem 3",
        "url": "https://doi.org/10.1016/j.tcs.2010.06.024"
      },
      {
        "label": "Johan Nilsson (2014), Letter Frequencies in the Kolakoski Sequence, §§3.2–3.3 and Table II",
        "url": "https://doi.org/10.12693/APhysPolA.126.549"
      },
      {
        "label": "Michael Rao (2012), Trucs et bidules sur la séquence de Kolakoski, §1.1, depth-33 row",
        "url": "https://www.arthy.org/kola/kola.php#x1-30001.1"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24974212/files/cassaigne-smooth-words-bispecial-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24974212/files/cassaigne-smooth-words-bispecial-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "odorney-incidence-even-carry-prim",
    "title": "Short Jordan blocks determine the primitive cohomology character of the incidence correspondence",
    "date": "2026-12-08",
    "published_at": "2026-12-08T12:16:09.848657Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24973410",
    "summary": "Short Jordan blocks give the primitive character in every bidegree and show exactly which degree differences can occur.",
    "short_description": "Short Jordan blocks give the primitive character in every bidegree and show exactly which degree differences can occur.",
    "theorem": "For $n\\ge3$, $d\\ge0$ and $e\\ge1$ in characteristic $p$, the coefficient of weight $u$ with $|u|=d+e-1$ in the primitive character is the number of blocks of length $e-d$ of multiplication by $T_1+\\cdots+T_n$ on $k[T_1,\\ldots,T_n]/(T_i^{u_i+1})$ when $1\\le e-d<p$, and zero otherwise. Every difference in the strip occurs. The diagonal gives the dual even-carry character in rank three and the Frobenius-substituted Nim character on the odd diagonal in characteristic two, with zero on the even diagonal.",
    "claim_note": "Written proofs with independent AI review and exact Python cross-checks. Human specialist review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the proof, code and draft. A separate Codex session reviewed the proofs and implemented independent finite checks. A further Codex session prepared the preprint and website summary. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d6b628374dc7df5f84c4169aa2a8983ab0504017/research/odorney-incidence-even-carry-prim",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2404.04166v3#page=10",
    "sourceCredit": "Evan M. O’Dorney, Conjectures 4.1–4.2, p. 10 (online 2025, journal issue 2026)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Positive-characteristic cohomology",
    "importance_tier": "B",
    "importance_reason": "The sharp support formula resolves O’Dorney’s Conjecture 4.1. It proves the diagonal vanishing in characteristic two and supplies counterexamples in every odd characteristic.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The general minimal-Schur tile decomposition in Conjecture 4.6 remains open.",
    "proofSource": "PROOF.md",
    "keywords": "incidence correspondence, primitive cohomology, Jordan blocks, positive characteristic, even-carry polynomials, Nim polynomials",
    "references": [
      {
        "label": "Evan M. O’Dorney (2026), Conjectures 4.1 and 4.2",
        "url": "https://arxiv.org/pdf/2404.04166v3#page=10"
      },
      {
        "label": "Evan M. O’Dorney (2026), Conjecture 4.6",
        "url": "https://arxiv.org/pdf/2404.04166v3#page=11"
      },
      {
        "label": "Kyomuhangi, Marangone, Raicu, and Reed (2026), Proposition 3.3",
        "url": "https://arxiv.org/pdf/2609.01371v1#page=12"
      },
      {
        "label": "Kyomuhangi, Marangone, Raicu, and Reed (2026), Corollary 3.5",
        "url": "https://arxiv.org/pdf/2609.01371v1#page=13"
      },
      {
        "label": "Kyomuhangi, Marangone, Raicu, and Reed (2026), Theorem 4.2",
        "url": "https://arxiv.org/pdf/2609.01371v1#page=14"
      },
      {
        "label": "Kyomuhangi, Marangone, Raicu, and Reed (2026), Theorem 5.8",
        "url": "https://arxiv.org/pdf/2609.01371v1#page=22"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24973410/files/odorney-incidence-even-carry-prim-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24973410/files/odorney-incidence-even-carry-prim-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "friz-marcinkiewicz-expected-signatures",
    "title": "Terminating expected-signature cumulants have PBW degree at most two",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:26:48.544728Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.25006449",
    "summary": "Every terminating expected-signature cumulant is a sum of Lie polynomials and products of two Lie polynomials.",
    "short_description": "Every terminating expected-signature cumulant is a sum of Lie polynomials and products of two Lie polynomials.",
    "theorem": "Let $V$ be a finite-dimensional real vector space and let $X$ be a coefficientwise integrable random grouplike element of $T((V))$. If the full cumulant $A=\\log_\\otimes\\mathbb E[X]$ lies in $T(V)$, then $A\\in L(V)+L(V)L(V)$. Here $L(V)$ is the free Lie algebra on $V$, and $L(V)L(V)$ is the linear span of products of two Lie polynomials. If $A$ has tensor degree $D\\ge3$, the symmetrized PBW decomposition of $A_D$ contains no factor from $L_1=V$.",
    "claim_note": "Machine-reviewed only. The written proof received independent AI mathematical review. Finite computations check supporting identities and controls. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, session model designation, 8 December 2026) developed the proof, literature checks, finite controls and exposition. Separate Codex sessions conducted independent mathematical reviews and wrote independent checks. The release preparation checked scope and precedence, typeset the proof and replayed the finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/bda5792a411d14bcbaa6c11c61bdd4cac20ae929/research/friz-marcinkiewicz-expected-signatures/v2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2612.06570v1#page=2",
    "sourceCredit": "Ilya Chevyrev, Peter K. Friz and Matteo Ravot Licheri, Conjecture 1 (2026), p. 2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "60 Probability",
    "subject": "Rough paths and stochastic analysis",
    "importance_tier": "A",
    "importance_reason": "This proves the conclusion of Conjecture 1 of Chevyrev, Friz and Ravot Licheri for every finite-dimensional real generator space with a terminating full cumulant of arbitrary tensor degree.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "",
    "proofSource": "PROOF.md",
    "keywords": "expected signatures, signature cumulants, rough paths, Marcinkiewicz theorem, free Lie algebras, Poincaré–Birkhoff–Witt theorem, grouplike tensor series",
    "references": [
      {
        "label": "Chevyrev, Friz and Ravot Licheri (2026), Conjecture 1, p. 2",
        "url": "https://arxiv.org/pdf/2612.06570v1#page=2"
      },
      {
        "label": "Chevyrev, Friz and Ravot Licheri (2026), Lemma 4.2, (4.4)",
        "url": "https://arxiv.org/pdf/2612.06570v1#page=26"
      },
      {
        "label": "Marcinkiewicz (1939), Théorème 2",
        "url": "https://doi.org/10.1007/BF01210677"
      },
      {
        "label": "Correia (2026), first edition, Theorem 1 and §§3–4",
        "url": "https://doi.org/10.5281/zenodo.24972507"
      },
      {
        "label": "Ni and Xu (2015), Proposition 2.1",
        "url": "https://discovery.ucl.ac.uk/id/eprint/1516164/7/Ni_concentration_and_exact_convergence_rates.pdf#page=4"
      }
    ],
    "files": [
      {
        "label": "Exact computation and replay",
        "url": "https://zenodo.org/records/25006449/files/friz-marcinkiewicz-expected-signatures-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/25006449/files/friz-marcinkiewicz-expected-signatures-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kohn-polynomial-composition-independence",
    "title": "Outer degree eight suffices for linear independence of three polynomial compositions at every fixed input-degree cap (computer-assisted)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T17:27:56.986539Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24982371",
    "summary": "Outer degree eight suffices at every fixed input-degree cap to make three compositions with distinct nonconstant polynomial inputs linearly independent.",
    "short_description": "Outer degree eight suffices at every fixed input-degree cap to make three compositions with distinct nonconstant polynomial inputs linearly independent.",
    "theorem": "For each $r\\ge8$ and every fixed integer $M\\ge1$, there is a nonempty Zariski open defined over $\\mathbb Q$ of degree-$r$ outer polynomials $\\sigma$. Over every extension $L/K$ of characteristic-zero fields, each $\\sigma$ in its $K$-points makes $\\sigma(p_1),\\sigma(p_2),\\sigma(p_3)$ linearly independent over $L$ for every triple of pairwise distinct nonconstant multivariate polynomial inputs over $L$ of total degree at most $M$. The open meets $\\sigma(0)=0$ and may depend on $M$. Over $\\mathbb C$, very general outers work at all input degrees, also within $\\sigma(0)=0$.\n\nSix is the sharp eventual generic threshold for triples of inputs of total degree at most three and, without a cap, for triples with $1,p_1,p_2,p_3$ linearly dependent. The upper opens also meet $\\sigma(0)=0$. The affine lower examples in degrees four and five are over algebraically closed characteristic-zero fields. For origin-passing affine inputs and outers, the sharp threshold is three.\n\nFor every $r\\ge24$, the rational Morse polynomial $(z-1)^r-r^{-r}(z-r)^r$ vanishes at zero and separates all distinct nonconstant polynomial triples in characteristic zero at arbitrary input degrees. For $r\\ge25$, its projective separated surface is Kobayashi hyperbolic exactly when the three weights, their pair sums and their total sum are all nonzero.",
    "claim_note": "The written proofs and exact arithmetic checks received independent AI review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified) developed the first edition and planar proof, proved the degree-eight extension, tightened the proofs, and prepared the replay and edition. Google Gemini (reported as Gemini 4 Neon) independently reviewed the first edition and developed the cubic, degree-nine and explicit-witness arguments underlying the new proofs. A separate AI review checked the consolidated proofs and independently recomputed key exact certificates. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/83fef5d1ed443e271b688fe66d5a61966b7bb7bb/research/kohn-polynomial-composition-independence/v2",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2608.27113v1#S1",
    "sourceCredit": "Kathlén Kohn, Giovanni Luca Marchetti, Alex Massarenti and Massimiliano Mella, Conjecture 1.2 (27 August 2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "14 Algebraic geometry",
    "subject": "Polynomial composition",
    "importance_tier": "B",
    "importance_reason": "For each fixed input-degree cap, this lowers the sufficient outer degree for triples from 13 to eight on the polynomial domain of Chang and Hendi, Theorem 1.1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "A single Zariski open that separates all triples at arbitrary input degrees remains open in Conjecture 1.2.",
    "proofSource": "PROOF.md",
    "keywords": "polynomial composition, linear independence, Zariski open, critical values, Morse polynomials, Kobayashi hyperbolicity",
    "references": [
      {
        "label": "Kathlén Kohn, Giovanni Luca Marchetti, Alex Massarenti and Massimiliano Mella (2026), Conjecture 1.2, §2.1, Proposition 2.1 and Theorem 2.5",
        "url": "https://arxiv.org/abs/2608.27113v1"
      },
      {
        "label": "Xiaotian Chang and Yacoub Hendi (2026), Theorem 1.1",
        "url": "https://arxiv.org/html/2610.20825v1#S1"
      },
      {
        "label": "The Stacks Project, Morphisms of Schemes, Theorem 29.23.3 (Chevalley's theorem)",
        "url": "https://stacks.math.columbia.edu/tag/054K"
      },
      {
        "label": "The Stacks Project, Riemann–Hurwitz, Section 53.12",
        "url": "https://stacks.math.columbia.edu/tag/0C1B"
      },
      {
        "label": "Newman and Slater, Section 3",
        "url": "https://doi.org/10.1016/0022-314X(79)90027-1"
      },
      {
        "label": "Shiffman and Zaidenberg, proof of Theorem 1",
        "url": "https://arxiv.org/pdf/math/0101126v1#page=3"
      },
      {
        "label": "Correia, first edition, Theorems 1 and 2 (8 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24971872"
      }
    ],
    "files": [
      {
        "label": "Exact certificate replay",
        "url": "https://zenodo.org/records/24982371/files/kohn-polynomial-composition-independence-v2-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24982371/files/kohn-polynomial-composition-independence-v2-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "andrews-omega-mock-theta-periodicity",
    "title": "No eventual periodicity modulo any odd prime for the coefficients of Ramanujan’s qω(q)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T10:33:49.645843Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24970912",
    "summary": "The coefficients of Ramanujan’s mock theta series qω(q) never become periodic modulo any odd prime.",
    "short_description": "The coefficients of Ramanujan’s mock theta series qω(q) never become periodic modulo any odd prime.",
    "theorem": "Let $W(q)=q\\omega(q)=\\sum_{n\\ge0}q^{2n(n+1)+1}/(q;q^2)_{n+1}^{\\,2}$. For every odd prime $p$, the coefficients of $W(q)$ are not eventually periodic modulo $p$. Equivalently, the image of $W(q)$ in $\\mathbb F_p[[q]]$ is not in $\\mathbb F_p(q)$.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) developed the proof, code and draft and prepared this edition. A separate Codex session in the same model family independently reviewed the argument and recomputed the finite checks. The exact serving variants were unavailable. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/dd66888eb33d2db4a2273ae1e47a59d96c424cfc/research/andrews-omega-mock-theta-periodicity",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2612.08279v1#page=12",
    "sourceCredit": "George E. Andrews and Mohamed El Bachraoui, Conjecture 1, §6, p. 12 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "Partitions and q-series",
    "importance_tier": "B",
    "importance_reason": "Conjecture 1 of Andrews and El Bachraoui follows by reducing to an odd-index divisor sum covered by Yazdani’s criterion.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "Andrews and El Bachraoui proved the modulo-2 case in Corollary 3.",
    "proofSource": "PROOF.md",
    "keywords": "Ramanujan mock theta omega, mock theta functions, eventual periodicity, Euler products, divisor sums",
    "certificateSha256": "cc0e16cf19301b567fdda88f7b3a1c387124bc9ddc8a681286172af70340a64a",
    "references": [
      {
        "label": "George E. Andrews and Mohamed El Bachraoui, Periodicity of two-color partitions and their limits (2026), Conjecture 1, §6, p. 12",
        "url": "https://arxiv.org/pdf/2612.08279v1#page=12"
      },
      {
        "label": "G. N. Watson, The Final Problem: An Account of the Mock Theta Functions (1936), pp. 65–66 and 75",
        "url": "https://doi.org/10.1112/jlms/s1-11.1.55"
      },
      {
        "label": "Junjie Sun and Olivia X. M. Yao, Proof of a conjecture of Banerjee, Bringmann and Bachraoui on infinite families of congruences (2026), equations (2.4) and (2.7), p. 3",
        "url": "https://arxiv.org/pdf/2604.05403v1#page=3"
      },
      {
        "label": "Soroosh Yazdani, Multiplicative functions and k-automatic sequences (2001), Theorem 2, pp. 652–653",
        "url": "https://www.numdam.org/item/JTNB_2001__13_2_651_0.pdf#page=3"
      },
      {
        "label": "NIST Digital Library of Mathematical Functions, bilateral Jacobi triple product, equation 17.8.1",
        "url": "https://dlmf.nist.gov/17.8#E1"
      },
      {
        "label": "NIST Digital Library of Mathematical Functions, theta product, equation 20.5.4",
        "url": "https://dlmf.nist.gov/20.5#E4"
      },
      {
        "label": "Dandan Chen and Liuquan Wang, Representations of mock theta functions (2020), Theorem 5.1, equation (5.12), p. 34 of preprint",
        "url": "https://arxiv.org/pdf/1811.07686v3#page=34"
      },
      {
        "label": "NIST Digital Library of Mathematical Functions, Euler’s pentagonal number theorem, equation 27.14.4",
        "url": "https://dlmf.nist.gov/27.14#E4"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24970912/files/andrews-omega-mock-theta-periodicity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24970912/files/andrews-omega-mock-theta-periodicity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "nasybullov-quandle-orbit-series-tree",
    "title": "Orbit series tree recognition through order 15 in the trivializing quandle class: a computer-assisted proof",
    "date": "2026-12-08",
    "published_at": "2026-12-08T10:20:19.070332Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24970558",
    "summary": "Through order 15, orbit series trees identify exactly the trivial and two-orbit cyclic quandles in the trivializing class.",
    "short_description": "Through order 15, orbit series trees identify exactly the trivial and two-orbit cyclic quandles in the trivializing class.",
    "theorem": "A finite quandle $Q\\in t\\mathcal{OS}$ of order at most 15 is determined up to isomorphism by its orbit series tree within $t\\mathcal{OS}$ if and only if $Q\\cong T_n$ or $Q\\cong T_{m,n}$.\n\nFor $r,m,s\\ge 2$ with $m\\mid r$ and $m\\mid s$, a tree with one root branch consisting of $r$ stars of size $m$, a separate star of size $s$, and any additional list of stars or singleton children has at least two nonisomorphic finite realizations in $t\\mathcal{OS}$.",
    "claim_note": "Computer-assisted proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, serving variant unspecified, 8 December 2026) developed the mathematical reductions, code, checks and exposition. Gemini 4 Neon independently reviewed the proofs and reproduced the finite checks. OpenAI Codex prepared the release and replayed the certificate. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8b18cacf1d77684f9a3198ec77fd0f4c2298ea2e/research/nasybullov-quandle-orbit-series-tree",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2612.03141v1",
    "sourceCredit": "Baojun Li, Timur Nasybullov and Xueqi Yan, Conjecture 1 (2026), pp. 2 and 19",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Quandles",
    "importance_tier": "B",
    "importance_reason": "Conjecture 1 of Li, Nasybullov and Yan holds through order 15, extending their verified bound of 8. The paper also constructs pairs throughout an infinite height-three family.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The recognition conjecture in unrestricted order remains open.",
    "proofSource": "PROOF.md",
    "keywords": "orbit series trees, quandles, recognition, finite algebra, nilpotent groups",
    "certificateSha256": "2a99a56eca49bb9fafb87038a499888ad00eb50e8528004e4af7c778588097f6",
    "references": [
      {
        "label": "Baojun Li, Timur Nasybullov and Xueqi Yan (2026), Conjecture 1, Proposition 3, Theorems 1 and 4, and Section 6",
        "url": "https://arxiv.org/abs/2612.03141v1"
      },
      {
        "label": "Marco Bonatto, Alissa S. Crans, Timur Nasybullov and Glen T. Whitney (2021), Section 5",
        "url": "https://doi.org/10.1016/j.jalgebra.2020.09.026"
      },
      {
        "label": "Petr Vojtěchovský and Seung Yeop Yang (2019), Section 1.4 and Table 2",
        "url": "https://doi.org/10.1090/mcom/3409"
      },
      {
        "label": "Alexander Stephen Donahue (2026), Proposition 4.2 and Open Problem 4.3",
        "url": "https://raw.githubusercontent.com/0thernes/0thernes-research-archive/4e9b70b9af13d60c9f281c3d3c33bf11e5984203/papers/0TH-2026-032_quandle-orbit-conduit-frontier/Donahue_2026_Quandle_Orbit_Conduit_Frontier.pdf#page=6"
      }
    ],
    "files": [
      {
        "label": "Finite certificate and replay",
        "url": "https://zenodo.org/records/24970558/files/nasybullov-quandle-orbit-series-tree-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24970558/files/nasybullov-quandle-orbit-series-tree-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "hohlweg-pons-coxeter-bipartition",
    "title": "Right-descent additivity for fully commutative elements, rank-three affine types and H4, and rational affine bipartition series (partly computer-assisted)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T09:22:40.453982Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24969422",
    "summary": "Right-descent counts add for fully commutative elements, rank-three affine types and H4, and both affine partition series are rational.",
    "short_description": "Right-descent counts add for fully commutative elements, rank-three affine types and H4, and both affine partition series are rational.",
    "theorem": "For every inversion partition of a fully commutative element $w$, $D_R(w)$ is the disjoint union of the right descent sets of its parts. These parts group the irreducible standard parabolic factors on the support, with an optional identity. This covers all right-angled systems. Right-descent cardinalities add across every bipartition in $\\widetilde A_2$, $\\widetilde B_2$, $\\widetilde G_2$ and $H_4$. The length series $\\mathrm{Bip}(q)$ and $\\mathrm{PIrr}(q)$ are rational in every affine Weyl system. In $\\widetilde A_2$, $\\mathrm{Bip}(q)=3q^3+6q^5/(1-q^2)$.",
    "claim_note": "Written proofs and exact computer verification with independent AI review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, December 2026) produced the arguments, code, tests and original exposition and prepared the preprint and website summary. Gemini 4 Neon independently reviewed the proofs and reproduced the finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d1ce413c7c9884e3d87d363f8d6066f3a4e87d54/research/hohlweg-pons-coxeter-bipartition",
    "source": "literature",
    "source_url": "https://alco.centre-mersenne.org/item/10.5802/alco.501.pdf#page=3",
    "sourceCredit": "Christophe Hohlweg and Viviane Pons, Conjecture 1.2 (2026), p. 1038",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Algebraic combinatorics",
    "importance_tier": "B",
    "importance_reason": "This proves Hohlweg and Pons’s Conjecture 1.2 for fully commutative elements, the three rank-three affine types and H4. It also proves rationality of both length series in every affine Weyl system.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conjecture 1.2 remains open for arbitrary Coxeter systems.",
    "proofSource": "PROOF.md",
    "keywords": "Coxeter bipartitions, Coxeter groups, weak order, fully commutative elements, affine Weyl groups, right descents, rational generating functions, Presburger arithmetic",
    "references": [
      {
        "label": "Christophe Hohlweg and Viviane Pons (2026), Conjecture 1.2, Propositions 2.1 and 2.4, Lemma 2.8, Table 1 and Remark 5.1(2)",
        "url": "https://alco.centre-mersenne.org/item/10.5802/alco.501.pdf#page=3"
      },
      {
        "label": "Nicolas Ressayre and Luca Francone (2025), Theorem 1 and Corollary 4 in version 3",
        "url": "https://arxiv.org/abs/2312.02574v3"
      },
      {
        "label": "John R. Stembridge (1996), Proposition 2.2 and Theorem 3.2",
        "url": "https://doi.org/10.1023/A:1022452717148"
      },
      {
        "label": "Nathan Chapelier-Laget (2025), §2",
        "url": "https://doi.org/10.1112/blms.70007"
      },
      {
        "label": "Kevin Woods (2015), Theorem 1.10",
        "url": "https://doi.org/10.1017/jsl.2015.4"
      }
    ],
    "files": [
      {
        "label": "Exact computation and replay",
        "url": "https://zenodo.org/records/24969422/files/hohlweg-pons-coxeter-bipartition-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24969422/files/hohlweg-pons-coxeter-bipartition-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kuehnel-spreer-hopf-cyclic-polytope",
    "title": "A computer-assisted Hopf triangulation of the 9-sphere on the boundary of 5C(1,2,4,8,16;63)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T09:13:50.722408Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24969119",
    "summary": "The boundary of the 63-vertex five-cyclic polytope realizes all 31 strata of the standard Hopf decomposition of the 9-sphere.",
    "short_description": "The boundary of the 63-vertex five-cyclic polytope realizes all 31 strata of the standard Hopf decomposition of the 9-sphere.",
    "theorem": "Let $\\zeta=e^{2\\pi i/63}$ and let $P$ be the convex hull of $(\\zeta^t,\\zeta^{2t},\\zeta^{4t},\\zeta^{8t},\\zeta^{16t})$ for $0\\leq t<63$. There are five subcomplexes $K_i$ of $\\partial P$ and one PL homeomorphism from $S^9$ to $\\partial P$ taking every standard labeled Hopf intersection $A_J$ onto $\\bigcap_{i\\in J}K_i$. The common intersection is the canonical 63-vertex torus with difference cycle $1,2,4,8,16,32$.",
    "claim_note": "The finite certificates pass exact computation. The written proof has independent machine review. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the mathematical reductions, code, certificate searches and exposition. Gemini 4 Neon independently reviewed the argument, replayed the full certificate and spot-checked finite claims with separate code. A further Codex session prepared the paper and ran the publication replay. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/662e84346395310af6534800014ae583d46c0455/research/kuehnel-spreer-hopf-cyclic-polytope",
    "source": "literature",
    "source_url": "https://link.springer.com/article/10.1007/s00454-026-00854-6#Sec2",
    "sourceCredit": "Wolfgang Kühnel and Jonathan Spreer, Conjecture 2.8 (2026)",
    "result_type": "construction",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Piecewise-linear topology",
    "importance_tier": "B",
    "importance_reason": "Extends Kühnel and Spreer’s verified range from k≤4 to k≤5 by realizing all 31 Hopf intersections on the fixed 63-vertex polytope.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem gives the k=5 case of Kühnel and Spreer’s Conjecture 2.8. The conjecture remains open for k at least six in the literature surveyed.",
    "proofSource": "PROOF.md",
    "keywords": "five-cyclic polytope, Hopf triangulations, PL topology, cyclic polytopes, certificate replay",
    "references": [
      {
        "label": "Wolfgang Kühnel and Jonathan Spreer, Definition 2.1, Conjecture 2.8 and Proposition 2.9",
        "url": "https://link.springer.com/article/10.1007/s00454-026-00854-6#Sec2"
      },
      {
        "label": "W. Kühnel and G. Lassmann, Combinatorial d-Tori with a Large Symmetry Group, §§3–4",
        "url": "https://link.springer.com/content/pdf/10.1007/BF02187905.pdf#page=5"
      },
      {
        "label": "Colin P. Rourke and Brian J. Sanderson, Introduction to Piecewise-Linear Topology, Chapters 2–3",
        "url": "https://doi.org/10.1007/978-3-642-81735-9"
      },
      {
        "label": "J. P. May and K. Ponto, More Concise Algebraic Topology, Lemma 2.1.3",
        "url": "https://www.math.uchicago.edu/~may/PAPERS/116.pdf#page=54"
      },
      {
        "label": "Robion C. Kirby and Laurence C. Siebenmann, Foundational Essays, Essay I, Theorem 4.1 and Essay V, Theorem C.2",
        "url": "https://doi.org/10.1515/9781400881505"
      },
      {
        "label": "Hyman Bass, Alex Heller and Richard G. Swan, The Whitehead group of a polynomial extension, corollary to Theorem 2",
        "url": "https://www.numdam.org/item/10.1007/BF02684690.pdf#page=4"
      }
    ],
    "files": [
      {
        "label": "Exact certificate replay",
        "url": "https://zenodo.org/records/24969119/files/kuehnel-spreer-hopf-cyclic-polytope-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24969119/files/kuehnel-spreer-hopf-cyclic-polytope-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "riley-taylor-raccoon-hyperbolic",
    "title": "Hyperbolicity for raccoon diagrams through seventeen crossings: a computer-assisted proof",
    "date": "2026-12-08",
    "published_at": "2026-12-08T08:24:53.238088Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24968040",
    "summary": "Every knot or link admitting a spherical raccoon diagram with at most seventeen crossings has a hyperbolic complement.",
    "short_description": "Every knot or link admitting a spherical raccoon diagram with at most seventeen crossings has a hyperbolic complement.",
    "theorem": "If a knot or link in $S^3$ admits a raccoon diagram on a Heegaard sphere with at most seventeen crossings, then its complement is hyperbolic.",
    "claim_note": "Computer-assisted proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) assisted with the mathematical analysis, implementation and exposition. Gemini 4 Neon independently reviewed the argument and reproduced the finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/433ae31255c0ef03341196a2bfa7788e3309db19/research/riley-taylor-raccoon-hyperbolic",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2612.02181v1",
    "sourceCredit": "Henry Riley and Scott Taylor, Conjecture 1.3 (2026), p. 3",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "importance_tier": "B",
    "importance_reason": "This proves the seventeen-crossing range of Riley and Taylor’s Conjecture 1.3, including the first crossing count with patch-only diagrams.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Hyperbolicity for patch-only raccoon diagrams beyond seventeen crossings remains open.",
    "proofSource": "PROOF.md",
    "keywords": "raccoon diagrams, hyperbolic links, almost alternating diagrams, spherical quadrangulations, Seifert links, Kauffman bracket",
    "references": [
      {
        "label": "Henry Riley and Scott Taylor (2026), Conjecture 1.3, Theorem 1.2, Definition 2.7 and Proposition 6.1",
        "url": "https://arxiv.org/abs/2612.02181v1"
      },
      {
        "label": "William Jaco and Peter B. Shalen (1979), p. 157",
        "url": "https://doi.org/10.1090/memo/0220"
      },
      {
        "label": "William P. Thurston (1982), Theorem 2.3",
        "url": "https://doi.org/10.1090/S0273-0979-1982-15003-0"
      },
      {
        "label": "Gunnar Brinkmann, Sam Greenberg, Catherine Greenhill, Brendan D. McKay, Robin Thomas and Paul Wollan (2005), Theorem 1",
        "url": "https://doi.org/10.1016/j.disc.2005.10.005"
      },
      {
        "label": "Steven Boyer, Cameron McA. Gordon and Ying Hu (2025), §3 and Propositions 5.9 and 5.11",
        "url": "https://arxiv.org/abs/2402.15914v1"
      },
      {
        "label": "Louis H. Kauffman (1987), Theorems 2.8 and 2.10",
        "url": "https://doi.org/10.1016/0040-9383(87)90009-7"
      },
      {
        "label": "Kunio Murasugi (1991), Proposition 7.5",
        "url": "https://doi.org/10.1090/S0002-9947-1991-1000333-3"
      }
    ],
    "files": [
      {
        "label": "Enumeration and invariant replay",
        "url": "https://zenodo.org/records/24968040/files/riley-taylor-raccoon-hyperbolic-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24968040/files/riley-taylor-raccoon-hyperbolic-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "dvorakova-rich-repetition-threshold",
    "title": "A computer-assisted construction of a five-letter rich word with critical exponent 35/17",
    "date": "2026-12-08",
    "published_at": "2026-12-08T08:10:23.263836Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24967752",
    "summary": "An explicit infinite rich word on five letters lowers the repetition-threshold upper bound to 35/17.",
    "short_description": "An explicit infinite rich word on five letters lowers the repetition-threshold upper bound to 35/17.",
    "theorem": "The explicit infinite word $z=\\pi(u_{10})$ is rich, uses all five letters and has critical exponent $35/17$. Thus $\\operatorname{RT}(\\mathcal C_5)\\le 35/17<E^*(u_9)$.",
    "claim_note": "Proof by exact computation with independent machine review. Human expert and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) conducted the projection search, wrote the two replay implementations and drafted and prepared the paper. Gemini 4 Neon independently reviewed the argument and recomputed the decisive finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/00e844d20e7043fc3dafd5362aac528a488b8947/research/dvorakova-rich-repetition-threshold",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2611.13676v1",
    "sourceCredit": "Ľubomíra Dvořáková, Lucas Mol and Edita Pelantová, Conjecture 1.1 (2026), restating Dvořáková and Pelantová, Conjecture 3 (2026)",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics on words",
    "importance_tier": "B",
    "importance_reason": "An explicit five-letter rich word has critical exponent 35/17. It improves Wu’s upper bound and lies strictly below the value predicted by Dvořáková, Mol and Pelantová in Conjecture 1.1.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The exact repetition threshold for infinite five-letter rich words remains open.",
    "proofSource": "PROOF.md",
    "keywords": "five-letter rich words, combinatorics on words, repetition threshold, critical exponent, bispecial factors, return words",
    "references": [
      {
        "label": "Ľubomíra Dvořáková and Edita Pelantová (2026), Theorem 4(3) and Conjecture 3",
        "url": "https://doi.org/10.37236/14600"
      },
      {
        "label": "Ľubomíra Dvořáková, Lucas Mol and Edita Pelantová (2026), Conjecture 1.1 and Corollary 1.6",
        "url": "https://arxiv.org/abs/2611.13676v1"
      },
      {
        "label": "James D. Currie, Lucas Mol and Narad Rampersad (2020), Theorem 1",
        "url": "https://arxiv.org/abs/1908.03169v4"
      },
      {
        "label": "James D. Currie, Lucas Mol and Jarkko Peltomäki (2025), Theorems 1.1 and 1.2",
        "url": "https://arxiv.org/abs/2409.12068v2"
      },
      {
        "label": "Qianghao Wu (2026), Theorem 2, Table 1 and Sections 2–4",
        "url": "https://doi.org/10.5281/zenodo.24580785"
      },
      {
        "label": "Ľubomíra Dvořáková, Karel Klouda and Edita Pelantová (2025), equation (7) and Theorem 24",
        "url": "https://arxiv.org/abs/2409.06849v1"
      },
      {
        "label": "Francesco Dolce, Ľubomíra Dvořáková and Edita Pelantová (2023), Theorem 3",
        "url": "https://arxiv.org/abs/2108.07503v2"
      }
    ],
    "files": [
      {
        "label": "Exact verification replay",
        "url": "https://zenodo.org/records/24967752/files/dvorakova-rich-repetition-threshold-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24967752/files/dvorakova-rich-repetition-threshold-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "branden-upper-uniform-tn-poset",
    "title": "Total nonnegativity for duals of upper combinatorially uniform generalized paving lattices over perfect matroid designs",
    "date": "2026-12-08",
    "published_at": "2026-12-08T07:06:22.280574Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24966192",
    "summary": "Duals of upper-uniform generalized paving lattices over perfect matroid designs have totally nonnegative rank-transition matrices.",
    "short_description": "Duals of upper-uniform generalized paving lattices over perfect matroid designs have totally nonnegative rank-transition matrices.",
    "theorem": "Let $A$ be a finite perfect matroid design of rank $D$, and let $\\mathcal H$ be a generalized $(r-1)$-partition of $A$, where $2\\le r\\le D$. If $Q=A(\\mathcal H,\\hat 1,r-1)$ is upper combinatorially uniform, then $Q^{\\mathrm{op}}$ is a TN-poset. In particular, the dual of every upper combinatorially uniform paving lattice is a TN-poset.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) developed the proof, code and draft and prepared this edition. Gemini 4 Neon independently reviewed the argument and recomputed the affine example and finite controls. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/deb9ae273fe5a783ce1f8f01d6556fd0f7af6b42/research/branden-upper-uniform-tn-poset",
    "source": "literature",
    "source_url": "https://doi.org/10.5802/alco.513",
    "sourceCredit": "Petter Brändén and Leonardo Saud Maia Leite, Conjecture 4.3, p. 1414 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Matroid theory",
    "importance_tier": "B",
    "importance_reason": "Theorem 1 and Corollary 2 establish the generalized paving case of Conjecture 4.3 of Brändén and Saud Maia Leite.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The conjecture for arbitrary upper combinatorially uniform geometric lattices remains open in the literature checked.",
    "proofSource": "PROOF.md",
    "keywords": "upper combinatorially uniform generalized paving lattices, total nonnegativity, perfect matroid designs, rank-transition matrices, geometric lattices",
    "certificateSha256": "abb76f1ac671ced4b941687bdee8418d7c3f11713bdd57848fb18cf03e221ac8",
    "references": [
      {
        "label": "Petter Brändén and Leonardo Saud Maia Leite, On chain polynomials of geometric lattices (2026), Conjecture 4.3, p. 1414",
        "url": "https://doi.org/10.5802/alco.513"
      },
      {
        "label": "Petter Brändén and Leonardo Saud Maia Leite, Totally nonnegative matrices, chain enumeration and zeros of polynomials (2026), Sections 5 and 6",
        "url": "https://doi.org/10.1016/j.aim.2025.110760"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24966192/files/branden-upper-uniform-tn-poset-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24966192/files/branden-upper-uniform-tn-poset-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "conder-sylow-coset-p-elements",
    "title": "Computer-assisted exclusions of all-p-element Sylow cosets at Sylow orders 19, 31, 37 and 49 on irreducible tori in PSL₃(q) and PSU₃(q)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T06:16:07.707428Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24965169",
    "summary": "In PSL₃(q) and PSU₃(q), Sylow subgroups on irreducible tori of Sylow orders 19, 31, 37 and 49 have no nontrivial cosets made entirely of p-elements.",
    "short_description": "In PSL₃(q) and PSU₃(q), Sylow subgroups on irreducible tori of Sylow orders 19, 31, 37 and 49 have no nontrivial cosets made entirely of p-elements.",
    "theorem": "**Theorem 1.** Let $S=\\mathrm{PSL}_3(q)$ or $\\mathrm{PSU}_3(q)$ be simple, with $q$ a power of the prime $\\ell$. Let $P\\in\\mathrm{Syl}_p(S)$ with $p>3$ and $n=|P|$. Suppose $p$ divides $q^2+q+1$ in the linear case or $q^2-q+1$ in the unitary case. Put $G_n=(\\mathbb Z/n)^\\times$ and let $L$ be its subgroup of order 6. Every $Pg$ with $g\\notin P$ contains an element whose order is not a power of $p$ if either of the following holds.\n\n1. $\\ell>7^{7\\varphi(n)/2}$.\n2. $\\langle L,\\ell\\bmod n\\rangle=G_n$, and $\\ell>6$ if $n=p$, or $\\ell>n$ if $n>p$.\n\n**Theorem 2.** Under the group and irreducible-torus hypotheses of Theorem 1, every $Pg$ with $g\\notin P$ contains an element whose order is not a power of $p$ when $n\\in\\{19,31,37,49\\}$. This holds in every defining characteristic and for either possible center of the natural covering group.\n\n**Theorem 3.** Let $S=\\mathrm{PSL}_3(q)$ with $3\\mid q+1$, or $S=\\mathrm{PSU}_3(q)$ with $3\\mid q-1$, and assume $S$ is simple. If $P\\in\\mathrm{Syl}_3(S)$, every $Pg$ with $g\\notin P$ contains an element whose order is not a power of 3.",
    "claim_note": "Machine-reviewed written proofs, with exact computation for the four specified irreducible orders. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the reductions, proofs, arithmetic code and manuscript. Gemini 4 Neon independently reviewed the proofs, reran the integer sieve and checked the finite-field exhaustion with separate code. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/5545cb3b616fa32fafd8778c7a4481c6d6df98aa/research/conder-sylow-coset-p-elements",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2603.09369v1#page=2",
    "sourceCredit": "Ru Zhang and Rulin Shen, Conjecture 1.2, p. 2 (2026), attributed to Marston Conder",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Conder’s conjecture. The four named irreducible Sylow orders are excluded in every defining characteristic, and the proof gives two general characteristic criteria and the indicated cyclic Sylow 3 cases.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Conder’s general conjecture remains open. Other irreducible Sylow orders outside the characteristic criteria, and other torus types, remain outside these results.",
    "proofSource": "PROOF.md",
    "certificateSha256": "c6693c83cac9d14ae9fa614e8abcfe5c72dfd98437851b69ac0e392a72047d0f",
    "keywords": "Sylow cosets on cyclic tori in dimension three, finite simple groups, Sylow subgroups, projective linear groups, projective unitary groups, cyclotomic periods",
    "references": [
      {
        "label": "Guido Zappa (1962), pp. 169–173",
        "url": "https://doi.org/10.1007/BF01650062"
      },
      {
        "label": "Marston D. E. Conder (2017), Theorem 2 and pp. 171–175",
        "url": "https://doi.org/10.1016/j.aim.2017.04.011"
      },
      {
        "label": "Marston D. E. Conder (2017), Groups St Andrews talk, slide 17",
        "url": "https://mathshistory.st-andrews.ac.uk/Groups/2017/slides/conder-mde.pdf#page=17"
      },
      {
        "label": "Rijubrata Kundu and Sumit Chandra Mishra (online 2022), §3.2, Proposition 3.7",
        "url": "https://arxiv.org/pdf/2203.02705v3#page=7"
      },
      {
        "label": "Ru Zhang and Rulin Shen (2026), p. 2, Theorem 1.1 and Conjecture 1.2",
        "url": "https://arxiv.org/pdf/2603.09369v1#page=2"
      },
      {
        "label": "R. J. Evans and I. M. Isaacs (1976), Theorems 5–6",
        "url": "https://mathweb.ucsd.edu/~revans/Vandermonde.pdf#page=3"
      },
      {
        "label": "Brad Osgood, Aditya Siripuram and William Wu (2012), Lemma 2 and Theorem 4",
        "url": "https://arxiv.org/pdf/1204.0992v1#page=7"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24965169/files/conder-sylow-coset-p-elements-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24965169/files/conder-sylow-coset-p-elements-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "sriwongsa-lattes-exceptional-isogeny",
    "title": "Level 10 is the first failure of the isogeny-class criterion for arithmetic exceptionality of Lattès maps",
    "date": "2026-12-08",
    "published_at": "2026-12-08T06:13:36.561044Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24965121",
    "summary": "The rational isogeny-class criterion for Lattès maps holds at every prime power and first fails at level 10.",
    "short_description": "The rational isogeny-class criterion for Lattès maps holds at every prime power and first fails at level 10.",
    "theorem": "For every odd integer $u\\equiv1\\pmod{57}$, set $t=-(u^2+11)/2$ and $D=1+t^2$. The non-CM curves $y^2=x^3+Dx^2-D(1+2t)x+D^2$ have infinitely many distinct $j$-invariants. For each $k=2^a5^b$ with $a,b\\ge1$, their $k$-th Lattès maps are arithmetically nonexceptional and their rational isogeny classes contain no nonidentity $k$-torsion with rational $x$-coordinate. The isogeny-class criterion holds at every prime power. Thus $10$ is the smallest positive $k$ with $6\\nmid k$ at which Conjecture 21 fails.",
    "claim_note": "Written proofs with independent machine review and exact Python cross-checks. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) derived the proofs and prepared the replay, draft and publication edition. Gemini 4 Neon independently reviewed the proofs and recomputed key checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a4cd3315d65a40d18bd0ea866da3d677dfe0d376/research/sriwongsa-lattes-exceptional-isogeny",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2603.25014v3#page=19",
    "sourceCredit": "Songpon Sriwongsa, Detchat Samart and Chatchawan Panraksa, Conjecture 21, p. 19 (2026)",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "11 Number theory",
    "subject": "Arithmetic dynamics",
    "importance_tier": "B",
    "importance_reason": "Refutes Conjecture 21 at level 10 using the mod-10 image published by Daniels and Morrow. An explicit family and a proof at every prime power establish that 10 is the first admissible failure.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The distribution of failures across other admissible composite radicals remains open.",
    "proofSource": "PROOF.md",
    "keywords": "Lattès isogeny-class criterion at level 10, arithmetic exceptionality, Lattès maps, elliptic curves, division-field entanglement, Galois representations",
    "references": [
      {
        "label": "Songpon Sriwongsa, Detchat Samart and Chatchawan Panraksa (2026), Conjecture 21 and equation (6.3), p. 19",
        "url": "https://arxiv.org/pdf/2603.25014v3#page=19"
      },
      {
        "label": "Oğuzhan Odabaş (2023), M.S. thesis, Chapter 5, p. 67",
        "url": "https://open.metu.edu.tr/bitstream/handle/11511/104466/10553821.pdf#page=79"
      },
      {
        "label": "Harris B. Daniels and Jackson S. Morrow (2022), §8.1, p. 23 and Remark 8.2, p. 24",
        "url": "https://arxiv.org/pdf/2008.09886v3#page=23"
      },
      {
        "label": "Zoë Bell et al. (2021), Corollary 2.6, p. 8",
        "url": "https://arxiv.org/pdf/2103.00074v1#page=8"
      },
      {
        "label": "Jeffrey D. Achter (2006), §2.2, proof of Proposition 2.2",
        "url": "https://arxiv.org/pdf/math/0602115v1#page=7"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24965121/files/sriwongsa-lattes-exceptional-isogeny-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24965121/files/sriwongsa-lattes-exceptional-isogeny-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "rizzoli-thomas-saxl-common-neighbour",
    "title": "Base size two and Saxl common neighbours in primitive simple diagonal actions for n/3 < k ≤ n − 4n^(3/4) − 3⌈√(10n log n)⌉ and n ≥ 10⁷",
    "date": "2026-12-08",
    "published_at": "2026-12-08T04:28:45.844719Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24963422",
    "summary": "In a specified growing range of factors, primitive simple diagonal actions have base size two and any two Saxl vertices share a neighbour.",
    "short_description": "In a specified growing range of factors, primitive simple diagonal actions have base size two and any two Saxl vertices share a neighbour.",
    "theorem": "Let $T$ be a nonabelian finite simple group of order $n\\ge10^7$. Set $r=\\lceil\\sqrt{10n\\log n}\\rceil$, where $\\log$ denotes the natural logarithm. If the integer $k$ satisfies $n/3<k\\le n-4n^{3/4}-3r$, then every primitive simple diagonal action with socle $T^k$ has base size two, and every two vertices of its Saxl graph have a common neighbour.",
    "claim_note": "Written proof with independent machine review and finite spot checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) assisted the literature search, mathematical derivation, numerical threshold checks and drafting. A separate Codex session reviewed the mathematical proof and wrote the independent threshold and coset checks. A further Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/caa6fef3dcb5787480ac383363ca37b9ec5f0d68/research/rizzoli-thomas-saxl-common-neighbour",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2609.01367v1#page=2",
    "sourceCredit": "Aluna Rizzoli and Adam R. Thomas, Conjecture 1.3 (1 September 2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Primitive permutation groups",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Rizzoli and Thomas’s Conjecture 1.3, p. 2. The theorem covers simple diagonal actions in the stated growing factor range, including symmetric and alternating top groups.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem concerns only the stated diagonal range. The almost simple part and factor counts outside the ranges established in the literature remain open in general.",
    "proofSource": "PROOF.md",
    "keywords": "Saxl common neighbours in primitive simple diagonal groups, Saxl graphs, primitive permutation groups, diagonal type, rainbow matchings, holomorphs",
    "references": [
      {
        "label": "Aluna Rizzoli and Adam R. Thomas (2026), Conjecture 1.3, p. 2",
        "url": "https://arxiv.org/pdf/2609.01367v1#page=2"
      },
      {
        "label": "Rizzoli and Thomas (2026), Table 1 and §7.3",
        "url": "https://arxiv.org/pdf/2609.01367v1#page=12"
      },
      {
        "label": "Timothy C. Burness and Michael Giudici (2020), preprint Conjecture 4.5 and paragraph after Proposition 4.6",
        "url": "https://arxiv.org/pdf/1712.03688v2#page=14"
      },
      {
        "label": "Hong Yi Huang (2024), Theorem 1(ii), Lemmas 2.9, 2.15 and 3.3, and Corollary 2.14",
        "url": "https://arxiv.org/pdf/2303.14290v2"
      },
      {
        "label": "Hong Yi Huang (2025), doctoral thesis, Theorem 5.6, p. 93",
        "url": "https://hongyihuang328.github.io/Thesis_final.pdf#page=107"
      },
      {
        "label": "János Barát, András Gyárfás and Gábor N. Sárközy (2017), Theorem 2",
        "url": "https://arxiv.org/pdf/1505.01779v3#page=2"
      },
      {
        "label": "David Munhá Correia, Alexey Pokrovskiy and Benny Sudakov (2023), Proposition 2.5 and §2.2",
        "url": "https://people.math.ethz.ch/~sudakovb/rainbow-matchings-short-proofs.pdf#page=13"
      }
    ],
    "files": [
      {
        "label": "Independent spot checks",
        "url": "https://zenodo.org/records/24963422/files/rizzoli-thomas-saxl-common-neighbour-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24963422/files/rizzoli-thomas-saxl-common-neighbour-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "sagmeister-hyperbolic-penny-extremal",
    "title": "Hyperbolic penny graphs have lower contact density than the order-seven tiling at every other diameter at least 0.621: a computer-assisted proof",
    "date": "2026-12-08",
    "published_at": "2026-12-08T03:07:51.423513Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24962033",
    "summary": "At every diameter at least 0.621 other than the order-seven diameter, hyperbolic pennies have a strictly lower contact density than the order-seven tiling.",
    "short_description": "At every diameter at least 0.621 other than the order-seven diameter, hyperbolic pennies have a strictly lower contact density than the order-seven tiling.",
    "theorem": "Let $e_d(n)$ be the largest number of touching pairs among $n$ equal disks of diameter $d$ in the hyperbolic plane of curvature $-1$. Write $c(d)=\\lim_{n\\to\\infty}e_d(n)/n$. Let $d(7)$ be the side length of the order-seven triangular tiling, and let $\\bar d(6)$ be the diameter at which five equilateral triangles and a square fit around a vertex.\n\n1. For every integer $n\\ge1$, $e_{\\bar d(6)}(n)\\le(119/50)(n-1)$.\n2. For every integer $n\\ge1$ and every $d\\in[0.621,0.662]$, $e_d(n)\\le(23819/10000)(n-1)$.\n\nTogether with earlier work, these give $c(d)<c(d(7))=(7-\\sqrt5)/2$ for every $d\\ge0.621$ with $d\\ne d(7)$.",
    "claim_note": "Machine-reviewed written proof with independently reproduced interval checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed and drafted the proof and wrote the integer interval checker. Gemini 4 Neon independently reviewed the argument and reproduced the numerical certificates. A further Codex session prepared the paper and ran the publication replay. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/6f0928d7abcb90adf3ae231c52eff4eb1499ce3f/research/sagmeister-hyperbolic-penny-extremal",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2512.24832v1#page=4",
    "sourceCredit": "Ádám Sagmeister and Konrad J. Swanepoel, Conjecture 2.6 (31 December 2025)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "importance_tier": "B",
    "importance_reason": "Improves the bound at the triangle–square diameter from 2.39698265738619… to 2.38 and settles the strict comparison in Conjecture 2.6 for diameters at least 0.621 except d(7).",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The bounds settle part of Sagmeister and Swanepoel’s Conjecture 2.6. The interval of diameters 0 < d < 0.621 remains open here.",
    "proofSource": "PROOF.md",
    "keywords": "hyperbolic penny graphs, contact numbers, hyperbolic disk packings, discharging, interval arithmetic",
    "references": [
      {
        "label": "Ádám Sagmeister and Konrad J. Swanepoel (2025), Conjecture 2.6 and Theorem 2.7",
        "url": "https://arxiv.org/pdf/2512.24832v1#page=4"
      },
      {
        "label": "Ádám Sagmeister and Konrad J. Swanepoel (2025), Lemmas 3.1–3.3, Proposition 6.4 and Claim 6.6",
        "url": "https://arxiv.org/html/2512.24832v1"
      },
      {
        "label": "Lewis Bowen (2000), original article, paper 6, main theorem, pp. 2–3",
        "url": "https://www.maia.ub.es/mpej/Vol/6/6.pdf#page=2"
      },
      {
        "label": "Károly Böröczky Jr. (2002), hyperbolic Oler inequality, pp. 21–36",
        "url": "https://doi.org/10.1556/SScMath.39.2002.1-2.2"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/24962033/files/sagmeister-hyperbolic-penny-extremal-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24962033/files/sagmeister-hyperbolic-penny-extremal-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "haglund-macdonald-e-positivity",
    "title": "Elementary positivity for normalized two-row integral Macdonald polynomials when k is at most the larger part",
    "date": "2026-12-08",
    "published_at": "2026-12-08T02:56:22.249405Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24961783",
    "summary": "Normalized two-row integral Macdonald polynomials have nonnegative elementary coefficients in q when the positive integer k is at most the larger part.",
    "short_description": "Normalized two-row integral Macdonald polynomials have nonnegative elementary coefficients in q when the positive integer k is at most the larger part.",
    "theorem": "For integers $r\\ge s\\ge1$ and $1\\le k\\le r$, every elementary coefficient of\n\n$$F_{r,s,k}(X;q)=\\frac{q^{k(r+2s)}}{(q-1)^{r+s}}J_{(r,s)}(X;q,q^{-k})$$\n\nbelongs to $\\mathbb Z_{\\ge0}[q]$.",
    "claim_note": "Written proof with independent machine review and exact finite cross-checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, session model variant undisclosed, 8 December 2026) retrieved the literature, developed the deduction, wrote the computation and drafted the proof. A separate Codex session reviewed the proof and wrote the signed-filling check. A further Codex session prepared the paper and release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/eba506fb5b96dcff9eda86babfe9240d461e1964/research/haglund-macdonald-e-positivity",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2610.34772v1#page=2",
    "sourceCredit": "Jim Haglund, Jang Soo Kim, Jaeseong Oh and Meesue Yoo, Conjecture 1.1 (26 October 2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Algebraic combinatorics",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Haglund, Kim, Oh and Yoo’s Conjecture 1.1. The proof covers normalized two-row integral Macdonald polynomials for 1 ≤ k ≤ the larger part.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem covers two rows and k at most the larger part. The two-row cases with k above that part outside the hook and two-column families remain open.",
    "proofSource": "PROOF.md",
    "keywords": "two-row integral Macdonald elementary positivity, Macdonald polynomials, elementary symmetric functions, chromatic quasisymmetric functions, unicellular LLT polynomials",
    "references": [
      {
        "label": "Jim Haglund, Jang Soo Kim, Jaeseong Oh and Meesue Yoo (2026), Conjecture 1.1 and equations (1.3)–(1.5)",
        "url": "https://arxiv.org/pdf/2610.34772v1#page=2"
      },
      {
        "label": "Seung Jin Lee, Jaeseong Oh and Brendon Rhoades (2023), Theorem 1.1",
        "url": "https://arxiv.org/pdf/2203.04590v3#page=1"
      },
      {
        "label": "Erik Carlsson and Anton Mellit (2018), Proposition 3.5",
        "url": "https://arxiv.org/pdf/1508.06239v3#page=11"
      },
      {
        "label": "Alex Abreu and Antonio Nigro (2021), Theorem 4.3",
        "url": "https://arxiv.org/pdf/2006.00657v2#page=19"
      },
      {
        "label": "Jim Haglund, Jaeseong Oh and Meesue Yoo (2025), Proposition 2.2 and Definition 2.3",
        "url": "https://arxiv.org/pdf/2407.06965v2#page=7"
      },
      {
        "label": "Jim Haglund, Mark Haiman and Nicholas Loehr (2005), Theorem 2.2",
        "url": "https://arxiv.org/pdf/math/0409538v1#page=5"
      },
      {
        "label": "James Haglund and Andrew Timothy Wilson (2020), Theorem 3.1.1",
        "url": "https://arxiv.org/pdf/1701.05622v2#page=5"
      }
    ],
    "files": [
      {
        "label": "Exact arithmetic replay",
        "url": "https://zenodo.org/records/24961783/files/haglund-macdonald-e-positivity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24961783/files/haglund-macdonald-e-positivity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "fang-rs-repair-subpacketization",
    "title": "Minimum subpacketization 1,021,020 for cut-set-optimal linear repair of [7,3] Reed–Solomon codes from four helpers",
    "date": "2026-12-08",
    "published_at": "2026-12-08T02:44:52.683500Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24961577",
    "summary": "The minimum subpacketization is 1,021,020 for cut-set-optimal linear repair of [7,3] Reed–Solomon codes from any four helpers over every finite base field.",
    "short_description": "The minimum subpacketization is 1,021,020 for cut-set-optimal linear repair of [7,3] Reed–Solomon codes from any four helpers over every finite base field.",
    "theorem": "For every prime power $q$, the minimum subpacketization among length-seven, dimension-three scalar Reed–Solomon codes with exact $\\mathbb F_q$-linear single-erasure repair at the cut-set bound for every target and every four-helper set is $\\ell_{\\min}(7,3,4;q)=2\\Delta_2(7,4)=1{,}021{,}020$.",
    "claim_note": "Written proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 8 December 2026) developed the proof, code and draft and prepared this edition. Gemini 4 Neon independently reviewed the argument and recomputed key finite checks. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8a10ce449df8f2b33cf0a2f6d466244963b8b0b5/research/fang-rs-repair-subpacketization",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/2610.37522v1#page=30",
    "sourceCredit": "Weijun Fang, Jing Qiu, Shu-Tao Xia and Fang-Wei Fu, Conjecture 1, p. 30 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "94 Information and communication, circuits",
    "subject": "Coding theory",
    "importance_tier": "B",
    "importance_reason": "Proves the seven-point, dimension-three, four-helper case of Fang, Qiu, Xia and Fu’s Conjecture 1 over every finite base field. It raises the lower bound from 60,060 obtained by puncturing to Li’s six-point case to the matching upper bound of 1,021,020.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The full formula for arbitrary admissible lengths, dimensions and helper counts remains open.",
    "proofSource": "PROOF.md",
    "keywords": "Reed–Solomon repair with seven evaluation points, subpacketization, Reed–Solomon codes, exact linear repair, cut-set bound, cross-ratio fields",
    "references": [
      {
        "label": "Fang, Qiu, Xia and Fu (27 October 2026), Conjecture 1, p. 30, and Theorem 6, p. 21",
        "url": "https://arxiv.org/pdf/2610.37522v1#page=30"
      },
      {
        "label": "Yuhan Li (14 November 2026), Theorem 15, p. 16, and Lemma 32, pp. 31–32",
        "url": "https://arxiv.org/pdf/2610.34377v2#page=16"
      },
      {
        "label": "Yuhan Li (25 October 2026), Theorem 17, six-point result",
        "url": "https://arxiv.org/abs/2610.34377v1"
      },
      {
        "label": "Qiu, Fang, Xia and Fu (2026), Theorems 3 and 4, pp. 5 and 13, splitting subspaces and construction",
        "url": "https://arxiv.org/pdf/2601.10685v4#page=13"
      },
      {
        "label": "Ramkumar et al. (2022), Open Problem 20, full-helper repair",
        "url": "https://doi.org/10.1561/0100000115"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24961577/files/fang-rs-repair-subpacketization-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24961577/files/fang-rs-repair-subpacketization-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "order-two-khovanov-torsion-in-rational-fillings-of-cap-trivial-tangles",
    "title": "Order-two Khovanov torsion in odd-numerator fillings for strong inversions of nontrivial knots, with at most two integral exceptions",
    "date": "2026-12-08",
    "published_at": "2026-12-08T01:51:00.509925Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24960816",
    "summary": "Knot branch sets of nonintegral surgery on strongly invertible nontrivial knots have order-two Khovanov torsion.",
    "short_description": "Knot branch sets of nonintegral surgery on strongly invertible nontrivial knots have order-two Khovanov torsion.",
    "theorem": "For a fixed strong inversion of a nontrivial knot in the three-sphere, let $k$ be the even slope of the unique rational component of its mod-two Khovanov multicurve and $L>0$ the sum of the special lengths. For coprime $p,q$ with $p$ odd and $q\\ge 1$, the filling $T(p/q)$ is a knot and the number of cyclic $2$-primary factors in ordinary unreduced integral Khovanov homology satisfies\n$$t_2(T(p/q))\\;\\ge\\;\\frac{|p-kq|-1+L(q-(q\\bmod 2))}{2}.$$\nOnly the two slopes $k-1$ and $k+1$ can lack an element of order two. The determinant-one knots $T(1/q)$ for integers $q\\ge2$ are pairwise distinct and their torsion multiplicities are unbounded. For either strong inversion of the figure-eight knot, every finite odd-numerator filling has order-two torsion. For every nontrivial companion, its $(2,p)$ cable has order-two torsion for all odd $p$ except possibly the two consecutive odd parameters specified by the zero-framed double tangle.",
    "claim_note": "Machine-reviewed written proof with exact integral computations for the two figure-eight cases and independent machine checks of torsion existence. Lean formalization and human expert review are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) assisted with the proof, literature search, code, calculations and exposition. A fresh Codex session independently reviewed the argument and checked both figure-eight cases with separate code. Codex also prepared this edition and replayed the computations. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/0198c94c678e02dc5ca4483c35725b4ad8bac981/research/order-two-khovanov-torsion-in-rational-fillings-of-cap-trivial-tangles",
    "source": "literature",
    "source_url": "https://bpb-us-e2.wpmucdn.com/websites.umass.edu/dist/b/22144/files/2026/04/K3-problem-list-watermarked.pdf#page=35",
    "sourceCredit": "Alexander N. Shumakovitch, K3 Problem 1.30, pp. 35–36 (2026) and Conjecture 1 (2014)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Low-dimensional topology",
    "importance_tier": "B",
    "importance_reason": "Gives a quantitative bound for order-two Khovanov torsion in branch knots of strong-inversion quotients, advancing Alexander N. Shumakovitch’s conjecture in K3 Problem 1.30.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The two specified integral slopes can remain open for a general quotient. The universal knot conjecture remains open.",
    "proofSource": "WEBSITE-PROOF.md",
    "certificateSha256": "a08ef4504e10ee35aac8e6d64382e02f5c3658e1bed2185884b060a0aff016e2",
    "keywords": "Khovanov homology, order-two torsion, strong inversions, rational tangle replacement, Dehn surgery, cable knots",
    "references": [
      {
        "label": "Baykur, Kirby and Ruberman (eds.), K3, Problem 1.30, pp. 35–36 (2026)",
        "url": "https://bpb-us-e2.wpmucdn.com/websites.umass.edu/dist/b/22144/files/2026/04/K3-problem-list-watermarked.pdf#page=35"
      },
      {
        "label": "Alexander N. Shumakovitch, Torsion of Khovanov homology, Conjecture 1 (2014)",
        "url": "https://doi.org/10.4064/fm225-1-16"
      },
      {
        "label": "Onkar Singh Gujral and Joshua Wang, A minimality property for knots without Khovanov 2-torsion, Theorem 1 and Corollary 2 (2025)",
        "url": "https://msp.org/agt/2025/25-7/agt-v25-n7-p10-p.pdf#page=3"
      },
      {
        "label": "Artem Kotelskiy, Tye Lidman, Allison H. Moore, Liam Watson and Claudius Zibrowius, Cosmetic operations and Khovanov multicurves, Lemma 2.10 and §4 (2024)",
        "url": "https://doi.org/10.1007/s00208-023-02697-5"
      },
      {
        "label": "Artem Kotelskiy, Liam Watson and Claudius Zibrowius, Khovanov homology and strong inversions, §1 and Table 1 (2022)",
        "url": "https://doi.org/10.2140/obs.2022.5.223"
      },
      {
        "label": "Artem Kotelskiy, Liam Watson and Claudius Zibrowius, Thin links and Conway spheres, §7.6 and Table 1 (2024)",
        "url": "https://doi.org/10.1112/S0010437X24007152"
      },
      {
        "label": "Lukas Lewark and Claudius Zibrowius, Rasmussen invariants of Whitehead doubles and other satellites, Definition 3.9 and Lemma 3.14 (2024)",
        "url": "https://doi.org/10.1515/crelle-2024-0061"
      },
      {
        "label": "Trureturing, Quantitative refinement and arbitrary fixed-tangle families (4 December 2026)",
        "url": "https://the-omega-institute.github.io/trureturing-mdbook/Library/Topology/gujralwang2025khovanovtorsion.html#quantitative-refinement-and-arbitrary-fixed-tangle-families"
      },
      {
        "label": "Zhechi Cheng, Khovanov and knot Floer homology of fibered positive links, Theorems 1.7–1.8, v2 (10 November 2026)",
        "url": "https://arxiv.org/html/2610.16539v2#S1.SS3"
      }
    ],
    "files": [
      {
        "label": "Certificates and replay code",
        "url": "https://zenodo.org/records/24960816/files/order-two-khovanov-torsion-in-rational-fillings-of-cap-trivial-tangles-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24960816/files/order-two-khovanov-torsion-in-rational-fillings-of-cap-trivial-tangles-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "debruijn-minimum-decycling-connectivity",
    "title": "Computer-certified connectivity of minimum decycling set F-components by I-moves in the binary de Bruijn digraph of order eight",
    "date": "2026-12-08",
    "published_at": "2026-12-08T01:23:22.477171Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24960111",
    "summary": "At binary order eight, all 194,133 classes of minimum decycling sets are connected by I-moves.",
    "short_description": "At binary order eight, all 194,133 classes of minimum decycling sets are connected by I-moves.",
    "theorem": "In the full binary de Bruijn digraph of order eight, the quotient of all minimum vertex decycling sets by F-moves has exactly 194,133 vertices and is connected by I-moves. Every vertex can reach the F-component containing the specified Mykkeltveit set in at most 15 I-moves.",
    "claim_note": "Computer-certified finite proof with independent machine review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 8 December 2026) developed the reduction, code and draft and carried out the computations. OpenAI Codex in a fresh session independently reviewed the proof and wrote separate checkers. OpenAI Codex prepared this edition and replayed the certificates. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/0a25128cc610d5a4a717cd41bbb79f0e819ff29a/research/debruijn-minimum-decycling-connectivity",
    "source": "literature",
    "source_url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11304339/#sec4-3",
    "sourceCredit": "Guillaume Marçais, Dan DeBlasio and Carl Kingsford, Conjecture 1 and Table 1 (2024)",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "importance_tier": "B",
    "importance_reason": "The spanning tree and unsatisfiability proof settle the binary order-eight case of Marçais, DeBlasio and Kingsford’s Conjecture 1, extending their verified range through order seven.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general connectivity conjecture remains open for binary orders nine and above and for other alphabet sizes.",
    "proofSource": "PROOF.md",
    "certificateSha256": "b10e99df3e632f6ce28a7e6c5c834c414fd9f05a7d7635faee488e68e908e31d",
    "keywords": "binary de Bruijn minimum decycling connectivity, directed graphs, minimum decycling sets, reconfiguration, de Bruijn digraphs, satisfiability certificates",
    "references": [
      {
        "label": "Guillaume Marçais, Dan DeBlasio and Carl Kingsford (2024), Conjecture 1 and Table 1",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11304339/#sec4-3"
      },
      {
        "label": "Johannes Mykkeltveit (1972), pp. 40–45, binary minimum decycling set construction",
        "url": "https://doi.org/10.1016/0095-8956(72)90006-8"
      },
      {
        "label": "Hongyu Zheng, Carl Kingsford and Guillaume Marçais (2021), §3.3, Definitions 3–4",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8066347/#sec3-3"
      },
      {
        "label": "Oleksiy Babanskyy (2026), Lemma 3.1, integer-gradient characterization",
        "url": "https://hexagonmath.org/pdf/2611.00554v1#page=7"
      },
      {
        "label": "Nathan Wetzler, Marijn J. H. Heule and Warren A. Hunt Jr. (2014), DRAT-trim",
        "url": "https://doi.org/10.1007/978-3-319-09284-3_31"
      }
    ],
    "files": [
      {
        "label": "Certificates and replay code",
        "url": "https://zenodo.org/records/24960111/files/debruijn-minimum-decycling-connectivity-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24960111/files/debruijn-minimum-decycling-connectivity-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "list-avoiding-orientations-conj2",
    "title": "Sharp list-avoiding orientations with at most five saturated odd vertices per component and for specified cuts, with a computer-assisted small-shore case",
    "date": "2026-12-08",
    "published_at": "2026-12-08T01:23:16.619863Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24960094",
    "certificateSha256": "9eb4a2ccf6300d10d33994f58cbadcd341cd85a91543adbd812dfb7ccda39c0d",
    "summary": "The sharp bound on forbidden out-degrees holds with at most five saturated odd vertices per component and for specified cuts.",
    "short_description": "The sharp bound on forbidden out-degrees holds with at most five saturated odd vertices per component and for specified cuts.",
    "theorem": "Let $G$ be a finite simple graph and suppose $|F(v)|\\le p(v)=\\lfloor(d_G(v)-1)/2\\rfloor$ at every vertex. If each component has at most five odd vertices with $|F(v)|=p(v)$, then $G$ has an $F$-avoiding orientation. A connected graph with a cut vertex also has one if at most six odd vertices attain the bound. In a connected graph with a five-edge matching cut with connected shores and three host-odd vertices on each shore, there is an exact-score Alon–Tarsi orientation of a spanning subgraph at $p$ when the shores are isomorphic with matched ports or one shore has at most eight vertices. The paper gives the exact hypotheses for further cut families.",
    "claim_note": "Written proofs and computer-assisted verification of the small-shore case, with independent AI review. Human expert review and Lean kernel verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 7–8 December 2026) assisted with the mathematical analysis, code, literature checks and exposition. Gemini 4 Neon independently reviewed the proofs and recomputed the finite census. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/0a32adb7726bff40b1ccdbef9fe083ece8493536/research/list-avoiding-orientations-conj2",
    "source": "literature",
    "source_url": "https://tgt.ynu.ac.jp/ozeki/2016ADEOS.pdf#page=10",
    "sourceCredit": "Saieed Akbari, Mina Dalirrooyfard, Kiana Ehsani, Kenta Ozeki and Rezvan Sherkati, §5 Conjecture 1",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "importance_tier": "B",
    "importance_reason": "The paper proves the sharp bound in several cases of Conjecture 1 in §5 of Akbari, Dalirrooyfard, Ehsani, Ozeki and Sherkati’s paper.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general sharp vertex-dependent bound for finite simple graphs remains open in the literature surveyed.",
    "proofSource": "PROOF-BODY.md",
    "keywords": "sharp list-avoiding orientations, forbidden out-degrees, Alon–Tarsi orientations, graph polynomials, matching cuts, cut vertices",
    "references": [
      {
        "label": "Saieed Akbari, Mina Dalirrooyfard, Kiana Ehsani, Kenta Ozeki and Rezvan Sherkati (2019 online, 2020 issue), §5 Conjecture 1",
        "url": "https://tgt.ynu.ac.jp/ozeki/2016ADEOS.pdf#page=10"
      },
      {
        "label": "Chenglong Deng and Xuding Zhu (2026), Theorems 1–2 and Corollaries 4–6",
        "url": "https://arxiv.org/pdf/2611.40501v1#page=2"
      },
      {
        "label": "Peter Bradshaw, Yaobin Chen, Hao Ma, Bojan Mohar and Hehui Wu (2024), Theorem 1.4",
        "url": "https://arxiv.org/pdf/2209.09107v2#page=3"
      },
      {
        "label": "Witold Sikora (2026), Eq. (5.2) and the proof of Theorem 5.2",
        "url": "https://arxiv.org/pdf/2611.37757v3#page=13"
      },
      {
        "label": "Brendan McKay, Combinatorial Data, connected simple graphs on seven and eight vertices",
        "url": "https://users.cecs.anu.edu.au/~bdm/data/graphs.html"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24960094/files/list-avoiding-orientations-conj2-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24960094/files/list-avoiding-orientations-conj2-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "degree-truncated-planar-ten",
    "title": "Degree-truncated ten-choosability of planar graphs from three-neighbor Gallai certificates and degree-four singletons",
    "date": "2026-12-08",
    "published_at": "2026-12-08T04:11:54.438780Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24963225",
    "previousDoi": "10.5281/zenodo.24955344",
    "summary": "Planar graphs are degree-truncated 10-choosable when each low-degree Gallai tree has a three-neighbor weight certificate or is a degree-four singleton.",
    "short_description": "Planar graphs are degree-truncated 10-choosable when each low-degree Gallai tree has a three-neighbor weight certificate or is a degree-four singleton.",
    "theorem": "Let $G$ be a finite simple planar graph, let $k\\in\\{9,10\\}$, and choose $X$ with $\\{v:d_G(v)>k\\}\\subseteq X\\subseteq\\{v:d_G(v)\\ge k\\}$. Suppose each Gallai-tree component $Q$ of $G-X$ admits rational vertex weights summing to zero on every block, with nonzero sums $\\sum_{v\\in V(Q)\\cap N_G(w)}a_v$ at exactly three vertices $w\\in X$. When $k=10$, a component consisting of a degree-four vertex is also allowed. Then every list assignment on $G$ with $|L(v)|\\geq\\min\\{k,d_G(v)\\}$ admits a proper coloring.\n\nIn particular, at threshold ten, degree-three and degree-four singleton components can occur together. Their high-degree neighbors can coincide and the high-degree core can fail to be 4-choosable.",
    "claim_note": "Written proof with independent AI mathematical review and finite replay. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 agent, 7 December 2026 UTC) developed the proof, code and exposition. An independent OpenAI Codex session (GPT-6 agent, 7 December 2026 UTC) reviewed the proof and recomputed finite checks with separate code. OpenAI Codex prepared version 2.0 on 8 December 2026 UTC. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/580a531c8297405590ec6f51eb99eba0c9348b39/research/degree-truncated-planar-ten",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2606.06216v1",
    "sourceCredit": "Huijuan Xu, Huan Zhou, Jialu Zhu and Xuding Zhu, Conjecture 1 (4 June 2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph coloring",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Xu, Zhou, Jialu Zhu and Xuding Zhu’s Conjecture 1. Ten colors suffice under the stated low-degree component condition.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The theorem applies under the stated component hypotheses. Degree-truncated 10-choosability of all finite simple 3-connected non-complete planar graphs remains open.",
    "proofSource": "PROOF.md",
    "certificateSha256": "dbec2a6d93607d18d2513dccba6e6c90c998101b0c5ec5155ec2c39e3bdca8e6",
    "keywords": "degree-truncated ten-choosability with three-neighbor Gallai weights and degree-four singletons, planar graphs, list coloring, Gallai trees, facial palettes",
    "references": [
      {
        "label": "Xu, Zhou, Jialu Zhu and Xuding Zhu (2026), Conjecture 1, Theorem 1 and §5",
        "url": "https://arxiv.org/html/2606.06216v1"
      },
      {
        "label": "Cranston, Pruchnewski, Tuza and Voigt (2012), Theorem 5",
        "url": "https://arxiv.org/html/1105.2532v1"
      },
      {
        "label": "Erdős, Rubin and Taylor (1980), degree-choosability theorem, p. 142",
        "url": "https://www.renyi.hu/~p_erdos/1980-07.pdf#page=19"
      },
      {
        "label": "Thomassen (1994), Every Planar Graph Is 5-Choosable, pp. 180–181",
        "url": "https://doi.org/10.1006/jctb.1994.1062"
      },
      {
        "label": "Correia (7 December 2026), version 1.0, Theorem 1 and Corollary 2",
        "url": "https://doi.org/10.5281/zenodo.24955344"
      }
    ],
    "files": [
      {
        "label": "Finite graph replay",
        "url": "https://zenodo.org/records/24963225/files/degree-truncated-planar-ten-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24963225/files/degree-truncated-planar-ten-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "binary-upcycle-powers-two",
    "title": "Binary universal partial cycles of diamondicity one at every power-of-two order from four",
    "date": "2026-12-08",
    "published_at": "2026-12-08T04:42:20.514635Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24963594",
    "summary": "Binary universal partial cycles with one wildcard per window exist at every power-of-two order from four.",
    "short_description": "Binary universal partial cycles with one wildcard per window exist at every power-of-two order from four.",
    "theorem": "For every integer $k \\ge 2$, there exists a binary universal partial cycle of order $2^k$ and diamondicity one.",
    "claim_note": "Lean 4.33.1 kernel-checks both main theorems with propext, Classical.choice and Quot.sound. Machine-reviewed only. Lean verifies the formal theorem. Independent human review is pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and Lean 4 formalization. Claude Opus assisted with exposition and typesetting. Gemini 4 Neon independently reviewed the original proof and the formalization and manuscript in version 2.0. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a2df0573fcbec1de4568eeaf11ed9e5caa06f324/research/binary-upcycle-powers-two/v2",
    "source": "literature",
    "source_url": "https://link.springer.com/article/10.1007/s10623-026-01841-x",
    "sourceCredit": "Dylan Fillmore, Bennet Goeckner, Rachel Kirsch, Kirin Martin and Daniel McGinnis, Conjecture 9.1 (2026)",
    "result_type": "proof_of_conjecture",
    "assurance": "lean_full",
    "subject_area": "05 Combinatorics",
    "subject": "Universal cycles",
    "importance_tier": "A",
    "importance_reason": "Theorem 1 and its Lean 4 proof settle Fillmore et al., Conjecture 9.1, for every power-of-two order from four at diamondicity one.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The source also asks whether universal partial cycles with larger diamondicity exist.",
    "proofSource": "PROOF.md",
    "keywords": "binary universal partial cycles of diamondicity one, universal partial words, complemented cycling register, Euler tours, hypercube matchings, Lean 4",
    "references": [
      {
        "label": "Dylan Fillmore, Bennet Goeckner, Rachel Kirsch, Kirin Martin and Daniel McGinnis (2026), Conjecture 9.1, Theorem 3.1 and Example 8.5",
        "url": "https://link.springer.com/article/10.1007/s10623-026-01841-x"
      },
      {
        "label": "Joe Sawada (2024), Partial universal cycles, Problem 17, p. 31, Questions 1 and 2",
        "url": "https://web.archive.org/web/20260307121717/https://tmuetze.de/papers/booklet24.pdf#page=31"
      },
      {
        "label": "Daniel Gabric and Joe Sawada (2017), §1, complemented cycling register",
        "url": "https://doi.org/10.1007/978-3-319-66396-8_6"
      },
      {
        "label": "Bennet Goeckner et al. (2018), Theorem 4.11, necessary power-of-two condition",
        "url": "https://doi.org/10.1016/j.tcs.2017.12.022"
      },
      {
        "label": "Herman Z. Q. Chen, Sergey Kitaev, Torsten Mütze and Brian Y. Sun (2017), Lemma 14",
        "url": "https://doi.org/10.23638/DMTCS-19-1-16"
      },
      {
        "label": "William D. Carey, Matthew David Kearney, Rachel Kirsch and Stefan Popescu (2025), Theorem 6.4 and Remark 6.6",
        "url": "https://doi.org/10.1007/s10623-025-01609-9"
      }
    ],
    "files": [
      {
        "label": "Lean and Python replay archive",
        "url": "https://zenodo.org/records/24963594/files/binary-upcycle-powers-two-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24963594/files/binary-upcycle-powers-two-sources.tar.gz?download=1"
      }
    ],
    "previousDoi": "10.5281/zenodo.24954677",
    "certificateSha256": "5bd961ae3eb0963fde439cded313d9a434b2a343562c42fc98b24506a338b66f"
  },
  {
    "slug": "separated-three-list-coloring-planar-treewidth-three",
    "title": "Separated three-list coloring across triangles and four-cycles with a computer-assisted octahedral step",
    "date": "2026-12-08",
    "published_at": "2026-12-08T04:10:00.313416Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24963170",
    "summary": "Planar graphs of treewidth at most three and certain gluings along four-cycles admit proper colorings from separated three-element lists.",
    "short_description": "Planar graphs of treewidth at most three and certain gluings along four-cycles admit proper colorings from separated three-element lists.",
    "theorem": "Every finite simple planar graph of treewidth at most three has a proper coloring from lists of size at least three when adjacent lists share at most one color. Every proper precoloring of an edge extends. The same holds for all subgraphs of tetrahedral and octahedral face sums.\n\nIn a cycle suspension filled by those pieces, every choice at the two apices extends. If two path suspensions are filled and glued along a four-cycle, their apex pairs may differ. With separated lists of size exactly three and triangular fillings obeying the rule below, at least eight proper words on the common boundary extend, and any prescribed colors at either opposite pair extend. For recursive tetrahedral and octahedral fillings, the opposite-pair conclusion holds from separated lists of size at least three, with arbitrary edge deletions. If two such disks meet along the two spokes of a split four-cycle, every choice at the outer ends of the spokes extends under the same three-list hypotheses.",
    "claim_note": "The consolidated proofs received independent AI mathematical review. Two exhaustive implementations agree on the octahedral step. Lean formalization and independent human expert review are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the mathematical arguments, programs and exposition on 7–8 December 2026 and prepared this consolidation. Gemini 4 Neon independently reviewed the consolidated proofs, replayed the finite checks and tested the four-cycle arguments with separate code. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a49778b6eef5065ded7abda08dfbee8b9e15be3f/research/separated-three-list-coloring-planar-treewidth-three/v2",
    "source": "literature",
    "source_url": "https://combinatorialpress.com/article/ars/Volume%20058/volume-58-paper-15.pdf#page=4",
    "sourceCredit": "Riste Škrekovski, Problem 1, Ars Combinatoria 58 (2001), p. 172",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Škrekovski’s conjecture through proper edge precoloring on planar graphs of treewidth at most three and precoloring extension for specified filled suspensions.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The general planar treewidth-four case and the unrestricted conjecture remain open.",
    "proofSource": "PROOF.md",
    "keywords": "separated three-list coloring across triangles and four-cycles, choosability with separation, planar graphs, treewidth, precoloring extension",
    "references": [
      {
        "label": "Riste Škrekovski, *A note on choosability with separation for planar graphs*, Problem 1, p. 172",
        "url": "https://combinatorialpress.com/article/ars/Volume%20058/volume-58-paper-15.pdf#page=4"
      },
      {
        "label": "Zhanar Berikkyzy et al., *(4,2)-Choosability of Planar Graphs with Forbidden Structures*, Conjecture 1.1",
        "url": "https://arxiv.org/pdf/1512.03787v1#page=2"
      },
      {
        "label": "Jan Kratochvíl, Zsolt Tuza and Margit Voigt, *Brooks-type theorems for choosability with separation*, pp. 43–49",
        "url": "https://doi.org/10.1002/%28SICI%291097-0118%28199801%2927%3A1%3C43%3A%3AAID-JGT7%3E3.0.CO%3B2-G"
      },
      {
        "label": "Ilkyoo Choi, Bernard Lidický and Derrick Stolee, *On Choosability with Separation of Planar Graphs with Forbidden Cycles*, Theorems 2–3",
        "url": "https://arxiv.org/pdf/1303.2753v1#page=2"
      },
      {
        "label": "Jan Kratochvíl and Michal Vaner, *A note on planar partial 3-trees*, Theorem 1 and §2",
        "url": "https://arxiv.org/pdf/1210.8113v1#page=2"
      },
      {
        "label": "Tomás Correia, *Separated three-list coloring of planar graphs of treewidth at most three*, Theorems 1–2",
        "url": "https://doi.org/10.5281/zenodo.24953550"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24963170/files/separated-three-list-coloring-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24963170/files/separated-three-list-coloring-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "arbor-ehrhart-real-roots",
    "title": "Computer-assisted real-rootedness in [-1,0) for Ehrhart counting polynomials of all compositions (a,b,1,d)",
    "date": "2026-12-08",
    "published_at": "2026-12-08T22:42:34.405802Z",
    "edition": "4.0",
    "doi": "10.5281/zenodo.24988500",
    "summary": "The Ehrhart counting polynomial of every composition (a,b,1,d) has all roots in [−1,0), with a simple root at −1.",
    "short_description": "The Ehrhart counting polynomial of every composition (a,b,1,d) has all roots in [−1,0), with a simple root at −1.",
    "theorem": "Let \\(E_\\sigma(u)\\) be the Ehrhart counting polynomial of the composition polytope \\(Q_\\sigma\\). For all positive integers \\(a,b,d\\), \\(E_{(a,b,1,d)}\\) has all its roots in \\([-1,0)\\), and \\(-1\\) is simple. Dividing by \\(\\binom{a(u+1)}a\\) gives a quotient with \\(b+1+d\\) simple roots in \\((-1,0)\\). The limiting quotient as \\(a\\to\\infty\\) also has \\(b+1+d\\) simple roots in \\((-1,0)\\).\n\nThe two-part quotient and the quotient after appending a singleton strictly interlace. The same interlacing holds for their diagonal limits. At arbitrary length a finite Hilbert transform gives a recurrence for appending a singleton.\n\nThe earlier results on all three-part compositions, common strict interlacing through suffix weight seven, and the census through size 18 are included. So are the height-two arbor theorem with singleton internal vertices and arbitrary positive leaf weights, and the minimum of 76 in the specified three-parameter singleton arbor family with a nonreal pair.",
    "claim_note": "The four-part theorem combines independently machine-reviewed written proofs with exact Bernstein certificates. The finite censuses use exact Python computation. Human expert verification is pending. This edition has no Lean formalization.",
    "aiUse": "Gemini 4 Neon proposed the four-part beta bounds, the operator identities and the Pitman–Stanley example. OpenAI Codex (GPT-6, December 2026) rederived the proofs, supplied the limiting phase argument, regenerated the exact certificates and helped write the paper. A separate Codex session independently reviewed the proofs and replayed the calculations. Codex assisted with publication preparation. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/76a104a5fdc77e5b2432df0f98b3ca1b8a753874/research/arbor-ehrhart-real-roots/v4.0",
    "source": "literature",
    "source_url": "https://link.springer.com/article/10.1007/s00026-026-00812-2",
    "sourceCredit": "Christos A. Athanasiadis, Conjecture 1.4 (2026) and Frédéric Chapoton, Conjecture 2.2 (2025)",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Ehrhart theory",
    "importance_tier": "B",
    "importance_reason": "Theorem 11 proves the counting-root assertion of Athanasiadis’s Conjecture 1.4 for every composition (a,b,1,d) with positive a, b and d.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Athanasiadis’s conjecture remains open for unrestricted compositions, including the general family (a,b,2,d). The size-76 minimum is for the stated singleton-arbor family.",
    "proofSource": "PROOF.md",
    "keywords": "Real Ehrhart counting roots for four-part compositions (a,b,1,d), Ehrhart polynomials, integer compositions, arbor polytopes, polynomial interlacing, Bernstein certificates, lattice point enumeration",
    "references": [
      {
        "label": "Christos A. Athanasiadis, equation (1) and Conjecture 1.4",
        "url": "https://link.springer.com/article/10.1007/s00026-026-00812-2"
      },
      {
        "label": "Frédéric Chapoton, §1 and Conjecture 2.2",
        "url": "https://arxiv.org/pdf/2503.04247v2#page=12"
      },
      {
        "label": "Richard P. Stanley and Jim Pitman, equation (33) and Theorems 12–13",
        "url": "https://doi.org/10.1007/s00454-002-2776-6"
      },
      {
        "label": "Yuran Xiu, Theorem 1.1 and §3",
        "url": "https://hexagonmath.org/pdf/2610.00235v2"
      },
      {
        "label": "Edwin Chan, Corollary 1.2",
        "url": "https://aixiv.online/pdf/2611.03097#page=3"
      },
      {
        "label": "Tomás Correia, first edition, Theorems 1–3 (7 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24949357"
      },
      {
        "label": "Tomás Correia, second edition, Theorems 1–7 and Proposition 8 (8 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24960790"
      },
      {
        "label": "Tomás Correia, third edition, Theorems 1–10 and Proposition 11 (8 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24981018"
      }
    ],
    "files": [
      {
        "label": "Arithmetic replay",
        "url": "https://zenodo.org/records/24988500/files/arbor-ehrhart-real-roots-v4-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24988500/files/arbor-ehrhart-real-roots-v4-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "finite-metabelian-automorphism-norm-gap",
    "title": "Uniform automorphism-norm gaps for finite metabelian and nilpotent groups, with normal Sylow cases at six",
    "date": "2026-12-08",
    "published_at": "2026-12-08T00:27:36.622745Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24958752",
    "summary": "The paper bounds the proportion of automorphism-norm roots in finite metabelian and nilpotent groups and in several classes with a normal Sylow subgroup.",
    "short_description": "The paper bounds the proportion of automorphism-norm roots in finite metabelian and nilpotent groups and in several classes with a normal Sylow subgroup.",
    "theorem": "For an automorphism $\\phi$ of a finite group $H$ with $\\phi^n=1$, the length-$n$ norm sends $x$ to $x\\phi(x)\\cdots\\phi^{n-1}(x)$. A norm is proper if it takes a nonidentity value.\n\n- On a finite metabelian group a proper norm has root proportion at most $1-2^{-n}$. The index of a nontrivial generalized Hughes–Thompson subgroup is at most $2^n$ in that class.\n- On every finite nilpotent group the norm-root proportion is the product of the prime-power norm-root proportions on specified fixed subgroups of its Sylow factors. At six it is at most $7/8$ for a proper norm. In any profinite group with an open pronilpotent subgroup, a positive-measure set of sixth roots contains an open normal subgroup coset.\n- At six the proper root proportion is at most $255/256$ with a normal Sylow 3-subgroup. With a normal Sylow 2-subgroup $P$, it is at most $107/108$ if the Sylow 3-subgroups of $C_{H/P}(\\bar\\phi^3)$ are abelian.\n- With a normal Sylow 2-subgroup $P$, the bound is $11/12$ if all elements of 3-power order in the external extension $H\\rtimes C_6$ centralize $P'$. Cyclic $P'$ suffices, and the bound improves to $7/8$ if $P$ is abelian. A solvable group of order $2^{18}\\cdot 27$ has a proper ordinary sixth-root proportion of $989/1024$, so the bound $11/12$ can fail without the centralizer condition.",
    "claim_note": "The written proofs have independent AI mathematical review. GAP and Python verify finite examples and identities. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proofs, searched the literature and prepared the exposition and finite checks. Google Gemini independently reviewed the proofs and supplied the example after Theorem 5. Codex checked its sixth-power count with a separate program. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1ea34cc26643a401bd029864b49f122906722bf3/research/finite-metabelian-automorphism-norm-gap/editions/2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=178",
    "sourceCredit": "Alireza Abdollahi and Meisam Soleimani Malekan, Kourovka Notebook Problem 21.1 (2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Probabilistic group theory",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Kourovka Notebook Problem 21.1(a), with uniform norm gaps for several finite group classes.",
    "scope": "partial",
    "status_before": "open_problem",
    "remainsOpen": "The unrestricted automorphism-norm gap at six, including the case of all finite solvable groups, and the index-to-gap implication remain open.",
    "proofSource": "PROOF.md",
    "keywords": "sixth norm roots in finite groups, automorphism norms, finite metabelian groups, finite nilpotent groups, Sylow subgroups, profinite groups",
    "references": [
      {
        "label": "Kourovka Notebook, Problem 21.1(a), p. 178",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=178"
      },
      {
        "label": "Kourovka Notebook, Problem 14.53, p. 80",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=80"
      },
      {
        "label": "Abdollahi and Soleimani Malekan, Question 1.6, p. 73",
        "url": "https://www.advgrouptheory.com/journal/Volumes/13/AbdollahiMalekan.pdf#page=3"
      },
      {
        "label": "Soleimani Malekan, Theorem 3.3 and Remark 3.4, p. 66",
        "url": "https://www.advgrouptheory.com/journal/Volumes/23/Malekan.pdf#page=4"
      },
      {
        "label": "Lévai and Pyber, Conjecture 3",
        "url": "https://doi.org/10.1007/s000130050466"
      },
      {
        "label": "Correia, first edition, Theorem 1 and Corollary 2",
        "url": "https://doi.org/10.5281/zenodo.24946031"
      }
    ],
    "files": [
      {
        "label": "Finite verification replay",
        "url": "https://zenodo.org/records/24958752/files/finite-metabelian-automorphism-norm-gap-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24958752/files/finite-metabelian-automorphism-norm-gap-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "kuperberg-chord-conjecture",
    "title": "A computer-assisted 1.413 upper bound for enclosing convex polygons by chord quadrilaterals",
    "date": "2026-12-07",
    "published_at": "2026-12-07T22:40:06.309068Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24956924",
    "summary": "Every convex polygon fits in a quadrilateral with chord-parallel sides and area at most 1.413 times the polygon’s area.",
    "short_description": "Every convex polygon fits in a quadrilateral with chord-parallel sides and area at most 1.413 times the polygon’s area.",
    "theorem": "Let $P\\subset\\mathbb R^2$ be a convex polygon of positive area. There is a convex quadrilateral $Q$ containing $P$ with four genuine sides and $|Q|\\le (1413/1000)|P|$. Each side is parallel to a segment joining two distinct extreme vertices of $P$.",
    "aiUse": "OpenAI Codex (GPT-6 family, 7 December 2026) assisted the proof, literature review, code and exposition. Claude Opus independently audited the written proof and implementation, replayed the cover, and tested the geometric primitives with separate code. Tomás Correia takes responsibility for the published content.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d1d64f82fec51c6caa86b2116b5ff92ca0e827d2/research/kuperberg-chord-conjecture/v2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2610.08168v1#S2",
    "result_type": "bound",
    "status_before": "conjecture",
    "scope": "partial",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Vígh’s numbered chord conjecture. The factor 1.413 improves his general √2 bound in Theorem 4.1.",
    "assurance": "written_reviewed",
    "claim_note": "Written proof with independent AI review, exact rational replay and separate tests of the geometric primitives. Human expert review and Lean verification remain outstanding.",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Convex geometry",
    "keywords": "Chord quadrilaterals with area factor 1.413, convex polygons, Kuperberg quadrilateral conjecture, illumination bodies",
    "sourceCredit": "Włodzimierz Kuperberg posed the unrestricted problem in 1983. Viktor Vígh posed the chord conjecture in 2026.",
    "remainsOpen": "The bound 3/√5 and the characterization of equality in Vígh’s Conjecture 2.2 remain open. The complete cover awaits an independent implementation.",
    "references": [
      {
        "label": "Kuperberg (1983), Section 2, Theorem 1 and Problem on p. 60",
        "url": "https://doi.org/10.5169/seals-37185"
      },
      {
        "label": "Vígh (2026), Definition 2.1 and Conjecture 2.2",
        "url": "https://arxiv.org/html/2610.08168v1#S2"
      },
      {
        "label": "Vígh (2026), Theorem 4.1 and Remark 4.4",
        "url": "https://arxiv.org/html/2610.08168v1#S4"
      },
      {
        "label": "Hong, Ismailescu, Kwak and Park (2021), Theorem 3.1 and Observation 3.2",
        "url": "https://arxiv.org/abs/2108.00326v1"
      },
      {
        "label": "Fodor and Grundbacher (2026), Theorem 1.1",
        "url": "https://doi.org/10.1016/j.disc.2026.115087"
      },
      {
        "label": "Schubr (2026), edition 1, Theorems 1.1, 1.3–1.6 and Proposition 7.1",
        "url": "https://research.luminaryoddities.org/strict-local-maximum-kuperberg-quadrilateral-ratio-chord-quadrilaterals-hexagons/v/1"
      },
      {
        "label": "Schwarz, Teich, Vainshtein, Welzl and Evans (1995), both optimality conditions, p. 434",
        "url": "https://doi.org/10.1145/220279.220338"
      },
      {
        "label": "Werner (1994), definition of illumination bodies, p. 258",
        "url": "https://matwbn.icm.edu.pl/ksiazki/sm/sm110/sm11035.pdf#page=2"
      },
      {
        "label": "Correia (7 December 2026), first edition, Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24944320"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "1b78546f20c4681f8584288321e7e37e26e969d087214034c7250ec3eadc0ec9",
    "files": [
      {
        "label": "Exact rational replay",
        "url": "https://zenodo.org/records/24956924/files/kuperberg-chord-conjecture-replay.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "mixed-list-coloring-distant-matching-edges",
    "title": "Mixed list coloring near distant matching edges and across square boundaries",
    "date": "2026-12-07",
    "published_at": "2026-12-07T22:08:48.932046Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24955854",
    "summary": "Mixed lists color 15-sparse sets through order 122 or with at most 34 singletons, and two precolored squares extend at sharp distance five in bipartite regions.",
    "short_description": "Mixed lists color 15-sparse sets through order 122 or with at most 34 singletons, and two precolored squares extend at sharp distance five in bipartite regions.",
    "theorem": "**Theorem 10 (Sharp two-square extension).** Let $H$ be a bipartite planar graph with two vertex-disjoint four-cycles at distance at least five in $H$. Give the uncolored vertices lists of size at least four, except for an independent set with lists of size at least three. Every proper coloring of the two cycles extends to a coloring from the uncolored lists. The distance five is best possible, even for facial cycles.\n\n**Theorem 11 (Several square boundaries).** With the same list hypotheses, any proper coloring of a family of four-cycles at pairwise distance at least thirteen in $H$ extends. A single four-cycle can be prescribed with lists of size at least three everywhere else.\n\n**Corollary 12 (Gluing across a bipartite region).** Suppose $G$ is the union of a bipartite planar subgraph $H$ and pairwise vertex-disjoint subgraphs $G_1,\\ldots,G_r$. Suppose that $H\\cap G_i$ is exactly a four-cycle $C_i$, and that the $C_i$ have pairwise distance at least thirteen in $H$, or at least five if $r=2$. Let $L$ be a mixed assignment on $G$, with the three-list vertices of $H$ off the $C_i$ independent in $H$. Then every choice of proper list colorings of the $G_i$ extends to a proper list coloring of $G$. In particular, if each $G_i$ satisfies Corollary 2 with its restricted lists, $G$ is colorable. Moreover, such a decomposition with every $G_i$ on a proper vertex subset is impossible in a vertex-minimal uncolorable mixed instance.\n\nFor the triangle-free planar host, let the three-list set be a union of isolated vertices and edges, with distinct components at distance at least fifteen whenever at least one is an edge. Every mixed assignment is colorable if the host has at most 122 vertices or if the three-list set has at most 34 singleton components. Sections 2–6 of the PDF give the matching, order and separator theorems and their proofs.",
    "claim_note": "Written proofs with independent machine review. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6, 7 December 2026) assisted source reading, proof development, checker implementation and exposition. A separate Codex session reviewed the proofs and implemented the independent checker. Codex prepared the release. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/7a06385c2182ecf9c9dc3c9721c5ec1c1df81f1d/research/mixed-list-coloring-distant-matching-edges/v2",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/1910.12480v3",
    "sourceCredit": "Jianzhang Hu and Xuding Zhu, Conjecture 1 (2019, corrected 2024)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph coloring",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Hu and Zhu’s Conjecture 1. The paper proves bounds for sparse three-list sets and extends square precolors in bipartite planar regions under mixed lists.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Hu and Zhu’s conjecture for arbitrary induced bipartite three-list sets remains open. The unrestricted 15-sparse colorability claim still needs a valid justification beyond the cases proved here.",
    "proofSource": "PROOF.md",
    "keywords": "mixed list coloring across square boundaries, triangle-free planar graphs, precoloring extension, list coloring, sparse matchings",
    "references": [
      {
        "label": "Hu and Zhu, Conjecture 1 and the corrected Theorems 2–3",
        "url": "https://arxiv.org/html/1910.12480v3"
      },
      {
        "label": "Hartke et al., Definition 3 and Theorems 4 and 8",
        "url": "https://arxiv.org/pdf/2609.00280v1#page=2"
      },
      {
        "label": "Alon and Tarsi, Theorem 1.1 and Corollary 3.4",
        "url": "https://kostochk.web.illinois.edu/math581/Alon-Tarsi92.pdf#page=2"
      },
      {
        "label": "Erdős, Rubin and Taylor, degree-choosability, pp. 140–142",
        "url": "https://www.renyi.hu/~p_erdos/1980-07.pdf#page=18"
      },
      {
        "label": "Dvořák and Lidický, Theorem 1.4",
        "url": "https://arxiv.org/pdf/1505.07296v1#page=4"
      },
      {
        "label": "Postle and Thomas, Definition 3.5 and Theorem 3.18",
        "url": "https://arxiv.org/pdf/1609.06749v2#page=18"
      },
      {
        "label": "Correia, previous edition, 7 December 2026",
        "url": "https://doi.org/10.5281/zenodo.24943524"
      }
    ],
    "files": [
      {
        "label": "Finite graph replay",
        "url": "https://zenodo.org/records/24955854/files/mixed-list-coloring-distant-matching-edges-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24955854/files/mixed-list-coloring-distant-matching-edges-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "hu-zhu-triangle-free-planar-list-stage-1",
    "title": "A nine-vertex counterexample to Hartke et al.’s boundary list-coloring theorem (arXiv:2609.00280v1, Theorem 8)",
    "date": "2026-12-07",
    "published_at": "2026-12-07T15:06:45.309722+00:00",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24942260",
    "compendiumCitation": "@incollection{hu-zhu-triangle-free-planar-list-stage-1,\n  author = {Correia, Tomás},\n  title = {A nine-vertex counterexample to Hartke et al.’s boundary list-coloring theorem (arXiv:2609.00280v1, Theorem 8)},\n  booktitle = {Computational Mathematics Notes and Partial Results — 2026-12},\n  year = {2026},\n  url = {https://www.tomdco.com/research/hu-zhu-triangle-free-planar-list-stage-1},\n  doi = {10.5281/zenodo.24942260}\n}\n",
    "markdownOnly": true,
    "summary": "A nine-vertex triangle-free plane graph refutes Hartke et al.’s boundary list-coloring theorem as stated in version 1.",
    "short_description": "A nine-vertex triangle-free plane graph refutes Hartke et al.’s boundary list-coloring theorem as stated in version 1.",
    "theorem": "The plane graph and lists below satisfy the hypotheses of Theorem 8 as stated in arXiv:2609.00280v1, but the graph obtained by deleting the edges of the precolored path has no proper list coloring.",
    "aiUse": "OpenAI Codex assisted source reading, construction, checking, independent machine review, and exposition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3617720b5dfb667364ccb41610a7d031fa984ee2/research/hu-zhu-triangle-free-planar-list-stage-1",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2609.00280v1#page=2",
    "result_type": "disproof_counterexample",
    "status_before": "exercise",
    "scope": "supporting",
    "importance_tier": "D",
    "importance_reason": "The example leaves a pentagon with just two available colors after precoloring the path.",
    "files": [],
    "assurance": "exact_computation",
    "claim_note": "Machine-reviewed only. Two Python checks agree with the parity proof. Human and Lean verification are pending.",
    "subject_area": "05 Combinatorics",
    "subject": "Graph coloring",
    "keywords": "list coloring, plane graphs, precoloring",
    "sourceCredit": "Stephen G. Hartke, Yupei Li, Joseph Pappe, Fares Soufan, Lin Tian and Zimu Xiang stated Theorem 8.",
    "remainsOpen": "Theorem 4 and Hu–Zhu Conjecture 1 require three- and four-element lists throughout. This example leaves both unresolved.",
    "references": [
      {
        "label": "Hartke et al. (2026), Definitions 3, 5 and 6, Remark 7, and Theorems 4 and 8",
        "url": "https://arxiv.org/pdf/2609.00280v1#page=2"
      },
      {
        "label": "Hu and Zhu (2024), Conjecture 1",
        "url": "https://arxiv.org/html/1910.12480v3"
      }
    ]
  },
  {
    "slug": "smooth-gorenstein-gamma",
    "title": "Gamma-positivity and simple negative roots of smooth Gorenstein Ehrhart numerators through degree six and at index at least the degree: a computer-assisted proof",
    "date": "2026-12-07",
    "published_at": "2026-12-07T20:25:49.028597Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24951707",
    "previousDoi": "10.5281/zenodo.24939219",
    "summary": "Through Ehrhart degree six and at index at least the degree, smooth Gorenstein polytopes have gamma-positive numerators with simple negative roots.",
    "short_description": "Through Ehrhart degree six and at index at least the degree, smooth Gorenstein polytopes have gamma-positive numerators with simple negative roots.",
    "theorem": "Let $P$ be a smooth Gorenstein lattice polytope with Ehrhart degree $s$ and Gorenstein index $r$. If $s\\le 6$, its Ehrhart numerator is gamma-positive and has $s$ distinct strictly negative real roots. In degree six the sharp bounds are $\\gamma_1\\ge30$, $\\gamma_2\\ge90$, and $\\gamma_3\\ge20$, all attained by $\\Delta_6\\times\\Delta_6$.\n\nIf $s\\ge3$ and $r\\ge s$, the numerator also has $s$ distinct strictly negative real roots. For $0\\le i\\le\\lfloor s/2\\rfloor$, the gamma coefficients of the three possible types are\n$$\n\\gamma_i(P)=\\binom{s}{2i}\\begin{cases}\n4^i & P\\cong 2\\Delta_{2s-1},\\\\\n\\binom{2i}{i} & P\\cong\\Delta_s\\times\\Delta_s,\\\\\n\\tfrac12\\bigl(4^i+\\binom{2i}{i}\\bigr) & P\\cong W_s.\n\\end{cases}\n$$\nHere $\\Delta_s$ is the standard unimodular simplex and $W_s$ is the Cayley sum of $2\\Delta_s$ and $s-1$ copies of $\\Delta_s$ over the unimodular $(s-1)$-simplex. The product $\\Delta_s\\times\\Delta_s$ gives the lower bound $\\binom{s}{2i}\\binom{2i}{i}$, and it is the unique equality type for every $i\\ge1$.",
    "claim_note": "Exact computation through degree six and a written proof at index at least the degree, both independently machine-reviewed. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 7 December 2026) assisted with the reductions, programming, exact computations and draft. A separate Codex session independently reviewed the proofs and replayed the computation. Codex prepared the article and publication artifacts. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3255dbe469a823a5ebbf72d5b271932c0a468521/research/smooth-gorenstein-gamma/v2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2610.06419v1#Thmconjecture1",
    "sourceCredit": "Hidefumi Ohsugi and Akiyoshi Tsuchiya, Conjecture 1.1 (5 October 2026)",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Ehrhart theory",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Ohsugi and Tsuchiya’s Conjecture 1.1. The proof covers Ehrhart degree through six and Gorenstein index at least the Ehrhart degree.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "The finite computation relies on the published classification and its coordinate lists. The range of Ehrhart degree at least seven with index smaller than the degree lies outside these results.",
    "proofSource": "PROOF.md",
    "keywords": "gamma-positivity through Ehrhart degree six and at large Gorenstein index, Ehrhart theory, smooth Gorenstein lattice polytopes, Ehrhart h*-polynomials, lattice point enumeration",
    "references": [
      {
        "label": "Hidefumi Ohsugi and Akiyoshi Tsuchiya (2026), Conjecture 1.1 and Corollaries 1.3 and 1.5",
        "url": "https://arxiv.org/html/2610.06419v1#Thmconjecture1"
      },
      {
        "label": "Benjamin Lorenz and Benjamin Nill, Theorem 3.2 and Table 1",
        "url": "https://arxiv.org/html/1303.2138v1"
      },
      {
        "label": "Mikkel Øbro (2007), §§2 and 5, classification of smooth Fano polytopes",
        "url": "https://arxiv.org/html/0704.0049v1"
      },
      {
        "label": "Michel Brion (1988), Theorem 2.2, vertex-cone identity",
        "url": "https://numdam.org/articles/10.24033/asens.1572/"
      },
      {
        "label": "Benjamin Lorenz’s higher-index coordinates",
        "url": "https://polymake.org/polytopes/blorenz/smoothgorenstein/"
      },
      {
        "label": "Andreas Paffenholz’s simple smooth reflexive coordinates",
        "url": "https://polymake.org/polytopes/paffenholz/www/fano.html"
      },
      {
        "label": "Jim Pitman and Richard P. Stanley, equation (33)",
        "url": "https://math.mit.edu/~rstan/papers/parkpoly.pdf"
      },
      {
        "label": "Nicolas Avila, Luis Ferroni and Alejandro H. Morales, Theorems 1.2 and 1.3",
        "url": "https://www.mat.univie.ac.at/~slc/wpapers/FPSAC2026/28.pdf"
      },
      {
        "label": "First edition, Theorem 1 (7 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24939219"
      }
    ],
    "files": [
      {
        "label": "Arithmetic replay",
        "url": "https://zenodo.org/records/24951707/files/smooth-gorenstein-gamma-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24951707/files/smooth-gorenstein-gamma-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "planar-graphs-chorded-six-dp4",
    "title": "Finite simple planar graphs without chorded six-cycles are DP-4-colorable",
    "date": "2026-12-07",
    "published_at": "2026-12-07T13:21:50.567274Z",
    "edition": "1.1",
    "doi": "10.5281/zenodo.24936193",
    "summary": "Every finite simple planar graph without a chorded six-cycle is DP-4-colorable.",
    "short_description": "Every finite simple planar graph without a chorded six-cycle is DP-4-colorable.",
    "theorem": "**Theorem 1 (Fang–Huang–Wang–Wang, Conjecture 1.7).** Every finite simple planar graph without a chorded six-cycle is DP-4-colorable. Here a chorded six-cycle means a six-cycle with an edge between nonconsecutive cycle vertices. [Exact conjecture, arXiv v1, §1, p. 4](https://arxiv.org/pdf/2502.18089v1#page=4)\n\n**Theorem 2 (extension form).** For every finite simple planar graph without a chorded six-cycle, every coloring of a triangle in a four-fold correspondence cover extends to the whole graph. A four-fold cover assigns a four-element fiber to every vertex and a matching of forbidden pairs across each graph edge. A coloring chooses one element per fiber and avoids all forbidden pairs.",
    "claim_note": "Machine-reviewed written proof. Lean kernel-checks two local fan-coloring lemmas. Human expert review of the global theorems is pending.",
    "aiUse": "OpenAI Codex (GPT-6, 6 December 2026) searched the literature and developed, wrote and checked the proof. Separate Codex sessions reviewed the mathematics and reran the local checks. An independent cross-family review by Gemini 4 Neon audited the written proof and reran the exhaustive local checks. OpenAI Codex prepared and verified this editorial revision. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c8598eff8fdb4d3a6ce4656c32e2fcd4acdff982/research/planar-graphs-chorded-six-dp4/v1.1",
    "source": "arxiv",
    "source_url": "https://arxiv.org/pdf/2502.18089v1#page=4",
    "sourceCredit": "Huihui Fang, Danjun Huang, Tao Wang and Weifan Wang, Conjecture 1.7 (2024)",
    "result_type": "proof_of_conjecture",
    "assurance": "lean_partial",
    "subject_area": "05 Combinatorics",
    "subject": "Graph coloring",
    "importance_tier": "A",
    "importance_reason": "The paper proves the full Conjecture 1.7 of Fang, Huang, Wang and Wang.",
    "scope": "full",
    "status_before": "conjecture",
    "remainsOpen": "The two theorems cover the full stated class. The result concerns correspondence coloring and four-fold triangle extension. The proof leaves the broader variable-degeneracy extension of Fang et al. outside its scope.",
    "proofSource": "PROOF.md",
    "keywords": "DP-4-colorability of chorded-six-free planar graphs, correspondence coloring, planar graphs, discharging, triangle extension",
    "references": [
      {
        "label": "Fang, Huang, Wang and Wang (2024), Conjecture 1.7, Theorem 1.4 and Figure 4",
        "url": "https://arxiv.org/pdf/2502.18089v1#page=4"
      },
      {
        "label": "Dvořák and Postle (2018), §1.3",
        "url": "https://arxiv.org/pdf/1508.03437v2#page=8"
      },
      {
        "label": "Hu, Huang, Wang and Wu (2018), Theorem 1",
        "url": "https://doi.org/10.1016/j.dam.2018.03.014"
      },
      {
        "label": "Huang and Qi (2021), Theorem 1.1",
        "url": "https://ccj.pku.edu.cn/Article/DownLoad?id=315399067&type=ArticleFile#page=3"
      },
      {
        "label": "Bernshteyn, Kostochka and Pron (2016), Definition 6 and Theorem 9",
        "url": "https://arxiv.org/pdf/1609.00763v1#page=5"
      },
      {
        "label": "Sittitrai and Nakprasit (2022), Theorems 1.1–1.2",
        "url": "https://doi.org/10.1016/j.disc.2022.112942"
      }
    ],
    "files": [
      {
        "label": "Lean and Python replay",
        "url": "https://zenodo.org/records/24936193/files/planar-graphs-chorded-six-dp4-replay.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24936193/files/planar-graphs-chorded-six-dp4-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "hyperbolic-weak-aj",
    "title": "A computer-assisted proof that the order-eight minimum colored Jones recurrence of 7_7 specializes to the full A-polynomial",
    "date": "2026-12-06",
    "published_at": "2026-12-06T21:33:40.180587Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24907364",
    "summary": "For the knot 7₇, the minimum colored Jones recurrence has order eight and specializes to the full A-polynomial.",
    "short_description": "For the knot 7₇, the minimum colored Jones recurrence has order eight and specializes to the full A-polynomial.",
    "theorem": "Let $J(n;t)$ be the zero-framed reduced colored Jones polynomial in dimension $n$ of the $21/8$ rational $4$-plat marking of $7_7$, with braid $\\sigma_2^2\\sigma_1^{-1}\\sigma_2\\sigma_1^{-1}\\sigma_2^2$. Put $M=t^{-2n}$ and let $L$ be the forward shift. Over $\\mathbb C(t,M)[L;\\sigma]$, with $\\sigma(t)=t$ and $\\sigma(M)=t^{-2}M$, the homogeneous eventual annihilator ideal of $J$ has an order-eight generator. Its primitive specialization at $t=-1$ is associated to the full marked classical $A$-polynomial in $\\mathbb C(M)[L^{\\pm1}]$, including the abelian factor $L-1$. In particular the generic-meridian eigenvalue zero sets agree.",
    "aiUse": "OpenAI Codex (GPT-6 family, 6 December 2026) developed the derivation, implementation and exposition. A fresh Codex session reviewed the mathematics, replayed the certificates and recomputed key checks with separate code. A further Codex session prepared the paper and replayed the checks for publication. Tomás Correia takes responsibility for the published content.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a35972398fa932364a9c64079d1bfcc9933531c6/research/hyperbolic-weak-aj",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2611.26905v1#S1",
    "result_type": "proof_of_conjecture",
    "status_before": "conjecture",
    "scope": "partial",
    "importance_tier": "B",
    "importance_reason": "The order-eight AJ equality for 7₇ settles a previously unresolved instance of the hyperbolic Weak AJ conjecture.",
    "assurance": "exact_computation",
    "claim_note": "Machine-reviewed written proof with exact computational certificates and a separate independent machine review. Human expert and Lean verification remain pending.",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Geometric topology",
    "keywords": "AJ equality for the marked knot 7_7, colored Jones polynomial, A-polynomial, two-bridge knots, q-holonomic sequences, exact computation",
    "sourceCredit": "Stavros Garoufalidis posed the AJ conjecture. RJ Acuña formulates Weak AJ and identifies the open hyperbolic scope. Thang T. Q. Lê and Anh T. Tran list this knot as an exception to their criterion.",
    "remainsOpen": "The theorem concerns the marked hyperbolic knot 7_7. The general hyperbolic Weak AJ conjecture remains open.",
    "references": [
      {
        "label": "Garoufalidis (2004), §2.2, Conjecture 2",
        "url": "https://arxiv.org/pdf/math/0306230v4#page=7"
      },
      {
        "label": "Acuña (2026), Introduction, Conjecture 2 and Theorem 2",
        "url": "https://arxiv.org/html/2611.26905v1#S1"
      },
      {
        "label": "Lê and Tran (2015), Conjecture 1 and Remark 0.1",
        "url": "https://letu.math.gatech.edu/Papers/On_AJ_conjecture.pdf#page=2"
      },
      {
        "label": "Lê and Zhang (2017), Corollaries 1.8–1.9 and printed p. 162",
        "url": "https://msp.org/agt/2017/17-1/agt-v17-n1-p07-p.pdf#page=6"
      },
      {
        "label": "Detcherry and Garoufalidis (2020), Theorem 1.1 and Question 1.3",
        "url": "https://arxiv.org/pdf/1903.01732#page=4"
      },
      {
        "label": "Nguyen (2026), Theorem 6.2(4)",
        "url": "https://hexagonmath.org/pdf/2612.00050v3#page=25"
      },
      {
        "label": "Li, Li and Sun (2026), Theorem 1.1",
        "url": "https://arxiv.org/html/2611.24826v1#S1"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "9e399c6405f5151fa0963d7eceb68e795e4487366fa6620bf324ed1651133ba0",
    "files": [
      {
        "label": "Certificates and replay",
        "url": "https://zenodo.org/records/24907364/files/hyperbolic-weak-aj-certificates.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "ribbon-cabling-genus-gap",
    "title": "Genus bounds and partial classifications of ribbon predecessors of cables",
    "date": "2026-12-07",
    "published_at": "2026-12-07T12:19:23.610681Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.24933256",
    "summary": "Floer and Alexander restrictions bound cable predecessor genus, with sharp bounds and partial classifications for specified figure-eight cables.",
    "short_description": "Floer and Alexander restrictions bound cable predecessor genus, with sharp bounds and partial classifications for specified figure-eight cables.",
    "theorem": "We give partial progress on Hom and Park's genus conjecture for ribbon predecessors of cables. Winding-two Alexander and Floer restrictions, signature jumps and reciprocal Alexander factors constrain predecessor genus, with sharp examples at essential height zero. A joint deck and conjugation summand in branched-cover Floer homology excludes Montesinos and quasi-alternating representatives in specified concordance classes. We determine the sharp nontorus genus floor for cables of a figure-eight stabilized by inverse prime-parameter torus pairs at nonunit framing or prime winding and classify predecessors in the stated cases. For odd winding, we determine the exact cable concordance genus for companions smoothly concordant to the figure-eight. At unit framing, the stabilized family has sharp genus floor equal to the winding among nontrivial predecessors, each of which is in the stated class of iterated cables. The proofs are written arguments with finite computational checks.",
    "claim_note": "The written arguments have independent AI review. The computations verify the stated finite arithmetic and matrix fixtures. Human expert and Lean kernel verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, 6–7 December 2026) developed and wrote the proofs, checked references and prepared the finite replays. Separate Codex sessions independently reviewed the component proofs and reproduced the indicated finite checks. Another Codex session assembled and revised this edition and replayed the combined archive. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2ce7954142135d52811dac02280884fc6d634e06/research/ribbon-cabling-genus-gap/v3",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2608.06625v1#S1",
    "sourceCredit": "Jennifer Hom and JungHwan Park, Conjecture 1.8 (6 August 2026)",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Hom and Park’s Conjecture 1.8 through genus bounds and Floer obstructions and sharp bounds for the stated figure-eight cable families.",
    "scope": "partial",
    "status_before": "conjecture",
    "remainsOpen": "Hom and Park’s Conjecture 1.8 remains open in general. For the stabilized figure-eight family, a graph-knot alternative remains at even winding above two and nonunit framing. At unit framing and composite winding, realizability of longer iterated-cable chains remains open.",
    "proofSource": "PROOF.md",
    "keywords": "Genus bounds and partial classifications of ribbon predecessors of cables, ribbon concordance, concordance genus, cable knots, Alexander polynomial, Levine–Tristram signature, branched double covers, Heegaard Floer homology, JSJ decomposition",
    "references": [
      {
        "label": "Jennifer Hom and JungHwan Park, Conjecture 1.8 and Theorems 1.9–1.10 (2026)",
        "url": "https://arxiv.org/html/2608.06625v1"
      },
      {
        "label": "Ian Zemke, Theorem 1.7 and §4, equation (14) (2019)",
        "url": "https://annals.math.princeton.edu/wp-content/uploads/annals-v190-n3-p05-s.pdf#page=14"
      },
      {
        "label": "Jonathan Hanselman, Theorem 13 and §8.1 (2026)",
        "url": "https://arxiv.org/html/2609.17739v1"
      },
      {
        "label": "Jonathan Hanselman and Liam Watson, Theorem 1 and Propositions 11–12",
        "url": "https://arxiv.org/html/1908.04397v1"
      },
      {
        "label": "Ina Petkova, Theorem 4 and §5",
        "url": "https://arxiv.org/html/0911.2679v3#S5"
      },
      {
        "label": "Ethan Farber, Braeden Reinoso and Luya Wang, Theorem A (2024)",
        "url": "https://msp.org/gt/2024/28-9/gt-v28-n9-p07-p.pdf"
      },
      {
        "label": "Litherland, Theorem 2",
        "url": "https://webhomes.maths.ed.ac.uk/~v1ranick/papers/litherland.pdf#page=5"
      },
      {
        "label": "Kearney, Lemma 1 and Proposition 4",
        "url": "https://nyjm.albany.edu/j/2014/20-47p.pdf"
      },
      {
        "label": "Livingston, Theorem 2.2",
        "url": "https://msp.org/agt/2004/4-1/agt-v4-n1-p01-p.pdf#page=5"
      },
      {
        "label": "Dai, Kang, Mallick, Park and Stoffregen, Table 1 and Lemma 5.2",
        "url": "https://arxiv.org/html/2207.14187v2"
      },
      {
        "label": "Correia, first edition (6 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24904035"
      },
      {
        "label": "Correia, version 2.0 (7 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24917199"
      }
    ],
    "files": [
      {
        "label": "Arithmetic and matrix replay",
        "url": "https://zenodo.org/records/24933256/files/ribbon-cabling-genus-gap-replay-v3.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24933256/files/ribbon-cabling-genus-gap-sources-v3.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "tree-odd-cycle-ramsey-threshold",
    "title": "Explicit tree-odd-cycle Ramsey bounds and computer-assisted thresholds through length 21",
    "date": "2026-12-07",
    "published_at": "2026-12-07T08:11:43.199461Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.24920487",
    "summary": "We determine tree–odd-cycle Ramsey thresholds at every odd cycle length from 5 through 21 and give explicit upper bounds for all odd lengths.",
    "short_description": "We determine tree–odd-cycle Ramsey thresholds at every odd cycle length from 5 through 21 and give explicit upper bounds for all odd lengths.",
    "theorem": "Let $f(m)$ be the least order from which $R(T_n,C_m)=2n-1$ holds for every $n$-vertex tree and every larger order. For all odd $m\\ge5$, $f(m)\\le\\lceil(2+\\sqrt2)m/4\\rceil$ and $f(m)\\le m-1-\\lfloor(\\sqrt{8m+9}-1)/4\\rfloor$. At odd lengths $5,7,9,11,13,15,17,19,21$, the exact values are $3,5,6,7,9,10,11,13,14$, respectively. For odd $m\\ge1000$, $f(m)\\le\\lceil17071m/20000\\rceil$. Copies are ordinary subgraphs.",
    "aiUse": "OpenAI Codex (GPT-6, session model variant unspecified) derived and checked the deductions, wrote and ran the computations, checked the literature, and assembled and edited the paper. Separate Codex sessions independently reviewed the component proofs and the consolidation.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/7895717d2ee758660a7391aeb37a698a85b24beb/research/tree-odd-cycle-ramsey-threshold/v3",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2607.17831v1#S1",
    "result_type": "bound",
    "status_before": "conjecture",
    "scope": "partial",
    "importance_tier": "B",
    "importance_reason": "The exact finite thresholds and explicit upper bounds advance Huang, Zhang and Chen’s Conjecture 1.",
    "assurance": "written_reviewed",
    "claim_note": "Written and computer-assisted proofs of partial results on the tree-odd-cycle threshold conjecture. The consolidated edition has independent machine review. Separate computations audit the finite checks. Human expert review and Lean kernel verification of the Ramsey statements remain outstanding.",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "Ramsey theory, trees, odd cycles, circumference, graph closure",
    "sourceCredit": "Burr, Erdős, Faudree, Rousseau and Schelp posed the threshold question in 1982. Huang, Zhang and Chen formulated Conjecture 1.",
    "remainsOpen": "The full conjecture remains open. Lin and You prove the sharp eventual threshold with an unspecified cutoff.",
    "references": [
      {
        "label": "Burr, Erdős, Faudree, Rousseau and Schelp, p. 511",
        "url": "https://www.renyi.hu/~p_erdos/1982-28.pdf#page=11"
      },
      {
        "label": "Huang, Zhang and Chen, Conjecture 1",
        "url": "https://arxiv.org/html/2607.17831v1#S1"
      },
      {
        "label": "Lin and You, Theorem 1.3 and concluding remarks",
        "url": "https://arxiv.org/html/2609.00944v2"
      },
      {
        "label": "Füredi and Gunderson, Theorem 1 and equation (1)",
        "url": "https://arxiv.org/pdf/1310.6766#page=3"
      },
      {
        "label": "Füredi, Kostochka, Luo and Verstraëte, Theorem 2.2",
        "url": "https://arxiv.org/pdf/1704.02866v1#page=3"
      },
      {
        "label": "Wood, Theorem 1",
        "url": "https://arxiv.org/html/2609.17877v1#S1"
      },
      {
        "label": "Correia, version 1.0, 6 December 2026",
        "url": "https://doi.org/10.5281/zenodo.24900666"
      },
      {
        "label": "Correia, version 2.0, 6 December 2026",
        "url": "https://doi.org/10.5281/zenodo.24902100"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "f70b80d060e31389c888bf407e025bb71b91c542ae527f32ad39b56426eb6d16",
    "files": [
      {
        "label": "Article sources, certificates and replay",
        "url": "https://zenodo.org/records/24920487/files/tree-odd-cycle-ramsey-threshold-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "famed-six-census-exceptions",
    "title": "The Andersen–Kashaev volume conjecture in Wong’s formulation for all 59,924 hyperbolic HTLinks knot labels through fourteen crossings: a computer-verified proof",
    "date": "2026-12-07",
    "published_at": "2026-12-07T06:32:35.155364Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24917893",
    "summary": "Wong’s formulation of the Andersen–Kashaev volume conjecture holds for all 59,924 hyperbolic HTLinks knots through fourteen crossings.",
    "short_description": "Wong’s formulation of the Andersen–Kashaev volume conjecture holds for all 59,924 hyperbolic HTLinks knots through fourteen crossings.",
    "theorem": "Wong’s Conjecture 1.13 holds for each hyperbolic knot label $K$ through fourteen crossings in the pinned Hoste–Thistlethwaite census. For each of the 17,801 labels with more than 23 initial tetrahedra, an ordered witness uses that original exterior. The exterior admits an ordered ideal triangulation $X$ with nonempty angle space and a Jones function $\\mathfrak J_X\\colon\\mathbb R_{>0}\\times\\mathscr U\\to\\mathbb C$, where $\\mathscr U$ is an open horizontal band in $\\mathbb C$. For every $\\alpha\\in\\mathscr A_X$ and $\\hbar>0$ the conclusions are\n\n$$\n|\\mathscr Z_\\hbar(X,\\alpha)|=\n\\left|\\int_{\\mathbb R+i\\mu_X(\\alpha)}\\mathfrak J_X(\\hbar,w)\n\\exp\\!\\left(\\frac{w\\lambda_X(\\alpha)}{4\\pi\\hbar}\\right)\\,dw\\right|,\n\\qquad\n\\lim_{\\hbar\\to0^+}2\\pi\\hbar\\log|\\mathfrak J_X(\\hbar,0)|\n=-\\operatorname{Vol}(S^3\\setminus K).\n$$\n\nHere $\\mu_X$ and $\\lambda_X$ are the angular holonomies of the actual meridian and preferred longitude.",
    "aiUse": "OpenAI Codex (GPT-6 family, 6–7 December 2026) developed and ran the computations, drafted the exposition and recomputed key checks in separate review sessions. Tomás Correia takes responsibility for the published content.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/091caad9df22a4f18b3588b3930c650299521564/research/famed-six-census-exceptions/v2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2512.23198v1#S1.SS2",
    "result_type": "proof_of_conjecture",
    "status_before": "conjecture",
    "scope": "partial",
    "importance_tier": "B",
    "importance_reason": "The census verification is partial progress on the Andersen–Kashaev volume conjecture for all hyperbolic knots.",
    "assurance": "exact_computation",
    "claim_note": "Computer-verified with independent machine review. Human expert review and Lean verification remain pending.",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Geometric topology",
    "keywords": "Andersen–Kashaev volume conjecture for the fourteen-crossing HTLinks census, Teichmüller TQFT, FAMED triangulations, hyperbolic knots, interval verification",
    "sourceCredit": "Jørgen Ellegaard Andersen and Rinat Kashaev posed the volume conjecture. Ka Ho Wong gave the exact formulation in Conjecture 1.13.",
    "remainsOpen": "The general conjecture and the separate H-triangulation statement of Andersen and Kashaev’s Conjecture 1(2) remain outside this census result. The interval reruns share the SnapPy verification kernel.",
    "references": [
      {
        "label": "Andersen and Kashaev (2011 preprint), Conjecture 1 and Theorem 5",
        "url": "https://arxiv.org/abs/1109.6295v2"
      },
      {
        "label": "Wong (2025), Conjecture 1.13 and Corollary 1.16",
        "url": "https://arxiv.org/html/2512.23198v1#S1.SS2"
      },
      {
        "label": "Wong (2025), Definitions 1.1 and 1.5",
        "url": "https://arxiv.org/html/2512.23198v1#S1.SS1"
      },
      {
        "label": "Ben Aribi, Guilloux and Wong (2025), Theorem 3.1 and the six exceptions",
        "url": "https://arxiv.org/html/2512.17437v1#S3.SS4"
      },
      {
        "label": "Abe, Kegel and Weiss (2026), Table 4",
        "url": "https://nyjm.albany.edu/j/2026/32-19p.pdf#page=13"
      },
      {
        "label": "Dimofte and Garoufalidis (2013), Appendix D",
        "url": "https://arxiv.org/html/1202.6268#A4"
      },
      {
        "label": "Correia (6 December 2026), v1.0, Theorem 1 and Corollary 2",
        "url": "https://doi.org/10.5281/zenodo.24900319"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "8e60d34fa61bbf521eb773eed98e239bf2001c95c0fd0bd6afbc7cc23c256dfe",
    "files": [
      {
        "label": "Certificates and replay",
        "url": "https://zenodo.org/records/24917893/files/famed-six-census-exceptions-v2-certificates.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "odd-pretzel-slice-torus",
    "title": "One-half orientation-average bounds and exact slice–torus values for families of odd pretzel knots, with computer-assisted comparison obstructions",
    "date": "2026-12-07",
    "published_at": "2026-12-07T09:04:21.612390Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24921947",
    "summary": "Cobordisms give one-half orientation-average bounds and exact slice–torus values for specified families of odd pretzel knots.",
    "short_description": "Cobordisms give one-half orientation-average bounds and exact slice–torus values for specified families of odd pretzel knots.",
    "theorem": "For an odd pretzel $K=P(r,B)$ with $r$ odd and $B$ a nonempty even word of odd twists, if $-B$ is a cyclic rotation of $B$, two oriented saddles give a genus-one cobordism to its oriented mirror. For each real-valued slice–torus invariant $\\nu$, $-\\operatorname{sign}(r)(\\nu(K)+\\nu(K^{\\mathrm{rev}}))/2$ lies in $[0,1/2]$. For odd five-strand words with sign sum equal to the sign of the least unmatched parameter, the same bound holds with that sign. These bounds imply vanishing for integer-valued reversal-invariant $\\nu$.\n\nIf deleting positive letters and then cancelling adjacent opposite pairs leaves a nonempty word whose least-absolute-value letters are all positive, the original knot is squeezed and $2\\nu(P(w))=1-\\sum_i\\operatorname{sign}(a_i)$ for both orientations. The paper proves the sign-dual statement and gives seven-strand families on which every real-valued slice–torus invariant takes value one on both orientations.",
    "aiUse": "OpenAI Codex (GPT-6, 6–7 December 2026) derived and drafted arguments, wrote and ran code, consolidated the edition, reviewed the proofs in separate sessions, and checked finite computations.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d30c16fc75c867b33b99261d4eb1037902c5cc6d/research/odd-pretzel-slice-torus/v2.0",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2610.24083v1#Thmconjecture1",
    "result_type": "construction",
    "status_before": "conjecture",
    "scope": "partial",
    "importance_tier": "B",
    "importance_reason": "Partial progress on Belousov and Stepaniuk’s Conjecture 1. The mirror cobordism halves the signed orientation-average ceiling on the separated five-strand family. Squeezing gives exact values on the stated domains.",
    "assurance": "written_reviewed",
    "claim_note": "Partial result on Belousov and Stepaniuk’s Conjecture 1. Machine-reviewed written proof with finite software checks and an independently checked comparison computation. Human specialist review and Lean verification remain pending.",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot concordance",
    "keywords": "odd pretzel knots, slice–torus invariants, knot concordance, oriented cobordisms, squeezed knots",
    "sourceCredit": "Yury Belousov and Vadim Stepaniuk posed Conjecture 1 in arXiv:2610.24083v1.",
    "remainsOpen": "The unrestricted conjecture and the individual real-valued formula on the separated five-strand benchmark remain open. Proposition 12 gives residue and counting bounds and finite exclusions. Infinitely many strong concordance classes are unresolved. Human specialist review and Lean verification remain pending.",
    "references": [
      {
        "label": "Belousov and Stepaniuk, Conjecture 1, equation (2)",
        "url": "https://arxiv.org/html/2610.24083v1#Thmconjecture1"
      },
      {
        "label": "Di Prisa, §3.1 and Figure 5",
        "url": "https://arxiv.org/pdf/2207.04985v2#page=4"
      },
      {
        "label": "Feller, Lewark and Lobb, Proposition 2.2 and Example 2.13",
        "url": "https://arxiv.org/html/2202.12289#S2"
      },
      {
        "label": "Correia, first edition, 6 December 2026",
        "url": "https://doi.org/10.5281/zenodo.24899991"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "dc94a4c65b4fe30af060253452a4a012d801d17915fd107a4cbc63d1f3c2dd09",
    "files": [
      {
        "label": "Source and replay archive",
        "url": "https://zenodo.org/records/24921947/files/odd-pretzel-v2.0-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "ohtsuki-takata-alternating-braids",
    "title": "The essential-corner residual is ±1/(1−x₇) and never squares to 1 at admissible critical points of the fixed downward-oriented 8₁₆ braid",
    "date": "2026-12-06",
    "published_at": "2026-12-06T17:40:19Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24899924",
    "summary": "On the fixed downward-oriented 8₁₆ braid with essential-corner omissions, the residual is ±1/(1−x₇) and never has square 1 at admissible critical points.",
    "short_description": "On the fixed downward-oriented 8₁₆ braid with essential-corner omissions, the residual is ±1/(1−x₇) and never has square 1 at admissible critical points.",
    "theorem": "Fix the downward-oriented open $8_{16}$ braid described below, with the essential-corner omissions of Garoufalidis and Yoon, Figures 5–6, and the specified one-hot edge flattening. For every solution $(x_1,\\ldots,x_7)$ of its seven multiplicative Yokota critical equations with all $x_i$ and all $1-z_j$ nonzero, the normalization residual $R$ satisfies\n\n$$R=\\pm\\frac{1}{1-x_7},\\qquad R^2\\ne 1.$$\n\nHere $z_j$ are the sixteen surviving shapes and $R$ is the product of the two diagram normalization factors, the flattening factor, and all sixteen shapes.",
    "aiUse": "OpenAI Codex (GPT-6 family) assisted the derivation, implementation, exposition and independent machine review in separate sessions. Tomás Correia takes responsibility for the published content.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/843977c9cb718738c2a7ad61fa4fbec5ed5acec5/research/ohtsuki-takata-alternating-braids",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2611.26790v1#S3",
    "result_type": "exact_values",
    "status_before": "open_problem",
    "scope": "supporting",
    "importance_tier": "D",
    "importance_reason": "The exact calculation supports the open normalization question for one diagram and one prescription.",
    "assurance": "exact_computation",
    "claim_note": "Machine-reviewed only. Two independent Python 3.14.4 checkers verify the edge flattening and the exact root exclusion. Human expert and Lean verification remain outstanding.",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "Yokota critical equations, alternating braids, Ohtsuki–Takata invariant, hyperbolic knots, 1-loop invariant",
    "sourceCredit": "Alexander R. Pierson isolated the normalization question after Theorem 3.1 on 19 November 2026. The two-bridge comparison is due to Ohtsuki and Takata and to Garoufalidis and Yoon. The 6 December 2026 project probe supplied the initial fixture and numerical discrepancy. The exact residual and root exclusion are the present contribution.",
    "remainsOpen": "The result concerns this orientation, essential-corner prescription and flattening on one diagram. The original cut normalization, Pierson’s literal Figure 8 normalization, certification of the complete geometric root and the invariant comparison remain unresolved.",
    "references": [
      {
        "label": "Alexander R. Pierson (19 November 2026), Theorem 3.1 and the following note",
        "url": "https://arxiv.org/html/2611.26790v1#S3"
      },
      {
        "label": "Stavros Garoufalidis and Seokbeom Yoon (2026), Figures 5–6",
        "url": "https://arxiv.org/pdf/2411.03801v2#page=8"
      },
      {
        "label": "Tomotada Ohtsuki and Toshie Takata (2015), pp. 896–897",
        "url": "https://msp.org/gt/2015/19-2/gt-v19-n2-p03-p.pdf#page=45"
      },
      {
        "label": "Charles Livingston and Allison H. Moore, KnotInfo, 8₁₆ braid notation",
        "url": "https://knotinfo.org/results.php?searchmode=singleknot&singleknot=8_16&submittype=singleknot"
      },
      {
        "label": "Tomás Correia, statement and exact calculation (6 December 2026)",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/843977c9cb718738c2a7ad61fa4fbec5ed5acec5/research/ohtsuki-takata-alternating-braids/STATEMENT.md"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "4f40d4dd6e2c3123116b4e518a73580e8e115b715549e42d9b38655e89ac7ae3",
    "files": [
      {
        "label": "Source, certificates and replay",
        "url": "https://zenodo.org/records/24899924/files/ohtsuki-takata-alternating-braids-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "binary-deletion-intersection",
    "title": "Computer-assisted exact maxima for five deletions from length 30,022 and counterexamples at every radius of at least five for binary two-deletion-correcting codes",
    "date": "2026-12-07",
    "published_at": "2026-12-07T05:45:47.133479+00:00",
    "edition": "2.1",
    "doi": "10.5281/zenodo.24910183",
    "summary": "Exact five-deletion maxima from length 30,022 and counterexamples to the binary deletion-intersection conjecture at every radius from five.",
    "short_description": "Exact five-deletion maxima from length 30,022 and counterexamples to the binary deletion-intersection conjecture at every radius from five.",
    "theorem": "For equal-length binary words $x,y$ of length $n$, let $D_t(x)$ be the set of distinct length-$(n-t)$ subsequences and put $I_t=|D_t(x)\\cap D_t(y)|$. A pair is admissible when $I_2=0$. Let $N(n,3,t)$ be the maximum $I_t$ over admissible pairs, and let $M(n,t)$ be the comparison formula in Wang, Fang, Li and Fu's Theorem 6.\n\n$W(n)=10n^2-196n+1014$. For every $n\\ge30{,}022$, $N(n,3,5)=W(n)$. For every $n\\ge13$, the maximum over admissible pairs satisfying $I_3=20$ and $I_4=20n-166$ is $W(n)-\\mathbf 1_{n=13}$.\n\nAt lengths 13 through 18 the unrestricted maxima are 155, 230, 324, 438, 572 and 726.\n\nLet $A_j$ be the length-$j$ alternating word starting with 0. For every $n\\ge13$, take\n$$\nx_n=A_{n-4}\\begin{cases}0110& n\\text{ odd},\\\\1001& n\\text{ even},\\end{cases}\n\\qquad y_n=10011\\,A_{n-5}.\n$$\nThe longest common subsequence of $x_n,y_n$ has length $n-3$. For $t\\ge5$, $k=n-t\\ge9$, these same centers satisfy\n$$\n|D_t(x_n)\\cap D_t(y_n)|-M(n,t)\n=2\\binom{k-9}{t-5}+3\\binom{k-9}{t-6}+2\\binom{k-9}{t-7}.\n$$\nThe right side is positive exactly when $n\\ge2t+2$ in this domain. At $(n,t)=(13,5)$ the centers have 155 common reads versus $M(13,5)=154$. At $(n,t)=(14,6)$ they have 221 versus $M(14,6)=219$.\n\nThus Conjecture 1 fails throughout $t\\ge5$, $n-t\\ge9$, $n\\ge2t+2$, and at the two listed cutoff points. In particular it fails for every $n\\ge13$ at $t=5$. For each fixed $t\\ge5$, the displayed construction gives an excess with leading term $2n^{t-5}/(t-5)!$, with excess exactly 2 for $t=5, n\\ge14$.\n\nThe consolidated edition also establishes the unrestricted maximum and classifies every attaining pair on $n=2t+1$ for $t\\ge7$, on $n=2t+2$ for $t\\ge6$, on $n=2t+3$ for $t\\ge5$, and for each fixed $\\delta=n-2t\\ge3$ once $k=n-t\\ge2^{\\delta+24}\\delta^2$. The full statements appear as Theorems 4–7 in the article. The census gives $N(14,3,6)=221$.",
    "aiUse": "OpenAI Codex (GPT-6) developed and revised the mathematical arguments, implemented the exact computations and prepared the exposition. Separate AI sessions reviewed the written proofs. A different model family independently re-implemented the loss-106 graph and checked the three smallest radius-five census values by exhaustive C++ computation.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/02f6de7739696f389a9c4d3d5f7fa4116d14d71d/research/binary-deletion-intersection/v2.1",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2601.06503v2#S5",
    "result_type": "disproof_counterexample",
    "status_before": "conjecture",
    "scope": "full",
    "importance_tier": "A",
    "importance_reason": "An explicit family refutes the numbered conjecture at every radius of at least five.",
    "assurance": "written_reviewed",
    "claim_note": "Machine-reviewed only. Human expert and Lean verification are pending.",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics on words",
    "keywords": "binary deletion intersections and reconstruction thresholds, five-deletion reconstruction in binary codes, deletion-ball intersections, sequence reconstruction, longest common subsequences, combinatorics on words",
    "sourceCredit": "Xiang Wang, Weijun Fang, Han Li and Fang-Wei Fu posed Conjecture 1 in §V of their extended preprint.",
    "remainsOpen": "The unrestricted radius-five maximum remains open for lengths 19 through 30,021. The radius-five transfer and loss calculation are derived in the text, removing reliance on Fang’s preprint for Theorem 1.",
    "references": [
      {
        "label": "Wang, Fang, Li and Fu, Conjecture 1",
        "url": "https://arxiv.org/html/2601.06503v2#S5"
      },
      {
        "label": "Wang, Fang, Li and Fu, Theorem 6",
        "url": "https://arxiv.org/html/2601.06503v2#S2.Thmtheorem6"
      },
      {
        "label": "Sun and Ge, Theorem 1.1 and maximal-subsequence bounds",
        "url": "https://arxiv.org/html/2606.25822v1#Thmtheorem1"
      },
      {
        "label": "Yiheng Fang, Theorem 1, Corollary 2 and Appendix A",
        "url": "https://hexagonmath.org/pdf/2612.00024v1#page=2"
      },
      {
        "label": "Gabrys and Yaakobi, Section II, Lemmas 1–2 and Eq. (6)",
        "url": "https://yaakobi.net.technion.ac.il/files/2017/03/60_Reconstruction_Deletion_ISIT16.pdf#page=2"
      },
      {
        "label": "Tomás Correia, previous edition",
        "url": "https://doi.org/10.5281/zenodo.24900305"
      }
    ],
    "proofSource": "PROOF.md",
    "certificateSha256": "42239ad8a690679978e7d83d209702cb1e660cc8e5fc00bfeaf04a4bfa1ee81a",
    "files": [
      {
        "label": "Article sources, certificates and replay",
        "url": "https://zenodo.org/records/24910183/files/binary-deletion-intersection-sources.tar.gz?download=1"
      }
    ]
  },
  {
    "slug": "character-table-derived-length-common-order-65536",
    "title": "Derived-length two and four p-groups with identical ordinary character tables: a second derived factor of order p⁵ forces abelianization order at least p⁶",
    "date": "2026-12-06",
    "published_at": "2026-12-06T06:06:33Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24886799",
    "summary": "At second derived factor order p⁵, a length-four p-group with a length-two ordinary character-table mate has abelianization order at least p⁶.",
    "short_description": "At second derived factor order p⁵, a length-four p-group with a length-two ordinary character-table mate has abelianization order at least p⁶.",
    "theorem": "Let G and H be finite p-groups of derived lengths exactly two and four, respectively, with identical ordinary complex character tables up to independent row and column permutations. If |H″:H‴| = p⁵, then p⁶ divides |H:H′|. For p ≥ 5, every finite p-group H of derived length four with |H″:H‴| = p⁵ satisfies p⁵ dividing |H′:H″|. For any finite soluble pair of these lengths with identical ordinary tables the common order is at least 65,536, and at least p¹⁶ if both are p-groups.",
    "claim_note": "Machine-reviewed only. Independent AI review checked the written proofs and replayed exact GAP and Python controls. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the stage proof, literature comparison and GAP controls. Separate OpenAI Codex sessions checked the proofs and sources, implemented the independent Python controls, and prepared the consolidated edition. Earlier arguments and controls were developed with OpenAI Responses API (GPT-6.2 Sol) and OpenAI Codex. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/dc59aa662c52b2d2abf5017b117692955d50bc80/research/character-table-derived-length-common-order-65536/editions/2.0",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=165",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Character theory",
    "keywords": "second-derived quotient of order p⁵, character tables, derived length, finite soluble groups, Clifford theory",
    "sourceCredit": "Sandro Mattarei, Kourovka Notebook, 21st edition, problem 20.55, printed p. 165",
    "remainsOpen": "The existence of a pair and the sharpness of the lower bounds remain open. The mixed-order bound applies to quotient-minimal pairs. GAP and Python computations verify specified finite controls. The universal claims are proved in the text.",
    "proofSource": "paper/character-table-derived-length-common-order-65536.tex",
    "certificateSha256": "d3b146bc6f854a880b30a8ce20c5c162cef528b51cb124be40486f0483223a3f",
    "references": [
      {
        "label": "Sandro Mattarei, Kourovka Notebook, 21st edition, problem 20.55, printed p. 165",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=165"
      },
      {
        "label": "Mattarei (1992), Question 7.4.3 and Definition 2.7.1",
        "url": "https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=139"
      },
      {
        "label": "Mattarei (1992), Lemma 3.2.1(i)–(iii)",
        "url": "https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=39"
      },
      {
        "label": "Cocke, Goldstein and Stemper (2019), Example 1.1 and §4.1, Table 3",
        "url": "https://arxiv.org/abs/1907.07633v1"
      },
      {
        "label": "Slattery (1988), Theorem A and Proposition 2.12",
        "url": "https://doi.org/10.1017/S0017089500007266"
      },
      {
        "label": "Schneider (2006), Lemma 2.1 and Theorem 2.2",
        "url": "https://doi.org/10.5486/PMD.2006.3591"
      },
      {
        "label": "Akhlaghi, Felipe and Jean-Philippe (2024), Corollaries 3.3 and 3.5",
        "url": "https://arxiv.org/abs/2312.10699v2"
      },
      {
        "label": "Lewis (2012), Lemma 2.2",
        "url": "https://arxiv.org/pdf/1201.3875v1#page=3"
      },
      {
        "label": "Correia (5 December 2026), Theorem 1 and Lemma 2",
        "url": "https://doi.org/10.5281/zenodo.24877472"
      },
      {
        "label": "Correia (5 December 2026), Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24878375"
      }
    ],
    "files": [
      {
        "label": "GAP and Python controls",
        "url": "https://zenodo.org/records/24886799/files/character-table-derived-length-common-order-65536-controls.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24886799/files/character-table-derived-length-common-order-65536-sources.tar.gz?download=1"
      }
    ],
    "importance_tier": "B",
    "importance_reason": "Partial progress on Sandro Mattarei’s Kourovka Notebook problem 20.55. For finite p-groups with second derived factor of order p⁵, the paper strengthens the abelianization and first derived-quotient bounds.",
    "previousDoi": "10.5281/zenodo.24878375",
    "status_before": "open_problem",
    "scope": "partial"
  },
  {
    "slug": "unique-minimum-triangulation-odd-lens-spaces-l3n2",
    "title": "The unique minimum triangulation of L(3n,2) for odd n ≥ 5: a computer-assisted proof",
    "date": "2026-12-05",
    "published_at": "2026-12-05T23:34:06Z",
    "edition": "1.1",
    "doi": "10.5281/zenodo.24880461",
    "summary": "For odd n ≥ 5, every minimum triangulation of L(3n,2) is combinatorially isomorphic to its minimal layered triangulation.",
    "short_description": "For odd n ≥ 5, every minimum triangulation of L(3n,2) is combinatorially isomorphic to its minimal layered triangulation.",
    "theorem": "**Theorem 1.** For every odd integer $n\\ge5$, any generalized face-paired triangulation of $L(3n,2)$ with $(3n-3)/2$ tetrahedra is combinatorially isomorphic to its minimal layered triangulation. This is the established minimum.",
    "proofSource": "unique-minimum-triangulation-odd-lens-spaces-l3n2.tex",
    "claim_note": "Machine-reviewed only. An independent AI reviewed the written proof and reproduced the finite checks. Human specialist review and Lean formalization remain pending.",
    "aiUse": "Codex (OpenAI GPT-6) derived the proof, wrote the exposition and code, and checked sources. An independent Codex session audited the mathematics and wrote a separate replay. A further Codex session prepared the publication. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/435b4d1b75a6d870ca8516d63c4b94e5d0ed197f/research/unique-minimum-triangulation-odd-lens-spaces-l3n2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/0805.2425v1#page=2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "3-manifolds",
    "keywords": "lens spaces, minimal triangulations, layered triangulations, folded surfaces",
    "sourceCredit": "William Jaco, Hyam Rubinstein and Stephan Tillmann, Conjecture 4. Hobkirk developed the folded-surface method. Hobkirk and Spreer proved layered minimality for L(3n,1). This paper proves uniqueness for odd L(3n,2).",
    "remainsOpen": "The theorem proves the uniqueness clause of Conjecture 4 for odd n at least 5 in this family. The 2011 Burton–Regina census already gives uniqueness at n = 5 and 7. Priority at n = 9 remains unresolved. Priority is claimed only for odd n at least 11. The general lens-space conjecture remains open beyond its established families.",
    "references": [
      {
        "label": "Jaco and Rubinstein, §6, p. 54",
        "url": "https://arxiv.org/pdf/math/0603601v1#page=54"
      },
      {
        "label": "Jaco, Rubinstein and Tillmann, Conjecture 4",
        "url": "https://arxiv.org/pdf/0805.2425v1#page=2"
      },
      {
        "label": "Lackenby and Purcell, Theorem 1.1 and §11",
        "url": "https://link.springer.com/article/10.1007/s00208-023-02790-9"
      },
      {
        "label": "Hobkirk, folded Thurston norm and lower bound (Theorem 4.21 and Corollary 8.1)",
        "url": "https://arxiv.org/abs/2610.09422v1"
      },
      {
        "label": "Hobkirk and Spreer, complexity and layered minimality of L(3n,1) (Theorem 1.1)",
        "url": "https://arxiv.org/abs/2611.41185v1"
      },
      {
        "label": "Burton, Theorem 4.6 and its last proof paragraph",
        "url": "https://arxiv.org/html/math/0604584#S4.SS2"
      },
      {
        "label": "Burton, 2011 census, §6.2, Theorem 9 and Table 3",
        "url": "https://arxiv.org/pdf/1101.3091v2#page=13"
      },
      {
        "label": "Regina closed orientable census: L(15,2) and L(21,2)",
        "url": "https://regina-normal.github.io/census/closed-or-census-11.rga"
      },
      {
        "label": "Matveev, Fominykh and Vesnin, Remark 3.5",
        "url": "https://www.mathnet.ru/eng/rm9829"
      },
      {
        "label": "Matveev and Tarkaev, §§2.1 and 4",
        "url": "https://www.mathnet.ru/eng/cheb910"
      },
      {
        "label": "Matveev, §2.3.3 E, p. 77",
        "url": "https://doi.org/10.1007/978-3-540-45899-9"
      },
      {
        "label": "Correia, 5 December 2026, tetrahedron count, Theorem 1",
        "url": "https://doi.org/10.5281/zenodo.24876721"
      },
      {
        "label": "Correia, 5 December 2026, equality reduction, Theorem 2 and §§1–3",
        "url": "https://doi.org/10.5281/zenodo.24877453"
      }
    ],
    "files": [
      {
        "label": "Sources and replay evidence",
        "url": "https://zenodo.org/records/24880461/files/unique-minimum-triangulation-odd-lens-spaces-l3n2-sources.tar.gz?download=1"
      }
    ],
    "previousDoi": "10.5281/zenodo.24878365",
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Conjecture 4 asserts layered minimality for all lens spaces and uniqueness of the minimum except for S³, RP³ and L(3,1) (https://arxiv.org/pdf/0805.2425v1#page=2). For every odd n≥5, all (3n−3)/2-tetrahedron generalized triangulations of L(3n,2) are combinatorially isomorphic to its minimal layered triangulation, establishing the uniqueness clause of Jaco–Rubinstein–Tillmann Conjecture 4 on this subfamily with priority claimed only for odd n≥11 (https://arxiv.org/pdf/0805.2425v1#page=2).", "tier_reason": "Partial result of a Tier A problem under §2. Conjecture 4 asserts layered minimality for all lens spaces and uniqueness of the minimum except for S³, RP³ and L(3,1) (https://arxiv.org/pdf/0805.2425v1#page=2). For every odd n≥5, all (3n−3)/2-tetrahedron generalized triangulations of L(3n,2) are combinatorially isomorphic to its minimal layered triangulation, establishing the uniqueness clause of Jaco–Rubinstein–Tillmann Conjecture 4 on this subfamily with priority claimed only for odd n≥11 (https://arxiv.org/pdf/0805.2425v1#page=2).", "status_before": "conjecture", "scope": "partial", "precedence": "first_known"}
  },
  {
    "slug": "frobenius-kernel-order-bounds-for-prime-class-counts",
    "title": "Superlinear order for abelian-kernel odd-order Frobenius witnesses at almost all prime class counts, with linear-order nonabelian-kernel witnesses on an Eisenstein-norm family",
    "date": "2026-12-05",
    "published_at": "2026-12-05T23:07:06Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24877853",
    "summary": "Abelian-kernel Frobenius witnesses require superlinear order at almost all primes, with linear-order nonabelian-kernel witnesses on an explicit prime family.",
    "short_description": "Abelian-kernel Frobenius witnesses require superlinear order at almost all primes, with linear-order nonabelian-kernel witnesses on an explicit prime family.",
    "theorem": "Write $k(G)$ for the number of conjugacy classes of $G$. All logarithms are natural. For a target $t$, a witness has $k(G)=t$.\n\nLet $Q(x,y)=x^2-xy+y^2$ and let $\\mathcal T$ be the set of primes $t$ with $3t-8=55Q(x,y)$ and $Q(x,y)\\equiv7\\pmod{54}$ for some integers $x,y$. For each fixed $0<\\varepsilon<1$, put $D_\\varepsilon(X)=\\lfloor(\\log X)^{1-\\varepsilon}\\rfloor$.\n\n**Theorem 1.** There are $\\Theta(X/(\\log X)^{3/2})$ members of $\\mathcal T$ through $X$. Every $t\\in\\mathcal T$ is the class number of an odd-order Frobenius group with nonabelian kernel, complement $C_3$ and order $1029(3t-8)/55$. No $t\\in\\mathcal T$ has an odd-order abelian-kernel Frobenius witness with complement of order 3. For each fixed $\\varepsilon$, the number of $t\\in\\mathcal T$ through $X$ possessing an odd-order abelian-kernel Frobenius witness with nontrivial complement of order at most $D_\\varepsilon(X)$ is $o(X/(\\log X)^{3/2})$.\n\n**Theorem 2.** For each fixed $0<\\varepsilon<1$, the number of primes $3<t\\le X$ admitting an odd-order abelian-kernel Frobenius witness with nontrivial complement of order at most $D_\\varepsilon(X)$ is $o(X/\\log X)$.\n\n**Corollary 3.** For each fixed $0<\\varepsilon<1$, there is a subset of relative density one in $\\mathcal T$ on which any odd-order Frobenius witness with abelian kernel has order $\\gg_\\varepsilon t(\\log t)^{2-2\\varepsilon}$. The same lower bound holds on a relative-density-one subset of all primes. On $\\mathcal T$ the constructed nonabelian-kernel witness has order $1029(3t-8)/55$.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the exact written proof and independently checked the finite calculations. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the proof, checked sources and wrote the finite tests. A fresh Codex session independently reviewed the mathematics and reproduced the checks. A separate Codex session prepared the preprint on 5 December 2026. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1f3812a7febce0b7b3f5cadcb98262bd2c4a2b13/research/frobenius-kernel-order-bounds-for-prime-class-counts",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=165",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "proofSource": "paper/frobenius-kernel-order-bounds-for-prime-class-counts.tex",
    "keywords": "conjugacy classes, finite groups of odd order, Frobenius groups, Kourovka Notebook",
    "sourceCredit": "Desmond MacHale posed Problem 20.51. Buckley and MacHale report the finite prime-pair calculation of Ch. van den Bosch.",
    "remainsOpen": "This is partial progress on MacHale’s prescribed-class-count problem. The full existence problem and the availability of abelian-kernel witnesses of larger order remain open here. The family has zero relative density among primes, the order bound assumes a witness exists, and the asymptotic statements give no explicit threshold.",
    "references": [
      {
        "label": "Khukhro and Mazurov, eds. (2026), Problem 20.51, p. 165, posed by Desmond MacHale",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=165"
      },
      {
        "label": "Buckley and MacHale (2013), p. 18, Problem 7 and prescribed-count problem",
        "url": "https://www.irishmathsoc.org/bull71/Buckley.pdf#page=6"
      },
      {
        "label": "Peter Mayr, Frobenius groups with non-abelian kernel and non-abelian complement, Proposition 2.1",
        "url": "http://www.algebra.uni-linz.ac.at/~stein/papers/nonabex5.pdf#page=1"
      },
      {
        "label": "Ferudun (27 October 2026), Lemmas 2.3 and 2.6 and §3",
        "url": "https://eulersolve.org/papers/kou-20-52/paper.pdf?v=9eb72ad6f25c#page=5"
      },
      {
        "label": "Rainbolt (2026), Corollary 2.7",
        "url": "https://doi.org/10.1007/s10801-026-01608-6"
      },
      {
        "label": "Iwaniec (1974), Theorem 1(ii), p. 435",
        "url": "https://matwbn.icm.edu.pl/ksiazki/aa/aa24/aa2451.pdf#page=1"
      },
      {
        "label": "Robinson (1996), Theorems 10.1.10 and 10.5.6(ii)",
        "url": "https://doi.org/10.1007/978-1-4419-8594-1"
      },
      {
        "label": "Torstensson (2023), Theorem 7 and §4",
        "url": "https://arxiv.org/pdf/2308.08848v1#page=6"
      },
      {
        "label": "Sascha Christian Carl Weigl (2016), Lemma I.2.9 and Proposition I.2.11",
        "url": "https://epub.uni-bayreuth.de/id/eprint/3082/"
      },
      {
        "label": "Kiran S. Kedlaya, Notes on analytic number theory, §13.2, The Selberg upper bound sieve",
        "url": "https://kskedlaya.org/ant/chap-selberg.html#sec-selberg-sieve"
      },
      {
        "label": "Williams (1974), Eq. (1.1) and §3 Theorem 1",
        "url": "https://people.math.carleton.ca/~williams/papers/pdf/057.pdf#page=4"
      },
      {
        "label": "Montgomery and Vaughan (1973), Theorem 2, Eq. (1.10), p. 121",
        "url": "https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=3"
      },
      {
        "label": "Correia (5 December 2026), finite-coverage preprint, version 1.0",
        "url": "https://doi.org/10.5281/zenodo.24876329"
      },
      {
        "label": "Correia (5 December 2026), norm-prime order-bound preprint, version 1.0",
        "url": "https://doi.org/10.5281/zenodo.24876959"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24877853/files/frobenius-kernel-order-bounds-for-prime-class-counts-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24877853/files/frobenius-kernel-order-bounds-for-prime-class-counts-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "a78f4ff9a8ad9247bfb09757e5b6cd021837487aeaf19484ca5903499592db70",
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Desmond MacHale's Kourovka Notebook Problem 20.51 asks whether every odd t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order and carries no solution annotation in the verified edition. For the problem posed by Desmond MacHale in the Kourovka Notebook, Problem 20.51, and restated by Buckley and MacHale (2013), p. 18, the reviewed result realizes all primes in the family T defined by 3t−8=55Q(x,y), Q=x²−xy+y²≡7 mod 54, with Θ(X/(log X)^(3/2)) targets through X and odd-order Frobenius witnesses of order 1029(3t−8)/55 with nonabelian kernel and complement C3, excludes abelian-kernel witnesses at complement 3 throughout T, and for each fixed 0<ε<1 excludes abelian-kernel odd-order Frobenius witnesses of nontrivial complement order ≤floor((log X)^(1−ε)) for all but o(X/(log X)^(3/2)) targets in T and o(X/log X) prime targets 3<t≤X, yielding order ≫ε t(log t)^(2−2ε) for such abelian-kernel witnesses on relative-density-one subsets of both domains.", "tier_reason": "Partial result of a Tier A problem under §2. Desmond MacHale's Kourovka Notebook Problem 20.51 asks whether every odd t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order and carries no solution annotation in the verified edition. For the problem posed by Desmond MacHale in the Kourovka Notebook, Problem 20.51, and restated by Buckley and MacHale (2013), p. 18, the reviewed result realizes all primes in the family T defined by 3t−8=55Q(x,y), Q=x²−xy+y²≡7 mod 54, with Θ(X/(log X)^(3/2)) targets through X and odd-order Frobenius witnesses of order 1029(3t−8)/55 with nonabelian kernel and complement C3, excludes abelian-kernel witnesses at complement 3 throughout T, and for each fixed 0<ε<1 excludes abelian-kernel odd-order Frobenius witnesses of nontrivial complement order ≤floor((log X)^(1−ε)) for all but o(X/(log X)^(3/2)) targets in T and o(X/log X) prime targets 3<t≤X, yielding order ≫ε t(log t)^(2−2ε) for such abelian-kernel witnesses on relative-density-one subsets of both domains.", "status_before": "open_problem", "scope": "partial", "classification": {"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Desmond MacHale's Kourovka Notebook Problem 20.51 asks whether every odd t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order and carries no solution annotation in the verified edition. For the problem posed by Desmond MacHale in the Kourovka Notebook, Problem 20.51, and restated by Buckley and MacHale (2013), p. 18, the reviewed result realizes all primes in the family T defined by 3t−8=55Q(x,y), Q=x²−xy+y²≡7 mod 54, with Θ(X/(log X)^(3/2)) targets through X and odd-order Frobenius witnesses of order 1029(3t−8)/55 with nonabelian kernel and complement C3, excludes abelian-kernel witnesses at complement 3 throughout T, and for each fixed 0<ε<1 excludes abelian-kernel odd-order Frobenius witnesses of nontrivial complement order ≤floor((log X)^(1−ε)) for all but o(X/(log X)^(3/2)) targets in T and o(X/log X) prime targets 3<t≤X, yielding order ≫ε t(log t)^(2−2ε) for such abelian-kernel witnesses on relative-density-one subsets of both domains.", "tier_reason": "Partial result of a Tier A problem under §2. Desmond MacHale's Kourovka Notebook Problem 20.51 asks whether every odd t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order and carries no solution annotation in the verified edition. For the problem posed by Desmond MacHale in the Kourovka Notebook, Problem 20.51, and restated by Buckley and MacHale (2013), p. 18, the reviewed result realizes all primes in the family T defined by 3t−8=55Q(x,y), Q=x²−xy+y²≡7 mod 54, with Θ(X/(log X)^(3/2)) targets through X and odd-order Frobenius witnesses of order 1029(3t−8)/55 with nonabelian kernel and complement C3, excludes abelian-kernel witnesses at complement 3 throughout T, and for each fixed 0<ε<1 excludes abelian-kernel odd-order Frobenius witnesses of nontrivial complement order ≤floor((log X)^(1−ε)) for all but o(X/(log X)^(3/2)) targets in T and o(X/log X) prime targets 3<t≤X, yielding order ≫ε t(log t)^(2−2ε) for such abelian-kernel witnesses on relative-density-one subsets of both domains.", "status_before": "open_problem", "scope": "partial"}, "precedence": "first_known", "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "unique-minimum-triangulation-odd-lens-spaces-l3n1",
    "title": "The unique minimum triangulation of L(3n,1) for odd n ≥ 7",
    "date": "2026-12-05",
    "published_at": "2026-12-05T22:51:47Z",
    "edition": "1.1",
    "doi": "10.5281/zenodo.24880458",
    "summary": "For odd n ≥ 7, every smallest triangulation of L(3n,1) is combinatorially isomorphic to its minimal layered triangulation.",
    "short_description": "For odd n ≥ 7, every smallest triangulation of L(3n,1) is combinatorially isomorphic to its minimal layered triangulation.",
    "theorem": "**Theorem 1.** For every odd $n\\ge7$, all generalized face-paired triangulations of $L(3n,1)$ with $3n-3$ tetrahedra are combinatorially isomorphic to its minimal layered triangulation. Hobkirk and Spreer (Theorem 1.1) proved that $3n-3$ is the minimum and that the layered triangulation attains it. The proof below also applies for $n\\ge2$ without the parity restriction.\n\n**Theorem 2.** Let $n\\ge5$ be odd and put $m=(n-1)/2$. From any minimal triangulation of $L(3n,2)$, one can reach a minimal triangulation $T$ by a sequence of $4$–$4$ moves, each strictly reducing the number of mod-three zero edges. For each such normalized $T$ as defined below the canonical fold is norm-maximizing, its cut surface is connected, and all its bindings have one boundary component of degree three. Its capped cut surface has genus $G\\in\\{0,1\\}$. The case $G=0$ forces $T$ and the starting triangulation to be minimal layered. In the case $G=1$ the graph defined in §3 has first Betti number two and $m-1$ vertices, and all the twisted-handle fixed point terms have the same sign. The theorem leaves the existence of this genus-one case open.",
    "proofSource": "unique-minimum-triangulation-odd-lens-spaces-l3n1.tex",
    "claim_note": "Machine-reviewed only. An independent AI reviewed the written proof and replayed finite checks. Human specialist verification and Lean formalization remain outstanding.",
    "aiUse": "Codex (OpenAI GPT-6) assisted the derivation, writing and code. A separate Codex session performed the independent mathematical review and finite checks. OpenAI gpt-6.2-sol assisted the cited signature estimate. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/fd85ce047883feddb8ddac019faa1aab72d93701/research/unique-minimum-triangulation-odd-lens-spaces-l3n1",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/0805.2425v1#page=2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "3-manifolds",
    "keywords": "lens spaces, minimal triangulations, folded surfaces, equivariant signature",
    "sourceCredit": "William Jaco, Hyam Rubinstein and Stephan Tillmann, Conjecture 4. William Hobkirk and Jonathan Spreer, §4 item 1. Hobkirk and Spreer proved layered minimality for L(3n,1). This paper proves uniqueness for the odd family.",
    "remainsOpen": "This is partial progress on the layered-triangulation conjecture. The existence of the genus-one case for odd L(3n,2) remains open, as does the general lens-space conjecture. The sharp counts are due to Hobkirk and Spreer for L(3n,1) and to the cited 5 December 2026 paper for odd L(3n,2).",
    "references": [
      {
        "label": "Jaco, Rubinstein and Tillmann (2009), Conjecture 4, Theorem 1, §2.5 and Lemma 14",
        "url": "https://arxiv.org/pdf/0805.2425v1#page=2"
      },
      {
        "label": "Hobkirk and Spreer, complexity and layered minimality of L(3n,1) (Theorem 1.1)",
        "url": "https://arxiv.org/abs/2611.41185v1"
      },
      {
        "label": "Hobkirk, folded Thurston norm and lower bound (Theorem 4.21 and Corollary 8.1)",
        "url": "https://arxiv.org/abs/2610.09422v1"
      },
      {
        "label": "Burton (2007), Theorems 4.4 and 4.5",
        "url": "https://people.smp.uq.edu.au/BenjaminBurton/papers/burton07-enumeration.pdf#page=13"
      },
      {
        "label": "Correia (5 December 2026), Theorems 1–2 and §§3–5",
        "url": "https://doi.org/10.5281/zenodo.24876721"
      },
      {
        "label": "Jaco and Rubinstein (2006), §6, p. 54",
        "url": "https://arxiv.org/pdf/math/0603601v1#page=54"
      },
      {
        "label": "Jaco and Rubinstein (2003), Theorem 6.1",
        "url": "https://arxiv.org/pdf/math/0207158#page=72"
      },
      {
        "label": "Matveev (2007), §2.3.3 E",
        "url": "https://doi.org/10.1007/978-3-540-45899-9"
      }
    ],
    "files": [
      {
        "label": "Sources and replay evidence",
        "url": "https://zenodo.org/records/24880458/files/unique-minimum-triangulation-odd-lens-spaces-l3n1-sources.tar.gz?download=1"
      }
    ],
    "previousDoi": "10.5281/zenodo.24877453",
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Jaco–Rubinstein–Tillmann Conjecture 4, arXiv v1 p. 2 and journal p. 158, asserts layered minimality for lens spaces and uniqueness of the minimum except for S³, RP³ and L(3,1) (https://arxiv.org/pdf/0805.2425v1#page=2). For all odd n≥7 the minimal layered triangulation of L(3n,1) is the unique minimum up to combinatorial isomorphism, as predicted by Jaco–Rubinstein–Tillmann Conjecture 4, and for odd n≥5 the L(3n,2) equality analysis leaves only the stated genus-one alternative to layeredness (https://arxiv.org/pdf/0805.2425v1#page=2).", "tier_reason": "Partial result of a Tier A problem under §2. Jaco–Rubinstein–Tillmann Conjecture 4, arXiv v1 p. 2 and journal p. 158, asserts layered minimality for lens spaces and uniqueness of the minimum except for S³, RP³ and L(3,1) (https://arxiv.org/pdf/0805.2425v1#page=2). For all odd n≥7 the minimal layered triangulation of L(3n,1) is the unique minimum up to combinatorial isomorphism, as predicted by Jaco–Rubinstein–Tillmann Conjecture 4, and for odd n≥5 the L(3n,2) equality analysis leaves only the stated genus-one alternative to layeredness (https://arxiv.org/pdf/0805.2425v1#page=2).", "status_before": "conjecture", "scope": "partial", "precedence": "first_known"}
  },
  {
    "slug": "character-table-derived-length-order-bound",
    "title": "Finite soluble groups of derived lengths two and four with identical character tables have order at least 32,768",
    "date": "2026-12-05",
    "published_at": "2026-12-05T22:51:39Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24877472",
    "summary": "Finite soluble groups of derived lengths two and four with identical ordinary character tables must have order at least 32,768.",
    "short_description": "Finite soluble groups of derived lengths two and four with identical ordinary character tables must have order at least 32,768.",
    "theorem": "Let G and H be finite soluble groups of derived lengths exactly two and four, respectively, with identical ordinary complex character tables up to independent row and column permutations. Their common order is at least 32,768. If both are p-groups, p⁵ divides the order of the abelianization of H and their common order is at least p¹⁵.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written proof and replayed exact GAP controls. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol) assisted proof development, source checks, GAP controls and exposition. Separate OpenAI Codex (GPT-6) sessions performed independent review and prepared this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/2cba96b78f660e82a813a0e071c836b095342f80/research/character-table-derived-length-order-bound",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=165",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Character theory",
    "keywords": "character tables, derived length, finite soluble groups, Clifford theory, finite p-groups",
    "sourceCredit": "Sandro Mattarei, Kourovka Notebook, 21st edition, problem 20.55, p. 165",
    "remainsOpen": "Partial result for Kourovka Notebook problem 20.55. The existence of such pairs and sharpness of the lower bounds remain open. The finite controls check examples and the universe of pairs is covered by the written argument.",
    "proofSource": "paper/character-table-derived-length-order-bound.tex",
    "certificateSha256": "ea9d93be701c29dc85b9acbbf4f41a66ac9e5dc780cc95351f57d8eac4c7a876",
    "references": [
      {
        "label": "Sandro Mattarei, Kourovka Notebook, 21st edition, problem 20.55, p. 165",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=165"
      },
      {
        "label": "Sandro Mattarei, Warwick thesis (1992), Question 7.4.3, p. 136",
        "url": "https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=139"
      },
      {
        "label": "Sandro Mattarei, Warwick thesis (1992), Lemma 3.2.1(i)–(iii)",
        "url": "https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=39"
      },
      {
        "label": "William Cocke, Steve Goldstein and Michael Stemper (2019), Example 1.1 and §4.1, Table 3",
        "url": "https://arxiv.org/abs/1907.07633v1"
      },
      {
        "label": "Michael C. Slattery (1988), Theorem A and Proposition 2.12",
        "url": "https://doi.org/10.1017/S0017089500007266"
      },
      {
        "label": "Susan Evans-Riley (2001), pp. 171–172",
        "url": "https://doi.org/10.1017/S0004972700019791"
      },
      {
        "label": "W. J. Wong (1964), Theorem 1",
        "url": "https://doi.org/10.1017/S1446788700023375"
      },
      {
        "label": "Csaba Schneider (2006), Lemma 2.1(a)",
        "url": "https://doi.org/10.5486/PMD.2006.3591"
      }
    ],
    "files": [
      {
        "label": "GAP controls and replay",
        "url": "https://zenodo.org/records/24877472/files/character-table-derived-length-order-bound-controls.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24877472/files/character-table-derived-length-order-bound-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Sandro Mattarei asks whether finite soluble groups of derived lengths exactly two and four can have identical character tables in the 21st Kourovka Notebook, problem 20.55, printed p. 165. Orbit-degree obstruction Theorem 1 excludes finite soluble ordinary-table 2/4 pairs through order 32767 and forces p^5 to divide the abelianization order and common order at least p^15 for p-group pairs, extending the range through 16383 implied by Slattery Theorem A, Evans-Riley pp. 171–172 and the Mattarei mixed-order argument.", "tier_reason": "Partial result of a Tier A problem under §2. Sandro Mattarei asks whether finite soluble groups of derived lengths exactly two and four can have identical character tables in the 21st Kourovka Notebook, problem 20.55, printed p. 165. Orbit-degree obstruction Theorem 1 excludes finite soluble ordinary-table 2/4 pairs through order 32767 and forces p^5 to divide the abelianization order and common order at least p^15 for p-group pairs, extending the range through 16383 implied by Slattery Theorem A, Evans-Riley pp. 171–172 and the Mattarei mixed-order argument.", "status_before": "open_problem", "scope": "partial"}
  },
  {
    "slug": "frobenius-order-lower-bound-for-norm-prime-class-counts",
    "title": "A superlinear order lower bound for odd-order abelian-kernel Frobenius groups at almost all Eisenstein-norm prime class counts",
    "date": "2026-12-05",
    "published_at": "2026-12-05T22:29:38Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24876959",
    "summary": "At almost all primes in an Eisenstein-norm family, abelian-kernel odd-order Frobenius witnesses require superlinear group order.",
    "short_description": "At almost all primes in an Eisenstein-norm family, abelian-kernel odd-order Frobenius witnesses require superlinear group order.",
    "theorem": "Let $Q=x^2-xy+y^2$ and let $\\mathcal P$ be the distinct primes $t=8+3Q>11$ with $Q\\equiv1\\pmod6$. All logarithms are natural.\n\n**Theorem 1.** As $X\\to\\infty$, $\\#(\\mathcal P\\cap[1,X])\\asymp X/(\\log X)^{3/2}$. Every $t\\in\\mathcal P$ has an odd-order nonabelian, non-Frobenius witness of order $57(t-8)$. Put\n$$\nD(X)=\\left\\lfloor\\frac{\\sqrt{\\log X}}{\\log\\log X}\\right\\rfloor\n$$\nfor sufficiently large $X$. The number of $t\\in\\mathcal P\\cap[1,X]$ that have an odd-order Frobenius witness with abelian kernel and nontrivial complement of order at most $D(X)$ is $o(X/(\\log X)^{3/2})$.\n\n**Corollary 2.** On a subset of relative density one in $\\mathcal P$, every odd-order abelian-kernel Frobenius witness at $t$ has order $\\gg t\\log t/(\\log\\log t)^2$, with an absolute constant. The same targets admit the linear-order witnesses of Theorem 1.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the exact written proof and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the proof and finite checks in earlier sessions, independently reviewed the mathematics in a fresh session, and prepared the publication in a separate session on 5 December 2026. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8b6e0e64afac87c9a14d619e07121fb97299bc13/research/frobenius-order-lower-bound-for-norm-prime-class-counts",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/1401.0300v51",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "proofSource": "paper/frobenius-order-lower-bound-for-norm-prime-class-counts.tex",
    "keywords": "conjugacy classes, finite groups of odd order, Frobenius groups, Kourovka Notebook",
    "sourceCredit": "Desmond MacHale posed Problem 20.51. Buckley and MacHale published the earlier prime-pair comparison, crediting Ch. van den Bosch. Alper Ferudun has priority for existence of witnesses of these class counts and gives smaller witnesses.",
    "remainsOpen": "This is partial progress on Kourovka Notebook Problem 20.51. The unrestricted existence question, prime targets outside the specified family, and Frobenius witnesses with nonabelian kernel remain open here. The bound is asymptotic and gives no explicit threshold. The order lower bound is conditional on a Frobenius witness existing at the target.",
    "references": [
      {
        "label": "Khukhro and Mazurov, eds. (2026), Problem 20.51, posed by Desmond MacHale",
        "url": "https://arxiv.org/abs/1401.0300v51"
      },
      {
        "label": "Buckley and MacHale (2013), p. 18, Problem 7 and prescribed-count question",
        "url": "https://doi.org/10.33232/BIMS.0071.13.19"
      },
      {
        "label": "Ferudun (27 October 2026), Theorem 1.4 and Lemmas 2.3 and 2.5",
        "url": "https://doi.org/10.5281/zenodo.23685552"
      },
      {
        "label": "Iwaniec (1974), Theorem 1(ii), p. 435",
        "url": "https://doi.org/10.4064/aa-24-5-435-459"
      },
      {
        "label": "Montgomery and Vaughan (1973), Theorem 2, Eq. (1.10), p. 121",
        "url": "https://doi.org/10.1112/S0025579300004708"
      },
      {
        "label": "Williams (1974), Eqs. (1.1) and §3, Theorem 1",
        "url": "https://doi.org/10.1016/0022-314X(74)90032-8"
      },
      {
        "label": "Correia (5 December 2026), project Stage 1 preprint, version 1.0",
        "url": "https://doi.org/10.5281/zenodo.24876329"
      },
      {
        "label": "Kiran S. Kedlaya, Notes on analytic number theory, §13.2, The Selberg upper bound sieve",
        "url": "https://kskedlaya.org/ant/chap-selberg.html#sec-selberg-sieve"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24876959/files/frobenius-order-lower-bound-for-norm-prime-class-counts-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24876959/files/frobenius-order-lower-bound-for-norm-prime-class-counts-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "419097be9f16321b0fbbe33f9d987abab85fe6c8a1e5f3056bc70f47820424f1",
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Desmond MacHale asks whether every odd integer t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order in Kourovka Notebook Problem 20.51, listed without a solution annotation in v51. For MacHale’s prescribed-class-count question in Buckley–MacHale (2013), p. 18, Stage 2 Theorem 1 and Corollary 2 realize the distinct primes t=8+3Q>11 with Q=x²−xy+y²≡1 (mod 6) by nonabelian odd-order non-Frobenius witnesses of order 57(t−8), count Θ(X/(log X)^(3/2)) such targets through X, and exclude abelian-kernel odd-order Frobenius witnesses with nontrivial complement ≤ floor(sqrt(log X)/log log X) except on o(X/(log X)^(3/2)) targets, yielding an order lower bound ≫ t log t/(log log t)^2 on a relative-density-one subset.", "tier_reason": "Partial result of a Tier A problem under §2. Desmond MacHale asks whether every odd integer t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order in Kourovka Notebook Problem 20.51, listed without a solution annotation in v51. For MacHale’s prescribed-class-count question in Buckley–MacHale (2013), p. 18, Stage 2 Theorem 1 and Corollary 2 realize the distinct primes t=8+3Q>11 with Q=x²−xy+y²≡1 (mod 6) by nonabelian odd-order non-Frobenius witnesses of order 57(t−8), count Θ(X/(log X)^(3/2)) such targets through X, and exclude abelian-kernel odd-order Frobenius witnesses with nontrivial complement ≤ floor(sqrt(log X)/log log X) except on o(X/(log X)^(3/2)) targets, yielding an order lower bound ≫ t log t/(log log t)^2 on a relative-density-one subset.", "status_before": "open_problem", "scope": "partial", "classification": {"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Desmond MacHale asks whether every odd integer t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order in Kourovka Notebook Problem 20.51, listed without a solution annotation in v51. For MacHale’s prescribed-class-count question in Buckley–MacHale (2013), p. 18, Stage 2 Theorem 1 and Corollary 2 realize the distinct primes t=8+3Q>11 with Q=x²−xy+y²≡1 (mod 6) by nonabelian odd-order non-Frobenius witnesses of order 57(t−8), count Θ(X/(log X)^(3/2)) such targets through X, and exclude abelian-kernel odd-order Frobenius witnesses with nontrivial complement ≤ floor(sqrt(log X)/log log X) except on o(X/(log X)^(3/2)) targets, yielding an order lower bound ≫ t log t/(log log t)^2 on a relative-density-one subset.", "tier_reason": "Partial result of a Tier A problem under §2. Desmond MacHale asks whether every odd integer t>3 is exactly the conjugacy class count of a finite nonabelian group of odd order in Kourovka Notebook Problem 20.51, listed without a solution annotation in v51. For MacHale’s prescribed-class-count question in Buckley–MacHale (2013), p. 18, Stage 2 Theorem 1 and Corollary 2 realize the distinct primes t=8+3Q>11 with Q=x²−xy+y²≡1 (mod 6) by nonabelian odd-order non-Frobenius witnesses of order 57(t−8), count Θ(X/(log X)^(3/2)) such targets through X, and exclude abelian-kernel odd-order Frobenius witnesses with nontrivial complement ≤ floor(sqrt(log X)/log log X) except on o(X/(log X)^(3/2)) targets, yielding an order lower bound ≫ t log t/(log log t)^2 on a relative-density-one subset.", "status_before": "open_problem", "scope": "partial"}, "precedence": "first_known", "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "heilbronn-square-eleven-upper-bound",
    "title": "The eleven-point Heilbronn value in the unit square is 1/27 (computer-assisted)",
    "date": "2026-12-06",
    "published_at": "2026-12-06T14:00:55Z",
    "edition": "4.0",
    "doi": "10.5281/zenodo.24891514",
    "summary": "For eleven points in the unit square, the largest possible minimum triangle area is 1/27.",
    "short_description": "For eleven points in the unit square, the largest possible minimum triangle area is 1/27.",
    "theorem": "For eleven distinct points in the closed unit square, the maximum of the minimum ordinary triangle area is 1/27.",
    "claim_note": "Computer-verified and independently machine-reviewed. The fully instrumented replay uses the submitted search code, with separate implementations for coverage, selected exclusion tests and attainment. Human expert review and a Lean kernel proof of the full theorem remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6 family) assisted the mathematical analysis, checker, computations and exposition. Separate Codex sessions performed independent machine review. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/main/research/heilbronn-square-eleven-upper-bound/v4",
    "source": "literature",
    "source_url": "https://link.springer.com/chapter/10.1007/0-387-29929-7_12",
    "result_type": "exact_values",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Eleven-point Heilbronn value 1/27: instrumented verification, Heilbronn triangle problem, unit square, discrete geometry, exact computation",
    "sourceCredit": "Hans Heilbronn, as recorded by Roth (1951), and Brass, Moser and Pach, §11.2, Problem 1, p. 443 (2005)",
    "remainsOpen": "The theorem concerns arbitrary eleven-point sets in the closed square. The classification of maximizing placements and the general threshold function remain open. The seven- and eight-point bounds are imported theorems.",
    "proofSource": "paper/heilbronn-square-eleven-upper-bound.tex",
    "certificateSha256": "24a3d8e88b77483eb8c321ecfc96521f01aeff11046bb3e2616804c550cca492",
    "references": [
      {
        "label": "Brass, Moser and Pach, §11.2, Problem 1, p. 443 (2005)",
        "url": "https://link.springer.com/chapter/10.1007/0-387-29929-7_12"
      },
      {
        "label": "K. F. Roth, On a Problem of Heilbronn, p. 198 (1951)",
        "url": "https://doi.org/10.1112/jlms/s1-26.3.198"
      },
      {
        "label": "Michael Goldberg, Maximizing the Smallest Triangle made by N Points in a Square, pp. 135–144 (1972)",
        "url": "https://doi.org/10.1080/0025570X.1972.11976214"
      },
      {
        "label": "Nathan Sudermann-Merx, From Global Optimization to Exact Coordinates, Table 14 (2026)",
        "url": "https://arxiv.org/html/2603.11107v3#A2.T14"
      },
      {
        "label": "Christos Panorias, corrected v1.1, Theorem 1.1 and §§3, 7–8 (2026)",
        "url": "https://doi.org/10.5281/zenodo.24186293"
      },
      {
        "label": "Zhekai Shen, supplementary proofs, Part C, pp. 8–9 (2026)",
        "url": "https://doi.org/10.5281/zenodo.24471446"
      },
      {
        "label": "Tomás Correia, version 3.0, Theorem 1 and §7 (6 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24886957"
      }
    ],
    "files": [
      {
        "label": "Exact checker, audit and replay",
        "url": "https://zenodo.org/records/24891514/files/heilbronn-square-eleven-upper-bound-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24891514/files/heilbronn-square-eleven-upper-bound-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "scope": "partial", "status_before": "open_problem", "precedence": "first_known", "previousDoi": "10.5281/zenodo.24886957", "importance_reason": "Exact result for eleven points in the general problem posed by Brass, Moser and Pach in §11.2, Problem 1, p. 443. The value 1/27 lowers the deletion bound from Panorias’s corrected ten-point theorem by about 20.41450%."}
  },
  {
    "slug": "tetrahedron-minimum-odd-lens-spaces-l3n2",
    "title": "For every odd n at least 5, the tetrahedron minimum of L(3n,2) is (3n−3)/2",
    "date": "2026-12-05",
    "published_at": "2026-12-05T22:16:32Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24876721",
    "summary": "For every odd n ≥ 5, a smallest face-paired triangulation of L(3n,2) has (3n−3)/2 tetrahedra.",
    "short_description": "For every odd n ≥ 5, a smallest face-paired triangulation of L(3n,2) has (3n−3)/2 tetrahedra.",
    "theorem": "**Theorem 1.** For every odd integer $n\\ge5$ and both nonzero $x\\in H_2(L(3n,2);\\mathbb F_3)$,\n$$\\chi_3(x)=(3-n)/2,\\qquad c(L(3n,2))=(3n-3)/2.$$\n\nHere $\\chi_3$ is the maximum Euler characteristic over nonseparating unweighted folded representatives. The triangulations in $c$ are generalized triangulations by face-paired tetrahedra. Orientations of the lens spaces do not affect the conclusions.\n\n**Theorem 2.** Let $M$ be closed, connected and oriented with $\\dim H_2(M;\\mathbb F_3)=1$, and let $X\\subset M$ be an embedded nonseparating $\\mathbb Z_3$-folded surface representing a nonzero class $x$. Suppose the connected degree-three cyclic cover $\\widetilde M$ dual to $x$ is a rational homology sphere, with deck generator $g$. If $X$ has $r$ singular circles with one degree-three boundary (twisted) and $s$ singular circles with three degree-one boundaries (straight), then\n\n$$\n |\\eta_g(\\widetilde M)|\\ \\le\\ -\\chi(X)+r/3-s+1\\ \\le\\ \\tfrac43(-\\chi(X))+\\tfrac53. \\tag{1}\n$$\n\nHere $\\eta_g$ is the equivariant signature eta invariant in the boundary $G$-signature formula. The two nonidentity deck elements give the same value.",
    "proofSource": "proof.tex",
    "claim_note": "Written proof with independent AI mathematical review and finite arithmetic and local-case checks. The full theorem has no Lean formalization or independent human verification.",
    "aiUse": "OpenAI gpt-6.2-sol high assisted the derivation, code and draft. Codex (GPT-6) performed the independent review and prepared this edition. The author takes responsibility for the published content.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d81a8da6bffd8dbd53b7f76f4870ecda7121d103/research/tetrahedron-minimum-odd-lens-spaces-l3n2",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/0805.2425v1#page=2",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "3-manifolds",
    "keywords": "lens spaces, triangulation complexity, folded surfaces, equivariant signature",
    "sourceCredit": "William Jaco, Hyam Rubinstein and Stephan Tillmann, Conjecture 4 and its following complexity prediction",
    "remainsOpen": "This is a partial result on the layered-triangulation conjecture. Uniqueness of the minimizing triangulations and the complexity formula for other lens-space families remain outside this result. Tarkaev’s census already gives c(L(15,2)) = 6, c(L(21,2)) = 9 and c(L(27,2)) = 12. Vesnin, Matveev and Fominykh report those census results in Remark 3.5 (2018).",
    "references": [
      {
        "label": "Jaco, Rubinstein and Tillmann (2009), Conjecture 4 and the complexity prediction",
        "url": "https://arxiv.org/pdf/0805.2425v1#page=2"
      },
      {
        "label": "Hobkirk and Spreer (2026), The Complexity of L(3n,1), §§3–4",
        "url": "https://arxiv.org/abs/2611.41185v1"
      },
      {
        "label": "Atiyah, Patodi and Singer (1975), Spectral asymmetry and Riemannian geometry II, §2",
        "url": "https://doi.org/10.1017/S0305004100051872"
      },
      {
        "label": "Vesnin, Matveev and Fominykh (2018), Remark 3.5, reporting Tarkaev’s census",
        "url": "https://doi.org/10.1070/RM9829"
      }
    ],
    "files": [
      {
        "label": "Sources and replay evidence",
        "url": "https://zenodo.org/records/24876721/files/tetrahedron-minimum-odd-lens-spaces-l3n2-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "D", "importance_reason": "Partial result of a Tier C problem under §2. Jaco–Rubinstein–Tillmann Conjecture 4 asserts layered minimality for lens spaces and uniqueness with its stated exceptions, with the complexity prediction E(p,q)−3 immediately below for p>3 (https://arxiv.org/pdf/0805.2425v1#page=2). For all odd n≥5 the exact tetrahedron minimum c(L(3n,2))=(3n−3)/2 proves part of the prediction immediately after Jaco–Rubinstein–Tillmann Conjecture 4, with χ₃(x)=(3−n)/2 for both nonzero x and a supporting rank-one equivariant signature estimate (https://arxiv.org/pdf/0805.2425v1#page=2).", "tier_reason": "Partial result of a Tier C problem under §2. Jaco–Rubinstein–Tillmann Conjecture 4 asserts layered minimality for lens spaces and uniqueness with its stated exceptions, with the complexity prediction E(p,q)−3 immediately below for p>3 (https://arxiv.org/pdf/0805.2425v1#page=2). For all odd n≥5 the exact tetrahedron minimum c(L(3n,2))=(3n−3)/2 proves part of the prediction immediately after Jaco–Rubinstein–Tillmann Conjecture 4, with χ₃(x)=(3−n)/2 for both nonzero x and a supporting rank-one equivariant signature estimate (https://arxiv.org/pdf/0805.2425v1#page=2).", "status_before": "conjecture", "scope": "partial", "precedence": "first_known"}
  },
  {
    "slug": "plane-thrackle-edge-bound-1991-1602",
    "title": "Plane Thrackles on at Least Six Vertices Have at Most (1991n−2058)/1602 Edges (Computer-Assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T21:59:35Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24876550",
    "summary": "A plane thrackle on n ≥ 6 vertices has at most (1991n−2058)/1602 edges, with a stronger bound for bipartite graphs.",
    "short_description": "A plane thrackle on n ≥ 6 vertices has at most (1991n−2058)/1602 edges, with a stronger bound for bipartite graphs.",
    "theorem": "For a finite simple graph admitting an ordinary plane thrackle drawing with $n$ vertices and $m$ edges,\n$$\nm\\le\\left\\lfloor\\min\\left\\{\\frac{87n-90}{70},\\frac{1991n-2058}{1602}\\right\\}\\right\\rfloor\\quad(n\\ge6).\n$$\nFor bipartite graphs,\n$$\nm\\le\\left\\lfloor\\min\\left\\{\\frac{87n-180}{70},\\frac{1991n-4116}{1602}\\right\\}\\right\\rfloor\\quad(n\\ge11).\n$$\n\nIn the companion structural theorem, let $G$ be a connected finite simple graph of minimum degree at least two, other than a cycle, cellularly embedded in the sphere or projective plane. Suppose all facial boundary walks have even length at least six and every connected subgraph on at most 16 vertices contains at most one cycle. If $\\chi$ is the Euler characteristic and $t(G)$ counts copies of $\\Theta(2,8,8)$ by edge sets, then $1602m\\le1991n-2058\\chi+23t(G)$.",
    "claim_note": "Machine-reviewed only. An independent AI reviewed the written proof and replayed all seven of Song’s CNF/LRAT pairs with an independent, non-kernel-verified checker. Human expert review and end-to-end formal verification remain pending.",
    "aiUse": "OpenAI gpt-6.2-sol (high) assisted with the proof, implementation and self-review. An independent session using the same model reviewed the proof and replayed the certificates. OpenAI Codex (GPT-6) prepared the publication. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/713107af76b8733ee4f32e68e6ea024f4604c166/research/plane-thrackle-edge-bound-1991-1602",
    "source": "literature",
    "source_url": "https://doi.org/10.1016/j.comgeo.2011.02.001",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Topological graph theory",
    "proofSource": "paper/plane-thrackle-edge-bound-1991-1602.tex",
    "keywords": "thrackles, Conway thrackle conjecture, topological graph theory, discharging",
    "sourceCredit": "John H. Conway posed the conjecture. Xidan Song established the previous edge bound. Ivan Filković proved the through-16 result used here.",
    "remainsOpen": "This improves the edge bound and leaves Conway’s conjecture and the complete 17-vertex case open. The paper also proves a structural inequality for even-faced embeddings in the sphere and projective plane. The two-edge dumbbell exclusion remains open.",
    "references": [
      {
        "label": "Fulek and Pach (2011), Introduction and Theorem 2",
        "url": "https://doi.org/10.1016/j.comgeo.2011.02.001"
      },
      {
        "label": "Song (2026), Theorems 1–2, Lemmas 2–4, §6 and Proposition 1",
        "url": "https://hexagonmath.org/2612.00329v1"
      },
      {
        "label": "Song (2026), certificate archive guide",
        "url": "https://doi.org/10.5281/zenodo.24785780"
      },
      {
        "label": "Filković (2026), Theorem 1.1, Lemma 4.2 and Proposition 4.4",
        "url": "https://arxiv.org/abs/2612.01414v1"
      },
      {
        "label": "Lovász, Pach and Szegedy (1997), Theorem 1.1",
        "url": "https://doi.org/10.1007/PL00009322"
      },
      {
        "label": "Cairns and Nikolayevsky (2000), Theorem 3",
        "url": "https://doi.org/10.1007/PL00009495"
      },
      {
        "label": "Cairns and Nikolayevsky (2009), Theorem 2",
        "url": "https://doi.org/10.1007/s00454-008-9095-5"
      },
      {
        "label": "Simon (2026), Theorem 1.2",
        "url": "https://arxiv.org/abs/2610.31589v2"
      },
      {
        "label": "Tomar (2026), version 3",
        "url": "https://doi.org/10.5281/zenodo.24644605"
      },
      {
        "label": "Xiang (2026), Theorem 1.3",
        "url": "https://doi.org/10.5281/zenodo.24792751"
      },
      {
        "label": "Goddyn and Xu (2017)",
        "url": "https://doi.org/10.1007/s00454-017-9877-8"
      },
      {
        "label": "Fulek and Pach (2019)",
        "url": "https://doi.org/10.1016/j.dam.2018.12.025"
      },
      {
        "label": "Xu (2021)",
        "url": "https://doi.org/10.1016/j.amc.2020.125573"
      },
      {
        "label": "Scoppetto (2026)",
        "url": "https://arxiv.org/abs/2610.17508v1"
      },
      {
        "label": "Pammer (2014), Observation 5.16",
        "url": "https://doi.org/10.3217/7hsbt-14135"
      },
      {
        "label": "Woodall (1971), early account of Conway’s conjecture",
        "url": "https://www.maths.nottingham.ac.uk/plp/pmadw/abstracts.html"
      },
      {
        "label": "Fulek and Pach, author manuscript v1",
        "url": "https://arxiv.org/abs/1002.3904v1"
      },
      {
        "label": "Fulek and Pach, follow-on author manuscript v1",
        "url": "https://arxiv.org/abs/1708.08037v1"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24876550/files/thrackle-curvature-supporting-evidence.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24876550/files/plane-thrackle-edge-bound-1991-1602-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "95e13e07376f1e3cb12e7fae5291187cb4aed872a4edafa1c12f6cef394da612",
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Fulek and Pach use the established name Conway’s thrackle conjecture for the exact assertion that every ordinary plane thrackle has at most as many edges as vertices (https://arxiv.org/pdf/1002.3904v1#page=1). The ordinary plane-thrackle bound lowers Song’s Theorem 2 leading coefficient from 87/70 to 1991/1602, with additive corrections 2058/1602 for n >= 6 and 4116/1602 for bipartite n >= 11 and the older bound retained wherever stronger (https://hexagonmath.org/pdf/2612.00329v1, Theorem 2).", "tier_reason": "Partial result of a Tier A problem under §2. Fulek and Pach use the established name Conway’s thrackle conjecture for the exact assertion that every ordinary plane thrackle has at most as many edges as vertices (https://arxiv.org/pdf/1002.3904v1#page=1). The ordinary plane-thrackle bound lowers Song’s Theorem 2 leading coefficient from 87/70 to 1991/1602, with additive corrections 2058/1602 for n >= 6 and 4116/1602 for bipartite n >= 11 and the older bound retained wherever stronger (https://hexagonmath.org/pdf/2612.00329v1, Theorem 2).", "status_before": "open_problem", "scope": "partial", "classification": {"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Fulek and Pach use the established name Conway’s thrackle conjecture for the exact assertion that every ordinary plane thrackle has at most as many edges as vertices (https://arxiv.org/pdf/1002.3904v1#page=1). The ordinary plane-thrackle bound lowers Song’s Theorem 2 leading coefficient from 87/70 to 1991/1602, with additive corrections 2058/1602 for n >= 6 and 4116/1602 for bipartite n >= 11 and the older bound retained wherever stronger (https://hexagonmath.org/pdf/2612.00329v1, Theorem 2).", "tier_reason": "Partial result of a Tier A problem under §2. Fulek and Pach use the established name Conway’s thrackle conjecture for the exact assertion that every ordinary plane thrackle has at most as many edges as vertices (https://arxiv.org/pdf/1002.3904v1#page=1). The ordinary plane-thrackle bound lowers Song’s Theorem 2 leading coefficient from 87/70 to 1991/1602, with additive corrections 2058/1602 for n >= 6 and 4116/1602 for bipartite n >= 11 and the older bound retained wherever stronger (https://hexagonmath.org/pdf/2612.00329v1, Theorem 2).", "status_before": "open_problem", "scope": "partial"}, "precedence": "first_known", "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "odd-conjugacy-class-counts-through-100000001",
    "title": "A positive lower proportion of primes are conjugacy class counts of nonabelian, non-Frobenius groups of odd order less than 81 times the class count",
    "date": "2026-12-08",
    "published_at": "2026-12-08T00:22:17.558337Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.24958659",
    "summary": "A positive proportion of primes t occur as class counts of nonabelian, non-Frobenius odd-order groups of order less than 81t.",
    "short_description": "A positive proportion of primes t occur as class counts of nonabelian, non-Frobenius odd-order groups of order less than 81t.",
    "theorem": "**Theorem 11.** There is an absolute constant $c_*>0$ such that, for every sufficiently large real $X$, at least $c_*X/\\log X$ primes $t\\in(X/2,X]$ occur as the number of conjugacy classes of a finite nonabelian, non-Frobenius group $G$ of odd order. One can take $G=(A_1\\times A_2\\times A_3)\\rtimes(C_3\\times C_3)$, with the three actions specified below and with $|G|<81t$. In particular the set of such primes has positive lower relative natural density among the primes. The theorem leaves the universal existence question open.",
    "claim_note": "Machine-reviewed only. Three exact computations agree on the finite interval. Independent AI reviews re-derived the asymptotic arguments and replayed the finite controls. Human expert review and Lean verification remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the mathematical arguments, wrote the computational checks, and prepared the manuscript and publication. Independent AI reviewers re-derived the asymptotic arguments and checked computations with separate code. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/b6c267c5936d572ba5668a16f12a2dae1817bf37/research/odd-conjugacy-class-counts-through-100000001/v3",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1401.0300v51#page=165",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory",
    "subject": "Finite groups",
    "keywords": "conjugacy classes, finite groups of odd order, Frobenius groups, Kourovka Notebook",
    "sourceCredit": "Desmond MacHale, Kourovka Notebook, Problem 20.51, printed p. 165.",
    "remainsOpen": "The universal question and density one among primes remain open. The prime lower-bound constants are existential. The order lower bounds in Sections 4 and 5 apply to Frobenius witnesses with abelian kernel when such witnesses exist.",
    "proofSource": "paper/odd-conjugacy-class-counts-through-100000001.tex",
    "certificateSha256": "a238b7aab8f2032400b10ca13846e5ed35d70ab2995e5d8ba9554e1a8f85ac05",
    "references": [
      {
        "label": "Kourovka Notebook, Problem 20.51, printed p. 165",
        "url": "https://arxiv.org/pdf/1401.0300v51#page=165"
      },
      {
        "label": "Stephen M. Buckley and Desmond MacHale, printed p. 18",
        "url": "https://www.irishmathsoc.org/bull71/Buckley.pdf#page=6"
      },
      {
        "label": "Corrected first version",
        "url": "https://doi.org/10.5281/zenodo.24876979"
      },
      {
        "label": "Original first version",
        "url": "https://doi.org/10.5281/zenodo.24876329"
      },
      {
        "label": "First norm-prime paper",
        "url": "https://doi.org/10.5281/zenodo.24876959"
      },
      {
        "label": "Second norm-prime paper",
        "url": "https://doi.org/10.5281/zenodo.24877853"
      },
      {
        "label": "Brian Dolan, Des MacHale and Peter MacHale, printed p. 63",
        "url": "https://www.maths.tcd.ie/pub/ims/bull77/MacHale.pdf#page=3"
      },
      {
        "label": "Harold Davenport, *Multiplicative Number Theory*, §22, The prime number theorem for arithmetic progressions (II)",
        "url": "https://doi.org/10.1007/978-1-4757-5927-3"
      },
      {
        "label": "Selberg weight identity, Kiran S. Kedlaya, §13.2",
        "url": "https://kskedlaya.org/ant/chap-selberg.html#sec-selberg-sieve"
      },
      {
        "label": "Kenneth S. Williams, equation (1.1)",
        "url": "https://people.math.carleton.ca/~williams/papers/pdf/057.pdf#page=1"
      },
      {
        "label": "Harold Davenport and Paul Erdős, *On sequences of positive integers* (1936), Theorem 1(b), printed p. 149",
        "url": "https://www.renyi.hu/~p_erdos/1936-04.pdf#page=3"
      },
      {
        "label": "Gerhard Jaeschke, printed p. 924",
        "url": "https://doi.org/10.1090/S0025-5718-1993-1192971-8"
      },
      {
        "label": "Peter Gustav Lejeune Dirichlet, original theorem, English translation p. 1",
        "url": "https://arxiv.org/pdf/0808.1408v2#page=1"
      },
      {
        "label": "Alper Ferudun, Lemma 2.5, p. 5",
        "url": "https://eulersolve.org/papers/kou-20-52/paper.pdf?v=9eb72ad6f25c#page=5"
      },
      {
        "label": "Iwaniec, Theorem 1(ii), printed p. 435",
        "url": "https://matwbn.icm.edu.pl/ksiazki/aa/aa24/aa2451.pdf#page=1"
      },
      {
        "label": "Montgomery–Vaughan, p. 121, Eq. (1.10)",
        "url": "https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=3"
      },
      {
        "label": "Rainbolt, Corollary 2.7",
        "url": "https://doi.org/10.1007/s10801-026-01608-6"
      },
      {
        "label": "Mayr, §2 and Proposition 2.1",
        "url": "http://www.algebra.uni-linz.ac.at/~stein/papers/nonabex5.pdf#page=1"
      },
      {
        "label": "Robinson, Theorems 10.5.6(ii) and 10.1.10",
        "url": "https://doi.org/10.1007/978-1-4419-8594-1"
      },
      {
        "label": "Torstensson, Theorem 7 and §4",
        "url": "https://arxiv.org/pdf/2308.08848v1#page=6"
      },
      {
        "label": "Weigl, Lemma I.2.9 and Proposition I.2.11",
        "url": "https://epub.uni-bayreuth.de/id/eprint/3082/"
      },
      {
        "label": "Tomás Correia, version 2.0, Theorem 1 and §§3–5",
        "url": "https://doi.org/10.5281/zenodo.24920921"
      },
      {
        "label": "Fuchs, Hsu, Rickards, Schindler and Stange, Theorem 1.3, pp. 3–4",
        "url": "https://www.math.ucdavis.edu/~efuchs/PrimitiveShiftedPrimes.pdf#page=3"
      },
      {
        "label": "Henryk Iwaniec, Theorem 1, pp. 70–71",
        "url": "https://doi.org/10.4064/aa-29-1-69-95"
      },
      {
        "label": "Étienne Fouvry and Henryk Iwaniec, Bombieri–Vinogradov theorem, pp. 197–198",
        "url": "https://doi.org/10.4064/aa-42-2-197-218"
      }
    ],
    "files": [
      {
        "label": "Supporting computations and replay",
        "url": "https://zenodo.org/records/24958659/files/odd-conjugacy-class-counts-through-100000001-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24958659/files/odd-conjugacy-class-counts-through-100000001-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "scope": "partial", "status_before": "open_problem", "previousDoi": "10.5281/zenodo.24920921", "importance_reason": "Theorem 11 gives a positive lower proportion of prime class counts with odd-order, nonabelian, non-Frobenius witnesses of order less than 81 times the class count, giving partial progress on MacHale’s Kourovka Notebook Problem 20.51."}
  },
  {
    "slug": "six-vertex-transversals-linear-eight-partite-hypergraphs",
    "title": "Transversals of Size at Most Six in Finite Intersecting Linear 8-Partite 8-Uniform Hypergraphs with at Most 20 Edges (Computer-Assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T23:04:52Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24877454",
    "summary": "Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices.",
    "short_description": "Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices.",
    "theorem": "Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices.\n\nConsequently, $21\\le f_\\ell(8)\\le22$, where $f_\\ell(8)$ is the minimum edge count of a finite intersecting linear 8-partite 8-uniform hypergraph with transversal number seven.",
    "claim_note": "Machine-reviewed only. An independent AI audited the proof and replayed the exact finite checks. Human expert review, Lean formalization and proof-trace certification remain pending.",
    "aiUse": "Codex (including GPT-6 and GPT-6.2 Sol) developed the reductions, search code and exposition. Separate Codex (GPT-6) sessions performed the independent audit and prepared this edition on 5 December 2026. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c693f710973b7c10a3c62ce1446448b0204087f5/research/six-vertex-transversals-linear-eight-partite-hypergraphs/v2",
    "source": "literature",
    "source_url": "https://doi.org/10.30538/psrp-odam2023.0081",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Hypergraph theory",
    "proofSource": "paper/six-vertex-transversals-linear-eight-partite-hypergraphs.tex",
    "keywords": "hypergraph transversals, linear hypergraphs, Ryser systems, intersecting hypergraphs",
    "sourceCredit": "Adrián Vázquez-Ávila stated the preceding published lower bound. Nevena Francetić, Sarada Herke, Brendan D. McKay and Ian M. Wanless supplied the upper constructions.",
    "remainsOpen": "This edition proves the full 20-edge exclusion. Together with the published construction it places the minimum between 21 and 22. Existence at 21 edges remains open.",
    "references": [
      {
        "label": "Vázquez-Ávila (2023), Theorem 1 and p. 22",
        "url": "https://doi.org/10.30538/psrp-odam2023.0081"
      },
      {
        "label": "Francetić, Herke, McKay and Wanless (2017), Corollary 2.5 and Theorem 4.1(3)",
        "url": "https://doi.org/10.1016/j.ejc.2016.10.004"
      },
      {
        "label": "Francetić et al., §4 and witness displays (arXiv v3)",
        "url": "https://arxiv.org/abs/1508.00951v3"
      },
      {
        "label": "Aharoni, Barát and Wanless (2016), §2, rank-eight example after Corollary 2.6",
        "url": "https://doi.org/10.1007/s00373-015-1575-9"
      },
      {
        "label": "Aharoni, Barát and Wanless (arXiv v2), §2, rank-eight example after Corollary 2.6",
        "url": "https://arxiv.org/abs/1409.4833v2"
      },
      {
        "label": "Henderson (1971), Conjecture 4.3, attributed to Ryser",
        "url": "https://doi.org/10.7907/J1Z1-SK19"
      },
      {
        "label": "Mansour, Song and Yuster (2009), Introduction and Theorem 2",
        "url": "https://doi.org/10.1007/s00373-008-0821-9"
      },
      {
        "label": "Correia (5 December 2026), version 1.0, Theorem 1 and residual-cover lemmas",
        "url": "https://doi.org/10.5281/zenodo.24876098"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24877454/files/ryser-eight-twenty-edge-calculations.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24877454/files/six-vertex-transversals-linear-eight-partite-hypergraphs-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "7613e20930ba7d4895803d3c6adcb631779a5e390609dadf20bcc8d3da6c7a60",
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices, raising the stated lower bound on f_l(8) from 19 to 21 (Vázquez-Ávila 2023, p. 22, Theorem 1 and following paragraph, https://doi.org/10.30538/psrp-odam2023.0081).", "tier_reason": "Full result under §2. Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices, raising the stated lower bound on f_l(8) from 19 to 21 (Vázquez-Ávila 2023, p. 22, Theorem 1 and following paragraph, https://doi.org/10.30538/psrp-odam2023.0081).", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24876098", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices, raising the stated lower bound on f_l(8) from 19 to 21 (Vázquez-Ávila 2023, p. 22, Theorem 1 and following paragraph, https://doi.org/10.30538/psrp-odam2023.0081).", "tier_reason": "Full result under §2. Every finite intersecting linear 8-partite 8-uniform hypergraph with at most 20 edges has a transversal of at most six vertices, raising the stated lower bound on f_l(8) from 19 to 21 (Vázquez-Ávila 2023, p. 22, Theorem 1 and following paragraph, https://doi.org/10.30538/psrp-odam2023.0081).", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24876098"}, "precedence": "first_known", "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "moore-57-order-275-rank-four-sectors",
    "title": "Rank-Four Rotating SmallGroup(275,3) Actions on the Degree-57 Moore Graph Force Mixed Rows into im(C−2I) and Restrict Chart Degrees When Quartics Are Absent",
    "date": "2026-12-05",
    "published_at": "2026-12-05T21:28:45Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24876052",
    "summary": "At rank four, rotating order-275 actions force mixed rows into the moving-block image and restrict leaf chart degrees when quartics are absent.",
    "short_description": "At rank four, rotating order-275 actions force mixed rows into the moving-block image and restrict leaf chart degrees when quartics are absent.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=\\operatorname{SmallGroup}(275,3)=C_5\\times(C_{11}\\rtimes C_5)$ rotating the pentagon fixed by the order-11 subgroup $K$. Write $z$ for a generator of the central $C_5$. Choose the fixed-point-free complement $t$ that advances the pentagon by one edge, and the leaf base for which the leaf edges have labels $t^{\\pm2}$. Let $B=C-2I$ over $\\mathbf F_5$, with $C$ the compressed moving block and $V$ the mixed block. Assume $\\operatorname{rank} B=4$.\n\n1. Every row of $V$, regarded as a column, belongs to $\\operatorname{im}B$. One of the eight compressed rank-four matrices left by the matched-row cap is impossible, irrespective of the degrees of the leaf charts.\n2. If all ten central leaf charts have degree at most three, either exactly **five** are nonaffine and all five are quadratic, or **at least eight** are nonaffine and at least six are cubic. In the five-quadratic case, one stabilized matching edge requires the displacement-85 profile. With two matching edges, the new inverse-form test leaves precisely the two endpoints of one matching edge as candidates for the displacement-85 class, with the edge determined by the matrix and the squared quadratic coefficients. The displacement-125 profile passes this test in the two-edge case.",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, implemented the exact tests and wrote the result on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session independently reviewed it and wrote a third checker. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a14009983c5f15317c1c0c781e29293e72c9bf67/research/moore-57-order-275-rank-four-sectors",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "lean_partial",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "These are necessary conditions. Rank three, the remaining rank-four patterns, the unrestricted action and the existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Statement author: Tomás Correia",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/a14009983c5f15317c1c0c781e29293e72c9bf67/research/moore-57-order-275-rank-four-sectors/STATEMENT.md"
      },
      {
        "label": "Yawara Ishida, degree-57 Moore graph tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      }
    ],
    "proofSource": "code/Stage19Sectors.lean",
    "certificateSha256": "0b326e7b615903446e022aaf654e9a3a9874eced96103b627a40a499ad2e2c60",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24876052/files/moore-57-order-275-rank-four-sectors-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), rank-four rotating quotients force all mixed rows into im(C−2I), excluding one of eight matrices, and in the t^±2 leaf coordinates with no quartics require exactly five quadratics or at least eight nonaffine charts including at least six cubics, with five quadratics forcing profile 85 at one matching edge and admitting profile 125 or just the two profile-85 indices of one edge in the inverse-form test at two edges.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), rank-four rotating quotients force all mixed rows into im(C−2I), excluding one of eight matrices, and in the t^±2 leaf coordinates with no quartics require exactly five quadratics or at least eight nonaffine charts including at least six cubics, with five quadratics forcing profile 85 at one matching edge and admitting profile 125 or just the two profile-85 indices of one edge in the inverse-form test at two edges.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem gives necessary conditions for rank-four rotating actions, with chart conclusions restricted to degree at most three. Lean covers scalar identities and a literal residue witness."}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-fifteen",
    "title": "At most 15 parts of Hamming diameter at most seven for diameter-eight subsets of the Boolean 12-cube (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T21:22:44Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24875824",
    "summary": "Every diameter-eight subset of the Boolean 12-cube splits into at most 15 parts of Hamming diameter at most seven.",
    "short_description": "Every diameter-eight subset of the Boolean 12-cube splits into at most 15 parts of Hamming diameter at most seven.",
    "theorem": "Every subset of the Boolean 12-cube of Hamming diameter exactly eight can be partitioned into at most 15 nonempty parts of Hamming diameter at most seven.\n\nEvery single-parity subset of Hamming diameter at most eight is covered by 15 radius-three Hamming balls and partitions into parts of diameter at most six.\n\nEvery positive-diameter subset of the Boolean 12-cube partitions into at most 15 parts of strictly smaller Hamming diameter, using the earlier diameter-four and diameter-six results.",
    "claim_note": "Computer-assisted, machine-reviewed only. An independent AI session reviewed the written proof and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variants and efforts unavailable) assisted the mathematical reduction, code, experiments and exposition. Separate OpenAI Codex sessions independently reviewed the proof and prepared and verified this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/32dcf3540fe73590f1e1320f95884af201aaaba7/research/boolean-12-cube-diameter-eight-fifteen",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, covering codes, perfect matchings",
    "sourceCredit": "Karol Borsuk posed the partition problem in 1933. Günter M. Ziegler posed the exact-diameter Boolean-cube question in 2001.",
    "remainsOpen": "The unrestricted 13-part diameter-eight question and optimality of the bound remain open.",
    "references": [
      {
        "label": "Borsuk (1933)",
        "url": "https://doi.org/10.4064/fm-20-1-177-190"
      },
      {
        "label": "Ziegler (2001), §§2–3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Cohen, Lobstein and Sloane (1986), Table I(a)",
        "url": "https://doi.org/10.1109/TIT.1986.1057227"
      },
      {
        "label": "Graham and Sloane (1985), Table I",
        "url": "https://doi.org/10.1109/TIT.1985.1057039"
      },
      {
        "label": "Batmanov and Voronov (2026), Theorem 1 and Propositions 4 and 7",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "McCammond and Ziegler (2000), Theorems 7.1–7.3",
        "url": "https://web.math.ucsb.edu/~mccammon/papers/borsuk.pdf"
      },
      {
        "label": "Brešar, Gastineau, Klavžar and Togni (2019), Corollary 3",
        "url": "https://doi.org/10.1007/s00373-019-02089-0"
      },
      {
        "label": "Ruturaj R. Raval (2026), pinned near-cover data",
        "url": "https://github.com/ruturajr-raval/binary-covering-code-11-3/blob/3543518d89d35f57753caa25a8ce73b004c4561b/data/search/k2-11-3-near-cover-28.txt"
      },
      {
        "label": "Correia (5 December 2026), diameter four",
        "url": "https://doi.org/10.5281/zenodo.24866425"
      },
      {
        "label": "Correia (5 December 2026), diameter six",
        "url": "https://doi.org/10.5281/zenodo.24867751"
      },
      {
        "label": "Correia (5 December 2026), shared-edge wings",
        "url": "https://doi.org/10.5281/zenodo.24868785"
      },
      {
        "label": "Correia (5 December 2026), two diameter-edge conditions",
        "url": "https://doi.org/10.5281/zenodo.24869463"
      },
      {
        "label": "Correia (5 December 2026), projection fibres",
        "url": "https://doi.org/10.5281/zenodo.24870139"
      },
      {
        "label": "Correia (5 December 2026), triangle-free branch",
        "url": "https://doi.org/10.5281/zenodo.24871422"
      },
      {
        "label": "Correia (5 December 2026), diameter-triangle median condition",
        "url": "https://doi.org/10.5281/zenodo.24872902"
      },
      {
        "label": "Correia (5 December 2026), side-four triangle criterion",
        "url": "https://doi.org/10.5281/zenodo.24874652"
      }
    ],
    "proofSource": "boolean-12-cube-diameter-eight-fifteen.tex",
    "certificateSha256": "f6301fb1e199d12dcc0e08a4940a858b4565802b5901b137c8333ad2d515c04f",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24875824/files/boolean-12-cube-diameter-eight-fifteen-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Every exact-diameter-eight subset of the Boolean 12-cube admits at most 15 parts of diameter at most seven, improving the 16-part bound implied by Cohen, Lobstein and Sloane’s Table I(a), https://doi.org/10.1109/TIT.1986.1057227, by 6.25% via the opposite-parity lift.", "tier_reason": "Full result under §2. Every exact-diameter-eight subset of the Boolean 12-cube admits at most 15 parts of diameter at most seven, improving the 16-part bound implied by Cohen, Lobstein and Sloane’s Table I(a), https://doi.org/10.1109/TIT.1986.1057227, by 6.25% via the opposite-parity lift.", "status_before": "open_problem", "scope": "full", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Every exact-diameter-eight subset of the Boolean 12-cube admits at most 15 parts of diameter at most seven, improving the 16-part bound implied by Cohen, Lobstein and Sloane’s Table I(a), https://doi.org/10.1109/TIT.1986.1057227, by 6.25% via the opposite-parity lift.", "tier_reason": "Full result under §2. Every exact-diameter-eight subset of the Boolean 12-cube admits at most 15 parts of diameter at most seven, improving the 16-part bound implied by Cohen, Lobstein and Sloane’s Table I(a), https://doi.org/10.1109/TIT.1986.1057227, by 6.25% via the opposite-parity lift.", "status_before": "open_problem", "scope": "full"}, "precedence": "first_known", "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "erdos-largest-term-1949",
    "title": "Exactly 398 Pairs with m < 10³⁰⁰⁰ in Erdős’s 1949 Largest-Term Problem (Computer-Assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T21:54:06Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24876493",
    "summary": "Exactly 398 pairs satisfy both strict inequalities in Erdős’s 1949 largest-term problem for 3 ≤ m < 10³⁰⁰⁰.",
    "short_description": "Exactly 398 pairs satisfy both strict inequalities in Erdős’s 1949 largest-term problem for 3 ≤ m < 10³⁰⁰⁰.",
    "theorem": "There are exactly **398** ordered pairs of integers $(m,n)$ with $3\\le m<10^{3000}$, $n\\ge1$,\n$$\n 2(m-2)^n<(m-1)^n,\\qquad \\sum_{k=1}^{m-1} k^n>m^n. \\tag{1}\n$$\nThe nested exact counts are 50 for $m<10^{399}$ and 130 for $m<10^{1000}$. Thus 268 pairs have $10^{1000}\\le m<10^{3000}$. The theorem uses both strict inequalities and places the cutoff only on $m$.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the mathematical reduction, software and exposition. A separate Codex session checked the sources, reviewed the proofs and wrote an independent verifier on 5 December 2026 UTC. Codex prepared this release and replayed the exact computation. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/19ae5eefbdd3067d902dedec4482fba09e2adb1c/research/erdos-largest-term-1949/v2",
    "source": "literature",
    "source_url": "https://doi.org/10.2307/2306056",
    "result_type": "exact_values",
    "assurance": "exact_computation",
    "claim_note": "Machine-reviewed only. Theorem 1 is an exact computer-assisted census with independent row-level reproduction. Theorem 2 is a written derivation independently machine-reviewed. Human expert and Lean kernel verification remain pending.",
    "subject_area": "11 Number theory",
    "subject": "Diophantine",
    "keywords": "continued fractions, sums of powers, Diophantine inequalities, exact computation",
    "sourceCredit": "Paul Erdős posed Advanced Problem 4347 in 1949. Tomás Correia is credited with the census and multiplier statements.",
    "remainsOpen": "The finite census covers every positive integer exponent. Whether infinitely many pairs satisfy both strict inequalities remains open. The logarithmic upper bound is equivalent to the weighted continued-fraction condition in Theorem 2, which remains open.",
    "references": [
      {
        "label": "Statement author: Tomás Correia",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/19ae5eefbdd3067d902dedec4482fba09e2adb1c/research/erdos-largest-term-1949/v2/STATEMENT.md"
      },
      {
        "label": "Paul Erdős, Advanced Problem 4347, American Mathematical Monthly 56 (1949), p. 343",
        "url": "https://doi.org/10.2307/2306056"
      },
      {
        "label": "Jan van de Lune, On a conjecture of Erdős I, ZW 54/75 (1975)",
        "url": "https://ir.cwi.nl/pub/6891"
      },
      {
        "label": "Jan van de Lune and H. J. J. te Riele, On a conjecture of Erdős II, ZW 56/75 (1975)",
        "url": "https://ir.cwi.nl/pub/6889"
      },
      {
        "label": "M. R. Best and H. J. J. te Riele, On a conjecture of Erdős concerning sums of powers of integers, NW 23/76 (1976), Theorem 7",
        "url": "https://ir.cwi.nl/pub/9046/9046D.pdf#page=16"
      },
      {
        "label": "Richard K. Guy, Unsolved Problems in Number Theory, 2nd edition (1994), D7",
        "url": "https://doi.org/10.1007/978-1-4899-3585-4"
      },
      {
        "label": "Elham Mehdi-Nezhad and Amir M. Rahimi, A two-sided continued-fraction criterion for the Erdős–Moser equation and Erdős’s 1949 problem, arXiv:2611.28637v1 (2026), Theorem 9",
        "url": "https://arxiv.org/html/2611.28637v1#Thmtheorem9"
      },
      {
        "label": "Elham Mehdi-Nezhad and Amir M. Rahimi, Uniform estimates for the Erdős–Moser equation and its analogue in arithmetic progressions, arXiv:2610.39315v2 (2026), Theorems 5.5 and 6.6",
        "url": "https://arxiv.org/html/2610.39315v2"
      },
      {
        "label": "Kevin O’Bryant, The sequence of fractional parts of roots, Acta Arithmetica 169 (2015), §6",
        "url": "https://doi.org/10.4064/aa169-4-4"
      },
      {
        "label": "Version 1 (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24875798"
      }
    ],
    "proofSource": "code/stage2_checks.py",
    "certificateSha256": "ab66960087d10bbaff79bf0bc4862dc3e5cb115b60a639bb1056de1c9fab5a3c",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24876493/files/erdos-largest-term-1949-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Guy, Unsolved Problems in Number Theory, D7, asks whether infinitely many integer pairs satisfy (K) and (M), equivalent to the two strict largest-term inequalities by finite geometric domination. Exactly 398 ordered pairs meet both strict largest-term inequalities for 3 ≤ m < 10^3000 and n ≥ 1, extending Mehdi-Nezhad–Rahimi, arXiv:2611.28637v1, Theorem 9, from 10^399 and carrying the multiplier correction in Theorem 2.", "tier_reason": "Partial result of a Tier A problem under §2. Guy, Unsolved Problems in Number Theory, D7, asks whether infinitely many integer pairs satisfy (K) and (M), equivalent to the two strict largest-term inequalities by finite geometric domination. Exactly 398 ordered pairs meet both strict largest-term inequalities for 3 ≤ m < 10^3000 and n ≥ 1, extending Mehdi-Nezhad–Rahimi, arXiv:2611.28637v1, Theorem 9, from 10^399 and carrying the multiplier correction in Theorem 2.", "status_before": "open_problem", "scope": "partial", "version_of": "10.5281/zenodo.24875798", "precedence": "first_known"}
  },
  {
    "slug": "moore-57-order-275-matched-rows",
    "title": "Three Doubles per Matched Row, Quartic Support Zero or at Least Six with Two Edges, and Ranks Three and Four at Supports Four and Five with One Edge in the Rotating SmallGroup(275,3) Action on the Degree-57 Moore Graph",
    "date": "2026-12-05",
    "published_at": "2026-12-05T20:56:28Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24875103",
    "summary": "A rotating order-275 action forces three doubles per matched row and restricts quartic chart support by matching size and rank.",
    "short_description": "A rotating order-275 action forces three doubles per matched row and restricts quartic chart support by matching size and rank.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=\\operatorname{SmallGroup}(275,3)=C_5\\times(C_{11}\\rtimes C_5)$ rotating the pentagon fixed by the order-11 subgroup $K$. Write $H=K\\times Z$ with $Z=C_5$. Choose the fixed-point-free complement $t$ that advances the pentagon by one edge, and use the leaf base with internal labels $t^{\\pm2}$.\n\n1. In each **matched** stabilized row of the compressed orbit matrix, the mixed entries $V_{ib}$ into one $H$-phase of a regular far orbit are at most two. The row has exactly three entries equal to two, three equal to one, and four equal to zero. The three pairs of labels in the double columns have absolute central differences $0,1,2$ in some order.\n2. Write $q$ for the ten-vector of quartic coefficients of the central leaf charts in these coordinates and $B=C-2I$ over $\\mathbf F_5$, with $C$ the compressed moving block. If the stabilized matching has **two edges**, either $q=0$ or $q$ has support **at least six**. If the matching has **one edge**, support four requires $\\operatorname{rank} B=3$ and support five requires $\\operatorname{rank} B=4$.\n\nIn particular, exactly five nonaffine charts with two stabilized matching edges would all have degree at most three. The conclusions apply to both displacement profiles and every multiplier of $t$ on $K$. The unrestricted action and the degree-57 Moore graph remain open. [Ishida's order-275 tracker](https://yawara.github.io/moore57/orders/275.html) · [Earlier quartic restriction](https://doi.org/10.5281/zenodo.24874228)",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, implemented the exact checks and wrote the result on 5 December 2026 UTC. A separate OpenAI Codex session independently reviewed the proof and replayed the finite checks. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/adc30e20c9e9d3e5a70a261813f799be00eadc7d/research/moore-57-order-275-matched-rows",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "These necessary conditions cover both displacement profiles and every multiplier of the complement on the order-11 subgroup. The unrestricted action and existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Statement author: Tomás Correia",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/adc30e20c9e9d3e5a70a261813f799be00eadc7d/research/moore-57-order-275-matched-rows/STATEMENT.md"
      },
      {
        "label": "Yawara Ishida, degree-57 Moore graph tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      }
    ],
    "proofSource": "code/Stage18Matched.lean",
    "certificateSha256": "f2f67702a4618045c6722dbcffb3baa07e2e372f7996bac082266bbde82f5efb",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24875103/files/moore-57-order-275-matched-rows-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), in the faithful rotating srg(3250,57,0,1) case each matched stabilized row has three doubles with absolute differences 0, 1, 2, three singles and four zeros, while in the fixed-point-free t^±2 leaf coordinates two edges force zero or at least six quartic charts and one edge forces rank(C−2I) three at support four and four at support five over F5.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), in the faithful rotating srg(3250,57,0,1) case each matched stabilized row has three doubles with absolute differences 0, 1, 2, three singles and four zeros, while in the fixed-point-free t^±2 leaf coordinates two edges force zero or at least six quartic charts and one edge forces rank(C−2I) three at support four and four at support five over F5.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem gives necessary conditions on matched rows and quartic coefficients in the rotating action. Lean covers the difference-bin arithmetic and finite support tests on 19 literal bases."}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-short-triangle",
    "title": "At most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube with a compatible side-four anchor triangle and at most two nonadjacent singly incident points",
    "date": "2026-12-05",
    "published_at": "2026-12-05T20:41:37Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24874652",
    "summary": "Same-parity diameter-eight subsets of the Boolean 12-cube split into at most 13 smaller parts under a side-four anchor triangle condition.",
    "short_description": "Same-parity diameter-eight subsets of the Boolean 12-cube split into at most 13 smaller parts under a side-four anchor triangle condition.",
    "theorem": "Let S be a subset of the Boolean 12-cube of Hamming diameter exactly eight whose words all have the same weight parity. Suppose three words a, b and c of that parity have pairwise Hamming distance four, and every point of S is within Hamming distance eight of each anchor. The anchors may lie outside S. Let E be the set of points of S at Hamming distance eight from exactly one anchor. If E has at most two points, with Hamming distance at most six when both occur, then S partitions into at most 13 parts, each of Hamming diameter at most seven.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written reduction and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variant and effort unavailable) assisted the mathematical reduction, search, code and exposition. A separate Codex session independently reviewed the result on 5 December 2026. OpenAI Codex prepared this edition and replayed the certificates.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8d89fce6e55cd487794482ed4b47f02202f70ea3/research/boolean-12-cube-diameter-eight-short-triangle",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring, diameter graphs, side-four anchor triangles",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The unrestricted Borsuk(12;8) problem and optimality of the 13-part bound remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §§2–3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (2026), Theorem 1, Propositions 4 and 7, and §3",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, BorsukResearch dimension-12 diameter-eight search driver (24 April 2026)",
        "url": "https://github.com/igorbat/BorsukResearch/blob/c65aca081457d449c530371581b3d3c23aca1748/cpp_bool_cube_n10_n11_n12/experiments/v2_n12k8.cpp"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "2ca0ffb7408811123e2037310adf0575a9d485ffd5dc104d91f9a05088042a39",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24874652/files/boolean-12-cube-diameter-eight-short-triangle-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part diameter-at-most-seven bound for same-parity exact-diameter-eight subsets of the Boolean 12-cube with three same-parity anchors at pairwise distance four and within eight of every input point, and at most two input points at distance eight from exactly one anchor with mutual distance at most six when both occur, is a structural case of Günter M. Ziegler’s Borsuk(12;8), §§2–3, https://doi.org/10.1007/3-540-45506-x_12.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part diameter-at-most-seven bound for same-parity exact-diameter-eight subsets of the Boolean 12-cube with three same-parity anchors at pairwise distance four and within eight of every input point, and at most two input points at distance eight from exactly one anchor with mutual distance at most six when both occur, is a structural case of Günter M. Ziegler’s Borsuk(12;8), §§2–3, https://doi.org/10.1007/3-540-45506-x_12.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part diameter-at-most-seven bound for same-parity exact-diameter-eight subsets of the Boolean 12-cube with three same-parity anchors at pairwise distance four and within eight of every input point, and at most two input points at distance eight from exactly one anchor with mutual distance at most six when both occur, is a structural case of Günter M. Ziegler’s Borsuk(12;8), §§2–3, https://doi.org/10.1007/3-540-45506-x_12.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part diameter-at-most-seven bound for same-parity exact-diameter-eight subsets of the Boolean 12-cube with three same-parity anchors at pairwise distance four and within eight of every input point, and at most two input points at distance eight from exactly one anchor with mutual distance at most six when both occur, is a structural case of Günter M. Ziegler’s Borsuk(12;8), §§2–3, https://doi.org/10.1007/3-540-45506-x_12.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem adds common parity and a compatible side-four triangle of possibly external anchors with at most two nonadjacent singly incident points to the arbitrary exact-diameter input at (12,8) in the source."}}
  },
  {
    "slug": "moore-57-order-275-quartic-charts",
    "title": "Zero or at Least Four Quartic Central Leaf Charts in a Faithful SmallGroup(275,3) Action Rotating the Order-11 Fixed Pentagon of an srg(3250,57,0,1)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T20:28:10Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24874228",
    "summary": "A faithful rotating order-275 action on the degree-57 Moore graph has zero or at least four quartic central leaf charts.",
    "short_description": "A faithful rotating order-275 action on the degree-57 Moore graph has zero or at least four quartic central leaf charts.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=\\operatorname{SmallGroup}(275,3)=C_5\\times(C_{11}\\rtimes C_5)$ rotating the pentagon fixed by its order-11 subgroup. Use the fixed-point-free complement $t$ that rotates the pentagon by one edge and the leaf base with internal edge labels $t^{\\pm2}$. Interpolate the central coordinate of the leaf chart of each of the ten regular far orbits by its unique polynomial of degree at most four over $\\mathbf F_5$. Then the number of degree-four charts is **zero or at least four**.\n\nMore precisely, let $q$ be the vector of their fourth-degree coefficients and $B=C-2I$ over $\\mathbf F_5$, where $C$ is the moving-to-moving block of the compressed orbit matrix. Then $q\\in\\operatorname{im}B$. When $\\operatorname{rank} B=4$, one also has $q^\\top u=0$ for every $u$ with $Bu=q$. If there are two edges in the stabilized matching, support five is impossible, and support four requires $\\operatorname{rank}B=3$. In particular, with exactly five nonaffine charts and two stabilized edges, either $q=0$, or exactly four charts have degree four and $\\operatorname{rank}B=3$.",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, implemented and ran the exact checks, and wrote the result on 5 December 2026 UTC. OpenAI Responses API (gpt-6.2-sol high) independently reviewed the argument and reproduced the finite checks. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/cfb4eb736ea9a58e8500f4a02e5663c5bedee3c7/research/moore-57-order-275-quartic-charts",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "The theorem covers both displacement profiles and any number of nonaffine charts. It leaves Ishida’s unrestricted action and existence of the degree-57 Moore graph open. The earlier lower bound of five on total nonaffine charts is a separate result.",
    "references": [
      {
        "label": "Statement author: Tomás Correia",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/cfb4eb736ea9a58e8500f4a02e5663c5bedee3c7/research/moore-57-order-275-quartic-charts/STATEMENT.md"
      },
      {
        "label": "Yawara Ishida, degree-57 Moore graph tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      }
    ],
    "proofSource": "code/Stage17Quartic.lean",
    "certificateSha256": "537ddb72eac4748a5ddb57f25b9c3eb5f328208557aaf93c63e8bdd0cf5c2dce",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24874228/files/moore-57-order-275-quartic-charts-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida's open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), a faithful rotating action on an srg(3250,57,0,1) in the specified t^±2 leaf coordinates has q in im(C−2I), with zero inverse norm at rank four, and zero or at least four quartic charts; two stabilized matching edges prohibit support five and require rank three at support four.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida's open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), a faithful rotating action on an srg(3250,57,0,1) in the specified t^±2 leaf coordinates has q in im(C−2I), with zero inverse norm at rank four, and zero or at least four quartic charts; two stabilized matching edges prohibit support five and require rank three at support four.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The theorem constrains the quartic coefficients of the ten regular far-orbit central charts only in the rotating branch; it does not improve the earlier bound on the number of nonaffine charts or settle the unrestricted group action, and Lean covers only four scalar arithmetic facts."}
  },
  {
    "slug": "moore-57-order-275-five-nonaffine-charts",
    "title": "A Faithful SmallGroup(275,3) Action Rotating the Order-11 Fixed Pentagon of an srg(3250,57,0,1) Requires At Least Five Nonaffine Central Leaf Charts",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:53:02Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24873018",
    "summary": "A faithful rotating order-275 action on the degree-57 Moore graph requires at least five nonaffine central leaf charts.",
    "short_description": "A faithful rotating order-275 action on the degree-57 Moore graph requires at least five nonaffine central leaf charts.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=\\operatorname{SmallGroup}(275,3)=C_5\\times(C_{11}\\rtimes C_5)$ rotating the pentagon fixed by its order-11 subgroup. Use the leaf coordinates based on the fixed-point-free complement $t$ that rotates that pentagon by one edge, and the leaf base for which the leaf edges have labels $t^{\\pm2}$. Among the ten regular far orbits, **at least five have nonaffine $C_5$ leaf charts**.",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, implemented and ran the exact checks, and wrote the result on 5 December 2026 UTC. OpenAI Responses API (gpt-6.2-sol high) independently reviewed the argument and reproduced the finite checks. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/98ba257671f2d60f47817e0df90fcd59df6ab3b2/research/moore-57-order-275-five-nonaffine-charts",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "This excludes the rotating action with at most four nonaffine central charts. Actions with five through ten charts, Ishida’s unrestricted action and existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Statement author: Tomás Correia",
        "url": "https://github.com/Toolbloxindex/solved-problems/blob/98ba257671f2d60f47817e0df90fcd59df6ab3b2/research/moore-57-order-275-five-nonaffine-charts/STATEMENT.md"
      },
      {
        "label": "Yawara Ishida, degree-57 Moore graph tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      }
    ],
    "proofSource": "code/Stage16Leaf.lean",
    "certificateSha256": "06f4a09c6c2ec6d71fcac4ac7551e6d898022b5b3e7309b01241746d41e676c6",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24873018/files/moore-57-order-275-five-nonaffine-charts-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida's open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), any faithful action on an srg(3250,57,0,1) rotating the order-11 fixed pentagon has nonaffine central leaf charts in at least five of its ten regular far orbits in the specified t^±2 coordinates.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida's open SmallGroup(275,3) action (https://yawara.github.io/moore57/orders/275.html), any faithful action on an srg(3250,57,0,1) rotating the order-11 fixed pentagon has nonaffine central leaf charts in at least five of its ten regular far orbits in the specified t^±2 coordinates.", "status_before": "open_problem", "scope": "special_case", "claim_note": "This excludes only the rotating subcase with at most four nonaffine central charts, not Ishida's unrestricted action; Lean checks two scalar identities, not the graph theorem."}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-triangle-median",
    "title": "At most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube with no diameter four-clique and a diameter triangle with all singly adjacent points within four of its median",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:49:38Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24872902",
    "summary": "Same-parity diameter-eight subsets of the 12-cube split into at most 13 smaller parts under a triangle median condition and a four-clique exclusion.",
    "short_description": "Same-parity diameter-eight subsets of the 12-cube split into at most 13 smaller parts under a triangle median condition and a four-clique exclusion.",
    "theorem": "Let S be a subset of the Boolean 12-cube of Hamming diameter exactly eight, with all words of the same weight parity. Join two words of S when their Hamming distance is eight. Suppose the resulting graph contains no four-clique and has a triangle a,b,c. Let m be the word formed by the coordinatewise majority of a,b,c. Assume that each point of S at distance eight from exactly one of a,b,c has Hamming distance at most four from m. Then S partitions into at most 13 parts, each of Hamming diameter at most seven.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written reduction and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variant and effort unavailable) assisted the mathematical reduction, search, code and exposition. A separate Codex session independently reviewed the result on 5 December 2026. OpenAI Codex prepared this edition and replayed the certificates.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/e675d747160330c418d33c2c1d9650b0e75217de/research/boolean-12-cube-diameter-eight-triangle-median",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring, diameter graphs, coordinatewise median",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The remaining four-clique-free diameter-eight cases and the unrestricted Borsuk(12;8) problem remain open here, as does optimality of the 13-part bound.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §§2–3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (2026), Theorem 1, Propositions 4 and 7, and §3",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, BorsukResearch dimension-12 diameter-eight search driver (24 April 2026)",
        "url": "https://github.com/igorbat/BorsukResearch/blob/c65aca081457d449c530371581b3d3c23aca1748/cpp_bool_cube_n10_n11_n12/experiments/v2_n12k8.cpp"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "63456d8c8bf0d79fc7adcbda081b0b27d79a8afb9fdc2f4f2dec31aa8f89fca2",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24872902/files/boolean-12-cube-diameter-eight-triangle-median-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every same-parity Hamming-diameter-eight subset of the Boolean 12-cube with a four-clique-free diameter graph and a diameter triangle whose singly adjacent points lie within Hamming distance four of its coordinatewise median partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every same-parity Hamming-diameter-eight subset of the Boolean 12-cube with a four-clique-free diameter graph and a diameter triangle whose singly adjacent points lie within Hamming distance four of its coordinatewise median partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every same-parity Hamming-diameter-eight subset of the Boolean 12-cube with a four-clique-free diameter graph and a diameter triangle whose singly adjacent points lie within Hamming distance four of its coordinatewise median partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every same-parity Hamming-diameter-eight subset of the Boolean 12-cube with a four-clique-free diameter graph and a diameter triangle whose singly adjacent points lie within Hamming distance four of its coordinatewise median partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem adds a common parity, absence of a diameter four-clique, and existence of a diameter triangle satisfying the median condition to the arbitrary exact-diameter input at (12,8) in the source."}}
  },
  {
    "slug": "equal-volume-dehn-filling-slope-bound",
    "title": "The longer normalized slope length is below 9.503 for equal-volume closed hyperbolic Dehn fillings of a one-cusped parent when the shorter length is at most 8.5 (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:37:30Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24872380",
    "summary": "For equal-volume hyperbolic fillings of one parent, if the shorter normalized slope length is at most 8.5, the longer length is below 9.503.",
    "short_description": "For equal-volume hyperbolic fillings of one parent, if the shorter normalized slope length is at most 8.5, the longer length is below 9.503.",
    "theorem": "Let $M$ be a complete orientable finite-volume hyperbolic $3$-manifold with one cusp. For a slope $s$ let $L(s)$ be its normalized length and $Q(s)=L(s)^2$.\n\n**Theorem 1.** Suppose $M(s)$ and $M(t)$ are closed hyperbolic and have equal volumes. Order the slopes so that $L(s)\\le L(t)$. Then\n$$\n\\begin{array}{ll}\nQ(t)<\\max\\{Q(s),7.584^2\\}+18.05 & \\text{if } L(s)\\le 8.5,\\\\\nQ(t)-Q(s)\\le 12.87 & \\text{if } L(s)>8.5.\n\\end{array}\n$$\nIn the first case $L(t)<9.503$. The second row is the published Hodgson–Masai estimate in its verified range.\n\n**Theorem 2.** Among Li’s 20,600 orientable one-cusped hyperbolic parents of minimal ideal size exactly ten with integral first homology $\\mathbb Z\\oplus\\mathbb Z/2$, exactly one admits an orientation-reversing self-homeomorphism. It is o10_134229, with cusp action $(a,b)\\mapsto(b,a)$ on Li’s marked unoriented slopes. All parent-induced reversing pairs in this stratum are the distinct primitive pairs $\\{(a,b),(b,a)\\}$ on this parent with $a\\ne\\pm b$. Both fillings in each such pair are hyperbolic. The only two exceptional slopes of this parent are the fixed slopes $(-1,1)$ and $(1,1)$.\n",
    "claim_note": "Computer-assisted, machine-reviewed only. Independent replay checked exact scalar bounds and the parent classification. The review reconciled the volume receipts and reran controls. Independent human expert review and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) assisted with the literature search, geometric proof, implementation, computation, exposition and publication preparation. A separate OpenAI Codex (GPT-6) session independently reviewed the theorem statements, proof and census receipts and ran the recorded replays. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1da21e331cdb28b7b73c0216f0887977f9fff8a2/research/equal-volume-dehn-filling-slope-bound",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2403.10448v3#Thmtheorem24",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Geometric topology",
    "keywords": "Dehn filling, cosmetic surgery, hyperbolic volume, normalized slope length, hyperbolic 3-manifolds",
    "sourceCredit": "David Futer, Jessica S. Purcell and Saul Schleimer, Excluding cosmetic surgeries on hyperbolic 3-manifolds, Theorem 3.24(2)",
    "remainsOpen": "The shorter-slope result improves the explicit 9.97 disjunct of Futer–Purcell–Schleimer in the stated regime without measuring a filled volume. The census classification covers all parent-induced reversing pairs in the exact-ten stratum with first homology the direct sum of Z and Z/2. The ledger clears 2,649 parents and records the bounded non-induced hyperbolic comparisons pending on 17,951 parents. Goerner, Haraway, Hoffman and Trnková established the oriented census conclusion through eleven tetrahedra on 22 September 2026. Hodgson and Masai gave the long-slope estimate in their 29 March 2012 preprint. The two 5 December 2026 project records, DOIs 10.5281/zenodo.24868314 and 10.5281/zenodo.24869280, provide exceptional census evidence and geometric context.",
    "certificateSha256": "8312ce8c108084546fd8c14ea9ed080eadb0552abce098827475dda3be4a8ec8",
    "references": [
      {
        "label": "David Futer, Jessica S. Purcell and Saul Schleimer, Excluding cosmetic surgeries on hyperbolic 3-manifolds, Theorem 3.24(2)",
        "url": "https://arxiv.org/html/2403.10448v3#Thmtheorem24"
      },
      {
        "label": "Cameron McA. Gordon, Dehn surgery on knots, 1990 ICM lecture, Conjecture 6.1 (1991)",
        "url": "https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1990.1/ICM1990.1.ocr.pdf"
      },
      {
        "label": "Craig D. Hodgson and Steven P. Kerckhoff, The shape of hyperbolic Dehn surgery space (2008)",
        "url": "https://doi.org/10.2140/gt.2008.12.1033"
      },
      {
        "label": "Craig Hodgson and Hidetoshi Masai, On the number of hyperbolic 3-manifolds of a given volume (2013)",
        "url": "https://arxiv.org/html/1203.6551#S2"
      },
      {
        "label": "Peter A. Storm, Minimal volume Alexandrov spaces (2002)",
        "url": "https://doi.org/10.4310/jdg/1090351384"
      },
      {
        "label": "Gopal Prasad, Strong rigidity of Q-rank 1 lattices (1973)",
        "url": "https://doi.org/10.1007/BF01418789"
      },
      {
        "label": "Shana Yunsheng Li, The complete 10-tetrahedra census of orientable cusped hyperbolic 3-manifolds (v2, 4 March 2026)",
        "url": "https://arxiv.org/abs/2512.02142v2"
      },
      {
        "label": "Shana Yunsheng Li, 10-tetrahedra census dataset",
        "url": "https://doi.org/10.7910/DVN/BFEXZA"
      },
      {
        "label": "Matthias Goerner, Robert C. Haraway III, Neil R. Hoffman and Maria Trnková, Verified Length Spectrum and Margulis number for Hyperbolic 3-Manifolds (v1, 22 September 2026)",
        "url": "https://arxiv.org/abs/2609.26663v1"
      },
      {
        "label": "Qiuyu Ren, Families of cosmetic surgeries (2026)",
        "url": "https://doi.org/10.1093/imrn/rnag273"
      },
      {
        "label": "Tomás Correia, Exact-ten exceptional Dehn filling pairs (5 December 2026), project provenance",
        "url": "https://doi.org/10.5281/zenodo.24868314"
      },
      {
        "label": "Tomás Correia, Sharper Dehn filling core-link cutoff (5 December 2026), project provenance",
        "url": "https://doi.org/10.5281/zenodo.24869280"
      }
    ],
    "files": [
      {
        "label": "Replay sources and certificates",
        "url": "https://zenodo.org/records/24872380/files/equal-volume-dehn-filling-slope-bound-sources.tar.gz?download=1"
      }
    ],
    "proofSource": "equal-volume-dehn-filling-slope-bound.tex",
    ...{"importance_tier": "C", "importance_reason": "The short-slope equal-volume screening bound reduces the published 9.97 length window to 9.503, a 4.68% reduction for this auxiliary comparison.", "tier_reason": "The short-slope equal-volume screening bound reduces the published 9.97 length window to 9.503, a 4.68% reduction for this auxiliary comparison.", "status_before": "open_problem", "scope": "full", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. For same-parent closed hyperbolic Dehn fillings of equal volume on any orientable finite-volume one-cusped hyperbolic parent with L(s)≤L(t) and L(s)≤8.5, Theorem 1 proves Q(t)<max(Q(s),7.584²)+18.05 and L(t)<9.503, improving the 9.97 disjunct of Futer–Purcell–Schleimer Theorem 3.24(2) without a measured volume (https://arxiv.org/html/2403.10448v3#Thmtheorem24).", "tier_reason": "Full result under §2. For same-parent closed hyperbolic Dehn fillings of equal volume on any orientable finite-volume one-cusped hyperbolic parent with L(s)≤L(t) and L(s)≤8.5, Theorem 1 proves Q(t)<max(Q(s),7.584²)+18.05 and L(t)<9.503, improving the 9.97 disjunct of Futer–Purcell–Schleimer Theorem 3.24(2) without a measured volume (https://arxiv.org/html/2403.10448v3#Thmtheorem24).", "status_before": "open_problem", "scope": "full"}, "precedence": "first_known"}
  },
  {
    "slug": "directed-spine-forest-balance",
    "title": "The 1/3 equality cases for directed-spine cover forests and strict balance for pendant stems with an outward leaf before the join and an inward leaf at it",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:30:59Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24871654",
    "summary": "Non-chain cover forests with directed spines and pendant leaves have four balance-1/3 forms. A specified pendant stem forces strict balance.",
    "short_description": "Non-chain cover forests with directed spines and pendant leaves have four balance-1/3 forms, and certain pendant stems force balance above 1/3.",
    "theorem": "For a finite poset $P$ let $p(a,b)$ be the probability that $a$ precedes $b$ in a uniform random linear extension. Its balance constant is $\\delta(P)=\\max_{a\\ne b}\\min(p(a,b),1-p(a,b))$, with an empty maximum set to zero. Direct the cover edges upward. Write $C_k$ for a $k$-element chain, $\\sqcup$ for disjoint union, and $\\oplus$ for ordinal sum.\n\n**Theorem.** (1) Suppose the cover graph of a finite poset contains a directed cover path $x_1<\\cdots<x_n<t$, $n\\ge1$, and a leaf $w$ outside the path with cover $w<t$. Every neighbor of $x_i$ off that path is a leaf of the whole undirected cover graph. At least one of those leaves is above its attachment vertex $x_i$. Then $\\delta(P)>1/3$. For $n\\ge6$,\n$$\n\\delta(P)\\ge \\frac{565}{1642}>\\frac13 .\n$$\nThe rest of the cover graph may attach at $t$ with any orientation. Both claims hold for the order dual.\n\n**Theorem.** (2) Suppose $P$ is a finite non-chain cover forest in which every component has a directed cover path such that every vertex off the path is a leaf adjacent to the path. A path consisting of one vertex is allowed. Then $\\delta(P)\\ge1/3$, with equality up to isomorphism precisely for\n$$\nT,\\qquad T\\oplus C_k,\\qquad C_k\\oplus T,\\qquad T\\oplus C_k\\oplus T,\n\\qquad T=C_2\\sqcup C_1,\\quad k\\ge1.\n$$\nThis determines the indicated restriction of Anish Gupta's Question 17. The full cover-forest equality problem and Gupta's general question remain open here.",
    "claim_note": "Machine-reviewed only. Independent AI review checked the written proofs and replayed 7,407 exact rational inequalities across 1,299 short-stem patterns. Human expert and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6) assisted literature screening, derivation, implementation and exposition. A separate Codex (GPT-6) session independently reviewed the proofs and replayed the finite checks. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/277e81fec67d65dc0a233debd22cf31f240551cd/research/directed-spine-forest-balance",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2607.23926v2",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Anish Gupta, Question 17 (30 July 2026). Tomás Correia, statement author for this result.",
    "remainsOpen": "Gupta verified necessity through order 14 and all-orders attainment. Zaguia proved the closed lower bound for all non-chain cover forests. Unrestricted cover-forest equality and the question for all finite posets remain open here.",
    "references": [
      {
        "label": "Anish Gupta, Balance Constants, Majority Cycles, and the Gold Partition Conjecture through Fourteen Elements (30 July 2026), Proposition 3 and Question 17",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Imed Zaguia, The 1/3–2/3 Conjecture for Ordered Sets whose Cover Graph is a Forest (2019), Theorem 6",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, A sharp 8/21 balance gap for series-parallel posets, generating functions of Cov(2,2) series-parallel orders, and plane Hasse drawings of bounded degree (23 November 2026), §§2–3",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      },
      {
        "label": "Tomás Correia, Balance above 1/3 in cover trees with exactly one strict split–join pair, and equality in cover forests with at most one per component (5 December 2026), §6",
        "url": "https://doi.org/10.5281/zenodo.24866713"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24871654/files/directed-spine-forest-balance-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. A pendant stem with an outward leaf before its terminal join and a separate inward leaf at that join forces δ>1/3 and δ≥565/1642 for at least six preterminal path vertices, and non-chain directed-spine cover forests have δ≥1/3 with equality exactly for T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (https://arxiv.org/abs/2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. A pendant stem with an outward leaf before its terminal join and a separate inward leaf at that join forces δ>1/3 and δ≥565/1642 for at least six preterminal path vertices, and non-chain directed-spine cover forests have δ≥1/3 with equality exactly for T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (https://arxiv.org/abs/2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. A pendant stem with an outward leaf before its terminal join and a separate inward leaf at that join forces δ>1/3 and δ≥565/1642 for at least six preterminal path vertices, and non-chain directed-spine cover forests have δ≥1/3 with equality exactly for T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (https://arxiv.org/abs/2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. A pendant stem with an outward leaf before its terminal join and a separate inward leaf at that join forces δ>1/3 and δ≥565/1642 for at least six preterminal path vertices, and non-chain directed-spine cover forests have δ≥1/3 with equality exactly for T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (https://arxiv.org/abs/2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "Gupta asks about all finite posets, whereas the equality theorem requires a cover forest with a directed cover spine and only pendant leaves off it in each component, and the local strictness theorem and its dual require the stated pendant stem."}}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-triangle-free",
    "title": "A 13-part diameter-seven bound for exact diameter-eight subsets of the Boolean 12-cube with triangle-free distance-eight graphs",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:10:20Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24871422",
    "summary": "Diameter-eight subsets of the Boolean 12-cube with triangle-free distance-eight graphs split into at most 13 parts of Hamming diameter at most seven.",
    "short_description": "Diameter-eight subsets of the Boolean 12-cube with triangle-free distance-eight graphs split into at most 13 parts of Hamming diameter at most seven.",
    "theorem": "Let S be a subset of the Boolean 12-cube of Hamming diameter exactly eight. If the graph on S joining pairs at Hamming distance eight is triangle-free, then S admits a partition into at most 13 parts, each of Hamming diameter at most seven.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written reduction and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variant and effort unavailable) assisted the mathematical reduction, search, code and exposition. A separate Codex session independently reviewed the result on 5 December 2026. OpenAI Codex prepared this edition and replayed the certificates.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/f26cdd299f3363d3a6e480fa7b66bfc6d70199bf/research/boolean-12-cube-diameter-eight-triangle-free",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring, triangle-free graphs",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The diameter-eight case with a diameter triangle and optimality of the 13-part bound remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §§2–3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (2026), Theorem 1, Propositions 4 and 7, and §3",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, BorsukResearch dimension-12 triangle-free search driver (24 April 2026)",
        "url": "https://github.com/igorbat/BorsukResearch/blob/c65aca081457d449c530371581b3d3c23aca1748/cpp_bool_cube_n10_n11_n12/experiments/v2_n12k8_2.cpp"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "7f834cae66203fb6c0788cc29e912f35942e7653284c146c8e65a056ecd7e2e6",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24871422/files/boolean-12-cube-diameter-eight-triangle-free-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every exact Hamming-diameter-eight subset of the Boolean 12-cube with a triangle-free distance-eight graph partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-X_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every exact Hamming-diameter-eight subset of the Boolean 12-cube with a triangle-free distance-eight graph partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-X_12).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every exact Hamming-diameter-eight subset of the Boolean 12-cube with a triangle-free distance-eight graph partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-X_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every exact Hamming-diameter-eight subset of the Boolean 12-cube with a triangle-free distance-eight graph partitions into at most 13 parts of diameter at most seven, a structural special case of Günter M. Ziegler’s Borsuk(12;8) problem in §§2–3 (doi:10.1007/3-540-45506-X_12).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem fixes dimension 12 and Hamming diameter exactly eight and requires a triangle-free distance-eight graph. The source question at (12,8) allows diameter triangles."}}
  },
  {
    "slug": "moore-57-order-275-four-chart-fourier-modes",
    "title": "Exactly Four Nonaffine Central Leaf Charts Force at Least Two Higher Modes in One Chart and Zero Doubled Slope in a Faithful SmallGroup(275,3) Action Rotating the C11-Fixed Pentagon of an srg(3250,57,0,1)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:08:58Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24871296",
    "summary": "With exactly four nonaffine charts, the rotating order-275 action forces at least two higher Fourier modes in one chart and zero doubled slope.",
    "short_description": "With exactly four nonaffine charts, the rotating order-275 action forces at least two higher Fourier modes in one chart and zero doubled slope.",
    "theorem": "Suppose a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admits a faithful action of $G=\\operatorname{SmallGroup}(275,3)=C_5\\times(C_{11}\\rtimes C_5)$ rotating the pentagon fixed by its order-11 subgroup. Use leaf phases $s\\in\\mathbf F_5$ indexed by the fixed-point-free complement $t$ that moves the pentagon by one edge, and the leaf base for which the leaf edges have labels $t^{\\pm2}$. Let $\\mu$ be the order-five multiplier of conjugation by $t$ on $C_{11}$. Suppose exactly four of the ten regular far orbits have a nonaffine $C_5$ leaf chart. In at least one of those four orbits the $C_{11}$ leaf chart has at least two nonzero coefficients among $\\mu^{2s},\\mu^{3s},\\mu^{4s}$ in its expansion over $\\mathbf F_{11}$.\n\nIn this branch the two affine charts at the doubled slope both have slope zero. Their orbits have no stabilized neighbors, contain two neighbors per vertex internally, have ten to one another and have five to each other moving orbit. Exactly one of the two orbits has a central internal inverse pair. The two inverse pairs have equal nonzero absolute central offset. Their mutual block has central multiplicities zero at 0, two at the two internal offsets, and three at the two other residues.",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, implemented and ran the exact checks, and wrote the result on 5 December 2026 UTC. A separate Codex (GPT-6) session independently reviewed the argument and reproduced the finite checks. Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/f9071df70fae453addef894e66eb4a8d4503d00a/research/moore-57-order-275-four-chart-fourier-modes",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "The general four-chart branch, actions with more nonaffine charts, the full rotating action and the existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Yawara Ishida, degree-57 Moore graph tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      },
      {
        "label": "Tomás Correia, Four-chart matching exclusion (5 December 2026, project provenance)",
        "url": "https://doi.org/10.5281/zenodo.24869909"
      }
    ],
    "proofSource": "code/redteam15_check.py",
    "certificateSha256": "ce8ded8af8681a5b289414d8afb7f8796f95822728039bbe476193a5d3f2c745",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24871296/files/moore-57-order-275-four-chart-fourier-modes-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), a faithful rotating action with exactly four nonaffine central leaf charts forces at least two higher C11 Fourier modes in one of those charts and the stated zero-slope doubled-block structure.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), a faithful rotating action with exactly four nonaffine central leaf charts forces at least two higher C11 Fourier modes in one of those charts and the stated zero-slope doubled-block structure.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The exclusion concerns the at-most-one-higher-mode subcase with exactly four nonaffine central charts, with conditional degree, inverse-pair and central multiplicity conclusions for its doubled affine block."}
  },
  {
    "slug": "frankl-union-closed-families-at-most-66",
    "title": "Every union-closed family of at most 66 distinct finite sets with nonempty union has an element in at least half its members (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:53:16Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24870551",
    "summary": "Every union-closed family of at most 66 distinct finite sets with nonempty union has a point in at least half its members.",
    "short_description": "Every union-closed family of at most 66 distinct finite sets with nonempty union has a point in at least half its members.",
    "theorem": "Every union-closed family of at most 66 distinct finite sets with nonempty union has an element occurring in at least half its members.",
    "claim_note": "Machine-reviewed only. Independent AI review and exact certificate replay support the computer-assisted written proof. Human expert review and end-to-end Lean verification remain outstanding. The proof uses written reductions and imported results. The general conjecture remains open.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol, high reasoning) assisted the mathematical reductions, code, checks, exposition and independent review. OpenAI Codex prepared the release.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/83e96e65e351409a6c3bb6ce9d50c71baaab6ebc/research/frankl-union-closed-families-at-most-66",
    "source": "literature",
    "proofSource": "frankl-union-closed-families-at-most-66.tex",
    "certificateSha256": "3b0eb73a3d03caaa6f15d50265f0f59258edcf510539580068304162c6cb8347",
    "source_url": "https://doi.org/10.5281/zenodo.24386036",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "union-closed sets, Frankl conjecture, extremal set theory, SAT certificates",
    "sourceCredit": "Péter Frankl (original conjecture, 1979). Tomás Correia (exact theorem and article).",
    "remainsOpen": "The general conjecture remains open beyond 66 members.",
    "references": [
      {
        "label": "Yancheng Jason Peng, Frankl’s union-closed sets conjecture for families of at most 62 sets (2026)",
        "url": "https://doi.org/10.5281/zenodo.24386036"
      },
      {
        "label": "Jean-Claude Renaud, Is the union-closed sets conjecture the best possible? (1991)",
        "url": "https://doi.org/10.1017/S1446788700034236"
      },
      {
        "label": "Bojan Vučković and Miodrag Živković, The 12-element case of Frankl’s conjecture (2017)",
        "url": "https://ipsitransactions.org/journals/papers/tir/2017jan/p9.pdf"
      },
      {
        "label": "Henning Bruhn and Oliver Schaudt, The journey of the union-closed sets conjecture (2013 preprint)",
        "url": "https://arxiv.org/abs/1309.3297v2"
      },
      {
        "label": "Ian Roberts and Jamie Simpson, A note on the union-closed sets conjecture (2010)",
        "url": "https://ajc.maths.uq.edu.au/pdf/47/ajc_v47_p265.pdf"
      },
      {
        "label": "Deep Bhattacharjee and Ushashi Bhattacharya, Attaining the entropy limit for union-closed families (2026)",
        "url": "https://doi.org/10.5281/zenodo.23645724"
      },
      {
        "label": "Tomás Correia, through-64 project edition (2026)",
        "url": "https://doi.org/10.5281/zenodo.24869125"
      }
    ],
    "files": [
      {
        "label": "CNFs and LRAT certificates",
        "url": "https://zenodo.org/records/24870551/files/frankl-union-closed-families-at-most-66-certificates.tar.gz?download=1"
      },
      {
        "label": "Paper sources and review evidence",
        "url": "https://zenodo.org/records/24870551/files/frankl-union-closed-families-at-most-66-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Frankl’s named conjecture is verified for all families through 66 members, extending the best located external unrestricted result, Peng’s through-62 theorem.", "tier_reason": "Frankl’s named conjecture is verified for all families through 66 members, extending the best located external unrestricted result, Peng’s through-62 theorem.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24869125", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Every union-closed family of at most 66 distinct finite sets with nonempty union has a half-frequency element, improving Yancheng Jason Peng's external unrestricted bound of 62 (doi:10.5281/zenodo.24386036, Theorem 1.1 and §9) and extending Correia's own through-64 version.", "tier_reason": "Full result under §2. Every union-closed family of at most 66 distinct finite sets with nonempty union has a half-frequency element, improving Yancheng Jason Peng's external unrestricted bound of 62 (doi:10.5281/zenodo.24386036, Theorem 1.1 and §9) and extending Correia's own through-64 version.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24869125"}}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-projection-fibres",
    "title": "At most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube with a radius-two projection ball, at most one outside fibre and at most one blocked wing per noncentral in-ball point",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:36:50Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24870139",
    "summary": "A radius-two projection condition allowing one outside fibre gives a 13-part diameter-seven bound for same-parity diameter-eight subsets of the Boolean 12-cube.",
    "short_description": "A radius-two projection condition allowing one outside fibre gives a 13-part diameter-seven bound for same-parity diameter-eight subsets of the Boolean 12-cube.",
    "theorem": "Let S be a same-weight-parity subset of the Boolean 12-cube with Hamming diameter exactly eight. Suppose S has a diameter edge with endpoints a and b. Project onto the four coordinates on which a and b agree. A wing is the pair of other vertices of a distance-eight four-clique in the cube containing the edge. A point blocks a wing if its distance from either of those vertices exceeds eight. Assume a closed Hamming ball of radius two contains the common projection of a and b and misses at most one occupied projected value. Each point of S projecting into the ball away from its center blocks at most one wing of the edge. The blocker count is unrestricted at the center and at any exceptional projected value, which may represent multiple points. Then S partitions into at most 13 parts of Hamming diameter at most seven.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written reduction and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variant and effort unavailable) assisted the mathematical reduction, search, checkers and exposition. A separate Codex session independently reviewed the result on 5 December 2026. OpenAI Codex prepared this edition and replayed the certificates.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3fd4d012954447c3659da1aa57ec246b19402ceb/research/boolean-12-cube-diameter-eight-projection-fibres",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The unrestricted diameter-eight case in dimension 12 and optimality of the bounds remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (25 November 2026), Theorem 1 and Propositions 4 and 7",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Jonathan P. McCammond and Günter M. Ziegler, The 0/1-Borsuk Conjecture is Generically True for Each Fixed Diameter, Theorems 7.1–7.3",
        "url": "https://web.math.ucsb.edu/~mccammon/papers/borsuk.pdf"
      },
      {
        "label": "Tomás Correia, Boolean 12-cube diameter-eight edge-cover criteria (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24869463"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "aa36811af1f0c3339af74295190ea64d2e34cdaaca532d31684c02420f75491c",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24870139/files/boolean-12-cube-diameter-eight-projection-fibres-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound with part diameter at most seven holds for same-parity diameter-eight subsets of the Boolean 12-cube when a diameter edge projects into a radius-two ball with at most one occupied outside fibre and each point over a noncentral in-ball value blocks at most one wing, a structural case of Ziegler’s Borsuk(12;8), §§2–3, doi:10.1007/3-540-45506-x_12.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound with part diameter at most seven holds for same-parity diameter-eight subsets of the Boolean 12-cube when a diameter edge projects into a radius-two ball with at most one occupied outside fibre and each point over a noncentral in-ball value blocks at most one wing, a structural case of Ziegler’s Borsuk(12;8), §§2–3, doi:10.1007/3-540-45506-x_12.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound with part diameter at most seven holds for same-parity diameter-eight subsets of the Boolean 12-cube when a diameter edge projects into a radius-two ball with at most one occupied outside fibre and each point over a noncentral in-ball value blocks at most one wing, a structural case of Ziegler’s Borsuk(12;8), §§2–3, doi:10.1007/3-540-45506-x_12.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound with part diameter at most seven holds for same-parity diameter-eight subsets of the Boolean 12-cube when a diameter edge projects into a radius-two ball with at most one occupied outside fibre and each point over a noncentral in-ball value blocks at most one wing, a structural case of Ziegler’s Borsuk(12;8), §§2–3, doi:10.1007/3-540-45506-x_12.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The theorem requires one weight parity, exact Hamming diameter eight and the stated edge, projection and blocker hypotheses in dimension 12, with unrestricted blocker counts over the center and any exceptional projected value."}}
  },
  {
    "slug": "moore-57-order-275-four-chart-matching",
    "title": "Exactly Four Nonaffine Central Leaf Charts Force an Empty Stabilized Matching in a Faithful SmallGroup(275,3) Action on an srg(3250,57,0,1) Rotating the C11-Fixed Pentagon",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:29:13Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24869909",
    "summary": "Exactly four nonaffine central leaf charts force an empty stabilized matching in the rotating order-275 action.",
    "short_description": "Exactly four nonaffine central leaf charts force an empty stabilized matching in the rotating order-275 action.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=C_5\\times(C_{11}\\rtimes C_5)=\\operatorname{SmallGroup}(275,3)$ rotating the pentagon fixed by its order-11 subgroup. Use the [rotating quotient](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-four-chart-matching/ORDER275-ROTATING-QUOTIENT.md) and [central leaf charts](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-four-chart-matching/ORDER275-NONAFFINE-CHARTS.md). If exactly four of the ten regular far orbits have nonaffine central leaf charts, then the stabilized matching $X$ is empty. In particular, using the project's [earlier four-chart bound](https://doi.org/10.5281/zenodo.24868573), a nonempty $X$ requires at least five nonaffine central leaf charts. The case of exactly four with $X=0$, the group-action problem, and the existence of the graph remain unresolved.",
    "aiUse": "OpenAI gpt-6.2-sol high via the Responses API produced the derivation, search code, checks and write-up on 5 December 2026 UTC. A separate session of the same model independently reviewed the argument and reproduced the finite checks. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8f0a19d9d0093d66aa7cbd17a3f1740de3004927/research/moore-57-order-275-four-chart-matching",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "The four-chart case with an empty matching, the unrestricted rotating action, and the existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Yawara Ishida, Moore (57, 2) tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      },
      {
        "label": "Tomás Correia, Four-chart lower bound (5 December 2026, project provenance)",
        "url": "https://doi.org/10.5281/zenodo.24868573"
      }
    ],
    "proofSource": "code/stage14_slots.py",
    "certificateSha256": "8e5e6ef98ec6827c2596e62e9c8a6d221394a71169076847d81529c0e5230899",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24869909/files/moore-57-order-275-four-chart-matching-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), any faithful action rotating the C11-fixed pentagon and having exactly four nonaffine central leaf charts among its ten regular far orbits has an empty stabilized matching; with Correia’s earlier bound (https://doi.org/10.5281/zenodo.24868573), a nonempty matching requires at least five.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For Ishida’s open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), any faithful action rotating the C11-fixed pentagon and having exactly four nonaffine central leaf charts among its ten regular far orbits has an empty stabilized matching; with Correia’s earlier bound (https://doi.org/10.5281/zenodo.24868573), a nonempty matching requires at least five.", "status_before": "open_problem", "scope": "special_case", "claim_note": "Only the nonempty-matching subcase with exactly four nonaffine charts is excluded here; the unrestricted rotating action remains open."}
  },
  {
    "slug": "faithful-self-similarity-three-generator-class-three",
    "title": "Faithful first-level-transitive self-similarity for torsion-free nilpotent groups of class three on at most three generators",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:15:49Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24870672",
    "summary": "Every torsion-free nilpotent group of class three on at most three generators admits a faithful self-similar action transitive on its first level.",
    "short_description": "Every torsion-free nilpotent group of class three on at most three generators admits a faithful self-similar action transitive on its first level.",
    "theorem": "Every finite-dimensional nilpotent Lie algebra $L$ over $\\mathbb Q$ of class at most three with $\\dim_{\\mathbb Q}(L/[L,L])\\leq 3$ has a positive integer grading defined over $\\mathbb Q$. Every torsion-free nilpotent group of class three generated by at most three elements admits a faithful self-similar action on a finite-arity regular rooted tree that is transitive on its first level. Combined with the known Bludov–Gusev example, the least number of generators of a class-three torsion-free nilpotent group admitting no faithful self-similar action is four.",
    "claim_note": "The negative answers to Kourovka Notebook 21.42 and Berlatto–Santos Problem 1 follow from the positive-grading theorem of Karel Dekimpe, Paul Igodt and Hannes Pouseele (2003) and Olivier Mathieu’s criterion (2021, Theorem 3). The contribution is an explicit verification with exact computer checks of the grading calculations. The written argument supplies an explicit verification. Exact computer checks cover the grading calculations on sample presentations. The mathematical proof was independently AI-reviewed.",
    "aiUse": "OpenAI GPT-6.2 Sol (Responses API, high reasoning) developed the proof and replay, and a fresh session independently audited the mathematics and ran separate exact tests. OpenAI Codex prepared and checked the article for release. A separate Codex review identified the omitted prior results, and Codex prepared this attribution correction. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/65347cc55c99ec99c0a03ae942279c8bfec08f72/research/faithful-self-similarity-three-generator-class-three",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2509.16947v1",
    "result_type": "correction",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Nilpotent groups",
    "keywords": "self-similar groups, torsion-free nilpotent groups, positive gradings, virtual endomorphisms, Kourovka Notebook",
    "sourceCredit": "Adilson Berlatto and Tulio Santos (Problem 1); Alex Carrazedo Dantas and Said N. Sidki (Kourovka Notebook 21.42)",
    "remainsOpen": "The result covers every group in the two posed existence questions. The known four-generator example gives the sharp boundary. The argument does not classify positive gradings at rank four or address finite-state actions.",
    "references": [
      {
        "label": "Berlatto–Santos (2025), Problem 1 and Theorems A, D and 6.3",
        "url": "https://arxiv.org/abs/2509.16947v1"
      },
      {
        "label": "Dantas–Sidki (2026), Kourovka Notebook 21.42",
        "url": "https://kourovkanotebookorg.wordpress.com/wp-content/uploads/2026/12/21tkt.pdf#page=185"
      },
      {
        "label": "Berlatto–Sidki (2007), Virtual endomorphisms of nilpotent groups",
        "url": "https://doi.org/10.4171/ggd/2"
      },
      {
        "label": "Bludov–Gusev (2007), Geometric equivalence of groups",
        "url": "https://doi.org/10.1134/S0081543807050045"
      },
      {
        "label": "Dantas–Santos–Sidki (2021), Intransitive self-similar groups, Proposition A",
        "url": "https://doi.org/10.1016/j.jalgebra.2020.09.033"
      },
      {
        "label": "Olivier Mathieu, Which Nilpotent Groups are Self-Similar? (2021), Theorem 3",
        "url": "https://arxiv.org/abs/2101.11291v1"
      },
      {
        "label": "Cornulier (2016), Gradings on Lie algebras, Theorems 1.4 and 1.11",
        "url": "https://doi.org/10.24033/bsmf.2725"
      },
      {
        "label": "Hakavuori–Kivioja–Moisala–Tripaldi (2022), Gradings for nilpotent Lie algebras",
        "url": "https://doi.org/10.5802/jolt.1235"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      },
      {
        "label": "Karel Dekimpe, Paul Igodt and Hannes Pouseele, Expanding Automorphisms and Affine Structures on Nilpotent Lie Algebras with Few Generators (2003)",
        "url": "https://doi.org/10.1081/AGB-120024857"
      },
      {
        "label": "Karel Dekimpe and Jonas Deré, Expanding Maps and Non-trivial Self-covers on Infra-nilmanifolds (2016), p. 365",
        "url": "https://doi.org/10.12775/TMNA.2016.010"
      },
      {
        "label": "Public attribution correction",
        "url": "https://www.tomdco.com/research/corrections#correction-ff727b7152d57f108557df20ebb94e77e296c5207475e41de21155692405b7dd"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24870672/files/faithful-self-similarity-three-generator-class-three-supporting-calculations.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24870672/files/faithful-self-similarity-three-generator-class-three-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "8735941256014161801b4f6510338f2d50d2cf93e77eb215afa52f71e6d82cf8",
    "importance_tier": "D",
    "importance_reason": "Known result (Tier D). The answers to Kourovka Notebook 21.42 and Berlatto–Santos Problem 1 follow from the positive-grading theorem of Karel Dekimpe, Paul Igodt and Hannes Pouseele (2003) and Olivier Mathieu’s criterion (2021, Theorem 3). The paper supplies an explicit verification with exact computer checks of the grading calculations.",
    "status_before": "known_result",
    "scope": "full",
    "previousDoi": "10.5281/zenodo.24869669",
    ...{"tier_reason": "Known result (Tier D). The answers to Kourovka Notebook 21.42 and Berlatto–Santos Problem 1 follow from the positive-grading theorem of Karel Dekimpe, Paul Igodt and Hannes Pouseele (2003) and Olivier Mathieu’s criterion (2021, Theorem 3). The paper supplies an explicit verification with exact computer checks of the grading calculations.", "proofSource": "paper/faithful-self-similarity-three-generator-class-three.tex", "classification": {"importance_tier": "D", "importance_reason": "Known result (Tier D). The answers to Kourovka Notebook 21.42 and Berlatto–Santos Problem 1 follow from the positive-grading theorem of Karel Dekimpe, Paul Igodt and Hannes Pouseele (2003) and Olivier Mathieu’s criterion (2021, Theorem 3). The paper supplies an explicit verification with exact computer checks of the grading calculations.", "tier_reason": "Known result (Tier D). The answers to Kourovka Notebook 21.42 and Berlatto–Santos Problem 1 follow from the positive-grading theorem of Karel Dekimpe, Paul Igodt and Hannes Pouseele (2003) and Olivier Mathieu’s criterion (2021, Theorem 3). The paper supplies an explicit verification with exact computer checks of the grading calculations.", "status_before": "known_result", "scope": "full"}, "format": "S199 approved research article (LuaLaTeX)"}
  },
  {
    "slug": "no-adjacent-connectors-80-ordinary-cut-classes",
    "title": "Neither End Has Adjacent Connectors in 80 of 87 Admissible Ordinary Two-Edge Cut Classes of Suppressed Connected Bridgeless 12-Cycle Exteriors in a Smallest Tutte 5-Flow Counterexample",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:13:26Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24869564",
    "summary": "In a smallest counterexample to Tutte’s 5-flow conjecture, neither end has adjacent connectors in 80 of 87 admissible ordinary two-edge cut classes.",
    "short_description": "In a smallest counterexample to Tutte’s 5-flow conjecture, neither end has adjacent connectors in 80 of 87 admissible ordinary two-edge cut classes.",
    "theorem": "Let $G$ minimize $|V|+|E|$ among counterexamples to William Thomas Tutte’s nowhere-zero 5-flow conjecture. Let $C$ be a 12-cycle with connected bridgeless exterior $H=G-V(C)$. Consider a two-edge cut of the suppression of $H$ whose two edges are already present in $H$. Label the spokes by their lifted cut ends, using 0 for an end with no more spokes than the other. Canonicalize the word by rotation, reversal, and exchange of the symbols when the ends both have six spokes. An order is cut-admissible if putting the two ends on opposite sides and distributing the twelve cycle vertices arbitrarily always makes a cut of size at least six. Only cut-admissible orders can occur. For 80 of the 87 cut-admissible classes, neither lifted end of the cut has an internal edge joining its two connector endpoints. The seven unresolved canonical words are 010101011111 and 010101101111 (4+8), 000101101111, 000110011111, 000110101111 and 001010011111 (5+7), and 000010101111 (6+6).",
    "claim_note": "Machine-reviewed only. An independent AI review checked the written reduction and reproduced the full exact computation. Human expert verification and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session reviewed the proof and wrote the independent full checker. Codex prepared and verified this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/ab673e33f9535bbc3d54652e7e0b9c8029634851/research/no-adjacent-connectors-80-ordinary-cut-classes",
    "source": "literature",
    "source_url": "https://doi.org/10.4153/CJM-1954-010-9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Tutte 5-flow conjecture, cycle reduction, cyclic edge-connectivity",
    "sourceCredit": "William Thomas Tutte, conjecture and source statement (1954). Tomás Correia, statement author for this result.",
    "remainsOpen": "This is a structural special case at the girth-12 baseline. The seven listed adjacency orders, cuts with nonadjacent connectors at both ends, girth at least 13, and the general conjecture remain open.",
    "references": [
      {
        "label": "William Thomas Tutte, A Contribution to the Theory of Chromatic Polynomials (1954), Conjecture II and pp. 83–84",
        "url": "https://doi.org/10.4153/CJM-1954-010-9"
      },
      {
        "label": "Paul D. Seymour, Nowhere-Zero 6-Flows (1981), (2.1)",
        "url": "https://www.math.ru.nl/OpenGraphProblems/Moniek/Nowhere-Zero6-Flows.pdf#page=2"
      },
      {
        "label": "Martin Kochol, Reduction of the 5-Flow Conjecture to cyclically 6-edge-connected snarks (2004), Theorem 1",
        "url": "https://doi.org/10.1016/S0095-8956(03)00080-7"
      },
      {
        "label": "Radek Hušek, Peter Korcsok and Robert Šámal, On Girth of Minimal Counterexample to 5-Flow Conjecture (2016), Theorem 4",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "8ad18e2b2835f3f0d87c88ef64501c86312eabd1ad54120c0049c5f7ab0c603c",
    "files": [
      {
        "label": "Checkers, replay and source archive",
        "url": "https://zenodo.org/records/24869564/files/no-adjacent-connectors-80-ordinary-cut-classes-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, neither lifted end of an ordinary two-edge cut of the suppressed connected bridgeless exterior of a 12-cycle has an edge joining the connector endpoints in 80 of 87 cut-admissible spoke-order classes, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "tier_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, neither lifted end of an ordinary two-edge cut of the suppressed connected bridgeless exterior of a 12-cycle has an edge joining the connector endpoints in 80 of 87 cut-admissible spoke-order classes, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "status_before": "conjecture", "scope": "special_case"}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-edge-covers",
    "title": "At most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube under two diameter-edge conditions",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:02:48Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24869463",
    "summary": "Two edge conditions give at most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube.",
    "short_description": "Two edge conditions give at most 13 parts of diameter at most seven for same-parity diameter-eight subsets of the Boolean 12-cube.",
    "theorem": "Let S be a subset of the Boolean 12-cube of Hamming diameter exactly eight whose vertices all have the same weight parity. Fix a diameter edge. Its eight differing coordinates are the edge coordinates, and its four agreeing coordinates are the outside coordinates. A wing is the unordered pair of additional vertices of a distance-eight four-clique containing the edge. An input point blocks a wing if its distance to either wing vertex exceeds eight. A wing is compatible when no input point blocks it. Wing vertices may lie outside S. Measure supports and projections after translation by the first endpoint. The set S partitions into at most 13 parts of Hamming diameter at most seven if some diameter edge satisfies either condition. (1) For some pair of edge coordinates, at least 19 of the 20 wings separating that pair are compatible. A wing separates the pair if each wing vertex has exactly one of the two coordinates in its edge support. (2) Each input point blocks at most one of the 35 wings, and the outside projection lies in a four-cube Hamming ball of radius two.",
    "claim_note": "Machine-reviewed only. An independent AI session reviewed the written reduction and replayed the finite checks. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family, exact model variant and effort unavailable) assisted the mathematical reduction, search, checkers and exposition. A separate Codex session independently reviewed the result on 5 December 2026. OpenAI Codex prepared this edition and replayed the certificates.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3fb5004cddc8a7b4690a2b6b2b62833f61df4dfa/research/boolean-12-cube-diameter-eight-edge-covers",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The unrestricted diameter-eight case in dimension 12 and optimality of the bounds remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (25 November 2026), Theorem 1 and Propositions 4 and 7",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Jonathan P. McCammond and Günter M. Ziegler, The 0/1-Borsuk Conjecture is Generically True for Each Fixed Diameter, Theorems 7.1–7.3",
        "url": "https://web.math.ucsb.edu/~mccammon/papers/borsuk.pdf"
      },
      {
        "label": "Tomás Correia, Boolean 12-cube diameter-eight shared-edge criterion (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24868785"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "cdbe864b63f0f5c646cea0d7385b9b06618182ae010c82c7aee219504517fd3e",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24869463/files/boolean-12-cube-diameter-eight-edge-covers-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. A same-parity subset of the Boolean 12-cube of Hamming diameter eight admits at most 13 parts of diameter at most seven if a diameter edge has at least 19 of 20 separating wings compatible for a differing-coordinate pair, or if each point blocks at most one of its 35 wings and its outside projection lies in a radius-two four-cube ball, giving two structural cases of Ziegler’s Borsuk(12;8) in §3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. A same-parity subset of the Boolean 12-cube of Hamming diameter eight admits at most 13 parts of diameter at most seven if a diameter edge has at least 19 of 20 separating wings compatible for a differing-coordinate pair, or if each point blocks at most one of its 35 wings and its outside projection lies in a radius-two four-cube ball, giving two structural cases of Ziegler’s Borsuk(12;8) in §3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. A same-parity subset of the Boolean 12-cube of Hamming diameter eight admits at most 13 parts of diameter at most seven if a diameter edge has at least 19 of 20 separating wings compatible for a differing-coordinate pair, or if each point blocks at most one of its 35 wings and its outside projection lies in a radius-two four-cube ball, giving two structural cases of Ziegler’s Borsuk(12;8) in §3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. A same-parity subset of the Boolean 12-cube of Hamming diameter eight admits at most 13 parts of diameter at most seven if a diameter edge has at least 19 of 20 separating wings compatible for a differing-coordinate pair, or if each point blocks at most one of its 35 wings and its outside projection lies in a radius-two four-cube ball, giving two structural cases of Ziegler’s Borsuk(12;8) in §3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The proof requires a same-parity input and one of the two edge hypotheses at Hamming diameter exactly eight in dimension 12, leaving unrestricted Borsuk(12;8) and optimality open here."}}
  },
  {
    "slug": "sharper-dehn-filling-core-link-cutoff",
    "title": "A sharper computer-assisted Dehn filling cutoff for core-link recognition and restriction of homeomorphisms",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:53:07Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24869280",
    "summary": "A lower normalized-length threshold identifies the filling cores as the shortest primitive geodesics and forces homeomorphisms to respect them up to isotopy.",
    "short_description": "A lower normalized-length threshold identifies the filling cores as the shortest primitive geodesics and forces homeomorphisms to respect them up to isotopy.",
    "theorem": "For every filled cusp let the normalized length of its slope be its Euclidean length divided by the square root of the horotorus area. For a tuple of slopes let $L^{-2}$ be the sum of those inverse squared lengths. At least one cusp is filled. Write $\\sigma=\\operatorname{sys}(N)$ for the length of a shortest closed geodesic in the complete parent. Define\n$$\nB(\\sigma)=\\min_{(a,c)\\in\\mathcal T}\\max\\{a,\\sqrt{2\\pi/\\sigma+c}\\},\n$$\nwhere the entries of $\\mathcal T$ are exact terminating decimals.\n\n$$\n\\begin{array}{c|rrrrrrrrr}\na&9.96&10.2&10.5&11&12&14&16&20&30\\\\\nc&55.75&53&50.25&47.25&43.75&41&38.75&38&36.5\n\\end{array}\n$$\n\n**Theorem 1.** Suppose $N$ is complete, orientable, cusped, finite-volume and hyperbolic. If a tuple of Dehn filling slopes has $L\\geq B(\\sigma)$, then its filling is hyperbolic. The cores of the attached solid tori are isotopic to a geodesic link $\\Sigma$ with an embedded tubular neighborhood of radius greater than $1$. Every primitive closed geodesic of length at most $\\operatorname{len}(\\Sigma)$ is a component of $\\Sigma$.\n\n**Corollary 2.** If the filled manifolds for two tuples on $N$, each of normalized length at least $B(\\sigma)$, are homeomorphic, then every homeomorphism between them is isotopic to one that carries their core links to one another and restricts to a homeomorphism of $N$ taking the first tuple to the second. In particular, if $N$ has one cusp, a purely cosmetic pair or a chirally cosmetic pair of inequivalent slopes contains a slope of normalized length strictly less than $B(\\sigma)$.\n",
    "claim_note": "Computer-assisted, machine-reviewed only. Independent rational replay checked the scalar inequalities. The written proof uses published geometric theorems. Independent human review and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and draft and prepared this edition. The independent machine review used the OpenAI Responses API (gpt-6.2-sol high) to check the reduction, literature and computations and to implement an independent rational replay. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/31c01221cf2e9e9d528e7760a335acd33bfb8683/research/sharper-dehn-filling-core-link-cutoff",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2403.10448v3",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Geometric topology",
    "keywords": "Dehn filling, cosmetic surgery, systole, hyperbolic 3-manifolds, cone deformation",
    "sourceCredit": "David Futer, Jessica S. Purcell and Saul Schleimer, Excluding cosmetic surgeries on hyperbolic 3-manifolds, Theorems 3.19 and 3.23",
    "remainsOpen": "The theorem includes partial fillings and improves the published explicit cutoff for every positive systole. It gives a smaller shorter-slope search disk. Sharp cutoff constants and the classification of non-induced reversing hyperbolic fillings on the exact-ten census remain open here. Goerner, Haraway, Hoffman and Trnkova established the oriented census conclusion through eleven tetrahedra in their 22 September 2026 preprint. The project’s 5 December 2026 exceptional-filling classification (10.5281/zenodo.24868314) is a separate publication cited for context.",
    "certificateSha256": "bb8031beb289360dfc59cc87eefe6b8d46f219d362c8a5c1cd82ee4bca255b84",
    "references": [
      {
        "label": "David Futer, Jessica S. Purcell and Saul Schleimer, Excluding cosmetic surgeries on hyperbolic 3-manifolds, Theorems 3.19 and 3.23",
        "url": "https://arxiv.org/abs/2403.10448v3"
      },
      {
        "label": "David Futer, Jessica S. Purcell and Saul Schleimer, Effective bilipschitz bounds on drilling and filling (2022)",
        "url": "https://doi.org/10.2140/gt.2022.26.1077"
      },
      {
        "label": "Craig D. Hodgson and Steven P. Kerckhoff, The shape of hyperbolic Dehn surgery space (2008)",
        "url": "https://doi.org/10.2140/gt.2008.12.1033"
      },
      {
        "label": "Cameron McA. Gordon, Dehn surgery on knots, 1990 ICM lecture, Conjecture 6.1 (1991)",
        "url": "https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1990.1/ICM1990.1.ocr.pdf"
      },
      {
        "label": "Robert Meyerhoff, A lower bound for the volume of hyperbolic 3-manifolds (1987)",
        "url": "https://doi.org/10.4153/CJM-1987-053-6"
      },
      {
        "label": "David Gabai, G. Robert Meyerhoff and Nathaniel Thurston, Homotopy hyperbolic 3-manifolds are hyperbolic (2003)",
        "url": "https://doi.org/10.4007/annals.2003.157.335"
      },
      {
        "label": "Friedhelm Waldhausen, On irreducible 3-manifolds which are sufficiently large (1968)",
        "url": "https://doi.org/10.2307/1970594"
      },
      {
        "label": "Gopal Prasad, Strong rigidity of Q-rank 1 lattices (1973)",
        "url": "https://doi.org/10.1007/BF01418789"
      },
      {
        "label": "Shana Yunsheng Li, The complete 10-tetrahedra census of orientable cusped hyperbolic 3-manifolds (v2, 4 March 2026)",
        "url": "https://arxiv.org/abs/2512.02142v2"
      },
      {
        "label": "Matthias Goerner, Robert C. Haraway III, Neil R. Hoffman and Maria Trnkova, Verified Length Spectrum and Margulis number for Hyperbolic 3-Manifolds (v1, 22 September 2026)",
        "url": "https://arxiv.org/abs/2609.26663v1"
      },
      {
        "label": "Qiuyu Ren, Families of cosmetic surgeries (2026)",
        "url": "https://doi.org/10.1093/imrn/rnag273"
      },
      {
        "label": "Tomás Correia, Exact-ten exceptional Dehn filling pairs (5 December 2026), project provenance",
        "url": "https://doi.org/10.5281/zenodo.24868314"
      }
    ],
    "files": [
      {
        "label": "Replay sources and certificates",
        "url": "https://zenodo.org/records/24869280/files/sharper-dehn-filling-core-link-cutoff-sources.tar.gz?download=1"
      }
    ],
    "proofSource": "sharper-dehn-filling-core-link-cutoff.tex",
    ...{"importance_tier": "C", "importance_reason": "The core-link recognition cutoff reduces the published scalar length floor from 9.97 to 9.96; the other rows refine a systole-dependent criterion rather than extending a verified surgery range.", "tier_reason": "The core-link recognition cutoff reduces the published scalar length floor from 9.97 to 9.96; the other rows refine a systole-dependent criterion rather than extending a verified surgery range.", "status_before": "open_problem", "scope": "full", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. For every complete orientable finite-volume cusped hyperbolic parent, the nine-row cutoff (from (9.96,55.75) to (30,36.5)) recognizes the primitive core link and restricts filling homeomorphisms below Futer–Purcell–Schleimer’s explicit (9.97,56) cutoff (JoCG 16 (2025), Theorem 3.19 and Lemma 3.21), and admits (L, σ) = (10.2, 0.124) missed by their refined Theorem 3.23.", "tier_reason": "Full result under §2. For every complete orientable finite-volume cusped hyperbolic parent, the nine-row cutoff (from (9.96,55.75) to (30,36.5)) recognizes the primitive core link and restricts filling homeomorphisms below Futer–Purcell–Schleimer’s explicit (9.97,56) cutoff (JoCG 16 (2025), Theorem 3.19 and Lemma 3.21), and admits (L, σ) = (10.2, 0.124) missed by their refined Theorem 3.23.", "status_before": "open_problem", "scope": "full"}, "precedence": "first_known"}
  },
  {
    "slug": "frankl-union-closed-families-at-most-64",
    "title": "Frankl’s union-closed sets conjecture for families of at most 64 sets (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:46:04Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24869125",
    "summary": "A union-closed family of at most 64 distinct finite sets with nonempty union has a point in at least half its members.",
    "short_description": "A union-closed family of at most 64 distinct finite sets with nonempty union has a point in at least half its members.",
    "theorem": "Every union-closed family of at most 64 distinct finite sets with nonempty union has an element occurring in at least half its members.",
    "claim_note": "Machine-reviewed only. Independent AI review and exact certificate replay support the computer-assisted written proof. The written reductions have not been checked by a human expert or verified in Lean. The general conjecture remains open.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol, high reasoning) assisted the mathematical reductions, code, checks, exposition and independent review. OpenAI Codex prepared the release.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/03207609011564cc75c1ded66e4bcb3c2297c227/research/frankl-union-closed-families-at-most-64",
    "source": "literature",
    "proofSource": "frankl-union-closed-families-at-most-64.tex",
    "certificateSha256": "e173a2db816f397add87cd685db84c73dc2ca0dc82b2e542bc1268addcbaa2d7",
    "source_url": "https://doi.org/10.5281/zenodo.24386036",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "union-closed sets, Frankl conjecture, extremal set theory, SAT certificates",
    "sourceCredit": "Péter Frankl (original conjecture, 1979). Tomás Correia (exact theorem and article).",
    "remainsOpen": "The general conjecture remains open beyond 64 members.",
    "references": [
      {
        "label": "Yancheng Jason Peng, Frankl’s union-closed sets conjecture for families of at most 62 sets (2026)",
        "url": "https://doi.org/10.5281/zenodo.24386036"
      },
      {
        "label": "Jean-Claude Renaud, Is the union-closed sets conjecture the best possible? (1991)",
        "url": "https://doi.org/10.1017/S1446788700034236"
      },
      {
        "label": "Bojan Vučković and Miodrag Živković, The 12-element case of Frankl’s conjecture (2017)",
        "url": "https://ipsitransactions.org/journals/papers/tir/2017jan/p9.pdf"
      },
      {
        "label": "Henning Bruhn and Oliver Schaudt, The journey of the union-closed sets conjecture (2013)",
        "url": "https://arxiv.org/abs/1309.3297v2"
      }
    ],
    "files": [
      {
        "label": "CNFs and LRAT certificates",
        "url": "https://zenodo.org/records/24869125/files/frankl-union-closed-families-at-most-64-certificates.tar.gz?download=1"
      },
      {
        "label": "Paper sources and review evidence",
        "url": "https://zenodo.org/records/24869125/files/frankl-union-closed-families-at-most-64-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Frankl’s named conjecture is verified for all families through 64 members, extending the best located external unrestricted result, Peng’s through-62 theorem.", "tier_reason": "Frankl’s named conjecture is verified for all families through 64 members, extending the best located external unrestricted result, Peng’s through-62 theorem.", "status_before": "open_problem", "scope": "full", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Every union-closed family of at most 64 distinct finite sets with nonempty union has an element occurring in at least half its members, improving Yancheng Jason Peng’s unrestricted bound of 62 (doi:10.5281/zenodo.24386036, Theorem 1.1 and §9, which leaves size 63 unfinished).", "tier_reason": "Full result under §2. Every union-closed family of at most 64 distinct finite sets with nonempty union has an element occurring in at least half its members, improving Yancheng Jason Peng’s unrestricted bound of 62 (doi:10.5281/zenodo.24386036, Theorem 1.1 and §9, which leaves size 63 unfinished).", "status_before": "open_problem", "scope": "full"}}
  },
  {
    "slug": "online-rota-known-rank-five-ternary-nine-parallel-classes",
    "title": "Irrevocable placement of five sequential bases into five labelled basis columns in known rank-five ternary matroids with at most nine nonloop parallel classes",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:35:47Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24868943",
    "summary": "Five arriving bases can fill five basis columns irrevocably in a known rank-five ternary matroid with at most nine nonloop parallel classes.",
    "short_description": "Five arriving bases can fill five basis columns irrevocably in a known rank-five ternary matroid with at most nine nonloop parallel classes.",
    "theorem": "**Theorem.** Let $M$ be a known rank-five matroid representable over $\\mathbf F_3$ with at most nine nonloop parallel classes. For five incoming bases of $M$, there is a deterministic strategy that places each row irrevocably into five labelled columns on arrival and finishes with a basis in every column. Each arrival may depend on all previous placements. The strategy knows the simplification in advance and can identify the class of each revealed element. Repeated occurrences are distinguished.\n\n**Corollary.** For five pairwise disjoint bases of a rank-five matroid, if the restriction to their union is ternary and has at most nine nonloop parallel classes, the union partitions into five bases each meeting every input basis once.\n",
    "claim_note": "Machine-reviewed only. Two exact replays agreed on all winning policies and independent AI review checked the mathematical reductions. Human expert review, Lean formalization and formal verification of the checkers remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed and checked the proof and code, independently reviewed and replayed the result in a separate session, and prepared and checked the release archive. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/4ae67647cffd1267c3c1c3df7e1af04cc0e7d384/research/online-rota-known-rank-five-ternary-nine-parallel-classes",
    "source": "literature",
    "source_url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35",
    "result_type": "construction",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Matroid theory",
    "keywords": "Rota’s basis conjecture, ternary matroids, online algorithms, exact computation",
    "sourceCredit": "Guus P. Bollen, On an Online Version of Rota’s Basis Conjecture (2014), Chapter 4 §4, p. 28",
    "remainsOpen": "The online claim uses the known simplification, class identification on arrival and adaptive arrivals. The full ternary game on PG(4,3), the nine-point game for arbitrary fields and the general offline conjecture remain open to further investigation. Tomás Correia’s separate project editions of 5 December 2026 supplied the graphic game method at 12:35:52 UTC (10.5281/zenodo.24862039), covered the binary subfamily in the revealed-restriction model at 15:08:02 UTC (10.5281/zenodo.24865975), established eight-class joint placement at 15:52:52 UTC (10.5281/zenodo.24866984) and supplied the fixed-host method through eight classes (10.5281/zenodo.24867623, live readback at 16:30:57 UTC).",
    "certificateSha256": "3b87f3b83f6445cd61372127a3d1586d243801993dae6e1f4d9c097518581bb9",
    "references": [
      {
        "label": "Guus P. Bollen, On an Online Version of Rota’s Basis Conjecture (2014), Chapter 4 §4, p. 28",
        "url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35"
      },
      {
        "label": "Guus P. Bollen and Jan Draisma, An Online Version of Rota’s Basis Conjecture (2015), Theorems 2.2–2.3",
        "url": "https://arxiv.org/abs/1312.5953v3"
      },
      {
        "label": "Philip Hall, On Representatives of Subsets (1935), Theorem 1",
        "url": "https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2"
      },
      {
        "label": "Harald Fripertinger, Isometry Classes of Codes (2016 tables), Projective Ternary Codes",
        "url": "https://www.mathe2.uni-bayreuth.de/frib/codes/tables_17.html"
      }
    ],
    "files": [
      {
        "label": "Strategy certificates",
        "url": "https://zenodo.org/records/24868943/files/online-rota-known-rank-five-ternary-nine-parallel-classes-policies.tar?download=1"
      },
      {
        "label": "Replay sources",
        "url": "https://zenodo.org/records/24868943/files/online-rota-known-rank-five-ternary-nine-parallel-classes-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five ternary matroid with at most nine nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five labelled basis columns, allowing adaptive arrivals, in Guus P. Bollen’s fixed-matroid model (Chapter 4 §4, p. 28, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five ternary matroid with at most nine nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five labelled basis columns, allowing adaptive arrivals, in Guus P. Bollen’s fixed-matroid model (Chapter 4 §4, p. 28, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five ternary matroid with at most nine nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five labelled basis columns, allowing adaptive arrivals, in Guus P. Bollen’s fixed-matroid model (Chapter 4 §4, p. 28, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five ternary matroid with at most nine nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five labelled basis columns, allowing adaptive arrivals, in Guus P. Bollen’s fixed-matroid model (Chapter 4 §4, p. 28, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The online result assumes rank five, ternary representability, at most nine nonloop parallel classes, a simplification known in advance and class identification on arrival. The offline corollary imposes the rank, field and class bound on the restriction to the union of the five disjoint input bases."}, "precedence": "first_known"}
  },
  {
    "slug": "no-single-suppression-edge-cut-12-cycle-exterior",
    "title": "No Two-Edge Cut Contains Exactly One Suppression Edge in the Suppressed Connected Bridgeless Exterior of a 12-Cycle in a Smallest Counterexample to Tutte’s Nowhere-Zero 5-Flow Conjecture",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:30:48Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24868902",
    "summary": "In a smallest Tutte 5-flow counterexample, suppressing a connected bridgeless 12-cycle exterior gives no two-edge cut with exactly one new edge.",
    "short_description": "In a smallest Tutte 5-flow counterexample, suppressing a connected bridgeless 12-cycle exterior gives no two-edge cut with exactly one new edge.",
    "theorem": "Let $G$ minimize $|V|+|E|$ among counterexamples to William Thomas Tutte’s nowhere-zero 5-flow conjecture. Let $C$ be a 12-cycle with connected bridgeless exterior $H=G-V(C)$, and let $K$ be obtained by suppressing the degree-two vertices of $H$. Then $K$ has no two-edge cut containing exactly one edge created by suppression.",
    "claim_note": "Machine-reviewed only. An independent AI review checked the written reduction and reproduced the exact finite step. Human expert verification and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session reviewed the proof and wrote an independent spot checker. Codex prepared and verified this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c5bda4cf64cf764b498741e325c8eb7013c8fbdf/research/no-single-suppression-edge-cut-12-cycle-exterior",
    "source": "literature",
    "source_url": "https://doi.org/10.4153/CJM-1954-010-9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Tutte 5-flow conjecture, cycle reduction, cyclic edge-connectivity",
    "sourceCredit": "William Thomas Tutte, conjecture and source statement (1954). Tomás Correia, statement author for this result.",
    "remainsOpen": "This excludes one type of two-edge cut at the known girth-12 threshold. Cuts of two ordinary edges, girth at least 13, and the general conjecture remain open.",
    "references": [
      {
        "label": "William Thomas Tutte, A Contribution to the Theory of Chromatic Polynomials (1954), Conjecture II and pp. 83–84",
        "url": "https://doi.org/10.4153/CJM-1954-010-9"
      },
      {
        "label": "Paul D. Seymour, Nowhere-Zero 6-Flows (1981), (2.1)",
        "url": "https://www.math.ru.nl/OpenGraphProblems/Moniek/Nowhere-Zero6-Flows.pdf#page=2"
      },
      {
        "label": "Martin Kochol, Reduction of the 5-Flow Conjecture to cyclically 6-edge-connected snarks (2004), Theorem 1",
        "url": "https://doi.org/10.1016/S0095-8956(03)00080-7"
      },
      {
        "label": "Radek Hušek, Peter Korcsok and Robert Šámal, On Girth of Minimal Counterexample to 5-Flow Conjecture (2016), Theorem 4",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "180be2e1067cf71e613ab0388c1f9e4f269a16172fb7d7eb931ebbffcdd3aff6",
    "files": [
      {
        "label": "Checkers, replay and source archive",
        "url": "https://zenodo.org/records/24868902/files/no-single-suppression-edge-cut-12-cycle-exterior-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, the suppression of the connected bridgeless exterior of a 12-cycle has no two-edge cut with exactly one suppression edge, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "tier_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, the suppression of the connected bridgeless exterior of a 12-cycle has no two-edge cut with exactly one suppression edge, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "status_before": "conjecture", "scope": "special_case"}
  },
  {
    "slug": "boolean-12-cube-diameter-eight-shared-edge",
    "title": "At most 13 parts of diameter at most 7 for same-parity diameter-8 subsets of the Boolean 12-cube with at least 25 compatible distance-8 four-cliques through one edge",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:28:29Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24868785",
    "summary": "Same-parity diameter-8 subsets of the 12-cube split into at most 13 smaller-diameter parts if one edge has at least 25 compatible distance-8 four-cliques.",
    "short_description": "Same-parity diameter-8 subsets of the 12-cube split into at most 13 smaller-diameter parts if one edge has at least 25 compatible distance-8 four-cliques.",
    "theorem": "Let S be a subset of the Boolean 12-cube with Hamming diameter exactly eight and a single weight parity. If at least 25 of the 35 possible distance-eight four-cliques through one diameter edge are compatible with S, then S partitions into at most 13 sets of Hamming diameter at most seven. In a distance-eight four-clique all six pairwise distances are eight. It is compatible if each vertex is within distance eight of every point of S.",
    "claim_note": "Machine-reviewed only. Independent checkers verified the finite coloring, coverage and orbit counts. An independent AI review checked the written reduction. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol high) assisted the mathematical reduction, search, code, certificate checks and exposition. A separate session of the same model independently reviewed them on 5 December 2026. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/0838a10964dd8b45566998e2bba8368bf88fabb2/research/boolean-12-cube-diameter-eight-shared-edge",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring",
    "sourceCredit": "Günter M. Ziegler posed the parameterized 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "The unrestricted diameter-eight case, the all-positive-diameters question in dimension 12 and the optimality of the 25-clique threshold remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (25 November 2026), Theorem 1 and Propositions 4 and 7",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Tomás Correia, Boolean 12-cube diameter-four partition bound (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24866425"
      },
      {
        "label": "Tomás Correia, Boolean 12-cube diameter-six partition bound (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24867751"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "45a1f80fdebf89d69e3fd9f1465024da2f2ddea0e3ddf1a3f28531b459eadb03",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24868785/files/boolean-12-cube-diameter-eight-shared-edge-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound for same-parity diameter-eight subsets of the Boolean 12-cube with at least 25 of 35 compatible distance-eight four-cliques at one diameter edge is a structural special case of Ziegler’s Borsuk(12;8), posed in §3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound for same-parity diameter-eight subsets of the Boolean 12-cube with at least 25 of 35 compatible distance-eight four-cliques at one diameter edge is a structural special case of Ziegler’s Borsuk(12;8), posed in §3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound for same-parity diameter-eight subsets of the Boolean 12-cube with at least 25 of 35 compatible distance-eight four-cliques at one diameter edge is a structural special case of Ziegler’s Borsuk(12;8), posed in §3 (doi:10.1007/3-540-45506-x_12).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The 13-part bound for same-parity diameter-eight subsets of the Boolean 12-cube with at least 25 of 35 compatible distance-eight four-cliques at one diameter edge is a structural special case of Ziegler’s Borsuk(12;8), posed in §3 (doi:10.1007/3-540-45506-x_12).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The reviewed theorem assumes same weight parity and a diameter edge with at most ten blocked four-cliques; it does not settle all diameter-eight subsets, all positive diameters in dimension 12, or threshold optimality."}}
  },
  {
    "slug": "moore-57-order-275-rotating-nonaffine-charts",
    "title": "Faithful SmallGroup(275,3) Actions on an srg(3250,57,0,1) Rotating the C11-Fixed Pentagon Require at Least Four Nonaffine Central Leaf Charts",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:20:03Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24868573",
    "summary": "At least four of the ten regular far orbits have nonaffine central leaf charts when a faithful order-275 action rotates the fixed pentagon.",
    "short_description": "At least four of the ten regular far orbits have nonaffine central leaf charts when a faithful order-275 action rotates the fixed pentagon.",
    "theorem": "Let a simple undirected strongly regular graph with parameters $(3250,57,0,1)$ admit a faithful action of $G=Z\\times(K\\rtimes C_5)=\\operatorname{SmallGroup}(275,3)$, with $Z=\\langle z\\rangle=C_5$ and $K=C_{11}$. Suppose $G$ rotates the common $K$-fixed pentagon $F$. In the leaf charts of the [rotating leaf theorem](https://doi.org/10.5281/zenodo.24867715), **at least four of the ten regular far $G$-orbits have a nonaffine central leaf chart**. Affineness means $c_b(s)=a_b s+d_b$ over $\\mathbf F_5$, with $s$ the pentagon phase. The claim is conditional on the rotating action and does not decide the remaining nonaffine actions or the existence of the graph.",
    "aiUse": "OpenAI Codex (GPT-6) derived the proof, wrote the search code and exposition, and ran exact checks on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session independently reviewed the argument and reproduced the finite checks. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/e9a06e9d5f371cfb98cbd83c77e844856f33257c/research/moore-57-order-275-rotating-nonaffine-charts",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "Rotating actions with four or more nonaffine charts remain open, as does the existence of the degree-57 Moore graph.",
    "references": [
      {
        "label": "Yawara Ishida, Moore (57, 2) tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      },
      {
        "label": "Tomás Correia, Rotating order-275 leaf constraints (5 December 2026, project provenance)",
        "url": "https://doi.org/10.5281/zenodo.24867715"
      }
    ],
    "proofSource": "code/stage12_replay.cpp",
    "certificateSha256": "9dce57119060709e53365555710f0554837345624f7c9df2e7c9ac6084054140",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24868573/files/moore-57-order-275-rotating-nonaffine-charts-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), every faithful action rotating the common K-fixed pentagon has nonaffine central leaf charts in at least four of its ten regular far orbits.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), every faithful action rotating the common K-fixed pentagon has nonaffine central leaf charts in at least four of its ten regular far orbits.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem bounds charts under the rotating hypothesis on the tracker action, whose existence remains open."}
  },
  {
    "slug": "exact-ten-exceptional-dehn-filling-pairs",
    "title": "Exactly 38 reversing-only exceptional Dehn filling pairs in the one-cusped minimal ten-tetrahedron census",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:05:52Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24868314",
    "summary": "Of 540,610 same-parent exceptional Dehn filling pairs in the one-cusped exact-ten census, 38 match by orientation reversal and 36 are parent-induced.",
    "short_description": "Of 540,610 same-parent exceptional Dehn filling pairs in the one-cusped exact-ten census, 38 match by orientation reversal and 36 are parent-induced.",
    "theorem": "**Theorem.** For orientable finite-volume one-cusped hyperbolic 3-manifolds of minimal ideal size ten, exactly 38 of the 540,610 unordered pairs of distinct exceptional slopes on a common parent give homeomorphic closed fillings. Each occurs on a different parent and admits only orientation-reversing matches with the extending orientations. A parent homeomorphism exchanges 36 pairs. The other two parents are chiral. Thirty-seven pairs have slope intersection number one, and one pair has number two.\n",
    "claim_note": "Machine-reviewed only. Exact topology and verified cusp intervals rely on Li’s census and the indicated software. Lean formalization and independent human review remain outstanding.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) developed the computation and write-up and independently reviewed and replayed the third stage. OpenAI Codex (GPT-6) independently reviewed the second stage, checked the archived ledgers and prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/7dd7a89e7da8239b6b9908c954993fe5c8b72394/research/exact-ten-exceptional-dehn-filling-pairs",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2512.02142v2",
    "result_type": "exact_values",
    "assurance": "exact_computation",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Geometric topology",
    "keywords": "Dehn surgery, chirally cosmetic surgery, exceptional Dehn filling, hyperbolic 3-manifolds",
    "sourceCredit": "Shana Yunsheng Li, The complete 10-tetrahedra census of orientable cusped hyperbolic 3-manifolds, Theorems 1 and 14",
    "remainsOpen": "An exceptional slope gives a nonhyperbolic filling. The census has no restriction on parent homology. The classification leaves reversing pairs of hyperbolic fillings open here. Li’s recognition table lists equal names for 37 of the pairs. Goerner, Haraway, Hoffman and Trnkova proved the absence of orientation-preserving pairs and certified the remaining reversing pair in their preprint submitted 22 September 2026. The December computation independently corroborates those results. Project stages 1–3 are dated 5 December 2026 and precede this first public edition.",
    "certificateSha256": "9c15ad6b1ba80522fdb748c7693cb5ec5d3a4445f1cd568e96cfe5c8593e6f8d",
    "references": [
      {
        "label": "Shana Yunsheng Li, The complete 10-tetrahedra census of orientable cusped hyperbolic 3-manifolds, Theorems 1 and 14",
        "url": "https://arxiv.org/html/2512.02142v2"
      },
      {
        "label": "Shana Yunsheng Li, 10-tetrahedron census data, v2.1 (1 September 2026)",
        "url": "https://doi.org/10.7910/DVN/BFEXZA"
      },
      {
        "label": "Matthias Goerner, Robert C. Haraway III, Neil R. Hoffman and Maria Trnkova, Verified Length Spectrum and Margulis number for Hyperbolic 3-Manifolds (22 September 2026), Theorem 1.1 and Proof 17.1",
        "url": "https://arxiv.org/html/2609.26663v1#S17"
      },
      {
        "label": "Qiuyu Ren, Families of cosmetic surgeries (2026), acknowledgments",
        "url": "https://arxiv.org/abs/2604.02672v1"
      }
    ],
    "files": [
      {
        "label": "Replay sources and certificates",
        "url": "https://zenodo.org/records/24868314/files/exact-ten-exceptional-dehn-filling-pairs-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. On Li's exact-ten one-cusped exceptional census (arXiv:2512.02142v2, Theorems 1 and 14), exactly 38 of 540,610 pairs are reversing-only, 36 parent-induced and two on chiral parents without induction, with distances 37 at one and one at two.", "tier_reason": "Special case under §2. On Li's exact-ten one-cusped exceptional census (arXiv:2512.02142v2, Theorems 1 and 14), exactly 38 of 540,610 pairs are reversing-only, 36 parent-induced and two on chiral parents without induction, with distances 37 at one and one at two.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. On Li's exact-ten one-cusped exceptional census (arXiv:2512.02142v2, Theorems 1 and 14), exactly 38 of 540,610 pairs are reversing-only, 36 parent-induced and two on chiral parents without induction, with distances 37 at one and one at two.", "tier_reason": "Special case under §2. On Li's exact-ten one-cusped exceptional census (arXiv:2512.02142v2, Theorems 1 and 14), exactly 38 of 540,610 pairs are reversing-only, 36 parent-induced and two on chiral parents without induction, with distances 37 at one and one at two.", "status_before": "open_problem", "scope": "special_case"}, "precedence": "first_known"}
  },
  {
    "slug": "principal-dihedral-block-weight-dimensions",
    "title": "Local weight dimensions and dimension-decreasing bijections for principal 2-blocks with metacyclic or wreathed Sylow 2-subgroups",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:41:01Z",
    "edition": "4.0",
    "doi": "10.5281/zenodo.24870855",
    "summary": "For a finite group with metacyclic Sylow 2-subgroups or wreathed Sylow 2-subgroups C_(2^n) ≀ C_2 (n ≥ 2), the principal 2-block satisfies Huang and Li’s dimension-decreasing bijection in Conjecture 1.2. The local dimension lists and the dihedral PSL₂ corollary are included.",
    "short_description": "Known weight counts and fusion classifications give a dimension-decreasing bijection for principal 2-blocks with metacyclic or wreathed Sylow 2-subgroups.",
    "theorem": "Let $k=\\overline{\\mathbb F}_2$, let $G$ be finite, and let $b_0$ be the principal block idempotent of $kG$. For a 2-subgroup $P$, write $\\bar b_{0,P}$ for the image of $\\operatorname{Br}_P(b_0)$ in $k[N_G(P)/P]$. Following Xin Huang and Hanxiao Li [Huang and Li, Conjecture 1.2](https://arxiv.org/abs/2611.05271v2), let $W(b_0)$ be the disjoint union, over $G$-conjugacy classes of $P$, of the isomorphism classes of projective simple modules of $k[N_G(P)/P]\\bar b_{0,P}$.\n\n**Theorem 1 (metacyclic Sylow).** Suppose a Sylow 2-subgroup $S$ has a cyclic normal subgroup with cyclic quotient. Then there is a bijection $f:\\operatorname{IBr}(G,b_0)\\to W(b_0)$ with $\\dim_k f([V])\\leq\\dim_k V$ for every $[V]$. The sorted local dimensions are given by the following table; $2^m$ in the list column means **$m$ entries equal to 2**, not a degree $2^m$.\n\n| Sylow type | Sorted local dimensions | Parameter |\n|---|---|---|\n| Nonabelian dihedral | $1,2^{3-c}$ | $c$ is the number of $G$-classes of involutions |\n| Semidihedral of order at least 16 | $1,2^{4-c_2-c_4}$ | $c_i$ is the number of $G$-classes of elements of order exactly $i$ |\n| Generalized quaternion of order at least 16 | $1,2^{3-d}$ | $d$ is the number of classes of involutions in $(G/O_{2'}(G))/Z(G/O_{2'}(G))$ |\n| $Q_8$ or $C_{2^a}\\times C_{2^a}$, $a\\ge 1$ | $e$ entries equal to $1$ | $e=|N_G(S):S C_G(S)|\\in\\{1,3\\}$ |\n| Other metacyclic $S$ (including cyclic) | $1$ | — |\n\nIn the semidihedral row, $c_2,c_4\\in\\{1,2\\}$. All the 2's come from the respective unique classes of Klein fours ($c_2=1$) and quaternion-eights ($c_4=1$). The Sylow class is the source of the 1.\n\n**Corollary 2 (dihedral PSL₂; carried forward).** For every odd prime power $q\\equiv\\pm1\\pmod8$, the principal block of $\\operatorname{PSL}_2(q)$ has sorted global degrees $(1,(q-1)/2,(q-1)/2)$ and local dimensions $(1,2,2)$. The trivial module matches the Sylow weight; either assignment of the two nontrivial global modules to the two Klein-four weights works.\n\n**Theorem 3 (wreathed Sylow).** Suppose $S\\cong C_{2^n}\\wr C_2$ with $n\\ge2$, where the last factor swaps the two cyclic base factors. With $r=\\dim_{\\mathbb F_2}\\operatorname{Hom}(G,C_2)$, the sorted local dimensions in $W(b_0)$ are **one 1 and $2-r$ copies of 2**. The Sylow class contributes the 1. The only possible additional classes are the base $A\\cong C_{2^n}\\times C_{2^n}$ and the central product $R\\cong C_{2^n}*Q_8$ of the Sylow center with an embedded quaternion eight, identifying their central involutions. Each is a single Sylow-conjugacy type, and each contributes exactly one dimension 2 if $N_G(P)/(P C_G(P))\\cong S_3$, and nothing otherwise. In particular $r\\in\\{0,1,2\\}$ and there is a bijection $f:\\operatorname{IBr}(G,b_0)\\to W(b_0)$ with $\\dim_k f([V])\\le\\dim_k V$ for every $[V]$. The $n=1$ case is the dihedral order-eight row of Theorem 1, not a part of the wreathed formula.",
    "claim_note": "The metacyclic case follows from Benjamin Sambale’s numerical Alperin weight result (Corollary 8.2) and David A. Craven and Adam Glesser’s fusion classification (Theorems 1.1 and 5.3) by a short degree argument. The wreathed extension in version 3 follows by the same degree argument using Craven and Glesser’s wreathed fusion cases and the principal-block counts of Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale (Theorems 3.2–3.3). The contribution is an explicit verification against Xin Huang and Hanxiao Li’s projected Brauer-idempotent formulation in Conjecture 1.2. The detailed written verification and the finite supporting calculations from version 3 are retained. The mathematical proof received independent AI review.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) was used on 5 December 2026 for proof development, literature checks, sample code, and exposition. Independent OpenAI Codex sessions reviewed the written proofs and checked finite cases. OpenAI Codex (GPT-6 family) prepared this edition. OpenAI Codex prepared the attribution correction. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/85c4277c48c8d578ec74010d1c9c6dfa73f11eda/research/principal-dihedral-block-weight-dimensions/v3",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2611.05271v2",
    "result_type": "correction",
    "assurance": "written_reviewed",
    "subject_area": "20 Group theory and generalizations",
    "subject": "Modular representation theory",
    "keywords": "Alperin weights, metacyclic Sylow subgroups, wreathed Sylow subgroups, principal blocks, modular representation theory",
    "sourceCredit": "Xin Huang and Hanxiao Li posed the dimension refinement in Conjecture 1.2 (2026). Tomás Correia is the author of this edition.",
    "remainsOpen": "The results cover the full principal metacyclic and stated wreathed Sylow families. The general Huang–Li conjecture, nonprincipal blocks and equivariance remain open in this work.",
    "references": [
      {
        "label": "Xin Huang and Hanxiao Li, Alperin weight bijections and dimensions of simple modules, Conjecture 1.2",
        "url": "https://arxiv.org/abs/2611.05271v2"
      },
      {
        "label": "J. L. Alperin, Weights for finite groups (1987)",
        "url": "https://doi.org/10.1090/pspum/047.1/933373"
      },
      {
        "label": "Patrick Serwene, Reduction Theorems for Generalised Block Fusion Systems, Theorem 2.18 (2022 preprint)",
        "url": "https://arxiv.org/abs/2201.04930v2"
      },
      {
        "label": "David A. Craven and Adam Glesser, Fusion systems on small p-groups, Theorem 5.3 (2010 preprint)",
        "url": "https://arxiv.org/abs/1007.1639v1"
      },
      {
        "label": "Shigeo Koshitani and Caroline Lassueur, Splendid Morita equivalences for principal 2-blocks with dihedral defect groups, Corollary 8.1(c)–(d)",
        "url": "https://arxiv.org/abs/1712.09274v2"
      },
      {
        "label": "Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale, Splendid Morita equivalences for principal blocks with semidihedral defect groups (2020 preprint)",
        "url": "https://arxiv.org/abs/2010.08541v1"
      },
      {
        "label": "Shigeo Koshitani and Caroline Lassueur, Splendid Morita equivalences for principal blocks with generalised quaternion defect groups, §4 (2019 revision)",
        "url": "https://arxiv.org/abs/1807.04497v2"
      },
      {
        "label": "Benjamin Sambale, Fusion systems on metacyclic 2-groups, Theorems 1 and 2(6) (2010 preprint)",
        "url": "https://arxiv.org/abs/0908.0783v3"
      },
      {
        "label": "Benjamin Sambale, Fusion systems in representation theory, Theorems 1.3 and 1.12 (2026 revision)",
        "url": "https://arxiv.org/abs/2302.09016v2"
      },
      {
        "label": "OpenAI, The Blockwise Alperin Weight Conjecture, Theorem 1.1, numerical equality (23 September 2026 preprint)",
        "url": "https://github.com/openai/math/tree/main/preprints/The-Blockwise-Alperin-Weight-Conjecture-September-23-2026"
      },
      {
        "label": "Tomás Correia, first edition covering the nonabelian dihedral family and the PSL₂ corollary (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24868071"
      },
      {
        "label": "Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale, Principal 2-blocks with wreathed defect groups up to splendid Morita equivalence (2024), Theorems 3.2 and 3.3",
        "url": "https://doi.org/10.5802/art.16"
      },
      {
        "label": "Shigeo Koshitani and İpek Tuvay, The Brauer indecomposability of Scott modules with wreathed 2-group vertices, Lemmata 3.2–3.9 (2020 preprint)",
        "url": "https://arxiv.org/abs/2012.08229v1"
      },
      {
        "label": "Elisabeth Schulte, dissertation, Proposition 7.41 (16 October 2015)",
        "url": "https://kluedo.ub.rptu.de/frontdoor/deliver/index/docId/4225/file/Dissertation_Schulte.pdf"
      },
      {
        "label": "Modular Atlas, U₃(3) mod 2, Block 1",
        "url": "https://www.math.rwth-aachen.de/~MOC/decomposition/tex/U3(3)/U3(3)mod2.pdf"
      },
      {
        "label": "Tomás Correia, second edition covering the full metacyclic Sylow family (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24869416"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      },
      {
        "label": "Benjamin Sambale, Blocks of finite groups and their invariants (2013), Corollary 8.2",
        "url": "https://sambale.be/vita/habil.pdf#page=78"
      },
      {
        "label": "David A. Craven and Adam Glesser, Fusion systems on small p-groups (2012), Theorems 1.1 and 5.3",
        "url": "https://arxiv.org/abs/1007.1639"
      },
      {
        "label": "Public attribution correction",
        "url": "https://www.tomdco.com/research/corrections#correction-4efb753d7a755d34a03ae3ec9124da5b6404727a57de6dc3624148d7ede6c7bb"
      }
    ],
    "files": [
      {
        "label": "Supporting calculations and replay",
        "url": "https://zenodo.org/records/24870855/files/principal-dihedral-block-weight-dimensions-v3-supporting-calculations.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24870855/files/principal-dihedral-block-weight-dimensions-v4-sources.tar.gz?download=1"
      },
      {
        "label": "Version 3",
        "url": "https://doi.org/10.5281/zenodo.24870263"
      },
      {
        "label": "Version 2",
        "url": "https://doi.org/10.5281/zenodo.24869416"
      },
      {
        "label": "Version 1",
        "url": "https://doi.org/10.5281/zenodo.24868071"
      }
    ],
    "certificateSha256": "046b2492784f823b981de67e00fd4f7e3c079baa0473f4bbaf2fd7a0818cf9d8",
    "importance_tier": "C",
    "importance_reason": "Observed resolution under the 5 December 2026 standard. The metacyclic case follows from Benjamin Sambale’s numerical Alperin weight result (Corollary 8.2) and David A. Craven and Adam Glesser’s fusion classification (Theorems 1.1 and 5.3) by a short degree argument. The wreathed extension in version 3 follows by the same degree argument using Craven and Glesser’s wreathed fusion cases and the principal-block counts of Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale (Theorems 3.2–3.3). The contribution is an explicit verification against Xin Huang and Hanxiao Li’s projected Brauer-idempotent formulation in Conjecture 1.2.",
    "status_before": "conjecture",
    "scope": "full",
    "previousDoi": "10.5281/zenodo.24870263",
    ...{"tier_reason": "Observed resolution under the 5 December 2026 standard. The metacyclic case follows from Benjamin Sambale’s numerical Alperin weight result (Corollary 8.2) and David A. Craven and Adam Glesser’s fusion classification (Theorems 1.1 and 5.3) by a short degree argument. The wreathed extension in version 3 follows by the same degree argument using Craven and Glesser’s wreathed fusion cases and the principal-block counts of Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale (Theorems 3.2–3.3). The contribution is an explicit verification against Xin Huang and Hanxiao Li’s projected Brauer-idempotent formulation in Conjecture 1.2.", "proofSource": "paper/principal-dihedral-block-weight-dimensions.tex", "classification": {"importance_tier": "C", "importance_reason": "Observed resolution under the 5 December 2026 standard. The metacyclic case follows from Benjamin Sambale’s numerical Alperin weight result (Corollary 8.2) and David A. Craven and Adam Glesser’s fusion classification (Theorems 1.1 and 5.3) by a short degree argument. The wreathed extension in version 3 follows by the same degree argument using Craven and Glesser’s wreathed fusion cases and the principal-block counts of Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale (Theorems 3.2–3.3). The contribution is an explicit verification against Xin Huang and Hanxiao Li’s projected Brauer-idempotent formulation in Conjecture 1.2.", "tier_reason": "Observed resolution under the 5 December 2026 standard. The metacyclic case follows from Benjamin Sambale’s numerical Alperin weight result (Corollary 8.2) and David A. Craven and Adam Glesser’s fusion classification (Theorems 1.1 and 5.3) by a short degree argument. The wreathed extension in version 3 follows by the same degree argument using Craven and Glesser’s wreathed fusion cases and the principal-block counts of Shigeo Koshitani, Caroline Lassueur and Benjamin Sambale (Theorems 3.2–3.3). The contribution is an explicit verification against Xin Huang and Hanxiao Li’s projected Brauer-idempotent formulation in Conjecture 1.2.", "status_before": "conjecture", "scope": "full"}, "precedence": "first_known", "version_of": "10.5281/zenodo.24870263"}
  },
  {
    "slug": "boolean-12-cube-diameter-six",
    "title": "Every subset of the Boolean 12-cube of Hamming diameter exactly 6 partitions into at most 13 parts of Hamming diameter at most 5",
    "date": "2026-12-05",
    "published_at": "2026-12-05T16:33:16Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24867751",
    "summary": "Any subset of the Boolean 12-cube with Hamming diameter 6 splits into at most 13 parts, each of Hamming diameter at most 5.",
    "short_description": "Any subset of the Boolean 12-cube with Hamming diameter 6 splits into at most 13 parts, each of Hamming diameter at most 5.",
    "theorem": "Every subset of the Boolean 12-cube of Hamming diameter exactly 6 partitions into at most 13 sets of Hamming diameter at most 5.",
    "claim_note": "Machine-reviewed only. Two checkers independently reconstructed the nine cases and their finite certificates. DRAT-trim verified all nine reverse unit propagation traces. An independent AI review checked the written reduction. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol high) assisted the mathematical reduction, code, certificate checks and exposition. A separate session of the same model independently reviewed them on 5 December 2026. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c099b69701c76256fe4d3e2a4c95375ca9a7d63d/research/boolean-12-cube-diameter-six",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring",
    "sourceCredit": "Günter M. Ziegler posed the low-dimensional 0/1-Borsuk question in 2001, following Karol Borsuk’s 1933 Euclidean partition problem. Tomás Correia is credited for this special-case statement.",
    "remainsOpen": "This settles the (12,6) instance of Ziegler’s 0/1-Borsuk question. The optimal number of parts and the diameter-eight case in dimension 12 remain open here.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001), §3",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (25 November 2026), Theorem 1 and Proposition 10",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Jonathan P. McCammond and Günter M. Ziegler, The 0/1-Borsuk Conjecture Is Generically True for Each Fixed Diameter (6 April 2000), §7",
        "url": "https://web.math.ucsb.edu/~mccammon/papers/borsuk.pdf"
      },
      {
        "label": "Tomás Correia, Boolean 12-cube diameter-four partition bound (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24866425"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "4c3ac235cab5b86149354b3e28b6eaf0c98b3d33830ae48539c329a5d98fe625",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24867751/files/boolean-12-cube-diameter-six-sources-and-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every Hamming-diameter-six subset of the Boolean 12-cube partitions into at most 13 sets of diameter at most five, settling the (12,6) instance of Ziegler’s Borsuk(d;k) (§3, doi:10.1007/3-540-45506-x_12), which is outside Batmanov–Voronov’s Proposition 10 (arXiv:2504.01233v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every Hamming-diameter-six subset of the Boolean 12-cube partitions into at most 13 sets of diameter at most five, settling the (12,6) instance of Ziegler’s Borsuk(d;k) (§3, doi:10.1007/3-540-45506-x_12), which is outside Batmanov–Voronov’s Proposition 10 (arXiv:2504.01233v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every Hamming-diameter-six subset of the Boolean 12-cube partitions into at most 13 sets of diameter at most five, settling the (12,6) instance of Ziegler’s Borsuk(d;k) (§3, doi:10.1007/3-540-45506-x_12), which is outside Batmanov–Voronov’s Proposition 10 (arXiv:2504.01233v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every Hamming-diameter-six subset of the Boolean 12-cube partitions into at most 13 sets of diameter at most five, settling the (12,6) instance of Ziegler’s Borsuk(d;k) (§3, doi:10.1007/3-540-45506-x_12), which is outside Batmanov–Voronov’s Proposition 10 (arXiv:2504.01233v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The reviewed statement fixes dimension 12 and Hamming diameter 6; it neither covers all positive diameters in dimension 12 nor determines the optimal number of parts."}}
  },
  {
    "slug": "moore-57-order-275-rotating-leaf-constraints",
    "title": "Rotating SmallGroup(275,3) Actions on an srg(3250,57,0,1) Have Leaf Pair Conjugate to t^±2 and Exclude Equal Anchors with Affine Central Charts",
    "date": "2026-12-05",
    "published_at": "2026-12-05T16:31:30Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24867715",
    "summary": "Rotating order-275 actions force the leaf pair to be conjugate to t^±2 and exclude equal leaf anchors with affine central charts.",
    "short_description": "Rotating order-275 actions force the leaf pair to be conjugate to t^±2 and exclude equal leaf anchors with affine central charts.",
    "theorem": "Let $\\Gamma$ be a simple undirected $\\mathrm{srg}(3250,57,0,1)$ with a faithful action of $G=Z\\times(K\\rtimes C_5)=\\operatorname{SmallGroup}(275,3)$, where $Z=\\langle z\\rangle=C_5$, $K=C_{11}$, and the action rotates the $K$-fixed pentagon $F$. Write $H=ZK$, use additive coordinates $\\mathbf F_{11}\\times\\mathbf F_5$ on $H$, and take the order-five fixed-point-free complement representative $t$ which moves $F$ by one edge. Conjugation by $t$ on $K$ is multiplication by $\\mu$ of order five. Use the stabilized far $H$-rows $U_i$ ($i\\in\\mathbf F_5^*$) and the ten regular far $G$-orbits of the [rotating quotient reduction](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/ORDER275-ROTATING-QUOTIENT.md).\n\n1. With a suitable base leaf $y_0$, the two neighbors of $y_0$ in the leaf $G$-orbit are $t^{\\pm2}y_0$. Thus the leaf inverse pair belongs to the fixed-point-free complement class (and its inverse), not to a class that fixes a pentagon. In particular the Stage 10 leaf parameter $h$ is zero, in **both** displacement profiles.\n2. Choose leaf charts based at $y_s=t^s y_0$ and a representative $x_i\\in U_i$ fixed by $tz^i$. Let $(k_i,c_i)$ be the coordinate of the unique neighbor of $x_i$ in the leaf chart at $s=0$. In each regular far orbit $b$, choose a representative $w_b$, and write $f_b(s)=(\\kappa_b(s),c_b(s))$ for the coordinate of its neighbor in leaf chart $s$. **It is impossible that the four $k_i$ are all equal and all ten functions $c_b\\colon\\mathbf F_5\\to\\mathbf F_5$ are affine.** Equality of the four $k_i$ includes the all-zero case. Affineness is in the cyclic order of the pentagon, i.e. $c_b(s)=a_b s+d_b$ for some $a_b,d_b\\in\\mathbf F_5$.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) derived the result, wrote code and exposition, and ran exact checks on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session independently reviewed the proof, corrected the nonzero-anchor argument, and reproduced the finite tests. OpenAI Codex prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/740ab7c95a9c3dffe87e30c152b06ba3279ba75d/research/moore-57-order-275-rotating-leaf-constraints",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "lean_partial",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "Both displacement profiles, the unrestricted rotating action, and the existence of the degree-57 Moore graph remain open.",
    "references": [
      {
        "label": "Yawara Ishida, Moore (57, 2) tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026)",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010)",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      },
      {
        "label": "Tomás Correia, Pointwise order-275 exclusion (5 December 2026, project provenance)",
        "url": "https://doi.org/10.5281/zenodo.24866417"
      }
    ],
    "proofSource": "code/Stage11Leaf.lean",
    "certificateSha256": "827a3156388bfb44f157326cd4eed3521a51f96e678e28b76fa5ac7f0c96e250",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24867715/files/moore-57-order-275-rotating-leaf-constraints-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), every rotating action has leaf inverse pair conjugate to t^{±2}, and none has both four equal stabilized C11 leaf anchors and affine central charts in all ten regular far orbits.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. In Ishida's open SmallGroup(275,3) action on srg(3250,57,0,1) (https://yawara.github.io/moore57/orders/275.html), every rotating action has leaf inverse pair conjugate to t^{±2}, and none has both four equal stabilized C11 leaf anchors and affine central charts in all ten regular far orbits.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem constrains the rotating branch and excludes only its equal-anchor affine subfamily, leaving the full tracker action open; the Lean kernel covers the conditional modular sum."}
  },
  {
    "slug": "complete-mixed-split-join-cover-tree-strict-balance",
    "title": "Equality at 1/3 in finite non-chain cover forests with at most three strict split–join pairs per component",
    "date": "2026-12-05",
    "published_at": "2026-12-05T18:35:35Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24870053",
    "summary": "A classification of balance exactly 1/3 in non-chain cover forests with at most three strict split–join pairs per component.",
    "short_description": "A classification of balance exactly 1/3 in non-chain cover forests with at most three strict split–join pairs per component.",
    "theorem": "For a finite poset $P$, let $p(x,y)$ be the fraction of its linear extensions in which $x$ precedes $y$, and let $\\delta(P)=\\max_{x\\ne y}\\min\\{p(x,y),p(y,x)\\}$, with value zero on chains. Direct covers upward. A **split** has at least two upper covers and a **join** has at least two lower covers. Define $R(P)$ to consist of all ordered pairs $(s,t)$ with $s$ a split, $t$ a join and $s<t$ strictly. The cover graph is the undirected graph of the covers.\n\n**Theorem 1.** If the cover graph of $P$ is a tree and $|R(P)|=3$, then $\\delta(P)>1/3$.\n\n**Theorem 2.** Suppose $P$ is a finite non-chain with forest cover graph and $|R(Q)|\\le3$ for each cover component $Q$. Then $\\delta(P)\\ge1/3$, and equality holds exactly at\n$$T,\\qquad T\\oplus C_k,\\qquad C_k\\oplus T,\\qquad T\\oplus C_k\\oplus T\\quad(k\\ge1),$$\nwhere $T=C_2\\sqcup C_1$, $C_k$ is the $k$-element chain, $\\oplus$ is ordinal sum and $\\sqcup$ is disjoint union.",
    "claim_note": "Written proof independently reviewed by AI. Human expert and Lean verification are pending. Exact finite checks support the unbounded proof and verify inherited finite residuals.",
    "aiUse": "OpenAI Codex (GPT-6) assisted proof development, exact checks, literature screening and exposition. A separate Codex (GPT-6) session independently reviewed the mathematics and replayed the checks. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/57968a109f46d57086f7146cf9864a24867bdb66/research/complete-mixed-split-join-cover-tree-strict-balance/v2",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2607.23926v2",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Anish Gupta, Question 17",
    "remainsOpen": "Equality for cover forests outside the three-pair component condition and the unrestricted equality locus remain open here.",
    "references": [
      {
        "label": "Anish Gupta, Balance Constants, Majority Cycles, and the Gold Partition Conjecture through Fourteen Elements (30 July 2026), Question 17. Statement by the Tomás Correia research project.",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Imed Zaguia, The 1/3–2/3 Conjecture for Ordered Sets whose Cover Graph is a Forest (2019), §2 and Theorem 6",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, A sharp 8/21 balance gap for series-parallel posets (23 November 2026), CP77 §§2–3",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      },
      {
        "label": "Tomás Correia, Balance above 1/3 for finite cover trees with exactly the mixed three-pair split–join incidence (5 December 2026), version 1",
        "url": "https://doi.org/10.5281/zenodo.24867691"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24870053/files/cover-forest-equality-three-split-join-pairs-sources.tar.gz?download=1"
      },
      {
        "label": "Version 1",
        "url": "https://doi.org/10.5281/zenodo.24867691"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every exactly-three-pair cover tree has δ>1/3, and eligible non-chain cover forests have δ≥1/3 with equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for k≥1 and T=C₂⊔C₁, settling this restriction of Anish Gupta's Question 17 (https://arxiv.org/abs/2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every exactly-three-pair cover tree has δ>1/3, and eligible non-chain cover forests have δ≥1/3 with equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for k≥1 and T=C₂⊔C₁, settling this restriction of Anish Gupta's Question 17 (https://arxiv.org/abs/2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "version_of": "10.5281/zenodo.24867691", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every exactly-three-pair cover tree has δ>1/3, and eligible non-chain cover forests have δ≥1/3 with equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for k≥1 and T=C₂⊔C₁, settling this restriction of Anish Gupta's Question 17 (https://arxiv.org/abs/2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every exactly-three-pair cover tree has δ>1/3, and eligible non-chain cover forests have δ≥1/3 with equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for k≥1 and T=C₂⊔C₁, settling this restriction of Anish Gupta's Question 17 (https://arxiv.org/abs/2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "version_of": "10.5281/zenodo.24867691", "claim_note": "The source asks about all finite posets. The new strictness theorem requires a cover tree with exactly three strict split-below-join pairs, and the equality theorem requires a non-chain cover forest with at most three such pairs in each component."}}
  },
  {
    "slug": "online-rota-known-rank-five-eight-parallel-classes",
    "title": "Five sequential bases admit irrevocable placement into five basis columns in known rank-five matroids with at most eight nonloop parallel classes",
    "date": "2026-12-05",
    "published_at": "2026-12-05T16:28:10Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24867623",
    "summary": "Five bases arriving in sequence can be placed irrevocably into five basis columns of a known rank-five matroid with at most eight nonloop parallel classes.",
    "short_description": "Five bases arriving in sequence can be placed irrevocably into five basis columns of a known rank-five matroid with at most eight nonloop parallel classes.",
    "theorem": "**Theorem.** Let $M$ be a rank-five matroid with at most eight nonloop parallel classes, known in advance. Five bases of $M$ arrive in sequence. Each time a basis arrives, its five occurrences can be placed bijectively and irrevocably into five labelled columns so that, after the fifth row, all five columns are bases. One deterministic strategy works for every sequence, including sequences chosen adaptively in response to earlier placements. Elements recurring in different rows have distinct occurrence labels. The strategy needs the simplification of $M$ and the parallel class of each revealed element.\n",
    "claim_note": "Machine-reviewed only. Independent AI review and exact replays checked the finite certificate. Human expert review, Lean formalization and formal verification of the checkers remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6, as recorded by the campaign) developed the proof and code and ran the original checks, and a separate OpenAI Codex (GPT-6) session independently reviewed and replayed the result. An OpenAI Codex (GPT-6) session prepared this edition and replayed the certificate. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/53091392af061f85c95d2e1c543f16ee6ea470e7/research/online-rota-known-rank-five-eight-parallel-classes",
    "source": "literature",
    "source_url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35",
    "result_type": "construction",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Matroid theory",
    "keywords": "Rota’s basis conjecture, online algorithms, matroid bases, exact computation",
    "sourceCredit": "Guus P. Bollen, On an Online Version of Rota’s Basis Conjecture (2014), Chapter 4 §4, p. 28",
    "remainsOpen": "The simplification is known before play, and each arriving element identifies its parallel class. The result permits repeated occurrences, adaptive arrivals and nonrepresentable matroids. It leaves open the smallest size of a known rank-five simplification that admits a losing game, and the eight-class result in the model where only successive restrictions are revealed. Tomás Correia’s separate project editions of 5 December 2026 supplied the graphic strategy method at 12:35:52 UTC (10.5281/zenodo.24862039), covered the binary subfamily in a stronger information model at 15:08:02 UTC (10.5281/zenodo.24865975), and supplied the host census and joint four-row placement theorem at 15:52:52 UTC (10.5281/zenodo.24866984).",
    "certificateSha256": "f2d3b0d3a8f92cfe103828802627836179bdc5e8acf120968a5b7e2c7de9d4cc",
    "references": [
      {
        "label": "Guus P. Bollen, On an Online Version of Rota’s Basis Conjecture (2014), Chapter 4 §4, p. 28",
        "url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35"
      },
      {
        "label": "Guus P. Bollen and Jan Draisma, An Online Version of Rota’s Basis Conjecture (2015), Theorems 2.2–2.3",
        "url": "https://arxiv.org/abs/1312.5953v3"
      },
      {
        "label": "Philip Hall, On Representatives of Subsets (1935), Theorem 1",
        "url": "https://deltadbu.github.io/UCAS_algorithm_course/Lectures/Hall1935.pdf#page=2"
      },
      {
        "label": "Dillon Mayhew and Gordon F. Royle, Matroids with Nine Elements (2008), §3 and Table 2",
        "url": "https://arxiv.org/abs/math/0702316v1"
      }
    ],
    "files": [
      {
        "label": "Strategy certificate",
        "url": "https://zenodo.org/records/24867623/files/strategy.txt.zst?download=1"
      },
      {
        "label": "Replay sources",
        "url": "https://zenodo.org/records/24867623/files/online-rota-known-rank-five-eight-parallel-classes-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five matroid with at most eight nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five basis columns, including adaptive arrivals, in the fixed-matroid online model of Guus P. Bollen (Chapter 4 §4, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five matroid with at most eight nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five basis columns, including adaptive arrivals, in the fixed-matroid online model of Guus P. Bollen (Chapter 4 §4, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five matroid with at most eight nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five basis columns, including adaptive arrivals, in the fixed-matroid online model of Guus P. Bollen (Chapter 4 §4, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every known rank-five matroid with at most eight nonloop parallel classes admits a deterministic irrevocable placement of five sequential bases into five basis columns, including adaptive arrivals, in the fixed-matroid online model of Guus P. Bollen (Chapter 4 §4, https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=35).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The theorem concerns rank five and at most eight nonloop parallel classes, with the simplification known in advance and parallel classes identified on arrival."}, "precedence": "first_known"}
  },
  {
    "slug": "five-state-reset-frontier-six-state-cutoffs",
    "title": "The complete five-state basic reset frontier and six-state bounds: 2519 letters for synchronizers with pair distance at least four, 3129 for nonsynchronizers, and the 3500-letter five-step cutoff (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:46:12Z",
    "edition": "4.0",
    "doi": "10.5281/zenodo.24872762",
    "summary": "Completes the five-state basic reset frontier and proves six-state pair maxima of 2519 and 3129 and a 3500-letter cutoff for five-step resets.",
    "short_description": "Completes the five-state basic reset frontier and proves six-state pair maxima of 2519 and 3129 and a 3500-letter cutoff for five-step resets.",
    "theorem": "For basic synchronizing five-state DFAs, the possible alphabet sizes at exact reset thresholds 3, 4, 5 and 6 are, respectively, 1–2219, 1–1319, 2–407 and 2–203. These complete the five-state fixed-alphabet frontier. The largest five-state alphabet with threshold at least 6 has 215 letters and attains threshold 7. On six states the largest basic alphabets at thresholds at least 3 and at least 4 have 35027 and 15551 letters, respectively, attained at those exact thresholds. A 5039-letter six-state example attains threshold 5. The six-state upper bounds at thresholds 3 and 4 also apply to nonsynchronizing alphabets. On six states, exact threshold 5 is attained for precisely 1–11519 basic letters. The unique largest alphabet avoiding reset words of length at most four consists of all nonidentity maps of ranks five and six. If such an alphabet includes a map of rank at most four, it has at most 10799 letters. Every basic six-state alphabet of at least 9500 letters resets in at most five steps. The largest reset threshold is 5 for 9500–11519 letters and 4 for 11520–15551 letters. For six-state basic alphabets of ranks five and six, exact threshold six occurs precisely at sizes 2–3119. At 3119 letters the optimizer is unique up to relabeling, and avoidance through length six forces at most 3118 letters in this rank class. For each n≥3 the distinguished-state family attains exact threshold n at every size from 2 through ((n−1)²+1)(n−1)!−1 with ranks at least n−1. Every basic six-state alphabet of at least 5000 letters resets within five steps, without any rank restriction. Thus 3119≤M₆(6)≤4999 and d(6,k)=5 for 5000≤k≤11519. On six states the largest synchronizing basic alphabet with a pair needing at least four steps to merge has 2519 letters, attained with maximum pair distance exactly four. The largest nonsynchronizing basic alphabet has 3129 letters, attained by the nonidentity endomorphisms of a six-vertex star. Therefore all synchronizing basic alphabets of size at least 2520 have pair distances at most three, and all basic alphabets of size at least 3130 have finite pair distances at most three. Every six-state basic alphabet with at least 3130 letters and no reset through length five has minimum rank exactly four. At least 3500 letters force a reset within five steps. Consequently 3119 ≤ M₆(6) ≤ 3499 and d(6,k)=5 for 3500–11519.",
    "claim_note": "Machine-reviewed only. Independent implementations exhaust the decisive cutoffs and check the extremizing alphabets. The general construction has an independently reviewed written proof. The upper computations are rerunnable and have no portable upper certificate, Lean proof or human expert confirmation.",
    "aiUse": "OpenAI Codex (GPT-6 family) assisted the mathematical reductions, implementation, computations, literature review, exposition and publication of Version 4, with a separate Codex session conducting the independent review. Earlier editions record their AI provenance, including OpenAI Responses API gpt-6.2-sol high. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/43c8a4a8d3a3fc0a32213f85c6da3e549e250e9a/research/five-state-reset-frontier-six-state-cutoffs/v4",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/1902.05331v1",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "68 Computer science",
    "subject": "Automata theory",
    "proofSource": "paper/five-state-reset-frontier-six-state-cutoffs.tex",
    "keywords": "synchronizing automata, reset threshold, alphabet size, Černý conjecture",
    "sourceCredit": "Michiel de Bondt identified the missing general-basic rows in §3 and Figure 4 (2019). Tomás Correia is the author of this edition.",
    "remainsOpen": "This edition completes the five-state general-basic family left open by Michiel de Bondt and uses his published exact rows at thresholds 1, 2 and 7–16. The sharp 3119-letter maximum at threshold at least six applies to ranks five and six. On six states the exact fixed-alphabet maximum remains unresolved for sizes 360–3499. The unrestricted at-least-six maximum lies in 3119–3499, and the 359-letter threshold-13 proposal remains open. External priority checks were targeted.",
    "references": [
      {
        "label": "Michiel de Bondt, Slowly synchronizing DFAs of 7 states and maximal slowly synchronizing DFAs, §3 and Figs. 3–4 (2019)",
        "url": "https://arxiv.org/abs/1902.05331v1"
      },
      {
        "label": "Michiel de Bondt, Henk Don and Hans Zantema, DFAs and PFAs with Long Shortest Synchronizing Word Length, Theorem 1 (2017)",
        "url": "https://arxiv.org/abs/1703.07618v3"
      },
      {
        "label": "Henk Don, Hans Zantema and Michiel de Bondt, Slowly synchronizing automata with fixed alphabet size (2021)",
        "url": "https://doi.org/10.1016/j.ic.2020.104614"
      },
      {
        "label": "Fixed-alphabet preprint, §4.4 (version 5, 2017)",
        "url": "https://arxiv.org/abs/1609.06853v5"
      },
      {
        "label": "Ján Černý, A Note on Homogeneous Experiments with Finite Automata (1964, English translation 2019)",
        "url": "https://doi.org/10.25596/jalc-2019-123"
      },
      {
        "label": "Ján Černý, Alica Pirická and Blanka Rosenauerová, On directable automata (1971)",
        "url": "https://www.kybernetika.cz/content/1971/4/289"
      },
      {
        "label": "Tomás Correia, earlier threshold-13 structural bounds (5 December 2026), separate project provenance",
        "url": "https://doi.org/10.5281/zenodo.24865844"
      },
      {
        "label": "Tomás Correia, version 1 of this article (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24867563"
      },
      {
        "label": "Costanza Catalano and Raphaël M. Jungers, On Randomized Generation of Slowly Synchronizing Automata (2018)",
        "url": "https://doi.org/10.4230/LIPIcs.MFCS.2018.48"
      },
      {
        "label": "Catalano and Jungers, expanded preprint (version 2, 2018)",
        "url": "https://arxiv.org/abs/1805.06723v2"
      },
      {
        "label": "François Gonze, Vladimir V. Gusev, Balázs Gerencsér, Raphaël M. Jungers and Mikhail V. Volkov, On the interplay between Babai and Cerny's conjectures, §2.2 (2017)",
        "url": "https://arxiv.org/abs/1704.04047v2"
      },
      {
        "label": "Tomás Correia, version 2 of this article (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24869011"
      },
      {
        "label": "Peter J. Cameron, Dixon’s theorem and random synchronization, Theorems 3.3 and 5.1 (2013)",
        "url": "https://doi.org/10.1016/j.disc.2012.06.002"
      },
      {
        "label": "João Araújo and Peter J. Cameron, Primitive Groups Synchronize Non-uniform Maps of Extreme Ranks, Theorem 5 (2014 preprint)",
        "url": "https://arxiv.org/abs/1306.4827v2"
      },
      {
        "label": "Vítor Hugo Fernandes, Jörg Koppitz and Tiwadee Musunthia, Presentations for monoids of endomorphisms of a star graph, §2 (2024 preprint)",
        "url": "https://arxiv.org/abs/2501.00222v1"
      },
      {
        "label": "Tomás Correia, version 3 of this article (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24870147"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Computation, data and replay",
        "url": "https://zenodo.org/records/24872762/files/five-state-reset-frontier-six-state-cutoffs-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24872762/files/five-state-reset-frontier-six-state-cutoffs-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "ebf970ad677dbc06c5af8c314575ca0c880d84989ba1155371487eb2ee420f1f",
    ...{"importance_tier": "B", "importance_reason": "This edition establishes or retains the complete five-state general-basic rows for reset lengths 3–6 left open in de Bondt’s arXiv Figure 4.", "tier_reason": "This edition establishes or retains the complete five-state general-basic rows for reset lengths 3–6 left open in de Bondt’s arXiv Figure 4.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24870147", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Version 4 retains the complete solution of the five-state general-basic rows left open in Michiel de Bondt, arXiv:1902.05331v1, §3 Fig. 4, and establishes the six-state 2519/3129 pair extrema and the 3500-letter reset cutoff.", "tier_reason": "Full result under §2. Version 4 retains the complete solution of the five-state general-basic rows left open in Michiel de Bondt, arXiv:1902.05331v1, §3 Fig. 4, and establishes the six-state 2519/3129 pair extrema and the 3500-letter reset cutoff.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24870147"}, "precedence": {"new_results": "Targeted external checks on 5 December 2026 found no pre-emption of the carried or new ranges, cutoffs and construction.", "published_dependencies": "De Bondt (14 February 2019), Figure 4 and printed p. 12, and de Bondt–Don–Zantema (2017), Theorem 1.", "own_earlier_doi": "https://doi.org/10.5281/zenodo.24865844", "previous_version": "https://doi.org/10.5281/zenodo.24869011", "carried_forward_results": ["The complete five-state frontier including the four exact ranges and the at-least-six maximum of 215", "The sharp six-state maxima 35027 and 15551, including the nonsynchronizing upper exclusions and the induced fixed-alphabet bands", "The 5039-letter exact-threshold-five witness", "All Version 2 results, including the 11519 maximum and uniqueness, the rank-at-most-four exclusion at 10800, the unrestricted cutoff at 9500, and the fixed-alphabet bands at 9500–11519 and 11520–15551"]}}
  },
  {
    "slug": "no-two-suppression-edge-cut-12-cycle-exterior",
    "title": "No Two-Edge Cut Uses Two Suppression Edges After Suppressing a Connected Bridgeless 12-Cycle Exterior in a Smallest Counterexample to Tutte’s Nowhere-Zero 5-Flow Conjecture",
    "date": "2026-12-05",
    "published_at": "2026-12-05T16:10:53Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24867306",
    "summary": "In a smallest counterexample to Tutte’s 5-flow conjecture, a connected bridgeless 12-cycle exterior has no two-edge cut formed by suppressing two vertices.",
    "short_description": "In a smallest counterexample to Tutte’s 5-flow conjecture, a connected bridgeless 12-cycle exterior has no two-edge cut formed by suppressing two vertices.",
    "theorem": "Let $G$ minimize $|V|+|E|$ among counterexamples to William Thomas Tutte’s nowhere-zero 5-flow conjecture. If $C$ is a 12-cycle with connected bridgeless exterior $H=G-V(C)$, then the cubic graph obtained by suppressing the degree-two vertices of $H$ has no two-edge cut consisting entirely of edges created by suppression.",
    "claim_note": "Machine-reviewed only. An independent AI review checked the written reduction and reproduced the exact finite step. Human expert verification and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition on 5 December 2026 UTC. A separate OpenAI Codex (GPT-6) session reviewed the proof and wrote the independent checker. Codex prepared and verified this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/96e3ba80c3173040460a525bb63dec5ab1e48b70/research/no-two-suppression-edge-cut-12-cycle-exterior",
    "source": "literature",
    "source_url": "https://doi.org/10.4153/CJM-1954-010-9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Tutte 5-flow conjecture, cycle reduction, cyclic edge-connectivity",
    "sourceCredit": "William Thomas Tutte, conjecture and source statement (1954). Tomás Correia, statement author for this result.",
    "remainsOpen": "This excludes one type of two-edge cut at the known girth-12 threshold. Cuts containing an unsuppressed edge, girth at least 13, and the general conjecture remain open.",
    "references": [
      {
        "label": "William Thomas Tutte, A Contribution to the Theory of Chromatic Polynomials (1954), Conjecture II and pp. 83–84",
        "url": "https://doi.org/10.4153/CJM-1954-010-9"
      },
      {
        "label": "Martin Kochol, Reduction of the 5-Flow Conjecture to cyclically 6-edge-connected snarks (2004), Theorem 1",
        "url": "https://doi.org/10.1016/S0095-8956(03)00080-7"
      },
      {
        "label": "Radek Hušek, Peter Korcsok and Robert Šámal, On Girth of Minimal Counterexample to 5-Flow Conjecture (2016), Theorem 4",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168"
      },
      {
        "label": "Zhentao Li, Algebraic Methods for Reducibility in Nowhere-Zero Flows (2007), §2.2",
        "url": "https://uwspace.uwaterloo.ca/bitstreams/4737c361-063f-416a-862d-b6551f288a3d/download#page=33"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "5965bef8b56b3eb3bffdff8709f8f57565544f0b9a5f219383ea4d6f26a79cdf",
    "files": [
      {
        "label": "Checkers, replay and source archive",
        "url": "https://zenodo.org/records/24867306/files/no-two-suppression-edge-cut-12-cycle-exterior-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, suppressing the degree-two vertices of a connected bridgeless 12-cycle exterior yields no two-edge cut composed entirely of suppression edges, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "tier_reason": "Special case under §2. In a minimum-|V|+|E| counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, suppressing the degree-two vertices of a connected bridgeless 12-cycle exterior yields no two-edge cut composed entirely of suppression edges, a structural special case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "status_before": "conjecture", "scope": "special_case"}
  },
  {
    "slug": "mixed-split-join-cover-tree-strict-balance",
    "title": "Balance above 1/3 outside two mixed split–join cover-tree patterns, with necessary graft conditions for equality",
    "date": "2026-12-05",
    "published_at": "2026-12-05T16:01:58Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24867148",
    "summary": "Cover trees with the specified three split–join pairs have balance above 1/3 outside two short path patterns, whose equality cases must obey graft restrictions.",
    "short_description": "Cover trees with the specified three split–join pairs have balance above 1/3 outside two short path patterns, whose equality cases must obey graft restrictions.",
    "theorem": "Let $P$ be a finite poset with a tree as its undirected cover graph, with covers directed upward. A split has at least two upper covers and a join has at least two lower covers. Suppose the complete set of **strict** split–join pairs is\n$$\\{(s,t),(s,v),(u,t)\\},\\qquad s\\parallel u,\\quad t\\parallel v.$$\nLet $k,\\ell,r$ be the numbers of edges on the directed paths $s\\to t$, $s\\to v$, $u\\to t$, respectively. For a uniform linear extension, write $p(x,y)=\\Pr(x\\prec y)$ and $\\delta(P)=\\max_{x\\ne y}\\min(p(x,y),p(y,x))$.\n\n**Theorem.** If $k\\ge2$, $\\max(\\ell,r)\\ge3$, or $\\ell=r=1$, then $\\delta(P)>1/3$.\n\nConsequently, a putative equality tree with the indicated incidence has $(k,\\ell,r)=(1,1,2)$ or $(1,2,2)$ up to duality. It also has no extra outgoing branch at $s$ or extra incoming branch at $t$. If $\\ell=2$, the forest grafted inward at $v$ off the path is either a singleton or $T\\oplus C_1$, where $T=C_2\\sqcup C_1$, and the incoming forest at $s$ is nonempty. If $\\ell=1$, the graft at $v$ is a singleton and the incoming forest at $s$ is empty. The dual restrictions hold on the other side. This is a restriction of Anish Gupta's Question 17 [G] and leaves the two indicated one-edge patterns, other split–join incidence patterns, and the general equality question open.",
    "claim_note": "Written proof independently reviewed by AI. Human expert and Lean verification are pending. Exact finite checks support the unbounded theorem and certify the 14 finite residual diagrams.",
    "aiUse": "OpenAI Codex (GPT-6) assisted literature screening, derivation, exact replay and exposition. Separate OpenAI Codex sessions performed independent AI review and publication preparation.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/fb569aa0f7f3747f26e09af1816477a2165d8da5/research/mixed-split-join-cover-tree-strict-balance",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2607.23926v2",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Anish Gupta, Question 17",
    "remainsOpen": "This edition leaves equality in the two short patterns and the unrestricted locus open.",
    "references": [
      {
        "label": "Anish Gupta, Balance Constants, Majority Cycles, and the Gold Partition Conjecture through Fourteen Elements (2026), Question 17 and Proposition 3",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Imed Zaguia, The 1/3–2/3 Conjecture for Ordered Sets whose Cover Graph is a Forest (2019), §2 and Theorem 6",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, A sharp 8/21 balance gap for series-parallel posets (2026), CP77, §§2–3",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      },
      {
        "label": "Tomás Correia research project (statement credit), fed-terminal and shared-endpoint theorem (2026), §§1–2",
        "url": "https://doi.org/10.5281/zenodo.24866951"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24867148/files/mixed-split-join-cover-tree-strict-balance-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For this mixed incidence δ>1/3 if k≥2, max(ℓ,r)≥3, or ℓ=r=1, and any remaining equality tree must satisfy the stated graft restrictions, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For this mixed incidence δ>1/3 if k≥2, max(ℓ,r)≥3, or ℓ=r=1, and any remaining equality tree must satisfy the stated graft restrictions, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For this mixed incidence δ>1/3 if k≥2, max(ℓ,r)≥3, or ℓ=r=1, and any remaining equality tree must satisfy the stated graft restrictions, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For this mixed incidence δ>1/3 if k≥2, max(ℓ,r)≥3, or ℓ=r=1, and any remaining equality tree must satisfy the stated graft restrictions, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The claim concerns finite cover trees with exactly the strict pairs (s,t),(s,v),(u,t), s∥u and t∥v. It proves strictness under the stated path-length disjunction and gives necessary graft conditions for equality in the two remaining patterns (1,1,2) and (1,2,2) up to duality. It leaves equality in those patterns and the unrestricted locus open."}}
  },
  {
    "slug": "order-10-mols-doubly-transitive-columns",
    "title": "The column maps of an orthogonal column-copy triple of order ten generate S10",
    "date": "2026-12-05",
    "published_at": "2026-12-05T17:03:13+00:00",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24868282",
    "summary": "If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10.",
    "short_description": "If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10.",
    "theorem": "Let $L$ be a Latin square of order ten and $P,Q$ permutations of its columns. Write $(LG)(r,c)=L(r,G(c))$. If $L,LP,LQ$ are pairwise orthogonal, then $\\langle P,Q\\rangle=S_{10}$ on the column positions. Independent symbol relabelings of the three squares are allowed.",
    "claim_note": "Computer-verified and independently machine-reviewed only. Human expert review and Lean verification remain outstanding. The order-three exclusion relies on the published census.",
    "aiUse": "OpenAI Codex derived the reductions, wrote the programs, ran the computations and drafted the proof. A separate GPT-6 Codex session independently reviewed the result and replayed the certificates. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3840de66fae42a12aeeab590706a64d7ef7fe700/research/order-10-mols-doubly-transitive-columns/v2",
    "source": "literature",
    "source_url": "https://doi.org/10.37236/9049",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Algebraic combinatorics",
    "keywords": "Latin squares, orthogonality, column permutations, symmetric group, exact cover",
    "sourceCredit": "Gerold Jäger, Klas Markström, Lars-Daniel Öhman and Denys Shcherbak, Question 14.",
    "remainsOpen": "Fixed column maps with independent symbol relabelings give isotopisms on every common row prefix. Question 14 allows general isotopisms. Existence with symmetric column action, general stepwise co-isotopy and unrestricted order-ten triple existence remain open in this work.",
    "references": [
      {
        "label": "Gerold Jäger, Klas Markström, Lars-Daniel Öhman and Denys Shcherbak, Enumeration of Sets of Mutually Orthogonal Latin Rectangles (2024), Question 14",
        "url": "https://doi.org/10.37236/9049"
      },
      {
        "label": "Brendan D. McKay, Alison Meynert and Wendy Myrvold, Small Latin squares, quasigroups, and loops (2007), §6",
        "url": "https://doi.org/10.1002/jcd.20105"
      },
      {
        "label": "Ian Murray Wanless, Answers to Questions by Dénes on Latin Power Sets (2001), Theorem 8",
        "url": "https://doi.org/10.1006/eujc.2001.0518"
      },
      {
        "label": "Anthony Donald Keedwell, Concerning the existence of triples of pairwise almost orthogonal 10×10 Latin squares (April 1980)",
        "url": "https://combinatorialpress.com/ars/vol9/"
      },
      {
        "label": "Tomás Correia research project with GPT-6 Codex, statement credit",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Sources and certificates",
        "url": "https://zenodo.org/records/24868282/files/order-10-mols-symmetric-column-group-sources.tar.gz?download=1"
      },
      {
        "label": "First edition",
        "url": "https://doi.org/10.5281/zenodo.24867068"
      }
    ],
    "certificateSha256": "93c73e2b4a9f21abe899fa5a7efd7b8f0dbea3ef981f6f1ef5c6d63fb26fb6f1",
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10, a restriction of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10, a restriction of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "version_of": "10.5281/zenodo.24867068", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10, a restriction of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. If an order-ten Latin square and two independently symbol-relabelled column copies are pairwise orthogonal, their column maps generate S10, a restriction of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "version_of": "10.5281/zenodo.24867068", "claim_note": "The theorem uses fixed column maps and independent symbol relabelings and gives a necessary group condition, while Question 14 allows general isotopisms on every common row prefix and asks for existence."}, "precedence": "first_known"}
  },
  {
    "slug": "rank-five-rota-eight-parallel-classes",
    "title": "Five transversal bases in rank five with at most eight nonloop parallel classes, via universal fifth-row completion",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:52:52Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866984",
    "summary": "Five disjoint bases in rank five with at most eight nonloop parallel classes can be partitioned into five transversal bases.",
    "short_description": "Five disjoint bases in rank five with at most eight nonloop parallel classes can be partitioned into five transversal bases.",
    "theorem": "**Theorem.** Let $M$ be a rank-five matroid with at most eight nonloop parallel classes. For any five pairwise disjoint bases $B_1,\\ldots,B_5$ of $M$, their union partitions into five bases each meeting every $B_i$ once. More strongly, in the simple matroid $N$ obtained by simplifying $M$, any four bases (with occurrences labelled by row) can be arranged into five independent transversal quadruples so that the **same arrangement** extends against every fifth basis of $N$. Only the fifth row is unknown at the time of this arrangement. No field or representability is assumed.\n",
    "claim_note": "Machine-reviewed only. Two independent exact computations checked the finite certificate. Human expert review, Lean formalization and formal verification of the checkers remain outstanding.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high, as recorded by the campaign) developed the proof and code and ran the initial checks. Separate OpenAI Codex sessions independently reviewed the result and prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/1bb5568044e83aa7a955e301e47faaa92ca64bef/research/rank-five-rota-eight-parallel-classes",
    "source": "literature",
    "source_url": "https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1",
    "result_type": "construction",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Matroid theory",
    "keywords": "Rota’s basis conjecture, matroid bases, parallel classes, exact computation",
    "sourceCredit": "Gian-Carlo Rota (1989), stated by Geelen and Humphries (2006), Conjecture 1.2",
    "remainsOpen": "The offline result uses the class bound on the five-row union. The stronger result permits repeated labelled bases and places the first four rows jointly before the fifth basis is revealed. It works in the specified simple host, including points outside the four rows, without a representability hypothesis. The general conjecture and the all-rank fixed-excess question remain open. Tomás Correia’s separate graphic and binary editions were registered on 5 December 2026 at 12:35:52 and 15:08:02 UTC, respectively (DOIs 10.5281/zenodo.24862039 and 10.5281/zenodo.24865975). The online binary theorem covers the binary portion of the present result.",
    "certificateSha256": "c3f6bcc6d5f5304a2b7bcd35a608460089c655948333e3b8ff3a622a33247094",
    "references": [
      {
        "label": "Gian-Carlo Rota (1989), stated by Geelen and Humphries (2006), Conjecture 1.2",
        "url": "https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1"
      },
      {
        "label": "Sean McGuinness, Rota’s Basis Conjecture for Matroids with Density Close to One (2024), §1",
        "url": "https://arxiv.org/pdf/2107.07024v3#page=3"
      },
      {
        "label": "Kirchweger, Scheucher and Szeider, A SAT Attack on Rota’s Basis Conjecture (2022), §5.1",
        "url": "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SAT.2022.4"
      },
      {
        "label": "Mayhew and Royle, Matroids with Nine Elements (2008), §3 and Table 2",
        "url": "https://arxiv.org/abs/math/0702316v1"
      }
    ],
    "files": [
      {
        "label": "Certificate and replay sources",
        "url": "https://zenodo.org/records/24866984/files/rank-five-rota-eight-parallel-classes-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Five disjoint bases of a rank-five matroid with at most eight nonloop parallel classes partition into five transversal bases, and four labelled bases in its fixed simplification can be jointly arranged to accept every fifth basis of that host, strengthening this restriction of Geelen–Humphries Conjecture 1.2 (https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1) and McGuinness §1 (https://arxiv.org/pdf/2107.07024v3#page=3).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Five disjoint bases of a rank-five matroid with at most eight nonloop parallel classes partition into five transversal bases, and four labelled bases in its fixed simplification can be jointly arranged to accept every fifth basis of that host, strengthening this restriction of Geelen–Humphries Conjecture 1.2 (https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1) and McGuinness §1 (https://arxiv.org/pdf/2107.07024v3#page=3).", "status_before": "conjecture", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Five disjoint bases of a rank-five matroid with at most eight nonloop parallel classes partition into five transversal bases, and four labelled bases in its fixed simplification can be jointly arranged to accept every fifth basis of that host, strengthening this restriction of Geelen–Humphries Conjecture 1.2 (https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1) and McGuinness §1 (https://arxiv.org/pdf/2107.07024v3#page=3).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Five disjoint bases of a rank-five matroid with at most eight nonloop parallel classes partition into five transversal bases, and four labelled bases in its fixed simplification can be jointly arranged to accept every fifth basis of that host, strengthening this restriction of Geelen–Humphries Conjecture 1.2 (https://www.math.uwaterloo.ca/~jfgeelen/Publications/RBC.pdf#page=1) and McGuinness §1 (https://arxiv.org/pdf/2107.07024v3#page=3).", "status_before": "conjecture", "scope": "special_case", "claim_note": "The theorem is limited to rank five and at most eight nonloop parallel classes, with the bound on the five-row union sufficient offline; for the stronger assertion the four rows are arranged jointly and the fifth must be a basis of the same specified simple host."}, "precedence": "first_known"}
  },
  {
    "slug": "split-join-cover-tree-strict-balance",
    "title": "Balance above 1/3 for cover trees with at least two fed terminal joins or at least two strict split–join pairs all sharing one split, and their duals",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:51:26Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866951",
    "summary": "Two fed terminal joins or at least two strict split–join pairs all at one split force balance above 1/3 in cover trees, as do the dual conditions.",
    "short_description": "Two fed terminal joins or at least two strict split–join pairs all at one split force balance above 1/3 in cover trees, as do the dual conditions.",
    "theorem": "Direct covers upward. A **split** has at least two upper covers; a **join** has at least two lower covers. Let $R(P)$ be the set of ordered pairs $(s,t)$ of a split and a join with $s<t$ strictly. A **terminal join** is a join with no strictly higher join. Say it is **fed from a minimum** if there is a directed cover path from a minimal vertex to the join such that every vertex of the path except the join has exactly one upper cover in the whole poset. Write $p(x,y)$ for the probability that $x$ precedes $y$ in a uniform random linear extension and $\\delta(P)=\\max_{x\\ne y}\\min(p(x,y),p(y,x))$, with zero for an empty maximum.\n\n**Theorem.** For a finite cover tree $P$, $\\delta(P)>1/3$ in either of the following situations, or their order duals:\n\n1. There are at least two terminal joins fed from minima.\n2. $|R(P)|\\ge2$ and all members of $R(P)$ have the same split.\n\nIn particular, $\\delta(P)>1/3$ for every cover tree with exactly two strictly ordered split–join pairs. The shared-endpoint assertion allows arbitrarily many pairs, for example when one split has an outgoing arm to each of arbitrarily many joins. The theorem does not bound $\\delta$ quantitatively away from $1/3$, or cover general trees with several splits below joins.\n\n**Corollary.** Let $P$ be a finite non-chain cover forest and suppose every component either has at most two strict split–join pairs or satisfies one of the theorem's conditions (including its duals). Then $\\delta(P)\\ge1/3$, and equality holds exactly for\n$$T,\\qquad T\\oplus C_k,\\qquad C_k\\oplus T,\\qquad T\\oplus C_k\\oplus T\\quad(k\\ge1),$$\nwhere $T=C_2\\sqcup C_1$, $C_k$ is a $k$-element chain, $\\sqcup$ is disjoint union and $\\oplus$ is ordinal sum. Here and below $C_0$ denotes the empty chain. The corollary uses the preceding campaign proof for exactly one pair. The original source is Anish Gupta's Question 17 [G], which asks for the equality locus at all orders without a cover-graph restriction.",
    "claim_note": "Written proof independently reviewed by AI. Human expert and Lean verification are pending. Exact finite checks support the unbounded theorem and certify the inherited eleven-case residual.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) assisted source review, proof, code and exposition. OpenAI Codex performed the independent AI review and prepared this edition in separate sessions.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/28c5ca197ad26fad7104b7de8153c509bb1ec5e7/research/split-join-cover-tree-strict-balance",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2607.23926v2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Anish Gupta, Question 17",
    "remainsOpen": "Equality for unrestricted cover forests and general finite posets remains open here.",
    "references": [
      {
        "label": "Anish Gupta, Balance Constants, Majority Cycles, and the Gold Partition Conjecture through Fourteen Elements (2026), Question 17 and Proposition 3",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Imed Zaguia, The 1/3–2/3 Conjecture for Ordered Sets whose Cover Graph is a Forest (2019), §2 and Theorem 6",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, A sharp 8/21 balance gap for series-parallel posets (2026), CP77, §§2–3",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      },
      {
        "label": "Tomás Correia research project (statement credit), one-pair theorem (2026), Theorem and §1",
        "url": "https://doi.org/10.5281/zenodo.24866713"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24866951/files/split-join-cover-tree-strict-balance-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The stated cover trees have δ>1/3 and the indicated non-chain forests have equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The stated cover trees have δ>1/3 and the indicated non-chain forests have equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The stated cover trees have δ>1/3 and the indicated non-chain forests have equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The stated cover trees have δ>1/3 and the indicated non-chain forests have equality exactly at T, T⊕C_k, C_k⊕T and T⊕C_k⊕T for T=C₂⊔C₁ and k≥1, settling this restriction of Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The theorem restricts to cover trees with at least two fed terminal joins or at least two strict split–join pairs sharing one split, including the dual conditions and the exactly-two consequence. The forest corollary requires every component to meet one of these criteria or have at most two pairs."}}
  },
  {
    "slug": "order-10-mols-common-fixed-column",
    "title": "No pairwise orthogonal triple of order-ten column copies with a common fixed column",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:42:03+00:00",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866738",
    "summary": "An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal if both column maps fix a common column.",
    "short_description": "An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal if both column maps fix a common column.",
    "theorem": "Let $L$ be a Latin square of order ten and let $P,Q$ be permutations of its columns. For a column permutation $G$ write $(LG)(r,c)=L(r,G(c))$. If $P$ and $Q$ fix a common column, then $L,LP,LQ$ cannot be pairwise orthogonal, even after independent symbol relabelings of the three squares.\n\nEquivalently, in a pairwise orthogonal triple of this form, $P,Q,QP^{-1}$ each fix exactly one column and these three columns are distinct.",
    "claim_note": "Computer-verified and independently machine-reviewed only. Human expert review and Lean verification remain outstanding. The order-three branch uses the published McKay–Meynert–Myrvold census.",
    "aiUse": "GPT-6 Codex assisted the mathematics, code, computation and exposition. A separate GPT-6 Codex session independently reviewed the theorem and replayed the certificates. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c16bbc697b744f5f787c7a04d093bad180218767/research/order-10-mols-common-fixed-column",
    "source": "literature",
    "source_url": "https://doi.org/10.37236/9049",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "Latin squares, orthogonality, column permutations, permutation groups, exact cover",
    "sourceCredit": "Gerold Jäger, Klas Markström, Lars-Daniel Öhman and Denys Shcherbak, Question 14.",
    "remainsOpen": "A special case of Jäger, Markström, Öhman and Shcherbak’s Question 14. Fixed column maps and independent symbol bijections give isotopisms on every common row prefix. The distinct-fixed-column case, general stepwise co-isotopy and unrestricted existence remain open.",
    "references": [
      {
        "label": "Jäger, Markström, Öhman and Shcherbak, Enumeration of Sets of Mutually Orthogonal Latin Rectangles (2024), Question 14",
        "url": "https://doi.org/10.37236/9049"
      },
      {
        "label": "McKay, Meynert and Myrvold, Small Latin squares, quasigroups, and loops (2007), §4",
        "url": "https://doi.org/10.1002/jcd.20105"
      },
      {
        "label": "Wanless, Answers to Questions by Dénes on Latin Power Sets (2001), Theorem 8",
        "url": "https://doi.org/10.1006/eujc.2001.0518"
      },
      {
        "label": "Keedwell, Concerning the existence of triples of pairwise almost orthogonal 10×10 Latin squares (1980)",
        "url": "https://combinatorialpress.com/ars/vol9/"
      },
      {
        "label": "Tomás Correia research project with GPT-6 Codex, statement credit",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Sources and certificates",
        "url": "https://zenodo.org/records/24866738/files/order-10-mols-common-fixed-column-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "08adeb6d7aa07c107618b63d136f160e8bdb5f563c8d065c3d91624f5bcc5733",
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal when both column maps fix a common column, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal when both column maps fix a common column, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal when both column maps fix a common column, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. The formal statement is narrower than its source. An order-ten Latin square and two independently symbol-relabelled column copies cannot be pairwise orthogonal when both column maps fix a common column, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "claim_note": "The theorem requires fixed column maps preserving every row and a common column. Question 14 permits general isotopisms on each common row prefix."}, "precedence": "first_known"}
  },
  {
    "slug": "unique-split-join-cover-tree-balance",
    "title": "Balance above 1/3 in cover trees with exactly one strict split–join pair, and equality in cover forests with at most one per component",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:40:11Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866713",
    "summary": "Cover trees with exactly one strict split–join pair have balance above 1/3, and four forms attain 1/3 in forests with at most one pair per component.",
    "short_description": "Cover trees with exactly one strict split–join pair have balance above 1/3, and four forms attain 1/3 in forests with at most one pair per component.",
    "theorem": "Direct every cover of a finite poset $P$ upward. A **split** has at least two upper covers and a **join** has at least two lower covers. Count ordered pairs $(s,t)$ of a split and a join only when $s<t$ is strict. For distinct vertices, $p(x,y)$ is the probability that $x$ precedes $y$ in a uniform random linear extension. Write $\\delta(P)=\\max_{x\\ne y}\\min(p(x,y),p(y,x))$, with value zero if there are no pairs. Write $C_k$ for a $k$-element chain (allowing $k=0$), $T=C_2\\sqcup C_1$, $\\sqcup$ for disjoint union and $\\oplus$ for ordinal sum.\n\n**Theorem.** If the undirected cover graph of $P$ is a tree and there is exactly one strictly ordered split–join pair $(s,t)$, then some $p(x,y)$ belongs to $(1/3,2/3)$, so $\\delta(P)>1/3$. Neither $s$ nor $t$ need be extremal.\n\n**Corollary.** Among non-chains with forest cover graph in which each component has at most one strictly ordered split–join pair, equality $\\delta=1/3$ holds precisely for\n$$T,\\qquad T\\oplus C_k,\\qquad C_k\\oplus T,\\qquad T\\oplus C_k\\oplus T\\quad(k\\ge1)$$\nup to isomorphism. Every other non-chain in this class has $\\delta>1/3$.",
    "claim_note": "Written proof independently reviewed by AI. Human expert and Lean verification are pending. Exact counts and an independent recount verify the eleven finite cases in the all-orders argument.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol high) assisted the mathematical research, implementation, exposition and separate mathematical review on 5 December 2026. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/88ea2fdccb0ca16a8ba417235b26cf504f584bf5/research/unique-split-join-cover-tree-balance",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/2607.23926v2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Anish Gupta, Question 17",
    "remainsOpen": "The strict bound needs exactly one strictly ordered split–join pair in a cover tree but does not require extremal endpoints; the forest classification assumes at most one such pair per component and does not settle unrestricted forest or poset equality.",
    "references": [
      {
        "label": "Anish Gupta, Question 17 and Proposition 3 (30 July 2026)",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Imed Zaguia, Theorem 6 and §2 (2019)",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, CP77, series-parallel equality, §§2–3 (23 November 2026)",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      },
      {
        "label": "Nanjie Ma, CP80, modular N-closure, Theorem 1 (24 November 2026)",
        "url": "https://doi.org/10.5281/zenodo.24511532"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24866713/files/unique-split-join-cover-tree-balance-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every cover tree with exactly one split strictly below a join has δ>1/3, and the non-chain equality types in forests with at most one such pair per component are exactly T, T⊕C_k, C_k⊕T and T⊕C_k⊕T (T=C₂⊔C₁, k≥1), restricting Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every cover tree with exactly one split strictly below a join has δ>1/3, and the non-chain equality types in forests with at most one such pair per component are exactly T, T⊕C_k, C_k⊕T and T⊕C_k⊕T (T=C₂⊔C₁, k≥1), restricting Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Every cover tree with exactly one split strictly below a join has δ>1/3, and the non-chain equality types in forests with at most one such pair per component are exactly T, T⊕C_k, C_k⊕T and T⊕C_k⊕T (T=C₂⊔C₁, k≥1), restricting Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Every cover tree with exactly one split strictly below a join has δ>1/3, and the non-chain equality types in forests with at most one such pair per component are exactly T, T⊕C_k, C_k⊕T and T⊕C_k⊕T (T=C₂⊔C₁, k≥1), restricting Anish Gupta’s Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The strict bound needs exactly one strictly ordered split–join pair in a cover tree but does not require extremal endpoints; the forest classification assumes at most one such pair per component and does not settle unrestricted forest or poset equality."}}
  },
  {
    "slug": "bridgeless-connected-12-cycle-exterior",
    "title": "Connected 12-Cycle Exteriors in a Smallest Counterexample to Tutte’s Nowhere-Zero 5-Flow Conjecture Are Bridgeless",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:38:34Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866692",
    "summary": "In a smallest counterexample to Tutte’s nowhere-zero 5-flow conjecture, deleting the vertices of a 12-cycle leaves a bridgeless graph if it is connected.",
    "short_description": "In a smallest counterexample to Tutte’s nowhere-zero 5-flow conjecture, deleting the vertices of a 12-cycle leaves a bridgeless graph if it is connected.",
    "theorem": "If $G$ is a smallest counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, $C$ is a 12-cycle, and $G-V(C)$ is connected, then $G-V(C)$ is bridgeless.",
    "claim_note": "Machine-reviewed only. An independent AI review checked the written reduction and reproduced the exact finite step. Human expert verification and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition on 5 December 2026 UTC. A separate OpenAI Responses API session (GPT-6.2 Sol, high reasoning) reviewed the proof and implemented an independent check. Codex prepared and checked the publication. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/dae7a49e06b836b1058840bdb3b97b63de740762/research/bridgeless-connected-12-cycle-exterior",
    "source": "literature",
    "source_url": "https://doi.org/10.4153/CJM-1954-010-9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Tutte 5-flow conjecture, cycle reduction, cyclic edge-connectivity",
    "sourceCredit": "William Thomas Tutte, conjecture and source statement (1954). Tomás Correia, statement author for this result.",
    "remainsOpen": "This excludes bridges in connected 12-cycle exteriors at the known girth-12 threshold. Excluding 12-cycles with 2-vertex-connected exteriors, proving girth at least 13, and resolving the general conjecture remain open.",
    "references": [
      {
        "label": "William Thomas Tutte, A Contribution to the Theory of Chromatic Polynomials (1954), Conjecture II",
        "url": "https://doi.org/10.4153/CJM-1954-010-9"
      },
      {
        "label": "Martin Kochol, Reduction of the 5-Flow Conjecture to cyclically 6-edge-connected snarks (2004)",
        "url": "https://doi.org/10.1016/S0095-8956(03)00080-7"
      },
      {
        "label": "Radek Hušek, Peter Korcsok and Robert Šámal, On Girth of Minimal Counterexample to 5-Flow Conjecture (2016), Theorem 4",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168"
      },
      {
        "label": "Zhentao Li, Algebraic Methods for Reducibility in Nowhere-Zero Flows (2007), §2.2",
        "url": "https://www.collectionscanada.gc.ca/obj/thesescanada/vol2/002/MR35279.PDF#page=34"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "a1fac921b5cb53474ba4bac0204b70ee887ce8a96202ffb9fce86e414febfe75",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24866692/files/bridgeless-connected-12-cycle-exterior-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. For a smallest counterexample G to William Thomas Tutte’s 1954 nowhere-zero 5-flow conjecture, the connected vertex-deleted exterior G−V(C) of any 12-cycle C is bridgeless, excluding the bridged connected case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "tier_reason": "Special case under §2. For a smallest counterexample G to William Thomas Tutte’s 1954 nowhere-zero 5-flow conjecture, the connected vertex-deleted exterior G−V(C) of any 12-cycle C is bridgeless, excluding the bridged connected case at the girth-12 baseline of Hušek, Korcsok and Šámal (2016, Theorem 4, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "status_before": "conjecture", "scope": "special_case"}
  },
  {
    "slug": "generalized-conway-infinite-concordance-order",
    "title": "Infinite smooth concordance order for generalized Conway knots with r ≥ 3 and n ≠ 0 (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:36:04Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866357",
    "summary": "Every Figure 2 left generalized Conway knot with r ≥ 3 and nonzero twist has infinite order in smooth knot concordance.",
    "short_description": "Every Figure 2 left generalized Conway knot with r ≥ 3 and nonzero twist has infinite order in smooth knot concordance.",
    "theorem": "For every integer $r\\ge3$ and every integer $n\\ne0$, the generalized Conway knot $C_{r,n}$ in Figure 2 left of Golla and Pinzón-Caicedo has infinite order in smooth knot concordance. Every positive connected-sum multiple of each such knot is smoothly non-slice.\n\nFor every $r\\ge3$, the two maps $E:H^{2,-4}(Q_r)\\to H^{0,0}(Q_r)$ and $E^2:H^{3,-6}(Q_r)\\to H^{-1,2}(Q_r)$ on the first two upper columns of the $n=-1$ seed are surjective over $\\mathbb Q$. For $r\\ge21$, images of integral all-turnback cycles of deficit width at most three span both targets.",
    "claim_note": "Machine-reviewed only. Two independent AI reviews and exact certificate replays passed. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed and drafted the proof, wrote and ran the checkers, and assisted with publication. A separate Codex session and OpenAI GPT-6.2 Sol (high, Responses API) independently reviewed the mathematics and replayed the certificates. A further Codex session independently reconstructed the polynomial matrices.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/21e862cb9eba1def099fd1e6ad7f19268d30dc56/research/generalized-conway-infinite-concordance-order",
    "proofSource": "STAGE-14-UNIFORM.md",
    "source": "arxiv",
    "source_url": "https://arxiv.org/html/2609.22378v1#S1.SS1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth knot concordance, Khovanov homology",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo posed Conjecture 1.4 and gave the Figure 2 left diagram.",
    "remainsOpen": "The theorem and the external r = 2 case cover the nontrivial range of Conjecture 1.4 up to symmetry. The printed wording includes the unknot parameters r = −2, −1, 1. The correction-term expectation and linear-independence question remain open here.",
    "references": [
      {
        "label": "Golla and Pinzón-Caicedo (2026), Theorem 1.3, Conjecture 1.4 and Figure 2",
        "url": "https://arxiv.org/html/2609.22378v1#S1.SS1"
      },
      {
        "label": "Donatone, Kegel, Lewark and Truöl (2026), Remark 20",
        "url": "https://arxiv.org/html/2606.30422v2#Thmtheorem20"
      },
      {
        "label": "Sano (2026), Theorems 3 and 5.42",
        "url": "https://arxiv.org/html/2612.02249v1#S5.Thmthm42"
      },
      {
        "label": "Boehnke, Gillis, Liu and Xue (2020), §3, equation (9)",
        "url": "https://arxiv.org/html/2009.00522v1#S3"
      },
      {
        "label": "Correia (2026), v3.0, odd-prime criterion",
        "url": "https://doi.org/10.5281/zenodo.24861299"
      },
      {
        "label": "Correia (2026), v4.0, width-one reduction and finite branch",
        "url": "https://doi.org/10.5281/zenodo.24862888"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Certificates and code",
        "url": "https://zenodo.org/records/24866357/files/generalized-conway-infinite-concordance-order-certificates.tar.gz?download=1"
      },
      {
        "label": "Paper source",
        "url": "https://zenodo.org/records/24866357/files/generalized-conway-infinite-concordance-order-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "4bfc9d564701a6e300bf9cffb8e1c660b3cee2b92e3666e829668704d6a188f3",
    ...{"importance_tier": "A", "importance_reason": "This paper settles the remaining nontrivial range of Golla and Pinzón-Caicedo’s Conjecture 1.4 on infinite smooth concordance order, beyond their r = 2 theorem. Golla is a CNRS research scientist at Nantes Université.", "tier_reason": "This paper settles the remaining nontrivial range of Golla and Pinzón-Caicedo’s Conjecture 1.4 on infinite smooth concordance order, beyond their r = 2 theorem. Golla is a CNRS research scientist at Nantes Université.", "status_before": "conjecture", "scope": "full", "classification": {"importance_tier": "B", "importance_reason": "Full result under §2. Every Figure 2 left knot C_{r,n} with r≥3 and n≠0 has infinite smooth concordance order, completing the nontrivial range of Golla–Pinzón-Caicedo’s Conjecture 1.4 beyond their r=2 Theorem 1.3 (https://arxiv.org/html/2609.22378v1#S1.SS1; STAGE-14-UNIFORM.md, Theorem 1).", "tier_reason": "Full result under §2. Every Figure 2 left knot C_{r,n} with r≥3 and n≠0 has infinite smooth concordance order, completing the nontrivial range of Golla–Pinzón-Caicedo’s Conjecture 1.4 beyond their r=2 Theorem 1.3 (https://arxiv.org/html/2609.22378v1#S1.SS1; STAGE-14-UNIFORM.md, Theorem 1).", "status_before": "conjecture", "scope": "full", "claim_note": "The printed r,n≠0 conjecture includes unknot parameters r=−2,−1,1, which are not asserted; the exact theorem and the external r=2 result give the nontrivial domain up to symmetry (https://arxiv.org/html/2009.00522v1#S3, equation (9) and next sentence)."}, "precedence": "first_known"}
  },
  {
    "slug": "vol-det-20-crossings-nine-twist-regions",
    "proofSource": "proof.tex",
    "title": "A computer-assisted proof of the strict volume–determinant inequality for hyperbolic links with a reduced prime alternating diagram of at most ten twists and at least 140 crossings",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:27:28Z",
    "edition": "4.0",
    "doi": "10.5281/zenodo.24871989",
    "summary": "The strict volume–determinant inequality holds for hyperbolic links with a reduced prime alternating diagram of at most ten twists and at least 140 crossings.",
    "short_description": "The strict volume–determinant inequality holds for hyperbolic links with a reduced prime alternating diagram of at most ten twists and at least 140 crossings.",
    "theorem": "**Theorem 1 (ten twists, improved crossing bound).** Let $L\\subset S^3$ be a hyperbolic link admitting a reduced, prime, twist-reduced alternating diagram with exactly ten twist regions and at least 140 crossings. Then\n\n$$\\operatorname{vol}(S^3\\setminus L)<2\\pi\\log\\det(L).$$\n\n**Corollary 2 (without twist-reducedness).** The same strict inequality holds if $L$ admits a reduced prime alternating diagram with **at most ten** twist regions and **at least 140** crossings. Both conditions are on the same witnessing diagram. There is no component-count restriction in either statement.\n\n**Theorem 3 (third edition).** If a hyperbolic link $L\\subset S^3$ admits a reduced prime alternating diagram with at most nine twist regions, then the strict inequality holds, without restriction on crossings, components, or twist-reducedness.\n\n**Corollary 4 (second edition).** The strict inequality holds for a hyperbolic knot admitting a reduced prime twist-reduced alternating diagram of exactly nine twist regions, with no crossing restriction.\n\n**Corollary 5 (first edition).** The strict inequality holds for a hyperbolic knot admitting a reduced prime alternating diagram of exactly 20 crossings and nine diagrammatic twist regions, without assuming twist-reducedness.",
    "claim_note": "Machine-reviewed only. Two complete exact ten-twist sweeps were independently replayed and the written reduction was independently AI-reviewed. The executable checks rely on the written reductions and imported geometry. Human expert review and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) developed the proof, code and exact computations and performed the separate red-team review on 5 December 2026. OpenAI Codex prepared the publication and checked the archived evidence.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/85ce7cc6763cb815f2418a296dfaefbac298a3c8/research/vol-det-at-most-ten-twists-140-crossings",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/1411.7915v4",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "Vol-Det conjecture, hyperbolic links, alternating diagrams, twist regions, exact computation",
    "sourceCredit": "Abhijit Champanerkar, Ilya Kofman and Jessica S. Purcell, Conjecture 1.10 (arXiv:1411.7915v4)",
    "remainsOpen": "The theorem applies to reduced prime twist-reduced alternating diagrams with exactly ten twist regions and at least 140 crossings. Its corollary needs only a reduced prime alternating witness with at most ten twists and at least 140 crossings. Neither statement limits the number of components. The at-most-nine theorem and both earlier knot results are retained. The whole ten-twist family below 140 crossings and the unrestricted conjecture remain open.",
    "references": [
      {
        "label": "Abhijit Champanerkar, Ilya Kofman, Jessica S. Purcell, Geometrically and diagrammatically maximal knots (2016)",
        "url": "https://arxiv.org/abs/1411.7915v4"
      },
      {
        "label": "Colin Adams, Bipyramids and bounds on volumes of hyperbolic links (2017)",
        "url": "https://arxiv.org/abs/1511.02372v1"
      },
      {
        "label": "Stephan D. Burton, The determinant and volume of 2-bridge links and alternating 3-braids (2018)",
        "url": "https://arxiv.org/abs/1704.02344v1"
      },
      {
        "label": "Andrei Egorov, Andrei Vesnin, The Vol-Det Conjecture for highly twisted alternating links (2024)",
        "url": "https://arxiv.org/abs/2411.11711v2"
      },
      {
        "label": "Tyler B. Hughes, The Volume–Determinant Inequality for Alternating Hyperbolic Knots with Seven and Eight Twist Regions (2026)",
        "url": "https://mathdiscoveries.org/results/knot-volume-determinant"
      },
      {
        "label": "Tetsuya Ito, Special alternating knots with sufficiently many twist regions have no chirally cosmetic surgeries (2023)",
        "url": "https://arxiv.org/abs/2301.09855v1"
      },
      {
        "label": "Marc Lackenby, The Volume of Hyperbolic Alternating Link Complements (2004)",
        "url": "https://doi.org/10.1112/S0024611503014291"
      },
      {
        "label": "Werner Alois Stanggassinger, Vol-Det, Fox, Hoste and a conjecture of Hirasawa–Murasugi for all prime alternating knots with at most 19 crossings (2026)",
        "url": "https://doi.org/10.5281/zenodo.24281393"
      },
      {
        "label": "Alexander Stoimenow, Graphs, determinants of knots and hyperbolic volume (2007)",
        "url": "https://doi.org/10.2140/pjm.2007.232.423"
      },
      {
        "label": "W. T. Tutte, A Census of Planar Maps (1963)",
        "url": "https://doi.org/10.4153/CJM-1963-029-x"
      },
      {
        "label": "Tomás Correia, The Vol–Det inequality for hyperbolic knots with a reduced prime alternating diagram of 20 crossings and nine twist regions (2026)",
        "url": "https://doi.org/10.5281/zenodo.24866511"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of the volume–determinant inequality for hyperbolic knots admitting a reduced prime twist-reduced alternating diagram with exactly nine twist regions (2026)",
        "url": "https://doi.org/10.5281/zenodo.24867986"
      },
      {
        "label": "Kunio Murasugi, Jones polynomials and classical conjectures in knot theory (1987)",
        "url": "https://doi.org/10.1016/0040-9383(87)90058-9"
      },
      {
        "label": "Simone Flaccovio, The volume–determinant inequality for alternating ARA braid closures (2026)",
        "url": "https://doi.org/10.5281/zenodo.23716877"
      },
      {
        "label": "Simone Flaccovio, The volume-determinant inequality for Turk's head links (2026)",
        "url": "https://doi.org/10.5281/zenodo.23867651"
      },
      {
        "label": "Abhijit Champanerkar, Ilya Kofman, Matilde Lalín, Mahler measure and the Vol-Det conjecture (2018)",
        "url": "https://doi.org/10.1112/jlms.12200"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of the volume–determinant inequality for hyperbolic links admitting a reduced prime alternating diagram with at most nine twist regions (2026)",
        "url": "https://doi.org/10.5281/zenodo.24869528"
      }
    ],
    "files": [
      {
        "label": "Source and certificates",
        "url": "https://zenodo.org/records/24871989/files/vol-det-at-most-ten-twists-140-crossings-certificates.tar.gz?download=1"
      },
      {
        "label": "Third edition",
        "url": "https://doi.org/10.5281/zenodo.24869528"
      },
      {
        "label": "Second edition",
        "url": "https://doi.org/10.5281/zenodo.24867986"
      },
      {
        "label": "First edition",
        "url": "https://doi.org/10.5281/zenodo.24866511"
      }
    ],
    "certificateSha256": "2faf32ede3c8cefd01eafc1eaf71331dcdf45799428849d5877251d62954f5b8",
    ...{"importance_tier": "B", "importance_reason": "The proof establishes the strict volume–determinant inequality for the ten-twist range from 140 crossings onwards and the inherited nine-twist family, directly advancing Champanerkar–Kofman–Purcell Conjecture 1.10.", "tier_reason": "The proof establishes the strict volume–determinant inequality for the ten-twist range from 140 crossings onwards and the inherited nine-twist family, directly advancing Champanerkar–Kofman–Purcell Conjecture 1.10.", "status_before": "conjecture", "scope": "partial", "version_of": "10.5281/zenodo.24869528", "classification": {"importance_tier": "B", "importance_reason": "Partial result of a Tier A problem under §2. Champanerkar–Kofman–Purcell Conjecture 1.10 (arXiv:1411.7915v4) asks for the strict volume–determinant inequality for all alternating hyperbolic links with no crossing or twist bound. For the strict CKP volume–determinant inequality the sufficient crossing cutoff falls from 156119 (Egorov–Vesnin, Theorem 1, (10), arXiv:2411.11711v2) to 140 for reduced prime twist-reduced alternating ten-twist hyperbolic-link diagrams, and 140 suffices for a reduced prime alternating witness with at most ten twists.", "tier_reason": "Partial result of a Tier A problem under §2. Champanerkar–Kofman–Purcell Conjecture 1.10 (arXiv:1411.7915v4) asks for the strict volume–determinant inequality for all alternating hyperbolic links with no crossing or twist bound. For the strict CKP volume–determinant inequality the sufficient crossing cutoff falls from 156119 (Egorov–Vesnin, Theorem 1, (10), arXiv:2411.11711v2) to 140 for reduced prime twist-reduced alternating ten-twist hyperbolic-link diagrams, and 140 suffices for a reduced prime alternating witness with at most ten twists.", "status_before": "conjecture", "scope": "partial", "version_of": "10.5281/zenodo.24869528"}, "precedence": "no earlier external proof of an entire exact claim located"}
  },
  {
    "slug": "order-10-mols-primitive-nonsolvable-columns",
    "title": "Order-ten orthogonal triples formed by column permutations fixing a common column require a primitive nonsolvable action on the other nine columns",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:28:21+00:00",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866405",
    "summary": "An order-ten orthogonal triple of column copies with a common fixed column requires the maps to act primitively and nonsolvably on the other nine.",
    "short_description": "An order-ten orthogonal triple of column copies with a common fixed column requires the maps to act primitively and nonsolvably on the other nine.",
    "theorem": "Let $L$ be a Latin square of order ten, and let $P,Q$ be column permutations fixing a common column $c_0$. Write $(LD)(r,c)=L(r,D(c))$ for a column permutation $D$. If $L,LP,LQ$ are pairwise orthogonal, then $\\langle P,Q\\rangle$ acts primitively and nonsolvably on the nine columns other than $c_0$. The assertion allows independent relabeling of symbols in the three squares.",
    "claim_note": "Machine-reviewed only. A separate GPT-6 Codex session independently enumerated all 66 marked classes, replayed all 23 Stage 6 trees (1,501,977 nodes), the eleven inherited intransitive trees (4,978,597 nodes) and the inherited commuting case (21,459,456 nodes). Its direct-overlay search also excluded all 23 Stage 6 cases after rebasing the squares and relabeling the columns. The checker used GCC 15.2.0 and the inventory used CPython 3.14.4. The order-three branch relies on the published census of McKay, Meynert and Myrvold, whose scope and applicability were reviewed. Human expert review and Lean verification remain outstanding.",
    "aiUse": "GPT-6 Codex assisted the mathematics, code and exposition. Separate GPT-6 Codex sessions performed the independent machine review and checked external precedence for this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/f3a11b11d5f621023e2e8a8833a9268e5a533e1d/research/order-10-mols-primitive-nonsolvable-columns",
    "source": "literature",
    "source_url": "https://doi.org/10.37236/9049",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "Latin squares, orthogonality, column permutations, primitive permutation groups, exact cover",
    "sourceCredit": "Gerold Jäger, Klas Markström, Lars-Daniel Öhman and Denys Shcherbak, Question 14.",
    "remainsOpen": "A special case of Jäger, Markström, Öhman and Shcherbak’s Question 14. Fixed column maps and symbol bijections give isotopisms on every common row prefix. This theorem leaves the primitive nonsolvable common-fixed-column case and the distinct equality column case outside its scope. The general stepwise co-isotopic and unrestricted existence questions remain open in the cited literature.",
    "references": [
      {
        "label": "Jäger, Markström, Öhman and Shcherbak, Question 14 (2024)",
        "url": "https://doi.org/10.37236/9049"
      },
      {
        "label": "McKay, Meynert and Myrvold, §4 (2007)",
        "url": "https://doi.org/10.1002/jcd.20105"
      },
      {
        "label": "Wanless, §6, Theorem 8 (2001)",
        "url": "https://doi.org/10.1006/eujc.2001.0518"
      },
      {
        "label": "Correia, intransitive column actions (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24866138"
      },
      {
        "label": "Tomás Correia research project with GPT-6 Codex, statement credit",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Sources and certificates",
        "url": "https://zenodo.org/records/24866405/files/order-10-mols-primitive-nonsolvable-columns-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "345e056b9476a12269d260bd8bd9c8cfb9b393fced46ba3428d329f2e1286234",
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. An orthogonal triple of order ten formed from one Latin square and two independently symbol-relabelled column copies with a common fixed column requires the two column maps to generate a primitive nonsolvable action on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. An orthogonal triple of order ten formed from one Latin square and two independently symbol-relabelled column copies with a common fixed column requires the two column maps to generate a primitive nonsolvable action on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. An orthogonal triple of order ten formed from one Latin square and two independently symbol-relabelled column copies with a common fixed column requires the two column maps to generate a primitive nonsolvable action on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. An orthogonal triple of order ten formed from one Latin square and two independently symbol-relabelled column copies with a common fixed column requires the two column maps to generate a primitive nonsolvable action on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case"}, "precedence": "first_known"}
  },
  {
    "slug": "boolean-12-cube-diameter-four",
    "title": "Every subset of the Boolean 12-cube of Hamming diameter exactly 4 partitions into at most 12 parts of Hamming diameter at most 3",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:27:23Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866425",
    "summary": "Any subset of the Boolean 12-cube with Hamming diameter 4 splits into at most 12 parts, each of Hamming diameter at most 3.",
    "short_description": "Any subset of the Boolean 12-cube with Hamming diameter 4 splits into at most 12 parts, each of Hamming diameter at most 3.",
    "theorem": "Every subset of the Boolean 12-cube of Hamming diameter exactly 4 is a disjoint union of at most 12 subsets of Hamming diameter at most 3.",
    "claim_note": "Machine-reviewed only. Two independent checkers verified the explicit colorings and their domains. The review replayed the coverage certificates and checked the written reduction. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol high) assisted the mathematical reduction, code, certificate checks and exposition, and a separate session of the same model independently reviewed them on 5 December 2026. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a59c01c8bba707fea45cb043bde3460b631c3aca/research/boolean-12-cube-diameter-four",
    "source": "literature",
    "source_url": "https://doi.org/10.1007/3-540-45506-x_12",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Discrete geometry",
    "keywords": "Borsuk problem, Boolean cube, Hamming distance, certified graph coloring",
    "sourceCredit": "Günter M. Ziegler, low-dimensional 0/1-Borsuk question (2001), from Karol Borsuk’s original partition problem (1933). Tomás Correia, statement for this special case.",
    "remainsOpen": "This is one diameter class of the question of whether every positive-diameter subset of the Boolean 12-cube admits at most 13 parts of smaller diameter. This edition leaves the diameter-six and diameter-eight classes and the optimal diameter-four bound open.",
    "references": [
      {
        "label": "Günter M. Ziegler, Coloring Hamming Graphs, Optimal Binary Codes, and the 0/1-Borsuk Problem in Low Dimensions (2001)",
        "url": "https://doi.org/10.1007/3-540-45506-x_12"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, The Borsuk Problem for Subsets of the Vertices of the Boolean Cube in Dimensions 10 and 11 (25 November 2026), Theorem 1 and Propositions 8–10",
        "url": "https://arxiv.org/abs/2504.01233v2"
      },
      {
        "label": "Igor Batmanov and Vsevolod Voronov, BorsukResearch, dimension-12 diameter-four experiment (24 April 2026)",
        "url": "https://github.com/igorbat/BorsukResearch/blob/c65aca081457d449c530371581b3d3c23aca1748/cpp_bool_cube_n10_n11_n12/experiments/v2_n12k4.cpp#L7-L44"
      },
      {
        "label": "Jonathan P. McCammond and Günter M. Ziegler, The 0/1-Borsuk Conjecture Is Generically True for Each Fixed Diameter (6 April 2000), Corollary 5.3 and §7",
        "url": "https://web.math.ucsb.edu/~mccammon/papers/borsuk.pdf"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "3d6cded412cd5eeeb66e6b36ea773e5522ed65f85346747239c4f459909ff645",
    "files": [
      {
        "label": "Certificates and replay source",
        "url": "https://zenodo.org/records/24866425/files/boolean-12-cube-diameter-four-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Hamming diameter exactly 4 in the Boolean 12-cube admits at most 12 parts of diameter at most 3, a special case of Ziegler's low-dimensional 0/1-Borsuk question (doi:10.1007/3-540-45506-x_12) beyond Batmanov–Voronov Theorem 1 (arXiv:2504.01233v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Hamming diameter exactly 4 in the Boolean 12-cube admits at most 12 parts of diameter at most 3, a special case of Ziegler's low-dimensional 0/1-Borsuk question (doi:10.1007/3-540-45506-x_12) beyond Batmanov–Voronov Theorem 1 (arXiv:2504.01233v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Hamming diameter exactly 4 in the Boolean 12-cube admits at most 12 parts of diameter at most 3, a special case of Ziegler's low-dimensional 0/1-Borsuk question (doi:10.1007/3-540-45506-x_12) beyond Batmanov–Voronov Theorem 1 (arXiv:2504.01233v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Hamming diameter exactly 4 in the Boolean 12-cube admits at most 12 parts of diameter at most 3, a special case of Ziegler's low-dimensional 0/1-Borsuk question (doi:10.1007/3-540-45506-x_12) beyond Batmanov–Voronov Theorem 1 (arXiv:2504.01233v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The reviewed written statement fixes Hamming diameter to 4 and proves at most 12 parts there, not at most 13 for all positive diameters; no optimality or Lean formalization is claimed."}}
  },
  {
    "slug": "moore-57-order-275-pointwise-exclusion",
    "title": "No Faithful SmallGroup(275,3) Action on an srg(3250,57,0,1) Fixes the C11-Fixed Pentagon Pointwise",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:26:52Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866417",
    "summary": "A faithful SmallGroup(275,3) action on an srg(3250,57,0,1) must rotate the pentagon fixed by its order-11 subgroup, with cyclic kernel of order 55.",
    "short_description": "A faithful SmallGroup(275,3) action on an srg(3250,57,0,1) must rotate the pentagon fixed by its order-11 subgroup, with cyclic kernel of order 55.",
    "theorem": "Let $\\Gamma$ be a simple undirected strongly regular graph with parameters $(3250,57,0,1)$, and let $G=Z\\times(K\\rtimes\\langle t\\rangle)\\cong\\operatorname{SmallGroup}(275,3)$, with $Z=C_5$, $K=C_{11}$ and $t$ of order five acting nontrivially on $K$. There is no faithful action of $G$ on $\\Gamma$ that fixes the $K$-fixed pentagon pointwise. Thus a faithful action of this type would act on that pentagon by rotations with kernel $H=ZK$.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the proof, code and exposition on 5 December 2026 UTC. A separate OpenAI Responses API session (gpt-6.2-sol high) reviewed the argument and implemented an independent checker. OpenAI Codex prepared and verified this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/25dbd70baaa770aa5100569e80ecb877e0fcf5a6/research/moore-57-order-275-pointwise-exclusion",
    "source": "literature",
    "source_url": "https://yawara.github.io/moore57/orders/275.html",
    "result_type": "bound",
    "assurance": "lean_partial",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "degree-57 Moore graph, graph automorphisms, strongly regular graphs, equitable partitions",
    "sourceCredit": "Yawara Ishida, order-275 tracker and problem context. Tomás Correia, statement author for this result.",
    "remainsOpen": "The rotating action and the existence of the degree-57 Moore graph remain open. The proof combines a written graph reduction with exact finite enumeration.",
    "references": [
      {
        "label": "Yawara Ishida, Moore (57, 2) tracker, order 275 (2026)",
        "url": "https://yawara.github.io/moore57/orders/275.html"
      },
      {
        "label": "Yawara Ishida, No involutions in the missing Moore graph, arXiv:2606.29183v2 (8 July 2026), Lemma 2.2",
        "url": "https://arxiv.org/abs/2606.29183v2"
      },
      {
        "label": "Martin Mačaj and Jozef Širáň, Search for properties of the missing Moore graph (2010), Lemma 5, Proposition 8 and §10",
        "url": "https://doi.org/10.1016/j.laa.2009.07.018"
      },
      {
        "label": "Cristina Dalfó, A survey on the missing Moore graph (2019), Proposition 5.3",
        "url": "https://doi.org/10.1016/j.laa.2018.12.035"
      }
    ],
    "proofSource": "code/Stage9FixedCopies.lean",
    "certificateSha256": "79c7f762a22cf79b3cf347a21695ecac3144d41e88d17cf983d6dd3215b3949d",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24866417/files/moore-57-order-275-pointwise-exclusion-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. The theorem excludes every faithful SmallGroup(275,3) action on an srg(3250,57,0,1) fixing the C11-fixed pentagon pointwise, so any such action must rotate it with kernel ZK=C55, while Ishida's order-275 tracker lists the full action problem open (https://yawara.github.io/moore57/orders/275.html).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. The theorem excludes every faithful SmallGroup(275,3) action on an srg(3250,57,0,1) fixing the C11-fixed pentagon pointwise, so any such action must rotate it with kernel ZK=C55, while Ishida's order-275 tracker lists the full action problem open (https://yawara.github.io/moore57/orders/275.html).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The written theorem excludes only the pointwise branch of the tracker problem; the rotating branch remains open here, and Lean checks only conditional local deductions."}
  },
  {
    "slug": "zaremba-seven-exponent-45",
    "title": "Computer-verified continued fractions for 7^(c·2^j), c = 43 or 45, j ≥ 0, with digits at most five and endpoints from two to four",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:57:27Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24867026",
    "summary": "For every j ≥ 0, fractions with reduced denominators 7^(43·2^j) and 7^(45·2^j) have continued-fraction digits at most five, with both ends from two to four.",
    "short_description": "For every j ≥ 0, fractions with reduced denominators 7^(43·2^j) and 7^(45·2^j) have continued-fraction digits at most five, with both ends from two to four.",
    "theorem": "For each c in {43,45} and every integer j ≥ 0, there is a reduced fraction in (0,1) with denominator 7^(c·2^j) whose canonical simple continued fraction has at least two digits, all in {1,2,3,4,5}, with first and last in {2,3,4}.",
    "claim_note": "Machine-reviewed only. Lean verifies the two full existence theorems and independent AI review checked statement fidelity. Human expert verification is pending.",
    "aiUse": "OpenAI gpt-6.2-sol high in separate Responses API sessions assisted search, formalization, arithmetic checks, exposition and independent review. OpenAI Codex prepared and verified this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/4b94306b0b210dacac612d731d52b5fb6762a8e8/research/zaremba-seven-exponent-45/v2",
    "proofSource": "lean/SevenRays.lean",
    "source": "literature",
    "source_url": "https://mathdiscoveries.org/results/zaremba-powers-of-7",
    "result_type": "construction",
    "assurance": "lean_full",
    "subject_area": "11 Number theory",
    "subject": "Diophantine",
    "keywords": "Zaremba conjecture, continued fractions, partial quotients, powers of seven, folding",
    "sourceCredit": "Tyler B. Hughes, Math Discoveries Edition 3 (29 November 2026), Conjecture 5(1) and the exponent-45 item of 5(2)",
    "remainsOpen": "This answers the S1 question at exponent 43 and the bound-five question at exponent 45 in Hughes’s Conjecture 5. Hughes already had ordinary bound-five coverage at 43 and 86. This edition retains the exponent-45 theorem from version 1. Exponent 47, bound five for all powers of seven, the separate smaller-bound tasks and optimality remain outside its scope.",
    "certificateSha256": "f012d45214b70a038cf8ce75a7025a8a92e31cd544d755393ff7e21bc214289c",
    "references": [
      {
        "label": "Tyler B. Hughes, Math Discoveries Edition 3 (29 November 2026), Conjecture 5(1) and the exponent-45 item of 5(2)",
        "url": "https://mathdiscoveries.org/static/papers/zaremba-powers-of-7/2026-11-29-v3/zaremba-powers-of-7-2026-11-29-v3-paper.pdf"
      },
      {
        "label": "Tomás Correia, exponent-45 edition, version 1.0 (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24866259"
      },
      {
        "label": "Stanisław K. Zaremba, La méthode des « bons treillis » pour le calcul des intégrales multiples (1972)",
        "url": "https://doi.org/10.1016/B978-0-12-775950-0.50009-1"
      },
      {
        "label": "Michel Mendès France, Sur les fractions continues limitées (1973)",
        "url": "https://doi.org/10.4064/aa-23-2-207-215"
      },
      {
        "label": "Harald Niederreiter, Dyadic fractions with small partial quotients (1986)",
        "url": "https://doi.org/10.1007/BF01559394"
      },
      {
        "label": "Takao Komatsu, On a Zaremba’s conjecture for powers (2005)",
        "url": "https://doi.org/10.5644/SJM.01.1.02"
      },
      {
        "label": "ShinnYih Huang, An improvement to Zaremba’s conjecture (2015)",
        "url": "https://doi.org/10.1007/s00039-015-0327-6"
      },
      {
        "label": "Elias Dubno, Zaremba’s conjecture for geometric sequences (2024)",
        "url": "https://doi.org/10.1080/00029890.2024.2323902"
      },
      {
        "label": "Nikita Shulga, Radical bound for Zaremba’s conjecture (2024)",
        "url": "https://doi.org/10.1112/blms.13087"
      }
    ],
    "files": [
      {
        "label": "Lean, seed certificates and replay",
        "url": "https://zenodo.org/records/24867026/files/zaremba-seven-exponent-45-v2-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24867026/files/zaremba-seven-exponent-45-v2-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "The proof improves Shulga’s published bound of 6 to 5 on the infinite denominator family 7^(45·2^j), genuine progress on Zaremba’s named conjecture.", "tier_reason": "The proof improves Shulga’s published bound of 6 to 5 on the infinite denominator family 7^(45·2^j), genuine progress on Zaremba’s named conjecture.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24866259"}
  },
  {
    "slug": "connected-12-cycle-exterior",
    "title": "Every 12-Cycle in a Smallest Counterexample to Tutte’s Nowhere-Zero 5-Flow Conjecture Has Connected Vertex-Deleted Exterior",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:15:28Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866165",
    "summary": "Deleting the vertices of any 12-cycle leaves a connected graph in a smallest counterexample to Tutte’s nowhere-zero 5-flow conjecture.",
    "short_description": "Deleting the vertices of any 12-cycle leaves a connected graph in a smallest counterexample to Tutte’s nowhere-zero 5-flow conjecture.",
    "theorem": "If $G$ is a smallest counterexample to William Thomas Tutte’s nowhere-zero 5-flow conjecture, then $G-V(C)$ is connected for every cycle $C$ of length 12 in $G$.",
    "claim_note": "Machine-reviewed only. An independent AI review checked the written reduction and reproduced the exact finite step. Human expert verification and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition on 5 December 2026 UTC. A separate Codex session independently reviewed the proof and implemented an independent check. Codex prepared and checked the publication. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/8b512d45efadbe115c15c011fe0f550ea855dfbd/research/connected-12-cycle-exterior",
    "source": "literature",
    "source_url": "https://doi.org/10.4153/CJM-1954-010-9",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Tutte 5-flow conjecture, cycle reduction, cyclic edge-connectivity",
    "sourceCredit": "William Thomas Tutte, conjecture and source statement (1954). Tomás Correia, statement author for this result.",
    "remainsOpen": "This excludes disconnected 12-cycle exteriors at the known girth-12 threshold. Excluding 12-cycles with connected exteriors, proving girth at least 13, and resolving the general conjecture remain open.",
    "references": [
      {
        "label": "William Thomas Tutte, A Contribution to the Theory of Chromatic Polynomials (1954), Conjecture II",
        "url": "https://doi.org/10.4153/CJM-1954-010-9"
      },
      {
        "label": "Martin Kochol, Reduction of the 5-Flow Conjecture to cyclically 6-edge-connected snarks (2004)",
        "url": "https://doi.org/10.1016/S0095-8956(03)00080-7"
      },
      {
        "label": "Peter Korcsok, Minimal Counterexamples to Flow Conjectures (2015), Theorem 2.10",
        "url": "https://dspace.cuni.cz/bitstream/handle/20.500.11956/62557/DPTX_2013_2_11320_0_392261_0_148932.pdf?isAllowed=y&sequence=1#page=20"
      },
      {
        "label": "Radek Hušek, Peter Korcsok and Robert Šámal, On Girth of Minimal Counterexample to 5-Flow Conjecture (2016), Theorem 4",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168"
      }
    ],
    "proofSource": "proof.tex",
    "certificateSha256": "63f1616f531fba6abe94861c31a04abfe27ba8e81efb3a45b985ebef27a0f196",
    "files": [
      {
        "label": "Certificate, replay and source archive",
        "url": "https://zenodo.org/records/24866165/files/connected-12-cycle-exterior-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. Every 12-cycle C in a smallest counterexample to William Thomas Tutte’s 1954 nowhere-zero 5-flow conjecture has connected G−V(C), excluding the disconnected-exterior case at the girth-12 threshold of Korcsok’s Theorem 2.10 and Hušek–Korcsok–Šámal’s Theorem 4 (2016, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "tier_reason": "Special case under §2. Every 12-cycle C in a smallest counterexample to William Thomas Tutte’s 1954 nowhere-zero 5-flow conjecture has connected G−V(C), excluding the disconnected-exterior case at the girth-12 threshold of Korcsok’s Theorem 2.10 and Hušek–Korcsok–Šámal’s Theorem 4 (2016, https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=168).", "status_before": "conjecture", "scope": "special_case"}
  },
  {
    "slug": "cover-forest-posets-balance-fibres-and-eventual-equality",
    "title": "Compact balance spectra, stabilized sub-half fibres and three eventual 1/3 equality types for cover-forest posets",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:13:55Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866116",
    "summary": "For posets with forest cover graphs, counts at each balance below 1/2 stabilize, and exactly three types per order eventually attain 1/3.",
    "short_description": "For posets with forest cover graphs, counts at each balance below 1/2 stabilize, and exactly three types per order eventually attain 1/3.",
    "theorem": "For a finite poset $P$, write $p_P(x,y)$ for the probability that $x$ precedes $y$ in a uniform random linear extension, and put $\\delta(P)=\\max_{x\\ne y}\\min\\{p_P(x,y),p_P(y,x)\\}$, with value zero on chains including the empty poset. Let $C_j$ denote the $j$-element chain, $\\oplus$ ordinal sum, $\\sqcup$ disjoint union, and $T=C_2\\sqcup C_1$. A **forest poset** has a forest as its undirected cover graph. A nonempty poset is **ordinally indecomposable** if it cannot be written as an ordinal sum of two nonempty posets. Let $\\pi(P)$ be its maximum incomparability degree. For $0\\le r<1/2$, take an integer $D(r)\\ge2$ such that any finite nonempty $Q$ with $\\pi(Q)\\ge D(r)$ has $\\delta(Q)>r$; such an integer exists by [Ai, Theorem 3]. Put $M(r)=2D(r)-2$.\n\n1. **Finite cores and exact fibre structure.** Every ordinally indecomposable forest poset $P$ of order at least two has $\\pi(P)\\ge\\lceil |P|/2\\rceil$. Consequently, if $\\delta(P)\\le r$, each factor of its finest ordinal decomposition has at most $M(r)$ elements. A decomposable forest poset is uniquely of the form $L\\oplus C_k\\oplus U$, $k\\ge1$, where $L$ is empty or a forest with at least two cover components, each with a greatest element, and $U$ is empty or a forest with at least two cover components, each with a least element. Conversely all such sums are forest posets. Thus, up to isomorphism, each fibre $\\delta^{-1}(r)$ within forest posets consists of a finite set of indecomposable exceptions (and the empty poset at $r=0$), and finitely many families $\\{L\\oplus C_k\\oplus U:k\\ge1\\}$ for fixed ordered pairs $(L,U)$ of admissible ends with $\\max(\\delta(L),\\delta(U))=r$. Each end has size at most $M(r)$. At $r=0$ the fibre is just the chains, with the one-point chain listed only once. In particular, the number of isomorphism types in such a fibre at order $n$ is constant for $n>2M(r)$.\n2. **Topology and a strict-value gap.** Both the set of forest balance constants and the set at each fixed width $w\\ge2$ are compact, countably infinite, and have $1/2$ as their only accumulation point; their intersection with $[0,r]$ is finite for each $r<1/2$. The same statements hold on restricting to connected cover trees. At width one the spectrum is $\\{0\\}$. In particular there is an absolute $\\eta>0$ such that every forest poset of balance strictly above $1/3$ has balance at least $1/3+\\eta$.\n3. **Eventual equality classification.** If $P$ is a decomposable forest poset, $\\delta(P)=1/3$ if and only if its nonempty ends in the normal form are all copies of $T$, with at least one nonempty end. Therefore for every $n\\ge7$ with $n>M(1/3)$, the order-$n$ equality types among **all** forest posets are exactly $T\\oplus C_{n-3}$, $C_{n-3}\\oplus T$, and $T\\oplus C_{n-6}\\oplus T$. Every forest equality case of width at least three, if any, is ordinally indecomposable of order at most $M(1/3)$. No numerical $D(r)$ is supplied, and the proof does **not** exclude additional equality cases of orders between 15 and $M(1/3)$.",
    "claim_note": "Written proof independently reviewed by AI. Human expert and Lean verification are pending. The finite regressions exercise bounded instances. The all-orders argument uses Aires’s Theorem 3. The author audit covered 48,959 forest isomorphism types through order 10 and the independent checker covered 65,989 labeled inputs through order 6.",
    "aiUse": "OpenAI Responses API (GPT-6.2 Sol high) assisted the mathematical research, implementation, exposition and separate mathematical review on 5 December 2026. OpenAI Codex prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/682490aed5e551d6257c72e6aecfc9c62bf276e1/research/cover-forest-posets-balance-fibres-and-eventual-equality",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/1811.01500v2",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "posets, cover forests, linear extensions, balance constants",
    "sourceCredit": "Ashwin Sah, Question 5.5; Anish Gupta, Question 17",
    "remainsOpen": "Only cover-forest spectra and fibres below 1/2 are described; equality at 1/3 is classified for decomposable forests and all forests at n≥7 above the nonexplicit cutoff M(1/3), leaving the finite residual and the unrestricted questions open.",
    "references": [
      {
        "label": "Ashwin Sah, Question 5.5 (2021)",
        "url": "https://arxiv.org/abs/1811.01500v2"
      },
      {
        "label": "Anish Gupta, Question 17 and Proposition 3 (30 July 2026)",
        "url": "https://arxiv.org/abs/2607.23926v2"
      },
      {
        "label": "Max Aires, Theorem 3 (25 September 2026)",
        "url": "https://arxiv.org/abs/2609.30895v1"
      },
      {
        "label": "Imed Zaguia, Theorem 6 and §2 (2019)",
        "url": "https://arxiv.org/abs/1610.00809v3"
      },
      {
        "label": "Nanjie Ma, series-parallel equality, §3 (23 November 2026)",
        "url": "https://doi.org/10.5281/zenodo.24484692"
      }
    ],
    "files": [
      {
        "label": "Replay source and finite check outputs",
        "url": "https://zenodo.org/records/24866116/files/cover-forest-posets-balance-fibres-and-eventual-equality-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For cover forests the sharp half-order range bound gives bounded ordinal cores, unique fixed-end chain families and stabilized counts below 1/2, compact spectra accumulating only at 1/2 including fixed widths w≥2 and connected trees, a strict-value gap above 1/3, and exactly three eventual order-n equality types, restricting Sah Question 5.5 (arXiv:1811.01500v2) and Gupta Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For cover forests the sharp half-order range bound gives bounded ordinal cores, unique fixed-end chain families and stabilized counts below 1/2, compact spectra accumulating only at 1/2 including fixed widths w≥2 and connected trees, a strict-value gap above 1/3, and exactly three eventual order-n equality types, restricting Sah Question 5.5 (arXiv:1811.01500v2) and Gupta Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. For cover forests the sharp half-order range bound gives bounded ordinal cores, unique fixed-end chain families and stabilized counts below 1/2, compact spectra accumulating only at 1/2 including fixed widths w≥2 and connected trees, a strict-value gap above 1/3, and exactly three eventual order-n equality types, restricting Sah Question 5.5 (arXiv:1811.01500v2) and Gupta Question 17 (arXiv:2607.23926v2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. For cover forests the sharp half-order range bound gives bounded ordinal cores, unique fixed-end chain families and stabilized counts below 1/2, compact spectra accumulating only at 1/2 including fixed widths w≥2 and connected trees, a strict-value gap above 1/3, and exactly three eventual order-n equality types, restricting Sah Question 5.5 (arXiv:1811.01500v2) and Gupta Question 17 (arXiv:2607.23926v2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "Only cover-forest spectra and fibres below 1/2 are described; equality at 1/3 is classified for decomposable forests and all forests at n≥7 above the nonexplicit cutoff M(1/3), leaving the finite residual and the unrestricted questions open."}}
  },
  {
    "slug": "order-10-mols-intransitive-columns",
    "title": "No order-ten orthogonal triple from column permutations with a common fixed column and an intransitive action on the other nine columns",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:14:45+00:00",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24866138",
    "summary": "Two column maps fixing the same column and acting intransitively on the other nine cannot give an order-ten orthogonal triple.",
    "short_description": "Two column maps fixing the same column and acting intransitively on the other nine cannot give an order-ten orthogonal triple.",
    "theorem": "Let $L$ be a Latin square of order ten, and let $P,Q$ be column permutations fixing a common column $c_0$. Write $(LD)(r,c)=L(r,D(c))$ for a column permutation $D$. If $\\langle P,Q\\rangle$ is intransitive on the nine columns other than $c_0$, then $L,LP,LQ$ cannot be pairwise orthogonal. The assertion allows independent relabeling of symbols in the three squares.",
    "claim_note": "Machine-reviewed only. A separate GPT-6 Codex session independently enumerated all 24 classes, rebuilt the checker with GCC 15.2.0 and replayed all 11 exact-cover trees (4,978,597 nodes). A second search using the original square roles confirmed every certificate case. The order-three branch relies on the published computation of McKay, Meynert and Myrvold. Its scope was checked against the source, and its computation was outside the replay. Human expert review and Lean verification remain outstanding.",
    "aiUse": "GPT-6 Codex assisted the mathematics, code and exposition. Separate GPT-6 Codex sessions performed the independent machine review and checked external precedence for this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/18e8508122a98f4f2abb57f3db4cdb09c328eea9/research/order-10-mols-intransitive-columns",
    "source": "literature",
    "source_url": "https://doi.org/10.37236/9049",
    "result_type": "proof_of_conjecture",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "Latin squares, orthogonality, column permutations, exact cover",
    "sourceCredit": "Gerold Jäger, Klas Markström, Lars-Daniel Öhman and Denys Shcherbak, Question 14",
    "remainsOpen": "A special case of Jäger, Markström, Öhman and Shcherbak’s Question 14. Fixed column maps and symbol bijections give isotopisms on every common row prefix. The transitive action and distinct-equality-column cases are outside this edition. The general stepwise co-isotopic, co-isotopic and unrestricted cases remain open in the cited literature.",
    "references": [
      {
        "label": "Jäger, Markström, Öhman and Shcherbak, Question 14 (2024)",
        "url": "https://doi.org/10.37236/9049"
      },
      {
        "label": "McKay, Meynert and Myrvold, §4 (2007)",
        "url": "https://doi.org/10.1002/jcd.20105"
      },
      {
        "label": "Keedwell, same-column near triples (1980)",
        "url": "https://combinatorialpress.com/ars/vol9/"
      },
      {
        "label": "Tomás Correia research project with GPT-6 Codex, statement credit",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Sources and certificates",
        "url": "https://zenodo.org/records/24866138/files/order-10-mols-intransitive-columns-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "ca603e9c6224812d6dcfd5113622d5c0cbf240384031f6d1a87d32ef4d01b133",
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. An order-ten Latin square and its two column-permuted copies cannot form an orthogonal triple, even with independent symbol relabeling of all three squares, when both maps fix a common column and their group is intransitive on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. An order-ten Latin square and its two column-permuted copies cannot form an orthogonal triple, even with independent symbol relabeling of all three squares, when both maps fix a common column and their group is intransitive on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. An order-ten Latin square and its two column-permuted copies cannot form an orthogonal triple, even with independent symbol relabeling of all three squares, when both maps fix a common column and their group is intransitive on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "tier_reason": "Special case under §2. An order-ten Latin square and its two column-permuted copies cannot form an orthogonal triple, even with independent symbol relabeling of all three squares, when both maps fix a common column and their group is intransitive on the other nine columns, a special case of Jäger et al., Question 14, https://doi.org/10.37236/9049.", "status_before": "open_problem", "scope": "special_case"}, "precedence": "first_known"}
  },
  {
    "slug": "centrally-symmetric-four-polytope-edges",
    "title": "Centrally symmetric four-polytopes: at most 7n²/16 − n/2 − r(4−r)/4 edges for even n ≥ 12, with computer-assisted exact maxima of 56 and 76 at 12 and 14 vertices",
    "date": "2026-12-05",
    "published_at": "2026-12-05T19:24:09Z",
    "edition": "2.0",
    "doi": "10.5281/zenodo.24871776",
    "summary": "An improved edge upper bound holds for every even n ≥ 12, with exact maxima of 56 and 76 at twelve and fourteen vertices.",
    "short_description": "An improved edge upper bound holds for every even n ≥ 12, with exact maxima of 56 and 76 at twelve and fourteen vertices.",
    "theorem": "Let F(n) be the maximum number of edges of a geometrically centrally symmetric convex four-dimensional polytope with exactly n vertices. For every even n ≥ 12, F(n) ≤ 7n²/16 − n/2 − r(4−r)/4, where r = (n/2) mod 4. Moreover, F(12) = 56 and F(14) = 76.",
    "claim_note": "Machine-reviewed only. Independent AI review checked the analytic upper proofs and exact certificates for both witnesses. No Lean formalization or human expert verification.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) assisted proof discovery, computation and exposition. OpenAI Codex (GPT-6, deployment variant unavailable) performed the independent machine review and prepared the publication in separate sessions. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/681412c299767005c0a0bc12aff7ecd25c61deef/research/centrally-symmetric-four-polytope-edges/v2",
    "source": "literature",
    "source_url": "https://doi.org/10.4171/OWR/2024/3",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "52 Convex and discrete geometry",
    "subject": "Convex polytopes",
    "keywords": "centrally symmetric polytopes, edge counts, Gale diagrams, extremal graph theory",
    "sourceCredit": "Alexander Barvinok, Problem 13, Oberwolfach Report 3/2024, p. 195",
    "remainsOpen": "The bounds cover geometrically centrally symmetric convex four-polytopes, including nonsimplicial ones. The exact function at larger orders and the sharp asymptotic coefficient remain open here. A bounded literature search located no earlier external proof of these results.",
    "proofSource": "paper/centrally-symmetric-four-polytope-edges.tex",
    "certificateSha256": "93f648ffab8671a54943cb689de8c02b51d72a52e33d7ffc0ec734a3d6769e05",
    "references": [
      {
        "label": "Alexander Barvinok, Problem 13, Oberwolfach Report 3/2024, p. 195",
        "url": "https://doi.org/10.4171/OWR/2024/3"
      },
      {
        "label": "Tomás Correia, first edition (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24866038"
      },
      {
        "label": "Tibor Bisztriczky and Jim Lawrence, Combinatorial types of bicyclic polytopes, §6 (2012)",
        "url": "https://doi.org/10.1016/j.disc.2012.02.014"
      },
      {
        "label": "Alexander Barvinok and Isabella Novik, A Centrally Symmetric Version of the Cyclic Polytope, Prop. 2.1 (online 2007, issue 2008)",
        "url": "https://doi.org/10.1007/s00454-007-9034-x"
      },
      {
        "label": "Isabella Novik, Face numbers: the upper bound side of the story, (10.1) (2023)",
        "url": "https://doi.org/10.4171/icm2022/43"
      },
      {
        "label": "Isabella Novik, A tale of centrally symmetric polytopes and spheres, §3 and Cor. 4.3 (arXiv v1, 2017)",
        "url": "https://arxiv.org/abs/1711.09310v1"
      },
      {
        "label": "P. McMullen and G. C. Shephard, Diagrams for centrally symmetric polytopes (1968)",
        "url": "https://doi.org/10.1112/S0025579300002473"
      },
      {
        "label": "Zeev Smilansky, Convex hulls of generalized moment curves (1985)",
        "url": "https://doi.org/10.1007/BF02776085"
      },
      {
        "label": "Pál Turán, On the theory of graphs, pp. 20–21 (1954)",
        "url": "https://doi.org/10.4064/cm-3-1-19-30"
      }
    ],
    "files": [
      {
        "label": "Rational certificates and replay",
        "url": "https://zenodo.org/records/24871776/files/centrally-symmetric-four-polytope-edges-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24871776/files/centrally-symmetric-four-polytope-edges-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "The uniform upper bound for geometric centrally symmetric four-polytopes lowers the leading coefficient of n² from Barvinok–Novik’s 15/32 to 7/16.", "tier_reason": "The uniform upper bound for geometric centrally symmetric four-polytopes lowers the leading coefficient of n² from Barvinok–Novik’s 15/32 to 7/16.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24866038"}
  },
  {
    "slug": "online-binary-rank-five-rota",
    "title": "Five sequential bases of F₂⁵ admit irrevocable row assignments with five basis columns",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:08:03Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24865975",
    "summary": "Five bases of F₂⁵ arriving one at a time can be assigned irrevocably so that all five columns are bases.",
    "short_description": "Five bases of F₂⁵ arriving one at a time can be assigned irrevocably so that all five columns are bases.",
    "theorem": "**Theorem 1.** There is a deterministic algorithm for rearranging five bases of $V=\\mathbf F_2^5$ that arrive sequentially. On receiving a basis, the algorithm assigns its five vectors to the five columns irrevocably, using the current and earlier bases only. After all five assignments every column is a basis. Occurrences in different rows have separate labels. Inputs may repeat a basis or a vector used in an earlier row.\n\n**Corollary 2.** Let $B_1,\\ldots,B_5$ be pairwise disjoint bases of a rank-five binary matroid. Their union partitions into five bases, each meeting every $B_i$ exactly once. The partition can be built online if, at each arrival, the algorithm may test independence among elements revealed so far and is promised that the matroid is binary.\n",
    "claim_note": "Machine-reviewed only. The finite computation was independently reproduced. Human expert review, Lean formalization and formal verification of the checkers remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the proof and code, ran the checks and searched the literature. Separate Codex sessions independently reviewed the result and prepared this edition. Tomás Correia takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a455ac3431b3bfcd852c1d36984616f6a918aff3/research/online-binary-rank-five-rota",
    "source": "literature",
    "source_url": "https://arxiv.org/pdf/1312.5953v3#page=2",
    "result_type": "construction",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Matroid theory",
    "keywords": "Rota’s basis conjecture, binary matroids, online algorithms, exact computation",
    "sourceCredit": "Guus P. Bollen and Jan Draisma, Question 2.1 (2013 preprint, 2015 journal article)",
    "remainsOpen": "The theorem answers Question 2.1 in dimension five over F₂. The matroid corollary assumes a binary representation exists and uses queries only on the revealed restriction. Other ranks, other fields and the general rank-five matroid problem remain outside this result.",
    "certificateSha256": "f3e5e0d324ad2ccce2a049ce462ca3a98a5e984fc1cd9fa76c7e1f227f2f4c55",
    "references": [
      {
        "label": "Guus P. Bollen and Jan Draisma, Question 2.1 (2013 preprint, 2015 journal article)",
        "url": "https://arxiv.org/pdf/1312.5953v3#page=2"
      },
      {
        "label": "Guus P. Bollen, On an online version of Rota’s basis conjecture (2014), Theorem 4.2",
        "url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=24"
      },
      {
        "label": "Kirchweger, Scheucher and Szeider, A SAT Attack on Rota’s Basis Conjecture (2022), §5.1",
        "url": "https://doi.org/10.4230/LIPIcs.SAT.2022.4"
      },
      {
        "label": "Tomás Correia, online graphic edition and finite-game method (5 December 2026)",
        "url": "https://doi.org/10.5281/zenodo.24862039"
      }
    ],
    "files": [
      {
        "label": "Certificate and replay sources",
        "url": "https://zenodo.org/records/24865975/files/online-binary-rank-five-rota-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Five sequential bases of F₂⁵ admit deterministic irrevocable row assignments making all five columns bases, settling the dimension-five binary instance of Bollen and Draisma’s Question 2.1 (https://arxiv.org/pdf/1312.5953v3#page=2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Five sequential bases of F₂⁵ admit deterministic irrevocable row assignments making all five columns bases, settling the dimension-five binary instance of Bollen and Draisma’s Question 2.1 (https://arxiv.org/pdf/1312.5953v3#page=2).", "status_before": "open_problem", "scope": "special_case", "classification": {"importance_tier": "C", "importance_reason": "Special case under §2. The formal statement is narrower than its source. Five sequential bases of F₂⁵ admit deterministic irrevocable row assignments making all five columns bases, settling the dimension-five binary instance of Bollen and Draisma’s Question 2.1 (https://arxiv.org/pdf/1312.5953v3#page=2).", "tier_reason": "Special case under §2. The formal statement is narrower than its source. Five sequential bases of F₂⁵ admit deterministic irrevocable row assignments making all five columns bases, settling the dimension-five binary instance of Bollen and Draisma’s Question 2.1 (https://arxiv.org/pdf/1312.5953v3#page=2).", "status_before": "open_problem", "scope": "special_case", "claim_note": "The online vector theorem is confined to rank five over F₂, permits repeated vectors across labelled rows, and gives the rank-five binary matroid case using independence queries on revealed elements."}, "precedence": "first_known"}
  },
  {
    "slug": "six-state-threshold-13-alphabet-bounds",
    "title": "Alphabet bounds for basic six-state DFAs at reset threshold 13: maximum pair reset distance at most three, maximum pair reset distance and minimum rank both four, or no strong connectivity",
    "date": "2026-12-05",
    "published_at": "2026-12-05T15:00:58Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24865844",
    "summary": "At reset threshold 13, six-state automata in three restricted classes have alphabet bounds of 359, 125, and 133, respectively.",
    "short_description": "At reset threshold 13, six-state automata in three restricted classes have alphabet bounds of 359, 125, and 133, respectively.",
    "theorem": "An alphabet is basic if its letters induce distinct maps and none is the identity. Consider complete synchronizing DFAs. For a nonempty subset $S$ of the state set $Q$, let $d(S)$ be the shortest length of a word taking $S$ to a singleton. Write $t=d(Q)$ for the reset threshold, $p=\\max_{|P|=2}d(P)$ for the maximum pair reset distance, and rank for the size of a letter's image.\n\n1. For $n\\ge 3$ states, if $t=3n-5$ and $p\\le 3$, the basic alphabet is contained in a relabeling of de Bondt's construction. In particular, for six states and $t=13$, the maximum is 359 and is attained uniquely up to relabeling in this class.\n2. For six states and $t=13$, if $p=4$ and the minimum letter rank is four, the exact maximum is 125 (computer-assisted).\n3. For six states and $t=13$, any basic alphabet of a DFA that is not strongly connected has at most 133 letters; sharpness of 133 is not claimed. If a state is fixed by every letter, the exact maximum is 37 (computer-assisted). The sharp maxima on the three possible sorted state-to-sink distance profiles $(0,1,2,3,3,4)$, $(0,1,2,3,4,4)$, and $(0,1,2,3,4,5)$ are 29, 37, and 34, respectively.",
    "claim_note": "Machine-reviewed only. The containment theorem and reductions are written and independently AI-reviewed. The finite maxima use exact interval search, witness BFS, and, for the sink upper cutoffs, additional SAT certificates checked in LRAT. No Lean formalization or human expert audit.",
    "aiUse": "OpenAI Responses API, gpt-6.2-sol high, assisted with mathematical development, literature checks, code, replay, independent red-team review, and exposition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/3069655d3f8e430a5cb383db4d18ce1e36314a5d/research/six-state-threshold-13-alphabet-bounds",
    "source": "arxiv",
    "source_url": "https://arxiv.org/abs/1902.05331v1",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Combinatorics (general)",
    "keywords": "synchronizing automata, reset threshold, alphabet size, pair reset distance",
    "sourceCredit": "Michiel de Bondt, §3 p. 12 (14 February 2019)",
    "remainsOpen": "This establishes restricted cases of Michiel de Bondt’s conjecture, not the unrestricted upper bound. A six-state threshold-13 counterexample with at least 360 letters would have to be strongly connected and have either maximum pair reset distance four and minimum letter rank five, or maximum pair reset distance at least five. Figure 4 of the source, together with the known six-state threshold bound of 25, also rules out thresholds above 13 at 360 or more letters.",
    "references": [
      {
        "label": "Michiel de Bondt (14 February 2019), §3 p. 12 and Figs. 3–4: conjecture, construction, and alphabet ranges",
        "url": "https://arxiv.org/abs/1902.05331v1"
      },
      {
        "label": "Michiel de Bondt, Henk Don and Hans Zantema (DLT 2017), Theorem 1: small-state threshold bound",
        "url": "https://arxiv.org/abs/1703.07618v3"
      },
      {
        "label": "Tomás Correia, statement author",
        "url": "https://www.tomdco.com/"
      }
    ],
    "files": [
      {
        "label": "Source and certificates",
        "url": "https://zenodo.org/records/24865844/files/six-state-threshold-13-alphabet-bounds-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "108d603ec447cdd0ff48e166e42ddd4e11b767689fa77af9fd82f6c5027527b9",
    ...{"importance_tier": "C", "importance_reason": "Partial result of a Tier B problem under §2. Michiel de Bondt, arXiv:1902.05331v1, §3 p. 12, proposes that 359 is the largest basic alphabet of a six-state DFA at reset threshold 13 and supplies the attaining construction. The formal statement is narrower than its source. For basic synchronizing DFAs with reset threshold 3n−5 and maximum pair reset distance at most three, the alphabet is contained in a conjugate of de Bondt’s construction (sharp 359 and unique at six states); at six states and threshold 13 the p=4/minimum-rank-four maximum is 125, the not-strongly-connected bound is 133, and the sink maximum is 37 (profile maxima 29, 37, 34), answering restricted cases of Michiel de Bondt’s proposal in arXiv:1902.05331v1, §3 p. 12.", "tier_reason": "Partial result of a Tier B problem under §2. Michiel de Bondt, arXiv:1902.05331v1, §3 p. 12, proposes that 359 is the largest basic alphabet of a six-state DFA at reset threshold 13 and supplies the attaining construction. The formal statement is narrower than its source. For basic synchronizing DFAs with reset threshold 3n−5 and maximum pair reset distance at most three, the alphabet is contained in a conjugate of de Bondt’s construction (sharp 359 and unique at six states); at six states and threshold 13 the p=4/minimum-rank-four maximum is 125, the not-strongly-connected bound is 133, and the sink maximum is 37 (profile maxima 29, 37, 34), answering restricted cases of Michiel de Bondt’s proposal in arXiv:1902.05331v1, §3 p. 12.", "status_before": "conjecture", "scope": "partial", "classification": {"importance_tier": "C", "importance_reason": "Partial result of a Tier B problem under §2. Michiel de Bondt, arXiv:1902.05331v1, §3 p. 12, proposes that 359 is the largest basic alphabet of a six-state DFA at reset threshold 13 and supplies the attaining construction. The formal statement is narrower than its source. For basic synchronizing DFAs with reset threshold 3n−5 and maximum pair reset distance at most three, the alphabet is contained in a conjugate of de Bondt’s construction (sharp 359 and unique at six states); at six states and threshold 13 the p=4/minimum-rank-four maximum is 125, the not-strongly-connected bound is 133, and the sink maximum is 37 (profile maxima 29, 37, 34), answering restricted cases of Michiel de Bondt’s proposal in arXiv:1902.05331v1, §3 p. 12.", "tier_reason": "Partial result of a Tier B problem under §2. Michiel de Bondt, arXiv:1902.05331v1, §3 p. 12, proposes that 359 is the largest basic alphabet of a six-state DFA at reset threshold 13 and supplies the attaining construction. The formal statement is narrower than its source. For basic synchronizing DFAs with reset threshold 3n−5 and maximum pair reset distance at most three, the alphabet is contained in a conjugate of de Bondt’s construction (sharp 359 and unique at six states); at six states and threshold 13 the p=4/minimum-rank-four maximum is 125, the not-strongly-connected bound is 133, and the sink maximum is 37 (profile maxima 29, 37, 34), answering restricted cases of Michiel de Bondt’s proposal in arXiv:1902.05331v1, §3 p. 12.", "status_before": "conjecture", "scope": "partial", "claim_note": "Does not handle strongly connected six-state threshold-13 DFAs with maximum pair reset distance four and minimum letter rank five, or maximum pair reset distance at least five; it does not prove the unrestricted 359-letter upper bound or its general-n analogue."}, "precedence": "first_known"}
  },
  {
    "slug": "cycle-five-flow-positivity-cutoff",
    "title": "With zero extendible 5-flow counts, universal equalities and nonnegativity force bad cycle counts to vanish exactly through length 11 (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T14:10:01Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24864519",
    "summary": "If extendible 5-flow boundary counts are zero, universal equalities and nonnegativity force the other counts to vanish through cycle length 11 only.",
    "short_description": "If extendible 5-flow boundary counts are zero, universal equalities and nonnegativity force the other counts to vanish through cycle length 11 only.",
    "theorem": "For $3\\le n\\le11$, every nonnegative vector in the partition-incidence span that vanishes on all cycle-extendible nowhere-zero 5-flow boundaries is zero. For every $n\\ge12$, a dihedrally invariant integral incidence vector instead vanishes on every extendible boundary and is strictly positive on every nonextendible boundary. It satisfies all universal homogeneous count equalities and gives positive totals on every replacement support meeting the bad set, including each one-edge contraction.",
    "claim_note": "Machine-reviewed only: independently AI-reviewed written proof with independently reproduced exact finite computations; no Lean formalization or human expert review.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) developed the proof, code, computations and draft. OpenAI Codex (GPT-6 family) independently reviewed the result and ran a separate exact implementation. OpenAI Codex prepared and checked the publication. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/e3348e316c918ae6256904b906a2d90f4d542f4b/research/cycle-five-flow-positivity-cutoff",
    "source": "literature",
    "source_url": "https://www.collectionscanada.gc.ca/obj/thesescanada/vol2/002/MR35279.PDF#page=74",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, Farkas criterion, partition incidence, cycle reduction, Tutte 5-flow conjecture",
    "sourceCredit": "Zhentao Li (Farkas criterion question, 2007) and William Thomas Tutte (5-flow conjecture, 1954)",
    "remainsOpen": "The witness concerns universal homogeneous count equalities for unrestricted networks and coordinate nonnegativity. Its realizability as the count vector of an actual cubic exterior is outside the result. The girth bound remains 12 in the checked literature. Tutte’s conjecture, extra exterior constraints and replacements supported entirely on extendible boundaries remain outside the conclusion.",
    "references": [
      {
        "label": "Li (2007), Theorem 2.3.3, the paragraph after Corollary 5.0.5 and §5.2",
        "url": "https://www.collectionscanada.gc.ca/obj/thesescanada/vol2/002/MR35279.PDF#page=74"
      },
      {
        "label": "Korcsok (2015), Theorem 2.10 and Table 2.3",
        "url": "https://invenio.nusl.cz/record/467347?ln=en"
      },
      {
        "label": "Hušek, Korcsok and Šámal (2016), Theorem 4 and Table 1",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=170"
      },
      {
        "label": "Kochol (2010), girth at least eleven",
        "url": "https://doi.org/10.1016/j.jctb.2009.12.001"
      },
      {
        "label": "Tutte (1954), original 5-flow conjecture",
        "url": "https://doi.org/10.4153/cjm-1954-010-9"
      },
      {
        "label": "Correia (2026), earlier project span paper",
        "url": "https://doi.org/10.5281/zenodo.24862778"
      }
    ],
    "certificateSha256": "57eaf03d6b217b223c4ca78d21c3eaccfaf875b422dc403614e3b9bb5be4cd59",
    "files": [
      {
        "label": "Certificate archive and replay code",
        "url": "https://zenodo.org/records/24864519/files/cycle-five-flow-positivity-cutoff-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24864519/files/cycle-five-flow-positivity-cutoff-sources.tar.gz?download=1"
      }
    ],
    "importance_tier": "C",
    "importance_reason": "The precise one-edge-contraction Farkas question is in Li’s master’s thesis after Corollary 5.0.5 and in §5.2; the Bordeaux rank calculations omit the required strict-sign condition.",
    "status_before": "open_problem",
    "scope": "full",
    "proofSource": "cycle-five-flow-positivity-cutoff.tex",
    ...{"tier_reason": "The precise one-edge-contraction Farkas question is in Li’s master’s thesis after Corollary 5.0.5 and in §5.2; the Bordeaux rank calculations omit the required strict-sign condition.", "precedence": "first_known", "priority_instances": [{"part": "Length 11 averaged cycle rank 1,699", "source": "https://invenio.nusl.cz/record/467347?ln=en", "locator": "Table 2.3", "year": 2015, "precedence": "independent", "status_before": "known_result", "importance_tier": "D", "result_type": "new_proof_of_known"}, {"part": "Length 12 averaged good rank 5,550 and ordinary span obstructions at lengths 12 and 13", "source": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=170", "locator": "Table 1 and note (a)", "year": 2016, "precedence": "independent", "status_before": "known_result", "importance_tier": "D"}, {"part": "Unaveraged span obstruction from length 22", "source": "https://uwspace.uwaterloo.ca/items/1db8d607-8a53-4ce5-8c63-261b90350e33", "locator": "Theorem 5.0.4, crediting Sergei Norine", "year": 2007, "precedence": "independent", "status_before": "known_result", "importance_tier": "D"}]}
  },
  {
    "slug": "cycle-extendible-five-flow-boundaries",
    "title": "Cycle-extendible 5-flow boundaries do not span the rational partition-incidence space for any n ≥ 12, with or without dihedral averaging (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T13:12:17Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24862778",
    "summary": "At every length 12 or more, cycle-extendible 5-flow boundaries fail to span the full rational partition-incidence space, with or without dihedral averaging.",
    "short_description": "At every length 12 or more, cycle-extendible 5-flow boundaries fail to span the full rational partition-incidence space, with or without dihedral averaging.",
    "theorem": "For every integer $n\\ge12$, the partition-incidence rows of balanced nonzero $\\mathbb Z_5$ boundaries that extend to a nowhere-zero flow on the cyclically ordered $n$-cycle span a proper subspace of the full rational row space. The same strict nonspan holds for the dihedrally averaged rows.",
    "claim_note": "Machine-reviewed only: independently AI-reviewed written proof with independently reproduced exact finite checks; no Lean formalization or human expert review.",
    "aiUse": "OpenAI Codex (GPT-6 family) carried out the literature search, devised the proof and computations, and independently reviewed and replayed them. OpenAI Responses API (gpt-6.2-sol high) prepared the manuscript and verification record. OpenAI Codex checked and released this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c7b9398753d3129aa1a365e927a69202d75e9b24/research/cycle-extendible-five-flow-boundaries",
    "source": "literature",
    "source_url": "https://uwspace.uwaterloo.ca/items/1db8d607-8a53-4ce5-8c63-261b90350e33",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "nowhere-zero flows, rational rank, partition incidence, dihedral averaging, Tutte 5-flow conjecture",
    "sourceCredit": "Zhentao Li and Sergei Norine (previous threshold); William Thomas Tutte (5-flow conjecture)",
    "remainsOpen": "The obstruction concerns the span criterion, not the existence of 5-flows or the girth of a smallest counterexample. Tutte’s 5-flow conjecture and girth at least 13 remain open in the checked literature. Positivity-aware exterior-flow constraints are not ruled out.",
    "references": [
      {
        "label": "Li (2007), Theorem 5.0.4, attributed to Sergei Norine",
        "url": "https://uwspace.uwaterloo.ca/items/1db8d607-8a53-4ce5-8c63-261b90350e33"
      },
      {
        "label": "Hušek, Korcsok and Šámal (2016), Figure 2 and Table 1",
        "url": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=170"
      },
      {
        "label": "Korcsok (2015), Theorem 2.10 and Table 2.3",
        "url": "https://invenio.nusl.cz/record/467347?ln=en"
      },
      {
        "label": "Kochol (2010), girth at least eleven",
        "url": "https://doi.org/10.1016/j.jctb.2009.12.001"
      },
      {
        "label": "W. T. Tutte (1954), original 5-flow conjecture",
        "url": "https://doi.org/10.4153/cjm-1954-010-9"
      }
    ],
    "certificateSha256": "a864155c7e74b1b2d6fb3efe434097e116ebf9b7c41670fe23d445c3fae646d9",
    "files": [
      {
        "label": "Certificate archive and replay code",
        "url": "https://zenodo.org/records/24862778/files/cycle-extendible-five-flow-boundaries-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24862778/files/cycle-extendible-five-flow-boundaries-sources.tar.gz?download=1"
      }
    ],
    "importance_tier": "C",
    "importance_reason": "Li’s master’s thesis records Norine’s private uniform nonspan theorem from length 22; the Bordeaux table proves lengths 12 and 13 individually and supplies no published all-length threshold to improve.",
    "status_before": "open_problem",
    "scope": "full",
    "proofSource": "cycle-extendible-five-flow-boundaries.tex",
    ...{"tier_reason": "Li’s master’s thesis records Norine’s private uniform nonspan theorem from length 22; the Bordeaux table proves lengths 12 and 13 individually and supplies no published all-length threshold to improve.", "precedence": "first_known", "priority_instances": [{"part": "Length 12 and 13 span obstructions (averaged and unaveraged), and length 12 adjacent-pair union rank 6,226", "source": "https://bgw.labri.fr/2016/bgw2016-booklet.pdf#page=170", "year": 2016, "precedence": "independent", "status_before": "known_result", "importance_tier": "D", "result_type": "new_proof_of_known"}, {"part": "Length 11 averaged cycle rank 1,699 (control)", "source": "https://invenio.nusl.cz/record/467347?ln=en", "locator": "Table 2.3", "year": 2015, "precedence": "independent", "status_before": "known_result", "importance_tier": "D", "result_type": "new_proof_of_known"}, {"part": "Unaveraged obstruction for n ≥ 22", "source": "https://uwspace.uwaterloo.ca/items/1db8d607-8a53-4ce5-8c63-261b90350e33", "locator": "Theorem 5.0.4; credits Sergei Norine", "year": 2007, "precedence": "independent", "status_before": "known_result", "importance_tier": "D", "result_type": "new_proof_of_known"}]}
  },
  {
    "slug": "jones-positive-length-17-four-braids-negative-full-twist",
    "title": "Every knot closure of a positive length-41 four-braid followed by three negative full twists has Jones polynomial different from 1: a computer-assisted proof",
    "date": "2026-12-05",
    "published_at": "2026-12-05T20:14:49Z",
    "edition": "3.0",
    "doi": "10.5281/zenodo.24873758",
    "previousDoi": "10.5281/zenodo.24865902",
    "summary": "Every knot closed from a positive length-41 four-braid followed by three negative full twists has Jones polynomial different from 1.",
    "short_description": "Every knot closed from a positive length-41 four-braid followed by three negative full twists has Jones polynomial different from 1.",
    "theorem": "In $B_4$, put $\\Delta=\\sigma_1\\sigma_2\\sigma_3\\sigma_1\\sigma_2\\sigma_1$. For every positive word $b$ of length 41 in the standard generators, if $K=\\widehat{b\\Delta^{-6}}$ is a knot, then $V_K(t)\\ne1$, normalized by $V_U=1$. The closure $\\widehat{\\sigma_1^{39}\\sigma_2\\sigma_3\\Delta^{-6}}$ has braid index four and crossing number at least 47, with Jones degree range $[-13,29]$, lowest coefficient $-1$, and HOMFLYPT extremal $v$-degrees $2,8$ and maximum $z$-degree $44$. It lies outside the entire length-29 two-negative-full-twist family.",
    "claim_note": "Exact computation independently reproduced; machine-reviewed only.",
    "aiUse": "OpenAI Responses API (gpt-6.2-sol high) developed the length-41 reduction, wrote and ran the code, and produced the manuscript. A separate GPT-6.2 Sol high session reviewed the argument and ran independent exact checks. OpenAI Codex (GPT-6 family) prepared this publication. Earlier editions used OpenAI Codex and OpenAI Responses API for the computations and review. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/92014010a1bb6e480e0bc486985948dbb7e2dbf7/research/jones-positive-length-17-four-braids-negative-full-twist/v3",
    "source": "literature",
    "source_url": "https://doi.org/10.4171/AIHPD/213",
    "result_type": "exact_values",
    "assurance": "exact_computation",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "Jones polynomial, four-strand braids, unknot detection, negative full twist, Garside normal form",
    "sourceCredit": "Dmitriy Korzun, Elena Lanina and Alexey Sleptsov, §4.5 (fixed-twist family); Vaughan Jones (general question)",
    "remainsOpen": "The result covers the full fixed three-negative-full-twist family at writhe five. Unrestricted writhe-five detection, unrestricted four-braid detection, and the general Jones unknot conjecture remain open in the literature checked. No human expert review or Lean verification has been completed.",
    "certificateSha256": "58614345cd4f8b720c3ead7e29ed9546f697587fd4eeb15c9ec3886468a34157",
    "proofSource": "jones-positive-length-41-four-braids-three-negative-full-twists.tex",
    "references": [
      {
        "label": "Korzun–Lanina–Sleptsov, §4.5 (online 2025)",
        "url": "https://doi.org/10.4171/AIHPD/213"
      },
      {
        "label": "Tuzun–Sikora, 23-crossing theorem (7 September 2018)",
        "url": "https://arxiv.org/abs/1809.02285v1"
      },
      {
        "label": "Tuzun–Sikora, 24-crossing theorem (2021)",
        "url": "https://doi.org/10.1142/S0218216521500206"
      },
      {
        "label": "Stoimenow, Corollary 6.3",
        "url": "https://arxiv.org/abs/math/0606255v2"
      },
      {
        "label": "Morton, Seifert circles and knot polynomials (1986)",
        "url": "https://doi.org/10.1017/S0305004100063982"
      },
      {
        "label": "Dehornoy, Combinatorics of normal sequences of braids",
        "url": "https://arxiv.org/abs/math/0511114v1"
      },
      {
        "label": "Kauffman, State models and the Jones polynomial (1987)",
        "url": "https://doi.org/10.1016/0040-9383(87)90009-7"
      }
    ],
    "files": [
      {
        "label": "Certificates and replay code",
        "url": "https://zenodo.org/records/24873758/files/jones-positive-length-41-four-braids-three-negative-full-twists-certificates.tar.gz?download=1"
      },
      {
        "label": "LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24873758/files/jones-positive-length-41-four-braids-three-negative-full-twists-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "The exact length-41 four-braid family completes one fixed-twist writhe-five search left open in Korzun, Lanina and Sleptsov’s journal paper, §4.5.", "tier_reason": "The exact length-41 four-braid family completes one fixed-twist writhe-five search left open in Korzun, Lanina and Sleptsov’s journal paper, §4.5.", "status_before": "open_problem", "scope": "full", "version_of": "10.5281/zenodo.24865902", "carried_forward": {"status_before": "known_result", "scope": "full", "importance_tier": "D", "precedence": "superseded", "result_type": "new_proof_of_known", "source": "https://arxiv.org/abs/1809.02285v1", "date": "2018-09-07", "locator": "Opening theorem, page 1; applies after Artin shortening and Morton nontriviality.", "own_version": "10.5281/zenodo.24862208", "own_issued_at": "2026-12-05T12:41:31Z", "own_computation": "476ebcf"}, "length_29": {"status_before": "open_problem", "scope": "full", "importance_tier": "B", "doi": "10.5281/zenodo.24865902", "issued_at": "2026-12-05T15:06:56Z", "result": "Complete length-29, two-negative-full-twist family, with a knot of crossing number 27 and braid index four."}}
  },
  {
    "slug": "bollen-conditions-online-graphic-rota",
    "title": "Losing forest positions satisfying Bollen’s tests in online graphic Rota: a computer-assisted rank-five classification and lifts to every rank at least seven",
    "date": "2026-12-05",
    "published_at": "2026-12-05T12:35:54Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24862039",
    "summary": "Bollen’s tests allow exactly seven losing position types at rank five and allow losing forest positions in every rank from seven onward.",
    "short_description": "Bollen’s tests allow exactly seven losing position types at rank five and allow losing forest positions in every rank from seven onward.",
    "theorem": "Rank five has a winning strategy from the empty position. Exactly seven orbits of losing forest positions pass Bollen’s three tests. All seven occur after three inputs and have prefixes passing the tests after every row. At each position some fourth tree allows an adaptive fifth-tree defeat against every fourth reply. For each of these fourth trees, every fixed fifth tree allows a joint completion. Losing forest tuples passing the tests exist with two inputs left in every rank at least seven, with legal prefixes realizing the final tuples in every even rank at least ten.",
    "claim_note": "Machine-reviewed only. Rank five uses independently reproduced exact computation. The lift uses an independently AI-reviewed written proof and finite spot checks. Human expert review and Lean formalization remain outstanding.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the reductions, proof, code and tests. Separate Codex sessions independently reviewed the result and prepared this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/6a0b9377ac272820896a97eb5320c6b3e99904a8/research/bollen-conditions-online-graphic-rota",
    "proofSource": "BOLLEN-CONDITIONS.md",
    "source": "literature",
    "source_url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=45",
    "result_type": "disproof_counterexample",
    "assurance": "written_reviewed",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "Rota’s basis conjecture, graphic matroids, online algorithms, spanning trees, exact computation",
    "sourceCredit": "Guus P. Bollen, thesis Chapter 5, p. 38 after Conjecture 5.9",
    "remainsOpen": "Full negative answer to Guus Bollen’s question about completeness of (5.1), (5.2) and (5.4) for a winning continuation. The rank-five existence result is a special case of the general existence question. The exhibited rank-five histories can be avoided by a winning strategy. In the larger ranks, the three tests hold at the endpoint of the constructed prefixes. Rank six for the completeness question, other higher-rank prefix realizations, and graphic online existence from the empty state in general remain open here.",
    "certificateSha256": "922fad64344541f0978681511b53b2af533359c59f52a210b77a4637945b45e8",
    "references": [
      {
        "label": "Guus P. Bollen (31 August 2014), Chapter 5, printed pp. 29–39",
        "url": "https://pure.tue.nl/ws/portalfiles/portal/47000103/784914-1.pdf#page=45"
      },
      {
        "label": "Guus P. Bollen and Jan Draisma (2015), Question 2.1 and Theorem 2.3",
        "url": "https://doi.org/10.1007/s10801-014-0562-1"
      },
      {
        "label": "Philip Hall (1935), Theorem 1",
        "url": "https://doi.org/10.1112/jlms/s1-10.37.26"
      },
      {
        "label": "Rosa Huang and Gian-Carlo Rota (1994), original written conjecture",
        "url": "https://doi.org/10.1016/0012-365X(94)90114-7"
      },
      {
        "label": "Anant Asthana and Shreev Goyal (1 November 2023), Conjecture 1.1 and §5",
        "url": "https://arxiv.org/abs/2310.19242v2"
      },
      {
        "label": "Markus Kirchweger, Manfred Scheucher and Stefan Szeider (2022), §§1.2 and 5.1",
        "url": "https://doi.org/10.4230/LIPIcs.SAT.2022.4"
      }
    ],
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24862039/files/bollen-conditions-online-graphic-rota-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24862039/files/bollen-conditions-online-graphic-rota-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "The sufficiency question for conditions (5.1), (5.2) and (5.4) is Bollen’s master’s thesis Conjecture 5.9; the Draisma–Bollen journal article treats a different online basis game.", "tier_reason": "The sufficiency question for conditions (5.1), (5.2) and (5.4) is Bollen’s master’s thesis Conjecture 5.9; the Draisma–Bollen journal article treats a different online basis game.", "status_before": "open_problem", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "generalized-conway-r5-infinite-concordance-order",
    "title": "Every nonzero twist of the generalized Conway knots C₅,ₙ has infinite smooth concordance order: a computer-assisted proof",
    "date": "2026-12-05",
    "published_at": "2026-12-05T10:05:34Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24859106",
    "summary": "Every nonzero twist in the r = 5 generalized Conway family has infinite order in smooth knot concordance.",
    "short_description": "Every nonzero twist in the r = 5 generalized Conway family has infinite order in smooth knot concordance.",
    "theorem": "For every integer n ≠ 0, the generalized Conway knot C₅,ₙ in the left panel of Figure 2 of Golla and Pinzón-Caicedo has infinite order in the smooth knot concordance group. Equivalently, every positive connected-sum multiple fails to bound a smooth disk in the standard four-ball.",
    "claim_note": "Computer-assisted and independently AI-reviewed. Exact finite matrix ranks are replayable. The infinite-family deductions received written AI review. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the mathematical reduction, wrote the code and manuscript, and ran the finite checks. A separate Codex session reviewed the proof and wrote the independent support, rank and bracket checks. Codex prepared the publication and replayed the release archive. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/ef6d437da9a9d216d358602b5dff7c8e12970992/research/generalized-conway-r5-infinite-concordance-order",
    "proofSource": "generalized-conway-r5-infinite-concordance-order.tex",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "proof_of_conjecture",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth concordance order, Khovanov homology, knot concordance",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo, Figure 2 (left)",
    "remainsOpen": "The theorem settles the fixed r = 5 branch of Conjecture 1.4. Earlier results establish the r = 2–4 branches. The nontrivial range with r of at least 6 remains open here.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026)",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026)",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Chiara Donatone, Marc Kegel, Lukas Lewark and Paula Truöl, The Conway knot has infinite concordance order (2026)",
        "url": "https://arxiv.org/abs/2606.30422v2"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov homology computations (2007)",
        "url": "https://doi.org/10.1142/S0218216507005294"
      },
      {
        "label": "Nathan M. Dunfield, Robert Lipshitz and Dirk Schütz, Local equivalence and refinements of Rasmussen’s s-invariant (2026)",
        "url": "https://doi.org/10.1112/topo.70056"
      },
      {
        "label": "Lisa Piccirillo, The Conway knot is not slice (2020)",
        "url": "https://doi.org/10.4007/annals.2020.191.2.5"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₃,ₙ (2026)",
        "url": "https://doi.org/10.5281/zenodo.24853170"
      },
      {
        "label": "Tomás Correia, Every nonzero twist of the generalized Conway knots C₃,ₙ has infinite smooth concordance order (2026)",
        "url": "https://doi.org/10.5281/zenodo.24856509"
      },
      {
        "label": "Tomás Correia, Every nonzero twist of the generalized Conway knots C₄,ₙ has infinite smooth concordance order (2026)",
        "url": "https://doi.org/10.5281/zenodo.24857849"
      },
      {
        "label": "Bryan Boehnke, Conan Gillis, Hanwen Liu and Shuhang Xue, The purely cosmetic surgery conjecture is true for the Kinoshita-Terasaka and Conway knot families (2020)",
        "url": "https://arxiv.org/abs/2009.00522v1"
      },
      {
        "label": "Peter Ozsváth and Zoltán Szabó, Knot Floer homology, genus bounds, and mutation (2004)",
        "url": "https://doi.org/10.1016/j.topol.2003.09.009"
      },
      {
        "label": "Peter Ozsváth and Zoltán Szabó, Holomorphic disks and genus bounds (2004)",
        "url": "https://doi.org/10.2140/gt.2004.8.311"
      }
    ],
    "certificateSha256": "5ca46bdd4fd3c8feb0b7d7ea00f55ef37a0327e045962744a8ecbfcb16a6462c",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24859106/files/generalized-conway-r5-infinite-concordance-order-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24859106/files/generalized-conway-r5-infinite-concordance-order-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Every integer n ≠ 0 gives C₅,ₙ of infinite smooth concordance order, completing the fixed r=5 family in Golla–Pinzón-Caicedo’s Conjecture 1.4 (arXiv:2609.22378v1, Figure 2) beyond the established r=2–4 families.", "tier_reason": "Full result under §2. Every integer n ≠ 0 gives C₅,ₙ of infinite smooth concordance order, completing the fixed r=5 family in Golla–Pinzón-Caicedo’s Conjecture 1.4 (arXiv:2609.22378v1, Figure 2) beyond the established r=2–4 families.", "status_before": "conjecture", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "generalized-conway-r4-infinite-concordance-order",
    "title": "Every nonzero twist of the generalized Conway knots C₄,ₙ has infinite smooth concordance order: a computer-assisted proof",
    "date": "2026-12-05",
    "published_at": "2026-12-05T09:03:35Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24857849",
    "summary": "Every nonzero twist in the r = 4 generalized Conway family has infinite order in smooth knot concordance.",
    "short_description": "Every nonzero twist in the r = 4 generalized Conway family has infinite order in smooth knot concordance.",
    "theorem": "For every integer n ≠ 0, the generalized Conway knot C₄,ₙ in the left panel of Figure 2 of Golla and Pinzón-Caicedo has infinite order in the smooth knot concordance group. Equivalently, every positive connected-sum multiple fails to bound a smooth disk in the standard four-ball.",
    "claim_note": "Computer-assisted and independently AI-reviewed. Exact finite matrix ranks are replayable. Two diagram-to-matrix paths agree on the twelve finite cases. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the mathematical reduction, code, computations and exposition. A separate Codex session reviewed the proof and wrote the independent rank and window checks. Codex prepared the publication and replayed the release archive. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/faa2ed6ee5088712390351ea7b1ab863718bd32d/research/generalized-conway-r4-infinite-concordance-order",
    "proofSource": "generalized-conway-r4-infinite-concordance-order.tex",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth concordance order, Khovanov homology, knot concordance",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo, Figure 2 (left)",
    "remainsOpen": "The theorem settles the r = 4 branch of Conjecture 1.4. Sano previously proved smooth non-sliceness at |n| = 1 up to mirror. The earlier r = 4 paper proved individual-copy smooth non-sliceness for every nonzero twist. The other unresolved branches and the general slice–ribbon question remain open.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026)",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026)",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Chiara Donatone, Marc Kegel, Lukas Lewark and Paula Truöl, The Conway knot has infinite concordance order (2026)",
        "url": "https://arxiv.org/abs/2606.30422v2"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov homology computations (2007)",
        "url": "https://doi.org/10.1142/S0218216507005294"
      },
      {
        "label": "Nathan M. Dunfield, Robert Lipshitz and Dirk Schütz, Local equivalence and refinements of Rasmussen’s s-invariant (2026)",
        "url": "https://doi.org/10.1112/topo.70056"
      },
      {
        "label": "Lisa Piccirillo, The Conway knot is not slice (2020)",
        "url": "https://doi.org/10.4007/annals.2020.191.2.5"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₃,ₙ (2026)",
        "url": "https://doi.org/10.5281/zenodo.24853170"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₄,ₙ (2026)",
        "url": "https://doi.org/10.5281/zenodo.24855640"
      },
      {
        "label": "Tomás Correia, Every nonzero twist of the generalized Conway knots C₃,ₙ has infinite smooth concordance order: a computer-assisted proof (2026)",
        "url": "https://doi.org/10.5281/zenodo.24856509"
      }
    ],
    "certificateSha256": "bbcf0c5884ce5f9112600430495c976615d686a878df80b45e8518eed9dbe85c",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24857849/files/generalized-conway-r4-infinite-concordance-order-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24857849/files/generalized-conway-r4-infinite-concordance-order-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Every integer n ≠ 0 gives C₄,ₙ of infinite smooth concordance order, completing the fixed r = 4 family of Golla–Pinzón-Caicedo’s Conjecture 1.4 (arXiv:2609.22378v1) beyond the individual-copy non-sliceness in Sano’s Theorem 3 (arXiv:2612.02249v1) and the Stage 3 release (doi:10.5281/zenodo.24855640).", "tier_reason": "Full result under §2. Every integer n ≠ 0 gives C₄,ₙ of infinite smooth concordance order, completing the fixed r = 4 family of Golla–Pinzón-Caicedo’s Conjecture 1.4 (arXiv:2609.22378v1) beyond the individual-copy non-sliceness in Sano’s Theorem 3 (arXiv:2612.02249v1) and the Stage 3 release (doi:10.5281/zenodo.24855640).", "status_before": "conjecture", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "generalized-conway-r3-infinite-concordance-order",
    "title": "Infinite smooth concordance order for generalized Conway knots with 3 ≤ r ≤ 20 and every nonzero twist (computer-assisted)",
    "date": "2026-12-05",
    "published_at": "2026-12-05T13:16:13Z",
    "edition": "4.1",
    "doi": "10.5281/zenodo.24877129",
    "previousDoi": "10.5281/zenodo.24861299",
    "summary": "Every generalized Conway knot with 3 ≤ r ≤ 20 and a nonzero twist has infinite order in smooth knot concordance.",
    "short_description": "Every generalized Conway knot with 3 ≤ r ≤ 20 and a nonzero twist has infinite order in smooth knot concordance.",
    "theorem": "Let $C_{r,n}$ be the generalized Conway knot in Figure 2 left of Golla and Pinzón-Caicedo. For every integer $3\\le r\\le20$ and every integer $n\\ne0$, $C_{r,n}$ has infinite order in smooth knot concordance. In particular, no positive connected-sum power bounds a smooth disk in $B^4$.",
    "claim_note": "Machine-reviewed only. Independently AI-reviewed written proof with exact finite checks. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition. A separate Codex session reviewed the mathematics and replayed the certificates. OpenAI Responses API (GPT-6.2 Sol) prepared the publication edition, and a fresh OpenAI Codex (GPT-6) session checked and released it.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d5f11b797424f244eebb201a6710c1a86f7d8c12/research/generalized-conway-r3-infinite-concordance-order/v4.1",
    "proofSource": "STAGE-10-CONSOLIDATION.md",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth concordance order, Khovanov homology",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo posed Conjecture 1.4. The knot convention is their Figure 2, left panel.",
    "remainsOpen": "The result is full for the retained fixed r = 3 branch and partial for the two-parameter conjecture. Nontrivial branches starting at r = 21 and the general smooth slice–ribbon conjecture remain open here.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026), Conjecture 1.4 and Figure 2",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Chiara Donatone, Marc Kegel, Lukas Lewark and Paula Truöl, The Conway knot has infinite concordance order (2026), Remark 20",
        "url": "https://arxiv.org/abs/2606.30422v2"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026), Theorems 3 and 5.42",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Bryan Boehnke, Conan Gillis, Hanwen Liu and Shuhang Xue, The purely cosmetic surgery conjecture is true for the Kinoshita-Terasaka and Conway knot families (2020), §§3 and 3.3",
        "url": "https://arxiv.org/abs/2009.00522v1"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov Homology Computations (2007), Lemmas 4.1 and 4.2",
        "url": "https://doi.org/10.1142/S0218216507005294"
      },
      {
        "label": "Nathan M. Dunfield, Robert Lipshitz and Dirk Schütz, Local equivalence and refinements of Rasmussen’s s-invariant (2025), Lemma 2.15",
        "url": "https://arxiv.org/abs/2312.09114v3"
      },
      {
        "label": "Chris McDaniel, Shujian Chen, Anthony Iarrobino and Pedro Macias Marques, Free extensions and Lefschetz properties, with an application to rings of relative coinvariants (2018), Lemma 2.12",
        "url": "https://arxiv.org/abs/1807.05869v2"
      },
      {
        "label": "Peter Ozsváth and Zoltán Szabó, Knot Floer homology, genus bounds, and mutation (2004), Theorem 1.2",
        "url": "https://doi.org/10.1016/j.topol.2003.09.009"
      },
      {
        "label": "Lisa Piccirillo, The Conway knot is not slice (2020)",
        "url": "https://doi.org/10.4007/annals.2020.191.2.5"
      }
    ],
    "certificateSha256": "b1fd23d86d8b7a126cc317660118cd5a2775ac2f2f7411a017090ee090e54039",
    "files": [
      {"label": "Corrected version 2 PDF", "url": "https://zenodo.org/records/24877129/files/conway-v2-corrected.pdf?download=1"},
      {"label": "Corrected version 3 PDF", "url": "https://zenodo.org/records/24877129/files/conway-v3-corrected.pdf?download=1"},
      {
        "label": "Full proof, certificates and replay code",
        "url": "https://zenodo.org/records/24877129/files/generalized-conway-order-r3-through-r20-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. For every n≠0 the knots C_{3,n} have infinite smooth concordance order, completing the fixed r=3 family left open by Golla and Pinzón-Caicedo’s Conjecture 1.4 (https://arxiv.org/html/2609.22378v1#S1.SS1, https://doi.org/10.5281/zenodo.24856509).", "tier_reason": "Full result under §2. For every n≠0 the knots C_{3,n} have infinite smooth concordance order, completing the fixed r=3 family left open by Golla and Pinzón-Caicedo’s Conjecture 1.4 (https://arxiv.org/html/2609.22378v1#S1.SS1, https://doi.org/10.5281/zenodo.24856509).", "status_before": "conjecture", "scope": "full", "version_of": "10.5281/zenodo.24861299", "precedence": "first_known"}
  },
  {
    "slug": "generalized-conway-r4-nonzero-twists",
    "title": "A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₄,ₙ",
    "date": "2026-12-05",
    "published_at": "2026-12-05T07:21:39Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24855640",
    "summary": "Every nonzero twist in the r = 4 generalized Conway family is smoothly non-slice.",
    "short_description": "Every nonzero twist in the r = 4 generalized Conway family is smoothly non-slice.",
    "theorem": "For every integer n ≠ 0, the generalized Conway knot C₄,ₙ in Figure 2 left of Golla and Pinzón-Caicedo fails to bound a smooth disk in the standard four-ball. In particular, each of these knots is non-ribbon.",
    "claim_note": "Computer-assisted and independently AI-reviewed. Exact finite matrix ranks are replayable. The complete diagram-to-operator runs share one backend. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the reduction, code and exposition, performed an independent machine review and cross-checks in a separate session, and prepared the publication. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d208fccbe88a1e24929c2610db926164a7755db2/research/generalized-conway-r4-nonzero-twists",
    "proofSource": "generalized-conway-r4-nonzero-twists.tex",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth sliceness, Khovanov homology, knot concordance",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo, Figure 2 (left)",
    "remainsOpen": "The theorem classifies smooth sliceness for the nonzero twists in the r = 4 branch. Sano previously proved the case |n| = 1 up to mirror. Smooth concordance orders at r = 4 and the general slice–ribbon question remain open in the sources checked.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026)",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026)",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Chiara Donatone, Marc Kegel, Lukas Lewark and Paula Truöl, The Conway knot has infinite concordance order (2026)",
        "url": "https://arxiv.org/abs/2606.30422v2"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov Homology Computations (2007)",
        "url": "https://doi.org/10.1142/S0218216507005294"
      },
      {
        "label": "Nathan M. Dunfield and Sherry Gong, Ribbon concordances and slice obstructions: experiments and examples (2025)",
        "url": "https://arxiv.org/abs/2512.21825v1"
      },
      {
        "label": "Peter Ozsváth and Zoltán Szabó, Knot Floer homology, genus bounds, and mutation (2004)",
        "url": "https://doi.org/10.1016/j.topol.2003.09.009"
      },
      {
        "label": "Lisa Piccirillo, The Conway knot is not slice (2020)",
        "url": "https://doi.org/10.4007/annals.2020.191.2.5"
      },
      {
        "label": "Tomás Correia, A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₃,ₙ (2026)",
        "url": "https://doi.org/10.5281/zenodo.24853170"
      }
    ],
    "certificateSha256": "3f16a9bb76916addd4c371d976a4ce63bd443b02f99b6cfb5da9e220c37d0930",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24855640/files/generalized-conway-r4-nonzero-twists-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24855640/files/generalized-conway-r4-nonzero-twists-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Smooth non-sliceness for every nonzero twist of C₄,ₙ completes the r=4 branch of Golla–Pinzón-Caicedo Figure 2 beyond the single absolute parameter in Sano’s Theorem 3 (arXiv:2609.22378v1 and arXiv:2612.02249v1).", "tier_reason": "Full result under §2. Smooth non-sliceness for every nonzero twist of C₄,ₙ completes the r=4 branch of Golla–Pinzón-Caicedo Figure 2 beyond the single absolute parameter in Sano’s Theorem 3 (arXiv:2609.22378v1 and arXiv:2612.02249v1).", "status_before": "open_problem", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "dunfield-census-lower-bounds",
    "title": "Computer-assisted census bounds: at least 111,445 non-left-orderable fundamental groups and at least 191,594 three-way equivalences among Dunfield’s 307,301 distinct hyperbolic rational homology 3-spheres",
    "date": "2026-12-05",
    "published_at": "2026-12-05T08:19:28Z",
    "edition": "1.2",
    "doi": "10.5281/zenodo.24856717",
    "previousDoi": "10.5281/zenodo.24855766",
    "summary": "Dunfield’s census has at least 111,445 non-left-orderable fundamental groups and at least 191,594 cases of the L-space conjecture’s three-way equivalence.",
    "short_description": "Dunfield’s census has at least 111,445 non-left-orderable fundamental groups and at least 191,594 cases of the L-space conjecture’s three-way equivalence.",
    "theorem": "Among the 307,301 distinct hyperbolic rational homology 3-spheres in Dunfield’s census, at least 111,445 have non-left-orderable fundamental group. For at least 191,594 census members the three statements in Dunfield’s Conjecture 1.2 are equivalent. Every primitive slope in the closed archived F₂ L-space intervals of o9_20903 and t06728 gives a filling with non-left-orderable fundamental group.",
    "claim_note": "Computer-verified and independently replayed. Human expert review and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the mathematical reduction and code, ran the computation and drafted the technical note. A separate Codex session reviewed the mathematics and independently replayed the checks. Codex (GPT-6 family) prepared this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/c0805a3f50c5d12347f36194d4ab0834b08afcff/research/dunfield-census-lower-bounds/v1.2",
    "proofSource": "dunfield-census-lower-bounds.tex",
    "source": "literature",
    "source_url": "https://doi.org/10.2140/gt.2020.24.2075",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Low-dimensional topology",
    "keywords": "left-orderability, L-space conjecture, hyperbolic 3-manifolds, Dehn filling, census",
    "sourceCredit": "Steven Boyer, Cameron McA. Gordon and Liam Watson (orderability conjecture); Peter Ozsváth, Zoltán Szabó and András Juhász (foliation condition); Nathan M. Dunfield (census and formulation used here)",
    "remainsOpen": "The computation uses Dunfield’s archived census, hyperbolicity, distinctness and Floer inputs, and SnapPy 3.3.2 for marked groups and triangulations. Complementary slope arcs, remaining census classifications and the general L-space conjecture remain open here.",
    "certificateSha256": "902c73317fa955da532d8d597f36b4dbe75810a517c7a418977bd0a9cb11dbc4",
    "references": [
      {
        "label": "Boyer, Gordon and Watson (2013), Conjecture 3",
        "url": "https://doi.org/10.1007/s00208-012-0852-7"
      },
      {
        "label": "Juhász (2014), Conjecture 5",
        "url": "https://arxiv.org/abs/1310.3418v3"
      },
      {
        "label": "Dunfield (2020), Theorems 1.6 and 5.1 and Remark 5.6",
        "url": "https://doi.org/10.2140/gt.2020.24.2075"
      },
      {
        "label": "Dunfield (2019), Census data, v1.0",
        "url": "https://doi.org/10.7910/DVN/LCYXPO"
      },
      {
        "label": "Calegari and Dunfield (2003), §8 and the census table",
        "url": "https://doi.org/10.1007/s00222-002-0271-6"
      },
      {
        "label": "Correia (5 December 2026), version 1.1",
        "url": "https://doi.org/10.5281/zenodo.24855766"
      },
      {
        "label": "Santoro (2024), Theorem 1.5 and Proposition 4.8",
        "url": "https://doi.org/10.2140/agt.2024.24.3455"
      },
      {
        "label": "Clay and Lu (2 May 2025), Theorem 1.2",
        "url": "https://arxiv.org/abs/2505.01564v1"
      },
      {
        "label": "Nie (31 March 2020), Theorem 1.5",
        "url": "https://arxiv.org/abs/2003.14296v1"
      },
      {
        "label": "Hanselman, Rasmussen, Rasmussen and Watson (2020), Theorem 2",
        "url": "https://arxiv.org/abs/1508.05911v3"
      },
      {
        "label": "Boyer and Clay (2017), Theorems 1.1–1.2",
        "url": "https://doi.org/10.1016/j.aim.2017.01.026"
      },
      {
        "label": "Rasmussen and Rasmussen (2017), Theorem 1.6",
        "url": "https://doi.org/10.1016/j.aim.2017.10.014"
      },
      {
        "label": "Li (2026), Theorem 17 and §4.3",
        "url": "https://doi.org/10.4230/LIPIcs.SoCG.2026.73"
      }
    ],
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24856717/files/dunfield-census-lower-bounds-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24856717/files/dunfield-census-lower-bounds-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "The fixed 307,301-manifold census gains 505 verified rows against Dunfield’s Theorems 1.6 and 5.1, reaching 111,445 non-left-orderable groups and 191,594 three-way equivalences, both below a 1% relative improvement.", "tier_reason": "The fixed 307,301-manifold census gains 505 verified rows against Dunfield’s Theorems 1.6 and 5.1, reaching 111,445 non-left-orderable groups and 191,594 three-way equivalences, both below a 1% relative improvement.", "status_before": "conjecture", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "generalized-conway-nonzero-twists",
    "title": "A computer-assisted proof of smooth non-sliceness for every nonzero twist of the generalized Conway knots C₃,ₙ",
    "date": "2026-12-05",
    "published_at": "2026-12-05T04:51:56Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24853170",
    "summary": "Every nonzero twist in the r = 3 generalized Conway family is smoothly non-slice.",
    "short_description": "Every nonzero twist in the r = 3 generalized Conway family is smoothly non-slice.",
    "theorem": "For every integer n ≠ 0, the generalized Conway knot C₃,ₙ in Figure 2 left of Golla and Pinzón-Caicedo fails to bound a smooth disk in the standard four-ball. In particular, each of these knots is non-ribbon.",
    "claim_note": "Computer-assisted and independently AI-reviewed. Exact finite matrix ranks are replayable. The seed regenerations share one backend. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6 family) developed the reduction, code and exposition, performed an independent machine review and cross-checks in a separate session, and prepared the publication. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a438c0a17a24b493c4a05f191f758d9163b2aebd/research/generalized-conway-nonzero-twists",
    "proofSource": "generalized-conway-nonzero-twists.tex",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth sliceness, Khovanov homology, knot concordance",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo, Figure 2 (left)",
    "remainsOpen": "The theorem completes smooth sliceness for the nonzero twists in the r = 3 branch. Sano previously proved the cases n = 1, 2, 3 up to mirror. Smooth concordance orders at r = 3 and the general slice–ribbon question remain open in the sources checked.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026)",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026)",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Chiara Donatone, Marc Kegel, Lukas Lewark and Paula Truöl, The Conway knot has infinite concordance order (2026)",
        "url": "https://arxiv.org/abs/2606.30422v2"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov Homology Computations (2007)",
        "url": "https://doi.org/10.1142/S0218216507005294"
      },
      {
        "label": "Andrew Lobb, 2-strand twisting and knots with identical quantum knot homologies (2014)",
        "url": "https://doi.org/10.2140/gt.2014.18.873"
      }
    ],
    "certificateSha256": "53c542059bbed2917f78b981d17da72c7647538148f48ab4c5c0fb708a155780",
    "files": [
      {
        "label": "Download certificates and replay code",
        "url": "https://zenodo.org/records/24853170/files/generalized-conway-nonzero-twists-certificates.tar.gz?download=1"
      },
      {
        "label": "Download LaTeX and BibTeX sources",
        "url": "https://zenodo.org/records/24853170/files/generalized-conway-nonzero-twists-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. Every nonzero-twist C₃,ₙ of Golla–Pinzón-Caicedo Figure 2 is smoothly non-slice, completing the r=3 sliceness family beyond the three cases in Sano’s Theorem 3 (arXiv:2609.22378v1 and arXiv:2612.02249v1).", "tier_reason": "Full result under §2. Every nonzero-twist C₃,ₙ of Golla–Pinzón-Caicedo Figure 2 is smoothly non-slice, completing the r=3 sliceness family beyond the three cases in Sano’s Theorem 3 (arXiv:2609.22378v1 and arXiv:2612.02249v1).", "status_before": "open_problem", "scope": "full", "precedence": "first_known"}
  },
  {
    "slug": "geodetic-blocks-diameter-three-order-31",
    "title": "No 31-vertex geodetic block of diameter exactly three and minimum degree at least three",
    "date": "2026-12-05",
    "published_at": "2026-12-05T04:38:59Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24853026",
    "summary": "No 31-vertex 2-connected geodetic graph has diameter exactly three and minimum degree at least three.",
    "short_description": "No 31-vertex 2-connected geodetic graph has diameter exactly three and minimum degree at least three.",
    "theorem": "There is no finite simple 2-connected graph on 31 vertices with a unique shortest path between each vertex pair, diameter exactly three, and minimum degree at least three.",
    "claim_note": "Computer-verified and independently machine-reviewed. Both implementations share the reduction and symmetry argument. No Lean certificate or human expert verification.",
    "aiUse": "OpenAI Codex (GPT-6 family) assisted the implementation, execution, literature checks, exposition and independent red-team review. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a1e33d20e33593e3adb0a646cfe054621fbc8094/research/geodetic-blocks-diameter-three-order-31",
    "source": "literature",
    "source_url": "https://doi.org/10.1016/j.ejc.2023.103886",
    "result_type": "exact_values",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "geodetic graphs, diameter three, exhaustive search, graph census",
    "sourceCredit": "Asaf Etgar and Nati Linial, Problem 1",
    "remainsOpen": "Together with the published censuses through order 30, this makes 32 the lower bound for an example in Etgar and Linial’s Problem 1. Existence at orders 32 and above remains open in the literature checked.",
    "references": [
      {
        "label": "Asaf Etgar and Nati Linial, On the connectivity and diameter of geodetic graphs, Problem 1 (2024)",
        "url": "https://doi.org/10.1016/j.ejc.2023.103886"
      },
      {
        "label": "K. R. Parthasarathy and N. Srinivasan, Geodetic blocks of diameter three (1984)",
        "url": "https://doi.org/10.1007/BF02579221"
      },
      {
        "label": "Florian Stober and Armin Weiß, Geodetic Graphs: Experiments and New Constructions (2026)",
        "url": "https://doi.org/10.37236/13950"
      },
      {
        "label": "Tomás Correia, No 30-vertex geodetic block of diameter exactly three and minimum degree at least three (2026)",
        "url": "https://doi.org/10.5281/zenodo.24852047"
      }
    ],
    "files": [
      {
        "label": "Primary search transcripts",
        "url": "https://zenodo.org/records/24853026/files/primary31.tar.gz?download=1"
      },
      {
        "label": "Independent search transcripts",
        "url": "https://zenodo.org/records/24853026/files/independent31.tar.gz?download=1"
      },
      {
        "label": "Replay sources and evidence",
        "url": "https://zenodo.org/records/24853026/files/geodetic-blocks-diameter-three-order-31-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Partial result of a Tier B problem under §2. Etgar and Linial ask whether a geodetic block of diameter exactly three and minimum degree at least three exists at any order (Problem 1, doi:10.1016/j.ejc.2023.103886). There are zero finite simple 2-connected geodetic graphs on 31 vertices with diameter exactly three and minimum degree at least three, extending the published order-30 census (doi:10.5281/zenodo.24852047) for Etgar–Linial Problem 1 (doi:10.1016/j.ejc.2023.103886).", "tier_reason": "Partial result of a Tier B problem under §2. Etgar and Linial ask whether a geodetic block of diameter exactly three and minimum degree at least three exists at any order (Problem 1, doi:10.1016/j.ejc.2023.103886). There are zero finite simple 2-connected geodetic graphs on 31 vertices with diameter exactly three and minimum degree at least three, extending the published order-30 census (doi:10.5281/zenodo.24852047) for Etgar–Linial Problem 1 (doi:10.1016/j.ejc.2023.103886).", "status_before": "open_problem", "scope": "partial", "precedence": "first_known"}
  },
  {
    "slug": "clay-lu-positive-surgery-bound",
    "title": "Non-left-orderability of Clay–Lu fillings at finite rational slopes r₁ ≥ 2n+1 and r₂ ≥ 2 for n ≥ 1",
    "date": "2026-12-05",
    "published_at": "2026-12-05T03:29:33Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24852328",
    "summary": "Clay–Lu fillings have non-left-orderable fundamental groups for finite rational slopes r₁ ≥ 2n+1 and r₂ ≥ 2, with the torus knot first and n ≥ 1.",
    "short_description": "Clay–Lu fillings have non-left-orderable fundamental groups for finite rational slopes r₁ ≥ 2n+1 and r₂ ≥ 2, with the torus knot first and n ≥ 1.",
    "theorem": "For each integer n ≥ 1 and finite rational r₁ ≥ 2n+1 and r₂ ≥ 2, the fundamental group of (r₁, r₂)-surgery on Clay–Lu’s Figure 1 link ℒₙ is non-left-orderable. The first slope is on the T(2, 2n+1) component and the second on the unknot, in Clay–Lu’s framed coordinates.",
    "claim_note": "Written proof with independent AI review and finite exact word checks. Human expert review and Lean verification are pending.",
    "aiUse": "OpenAI Codex (GPT-6.2) found and generalized the word calculation, developed the endpoint argument and drafted the proof. A separate Codex session (GPT-6) reviewed it and implemented an independent audit. Codex (GPT-6 family) checked precedence and prepared this edition.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/df5badb5c981b5e9a7fc327b6c659f8eedda7066/research/clay-lu-positive-surgery-bound",
    "source": "literature",
    "source_url": "https://arxiv.org/html/2505.01564v1#S1",
    "result_type": "bound",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Low-dimensional topology",
    "keywords": "Dehn surgery, left-orderability, L-space conjecture, link groups",
    "sourceCredit": "Adam Clay and Junyu Lu",
    "remainsOpen": "Clay and Lu (2 May 2025, Theorem 1.1) and Lu (2026, Theorem 6.1.7) proved the open rectangle r₁ > 2n+2 and r₂ > 2. Clay–Lu’s Lemma 4.4 also yields r₁ = 2n+2 for r₂ > 2. The strip r₁ ≥ 2n+1 and 1 < r₂ < 2 remains open in the Clay–Lu positive-slope prediction.",
    "references": [
      {
        "label": "Source and posers: Adam Clay and Junyu Lu, Order-detection and non-left-orderable surgeries on links (2025)",
        "url": "https://arxiv.org/html/2505.01564v1#S1"
      },
      {
        "label": "Written statement credit: Tomás Correia’s AI-assisted research",
        "url": "https://github.com/Toolbloxindex/solved-problems/tree/df5badb5c981b5e9a7fc327b6c659f8eedda7066/research/clay-lu-positive-surgery-bound"
      },
      {
        "label": "Fan Ding, Youlin Li and Zhongtao Wu, Nonexistence and existence of fillable contact structures on 3-manifolds (2025 revision)",
        "url": "https://arxiv.org/abs/2111.02151v3"
      },
      {
        "label": "Louise Moser, Elementary surgery along a torus knot (1971)",
        "url": "https://doi.org/10.2140/pjm.1971.38.737"
      },
      {
        "label": "Steven Boyer, Cameron McA. Gordon and Liam Watson, On L-spaces and left-orderable fundamental groups (2013)",
        "url": "https://arxiv.org/abs/1107.5016v1"
      }
    ],
    "files": [
      {
        "label": "Proof sources and word replay",
        "url": "https://zenodo.org/records/24852328/files/clay-lu-positive-surgery-bound-sources.zip?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Partial result of a Tier B problem under §2. The full positive-slope prediction for this family asks for non-left-orderability at every finite rational r1≥2n+1 and r2≥1 for n≥1, as stated in Clay–Lu §1 (https://arxiv.org/html/2505.01564v1#S1) and Lu Remark 6.1.8 (https://mspace.lib.umanitoba.ca/server/api/core/bitstreams/8aca54a0-cf6b-480e-a034-f5670c7ae88b/content#page=96). For each n≥1 the result extends the non-left-orderability bound for finite rational fillings on Clay–Lu’s Figure 1 link from r1>2n+2 and r2>2 in Clay–Lu Theorem 1.1 (https://arxiv.org/html/2505.01564v1#S1) and Lu Theorem 6.1.7 (https://mspace.lib.umanitoba.ca/server/api/core/bitstreams/8aca54a0-cf6b-480e-a034-f5670c7ae88b/content#page=95) to r1≥2n+1 and r2≥2 in torus-knot-first coordinates.", "tier_reason": "Partial result of a Tier B problem under §2. The full positive-slope prediction for this family asks for non-left-orderability at every finite rational r1≥2n+1 and r2≥1 for n≥1, as stated in Clay–Lu §1 (https://arxiv.org/html/2505.01564v1#S1) and Lu Remark 6.1.8 (https://mspace.lib.umanitoba.ca/server/api/core/bitstreams/8aca54a0-cf6b-480e-a034-f5670c7ae88b/content#page=96). For each n≥1 the result extends the non-left-orderability bound for finite rational fillings on Clay–Lu’s Figure 1 link from r1>2n+2 and r2>2 in Clay–Lu Theorem 1.1 (https://arxiv.org/html/2505.01564v1#S1) and Lu Theorem 6.1.7 (https://mspace.lib.umanitoba.ca/server/api/core/bitstreams/8aca54a0-cf6b-480e-a034-f5670c7ae88b/content#page=95) to r1≥2n+1 and r2≥2 in torus-knot-first coordinates.", "status_before": "conjecture", "scope": "partial"}
  },
  {
    "slug": "geodetic-blocks-diameter-three-order-30",
    "title": "No 30-vertex geodetic block of diameter exactly three and minimum degree at least three",
    "date": "2026-12-05",
    "published_at": "2026-12-05T03:02:02Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24852047",
    "summary": "No 30-vertex 2-connected geodetic graph has diameter exactly three and minimum degree at least three.",
    "short_description": "No 30-vertex 2-connected geodetic graph has diameter exactly three and minimum degree at least three.",
    "theorem": "There is no finite simple 2-connected graph on 30 vertices with a unique shortest path between each vertex pair, diameter exactly three, and minimum degree at least three.",
    "claim_note": "Computer-verified by two implementations with a shared reduction. No Lean certificate or human expert verification.",
    "aiUse": "OpenAI Codex (GPT-6 family) assisted the implementation, execution, literature checks, exposition and independent red-team review. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/83167d1dfd9a249b4a7fb8c5ce2cabbd154edbcf/research/geodetic-blocks-diameter-three-order-30",
    "source": "literature",
    "source_url": "https://doi.org/10.1016/j.ejc.2023.103886",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "geodetic graphs, diameter three, exhaustive search, graph census",
    "sourceCredit": "Asaf Etgar and Nati Linial, Problem 1",
    "remainsOpen": "Together with the published censuses through order 29, this makes 31 the lower bound for an example in Etgar and Linial’s Problem 1. Existence at larger orders remains open.",
    "references": [
      {
        "label": "Asaf Etgar and Nati Linial, On the connectivity and diameter of geodetic graphs, Problem 1 (2024)",
        "url": "https://doi.org/10.1016/j.ejc.2023.103886"
      },
      {
        "label": "K. R. Parthasarathy and N. Srinivasan, Geodetic blocks of diameter three (1984)",
        "url": "https://doi.org/10.1007/BF02579221"
      },
      {
        "label": "Florian Stober and Armin Weiß, Geodetic Graphs: Experiments and New Constructions (2026)",
        "url": "https://doi.org/10.37236/13950"
      },
      {
        "label": "Tomás Correia, A computer-verified census of geodetic blocks of diameter three beyond order 25 (2026)",
        "url": "https://doi.org/10.5281/zenodo.24845422"
      }
    ],
    "files": [
      {
        "label": "Primary search transcripts",
        "url": "https://zenodo.org/records/24852047/files/primary30.tar.gz?download=1"
      },
      {
        "label": "Independent search transcripts",
        "url": "https://zenodo.org/records/24852047/files/independent30.tar.gz?download=1"
      },
      {
        "label": "Replay sources and evidence",
        "url": "https://zenodo.org/records/24852047/files/geodetic-blocks-diameter-three-order-30-sources.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "C", "importance_reason": "Partial result of a Tier B problem under §2. Etgar and Linial ask whether a geodetic block of diameter exactly three and minimum degree at least three exists at any order (Problem 1, doi:10.1016/j.ejc.2023.103886). There are zero finite simple 2-connected geodetic graphs on 30 vertices with diameter exactly three and minimum degree at least three, extending the published census (doi:10.5281/zenodo.24845422) for Etgar–Linial Problem 1 (doi:10.1016/j.ejc.2023.103886).", "tier_reason": "Partial result of a Tier B problem under §2. Etgar and Linial ask whether a geodetic block of diameter exactly three and minimum degree at least three exists at any order (Problem 1, doi:10.1016/j.ejc.2023.103886). There are zero finite simple 2-connected geodetic graphs on 30 vertices with diameter exactly three and minimum degree at least three, extending the published census (doi:10.5281/zenodo.24845422) for Etgar–Linial Problem 1 (doi:10.1016/j.ejc.2023.103886).", "status_before": "open_problem", "scope": "partial"}
  },
  {
    "slug": "geodetic-blocks-diameter-three",
    "title": "A computer-verified census of geodetic blocks of diameter three beyond order 25",
    "date": "2026-12-04",
    "published_at": "2026-12-04T21:08:12Z",
    "edition": "1.0",
    "doi": "10.5281/zenodo.24845422",
    "claim_note": "Computer-verified, two independent implementations, no human expert check.",
    "short_description": "No 2-connected geodetic graph of diameter three and minimum degree at least three has 26, 27, 28, or 29 vertices.",
    "summary": "No 2-connected geodetic graph of diameter three and minimum degree at least three has 26, 27, 28, or 29 vertices.",
    "sourceCredit": "Stober and Weiß",
    "remainsOpen": "The existence of a graph with these properties at order 30 or above remains open.",
    "references": [{"label": "Stober and Weiß, Geodetic graphs: experiments and new constructions", "url": "https://doi.org/10.1016/j.ejc.2023.103886"}],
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
    "title": "Every finite planar cover of K₁,₂,₂,₂ has fold at least 30",
    "date": "2026-12-05",
    "published_at": "2026-12-05T10:54:13Z",
    "edition": "7.2",
    "doi": "10.5281/zenodo.24877091",
    "previousDoi": "10.5281/zenodo.24854580",
    "summary": "Every finite planar cover of K₁,₂,₂,₂ has fold at least 30.",
    "short_description": "Every finite planar cover of K₁,₂,₂,₂ has fold at least 30.",
    "theorem": "Every finite planar cover of $K_{1,2,2,2}$ has positive fold divisible by six and fold at least 30. In particular, folds 26 and 28 are impossible.",
    "claim_note": "Machine-reviewed only. Independent AI review reproduced all 100 witness relations on 531,441 states and rejected 18 altered controls. Human expert and Lean verification remain outstanding. The review did not rerun the full fold-30 branch traversals.",
    "aiUse": "OpenAI Codex (GPT-6 family) reconstructed the witness, developed the structural reductions, wrote and ran checkers, prepared the exposition and independently red-teamed the result. Claude directed the campaign. OpenAI Codex prepared this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/d5f11b797424f244eebb201a6710c1a86f7d8c12/research/negami-fold14",
    "proofSource": "edition-v7/PROOF.md",
    "source": "literature",
    "source_url": "https://doi.org/10.1016/0012-365X(88)90090-8",
    "result_type": "bound",
    "assurance": "exact_computation",
    "subject_area": "05 Combinatorics",
    "subject": "Graph theory",
    "keywords": "Negami conjecture, planar cover, graph theory, computer-assisted proof",
    "sourceCredit": "Seiya Negami posed the planar cover conjecture. Statement for this edition by Tomás Correia. Josse van Dobben de Bruyn announced six-divisibility on 23 June 2025 at GEMS for joint work with David E. Roberson, with credit to related work by Slofstra and Zhang. The archived witness is an independent reconstruction of the announced result. The original proof route was unavailable for comparison. The announced divisibility and the project’s exclusions at folds 18 and 24 together give the fold-30 lower bound. Version 7 credits the 2025 announcement, which already excludes folds 14, 16, 20, 22, 26 and 28. Earlier editions retain their version DOIs, including the independent exclusions at folds 18 and 24.",
    "remainsOpen": "Fold 30 and the existence of a finite planar cover remain open.",
    "references": [
      {
        "label": "Seiya Negami, The spherical genus and virtually planar graphs (1988)",
        "url": "https://doi.org/10.1016/0012-365X(88)90090-8"
      },
      {
        "label": "Josse van Dobben de Bruyn and David E. Roberson, Harmonic homomorphisms, leaking non-abelian flows, and Negami’s conjecture, GEMS 2025 (23 June), talk presented by van Dobben de Bruyn",
        "url": "https://www.savbb.sk/conf/gems25/abstracts.html"
      },
      {
        "label": "William Slofstra and Lu-Ming Zhang, Operator solutions of linear systems and small cancellation, Lemma 3.10 (2024)",
        "url": "https://arxiv.org/abs/2412.10305v2"
      },
      {
        "label": "Dan Archdeacon and R. Bruce Richter, On the parity of planar covers (1990)",
        "url": "https://doi.org/10.1002/jgt.3190140208"
      },
      {
        "label": "Dickson Y. B. Annor, Yuri Nikolayevsky and Michael S. Payne, K₁,₂,₂,₂ has no n-fold planar cover for n < 14 (2025)",
        "url": "https://doi.org/10.1007/s00373-025-02983-w"
      },
      {
        "label": "Tomás Correia, Version 5, exclusion at fold 18 carried forward (2026)",
        "url": "https://doi.org/10.5281/zenodo.24852498"
      },
      {
        "label": "Tomás Correia, Version 6, exclusion below fold 26 (2026)",
        "url": "https://doi.org/10.5281/zenodo.24854580"
      }
    ],
    "files": [
      {
        "label": "Replay sources and verification evidence",
        "url": "https://zenodo.org/records/24877091/files/negami-fold30-sources.tar.gz?download=1"
      }
    ],
    "certificateSha256": "2ffc527f714649544ac86a7936d8ee0a5669cb6de4cb395cd40c88ff9f2160d5",
    ...{"importance_tier": "B", "importance_reason": "The fold-30 lower bound for Negami’s conjecture uses the project’s exclusions at folds 18 and 24 alongside the external six-divisibility theorem.", "tier_reason": "The fold-30 lower bound for Negami’s conjecture uses the project’s exclusions at folds 18 and 24 alongside the external six-divisibility theorem.", "status_before": "conjecture", "scope": "partial", "precedence": "first_known"}
  },
  {
    slug: "integer-complexity-a52",
    title: "Integer complexity of 2ᵃ 3ᵇ through a = 52 (computer-verified)",
    date: "2026-12-04",
    published_at: "2026-12-04T19:29:06Z",
    sourceCredit: "Harry Altman",
    remainsOpen: "The result leaves the all-b bound open at exponents a above 52.",
    references: [
      { label: "Altman, Integer Complexity: Algorithms and Computational Results", url: "https://arxiv.org/abs/1606.03635v2" },
      { label: "Altman, Integer Complexity: Representing Numbers of Bounded Defect", url: "https://doi.org/10.1016/j.tcs.2016.09.005" },
    ],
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
    claim_note: "Computer-verified result: two independently implemented pipelines agree on all 3,672,706 frontier records, with replayable certificates. Human expert review is pending.",
    short_description: "We prove that the integer complexity of 2ᵃ 3ᵇ is 2a + 3b for integers 0 ≤ a ≤ 52 and b ≥ 0 with a + b > 0.",
    summary: "We prove that the integer complexity of 2ᵃ 3ᵇ is 2a + 3b for integers 0 ≤ a ≤ 52 and b ≥ 0 with a + b > 0. The calculation extends Harry Altman’s published all-b bound a ≤ 48 using his low-defect polynomial covers and two independently implemented exhaustive searches with matching replayable certificates.",
    theorem: "For all nonnegative integers $a$ and $b$ with $a \\leq 52$ and $a+b>0$, the integer complexity of $2^a3^b$ is $2a+3b$. The paper extends Harry Altman’s published bound using his low-defect polynomial method. [Altman, Theorem 1.6 (arXiv v2)](https://arxiv.org/abs/1606.03635v2).",
    aiUse: "OpenAI Codex derived the specialized reduction from Altman’s method, implemented and cross-checked the computation, drafted the exposition, and reviewed the replay evidence. Tomás Correia takes responsibility for the content as published.",
    repository: "https://github.com/Toolbloxindex/solved-problems/tree/a1387ffa3b0333b090622b8e158a1e00a6de6f83/research/integer-complexity-a52",
    files: [
      { label: "Download certificates and replay code", url: "https://zenodo.org/records/24842952/files/integer-complexity-a52-certificates.tar.gz?download=1" },
    ],
  },
];

export const researchPapers = papers.map(paper => {
  validateShortDescription(paper.short_description, `research-papers/${paper.slug}`);
  return { ...paper, published_at: publicationTime(paper.published_at) };
});

export function researchPaperPath({ slug }: ResearchPaper) {
  return `/research/${slug}`;
}

export function researchPaperPdf(paper: ResearchPaper) {
  return `${researchPaperPath(paper)}.pdf`;
}

export const archivedResearchPapers: ResearchPaper[] = [
  {
    "slug": "generalized-conway-r3-infinite-concordance-order-v2",
    "title": "A one-seed criterion for generalized Conway knots and infinite smooth concordance order for r = 3–6, every nonzero twist",
    "date": "2026-12-05",
    "published_at": "2026-12-05T11:01:09Z",
    "edition": "2 (corrected archive)",
    "doi": "10.5281/zenodo.24877129",
    "previousDoi": "10.5281/zenodo.24856509",
    "summary": "Every generalized Conway knot with 3 ≤ r ≤ 6 and nonzero twist has infinite smooth concordance order by a one-seed criterion.",
    "short_description": "Every generalized Conway knot with 3 ≤ r ≤ 6 and nonzero twist has infinite smooth concordance order by a one-seed criterion.",
    "theorem": "Let $C_{r,n}$ be the generalized Conway knot in the left panel of Figure 2 of Golla and Pinzón-Caicedo. For integers $r\\ge2$ and $n<0$, let $V_{r,n}=\\widetilde{\\mathrm{Kh}}(C_{r,n};\\mathbb F_3)$ in Sano’s convention, with the reduced unknot in grading $(0,0)$. Write $E=\\mathsf e$, of bidegree $(-2,4)$, and $\\delta=q+2h$.\n\n1. The homology of the horizontal-smoothing column and $V_{r,n}$ vanish on $\\delta=0$ in homological degrees $h<-1$.\n2. At fixed $r$, the target dimensions and ranks of $E\\colon V_{r,n}^{2,-4}\\to V_{r,n}^{0,0}$ and $E^2\\colon V_{r,n}^{3,-6}\\to V_{r,n}^{-1,2}$ are independent of $n<0$. If both maps are surjective at $n=-1$, then every $C_{r,n}$ with $n\\ne0$ has infinite order in smooth knot concordance.\n3. For every integer $3\\le r\\le6$ and every integer $n\\ne0$, $C_{r,n}$ has infinite order in smooth knot concordance. Every positive connected-sum multiple therefore fails to bound a smooth disk in $B^4$.\n4. For integers $r\\ge2$ and $n\\ne0$, the Jones polynomial of $C_{r,n}$ has breadth $4r+2|n|$.",
    "claim_note": "Computer-assisted written proof with independent AI review and exact finite checks. Human expert verification and Lean formalization remain pending.",
    "aiUse": "OpenAI Codex (GPT-6) developed the proof, code and exposition, and reviewed the proof and replayed the certificates in a separate session. Codex prepared this edition. The author takes responsibility for the content as published.",
    "repository": "https://github.com/Toolbloxindex/solved-problems/tree/a9ec4b59b7164260bf910a5f6c40f4e1410b08b1/research/generalized-conway-r3-infinite-concordance-order/v2",
    "proofSource": "STAGE-7-UNIFORM.md",
    "source": "literature",
    "source_url": "https://arxiv.org/abs/2609.22378v1",
    "result_type": "exact_values",
    "assurance": "written_reviewed",
    "subject_area": "57 Manifolds and cell complexes",
    "subject": "Knot theory",
    "keywords": "generalized Conway knots, smooth concordance order, Khovanov homology",
    "sourceCredit": "Marco Golla and Juanita Pinzón-Caicedo posed Conjecture 1.4. The statement here uses their Figure 2 (left) and Sano’s reduced grading.",
    "remainsOpen": "The two seed surjections for r ≥ 7 remain open here. The parameter symmetry r ↦ −r−1 covers the other nontrivial branches, and mirroring changes the sign of n.",
    "references": [
      {
        "label": "Marco Golla and Juanita Pinzón-Caicedo, The Conway knot has infinite order in smooth concordance (2026), Conjecture 1.4 and Figure 2",
        "url": "https://arxiv.org/abs/2609.22378v1"
      },
      {
        "label": "Taketo Sano, y-ified Khovanov homology, Koszul duality, and knot concordance (2026)",
        "url": "https://arxiv.org/abs/2612.02249v1"
      },
      {
        "label": "Dror Bar-Natan, Fast Khovanov Homology Computations (2006 preprint), Lemmas 4.1–4.2",
        "url": "https://arxiv.org/abs/math/0606318v1"
      },
      {
        "label": "Nathan M. Dunfield, Robert Lipshitz and Dirk Schütz, Local equivalence and refinements of Rasmussen’s s-invariant (2025 preprint), Lemma 2.15",
        "url": "https://arxiv.org/abs/2312.09114v3"
      }
    ],
    "certificateSha256": "b44736fdfbc7a1d4b403215dc7744b5b49980cce6b01405e121f07c812225cfa",
    "files": [
      {
        "label": "Full proof, certificates and replay code",
        "url": "https://zenodo.org/records/24860291/files/generalized-conway-one-seed-certificates.tar.gz?download=1"
      }
    ],
    ...{"importance_tier": "B", "importance_reason": "Full result under §2. The uniform one-seed criterion and the new r=6 row give infinite smooth concordance order for every nonzero twist in the r=3–6 family of Golla and Pinzón-Caicedo’s Conjecture 1.4, incorporating the project's earlier r=3–5 proofs.", "tier_reason": "Full result under §2. The uniform one-seed criterion and the new r=6 row give infinite smooth concordance order for every nonzero twist in the r=3–6 family of Golla and Pinzón-Caicedo’s Conjecture 1.4, incorporating the project's earlier r=3–5 proofs.", "status_before": "conjecture", "scope": "full", "precedence": "first_known"}
  },
];
