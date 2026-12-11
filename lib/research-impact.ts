import type { ProofClassification } from "./proof-catalogue";

export type ResearchDomain = "math" | "physics" | "biology" | "cs";
export type ImpactTier = "major" | "flagship" | "standard" | "note";
export type OutcomeKind = "full_resolution" | "disproof" | "partial_progress";
export type VerificationTier = "lean4" | "tri_family" | "cross_family";

export const domainLabels: Record<ResearchDomain, string> = {
  math: "Mathematics",
  physics: "Physics",
  biology: "Biology",
  cs: "Computer Science",
};

export const impactLabels: Record<ImpactTier, string> = {
  major: "Major Breakthrough",
  flagship: "Flagship",
  standard: "Standard",
  note: "Note",
};

export const outcomeLabels: Record<OutcomeKind, string> = {
  full_resolution: "Full Resolution",
  disproof: "Disproof",
  partial_progress: "Partial Progress",
};

export const verificationLabels: Record<VerificationTier, string> = {
  lean4: "Lean 4 Verified",
  tri_family: "Tri-Family Audited",
  cross_family: "Cross-Family Checked",
};

const impactOrder: Record<ImpactTier, number> = {
  major: 0,
  flagship: 1,
  standard: 2,
  note: 3,
};

/**
 * Major Breakthroughs: landmark multi-year or cross-science full conjecture resolutions
 * with deep structural proofs, major disproofs, or formal Lean 4 / Tri-Family verification.
 */
export const MAJOR_SLUGS = new Set<string>([
  "blachere-hollander-steif-scenery",
  "garoufalidis-norin-vuong-stable-jones",
  "hagendorf-fendley-eight-vertex-susy",
  "herr-rehn-schurmann-core-points",
  "berestycki-romik-percolation-dyadic",
  "dolega-multivariate-qt-kostka",
  "koornwinder-cauchy-two-boundaries",
  "feliu-helmer-fewnomial-crnt-three",
  "conradi-obatake-shiu-tang-erk-three-steady-states",
  "crampe-vinet-zaimi-askey-wilson-centralizer",
  "crampe-frappat-vinet-bannai-ito-osp12-centralizer",
  "amarilli-paperman-constrained-shuffle-finite-star",
  "duong-han-random-evolutionary-equilibria-density-monotonicity",
  "heninger-rains-sloane-bch-weight-enumerator-roots",
  "ayyer-disordered-asymmetric-glauber-partition-function",
  "constantinescu-wattenhofer-k-crossing-recognition",
  "bona-lackner-sagan-skew-merged-lis",
  "three-qubit-two-body-sector-lengths",
  "baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
  "drumond-terra-cunha-finite-time-disentanglement",
  "constantinescu-elkind-scg-laminar-tilings",
  "behrend-fischer-gangl-gog-magog-pentagons",
  "banaji-fully-open-crn-no-imaginary-eigenvalues",
  "wooltorton-brown-colbeck-mabk-randomness",
  "alfran-simpson-tuffley-hypercube-edge-slide-connectivity",
  "czabarka-dossou-olory-szekely-wagner-dary-tree-inducibility",
  "brak-moore-five-parameter-asep-bimoment-ldu",
  "chen-zwicker-ef1-graph-spectrum",
  "chen-li-zhu-aklt-projector-spectral-bound",
  "ahmed-shiu-directed-cycle-singular-locus",
  "zhang-tepedelenlioglu-nonnegative-projection",
  "readdy-moduli-space-hilbert-asymptotics",
  "matsui-multistate-asep-positivity-tasep",
  "crawford-kahrl-gedeon-genetic-network-distinguishability",
  "freixas-kurz-nakamura-number-types-bound",
  "cranston-west-med-decomposition-cubic-graphs",
  "pfr-bounded-torsion-exponents",
  "chiribella-real-ipt-squared",
  "christandl-ppt2-d4-clifford",
  "dadderio-riccardi-siconolfi-dyck",
  "serrano-ensastiga-martin",
  "phylogenetic-arity-stability",
  "dolega-kowalski-llt",
  "rsw-spectral-classification",
  "dairyko-hogben-lin-graph-entropies",
  "pernice-deletion-channel-symmetry",
]);

/**
 * Conditional Major Breakthroughs that promote automatically once their full-scope
 * consolidated edition (scope === "full") is live on the website.
 */
export const MAJOR_WHEN_FULL_SLUGS = new Set<string>([
  "tang-wang-sequestration-three-steady-states",
]);

/**
 * Curated Flagship works: full resolutions of recognized named conjectures
 * plus landmark partial breakthroughs and sharp infinite-family disproofs.
 */
export const FLAGSHIP_SLUGS = new Set<string>([
  // Full conjecture resolutions & disproofs
  "kieburg-polya-hard-edge-kernel",
  "mulcahy-sinclair-malnormal-matrices",
  "galuppi-tensor-eigenvalue-multiplicity",
  "ivanov-viola-symmetric-mod-correlation",
  "letellier-nam-unipotent-tensor-square",
  "moreto-picky-elements-mckay",
  "kanakubo-crystal-monomial-polyhedral",
  "vinzant-valuated-delta-matroids",
  "csirmaz-ingleton-region-erasure",
  "friz-marcinkiewicz-expected-signatures",
  "four-punctured-sphere-mutation-fan",
  "shigechi-two-boundary-tl-ground-state",
  "kaufman-soule-crnt-multistationarity",
  "rauh-jost-unique-info-keyrate",
  "binary-upcycle-powers-two",
  "generalized-conway-infinite-concordance-order",
  "planar-graphs-chorded-six-dp4",
  "ayyer-banerjee-rs-shape-inversions",
  "tang-wang-sequestration-three-steady-states",
  "odorney-incidence-even-carry-prim",
  "sriwongsa-lattes-exceptional-isogeny",
  "zaremba-seven-exponent-45",
  // Landmark partial breakthroughs & infinite-family disproofs
  "wyderka-guhne-sector-length-binomial",
  "reiner-saliola-welker-symmetrized-shuffling-commutativity",
  "warnaar-zudilin-qrious-positivity-unimodality",
  "willems-malle-brauer-character-squares",
  "nadimpalli-yuen-qac0-pauli",
  "fradelizi-marsiglietti-eventual-concavity",
  "andruskiewitsch-post-nichols-noetherian",
  "kazarin-sangroniz-coprime-classes",
  "chapuy-brownian-voronoi-dirichlet",
  "milojevic-sudakov-weighted-bernoulli",
  "heilbronn-square-eleven-upper-bound",
  "reading-cluster-scattering-mutation-fan",
  "kuehnel-spreer-hopf-cyclic-polytope",
  "andrews-omega-mock-theta-periodicity",
  "chen-larson-strata-tautological-relations",
  "cassaigne-smooth-words-bispecial",
  "odd-conjugacy-class-counts-through-100000001",
  "centrally-symmetric-four-polytope-edges",
  "plane-thrackle-edge-bound-1991-1602",
  "songsuwan-node-kayles-counterexample",
  "sendov-critical-gap-world-record",
  "chen-zwicker-ef1-unbounded",
  "bunkbed-w4-minor-free-planar-records",
  "hard-core-complex-zero-free-records",
  "one-third-two-thirds-height3-thresholds",
]);

/** Narrower full resolutions kept in Standard rather than Flagship. */
export const STANDARD_A_SLUGS = new Set<string>([
  "binary-deletion-intersection",
]);

/**
 * Superseded earlier standalone siblings or narrow finite-range records
 * that belong in Note rather than cluttering Standard/Flagship views.
 */
export const NOTE_B_SLUGS = new Set<string>([
  "generalized-conway-nonzero-twists",
  "generalized-conway-r3-infinite-concordance-order",
  "generalized-conway-r3-infinite-concordance-order-v2",
  "generalized-conway-r4-infinite-concordance-order",
  "generalized-conway-r4-nonzero-twists",
  "generalized-conway-r5-infinite-concordance-order",
  "frankl-union-closed-families-at-most-64",
  "frankl-union-closed-families-at-most-66",
  "frobenius-kernel-order-bounds-for-prime-class-counts",
  "frobenius-order-lower-bound-for-norm-prime-class-counts",
  "character-table-derived-length-common-order-65536",
  "dvorakova-rich-repetition-threshold",
  "erdos-largest-term-1949",
  "famed-six-census-exceptions",
  "conder-sylow-coset-p-elements",
  "nasybullov-quandle-orbit-series-tree",
  "riley-taylor-raccoon-hyperbolic",
  "jones-positive-length-17-four-braids-negative-full-twist",
  "five-state-reset-frontier-six-state-cutoffs",
  "boolean-12-cube-diameter-eight-fifteen",
  "hyperbolic-weak-aj",
  "negami-fold14",
  "debruijn-minimum-decycling-connectivity",
  "six-vertex-transversals-linear-eight-partite-hypergraphs",
]);

/** Zero-sorry Lean 4 formalizations bundled in solved-problems/research/<slug>/verify/lean4/. */
export const LEAN4_VERIFIED_SLUGS = new Set<string>([
  "berestycki-romik-percolation-dyadic",
  "csirmaz-ingleton-region-erasure",
  "moreto-picky-elements-mckay",
  "kanakubo-crystal-monomial-polyhedral",
  "galuppi-tensor-eigenvalue-multiplicity",
  "vinzant-valuated-delta-matroids",
  "letellier-nam-unipotent-tensor-square",
  "blachere-hollander-steif-scenery",
  "feliu-helmer-fewnomial-crnt-three",
  "tang-wang-sequestration-three-steady-states",
  "conradi-obatake-shiu-tang-erk-three-steady-states",
  "three-qubit-two-body-sector-lengths",
  "crampe-frappat-vinet-bannai-ito-osp12-centralizer",
  "crampe-vinet-zaimi-askey-wilson-centralizer",
  "ivanov-viola-symmetric-mod-correlation",
  "herr-rehn-schurmann-core-points",
  "amarilli-paperman-constrained-shuffle-finite-star",
  "constantinescu-wattenhofer-k-crossing-recognition",
  "dolega-multivariate-qt-kostka",
  "bona-lackner-sagan-skew-merged-lis",
  "duong-han-random-evolutionary-equilibria-density-monotonicity",
  "heninger-rains-sloane-bch-weight-enumerator-roots",
  "ayyer-disordered-asymmetric-glauber-partition-function",
  "hagendorf-fendley-eight-vertex-susy",
  "binary-upcycle-powers-two",
  "zaremba-seven-exponent-45",
  "wooltorton-brown-colbeck-mabk-randomness",
  "baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
  "czabarka-dossou-olory-szekely-wagner-dary-tree-inducibility",
  "chen-zwicker-ef1-graph-spectrum",
  "chen-li-zhu-aklt-projector-spectral-bound",
  "zhang-tepedelenlioglu-nonnegative-projection",
  "alfran-simpson-tuffley-hypercube-edge-slide-connectivity",
  "cranston-west-med-decomposition-cubic-graphs",
  "freixas-kurz-nakamura-number-types-bound",
  "matsui-multistate-asep-positivity-tasep",
  "brak-moore-five-parameter-asep-bimoment-ldu",
  "crawford-kahrl-gedeon-genetic-network-distinguishability",
  "ahmed-shiu-directed-cycle-singular-locus",
  "readdy-moduli-space-hilbert-asymptotics",
  "banaji-fully-open-crn-no-imaginary-eigenvalues",
  "pfr-bounded-torsion-exponents",
  "chiribella-real-ipt-squared",
  "dadderio-riccardi-siconolfi-dyck",
  "dairyko-hogben-lin-graph-entropies",
  "pernice-deletion-channel-symmetry",
  "behrend-fischer-gangl-gog-magog-pentagons",
  "reiner-saliola-welker-symmetrized-shuffling-commutativity",
  "drumond-terra-cunha-finite-time-disentanglement",
  "constantinescu-elkind-scg-laminar-tilings",
  "sendov-critical-gap-world-record",
  "christandl-ppt2-d4-clifford",
]);

/** Results independently audited across all three model families (OpenAI + Google + Anthropic). */
export const TRI_FAMILY_AUDITED_SLUGS = new Set<string>([
  "hagendorf-fendley-eight-vertex-susy",
  "mulcahy-sinclair-malnormal-matrices",
  "sendov-critical-gap-world-record",
  "christandl-ppt2-d4-clifford",
  "log-rank-column-quadratic-boolean",
  "rota-basis-explicit-packing",
  "serrano-ensastiga-martin",
  "phylogenetic-arity-stability",
  "dolega-kowalski-llt",
  "rsw-spectral-classification",
  "chen-zwicker-ef1-unbounded",
  "bunkbed-w4-minor-free-planar-records",
  "hard-core-complex-zero-free-records",
  "one-third-two-thirds-height3-thresholds",
  "mub6-heron-rotation-positivstellensatz",
]);

/** Curated scientific domain assignments (with automatic MSC fallback below). */
export const PHYSICS_SLUGS = new Set<string>([
  "hagendorf-fendley-eight-vertex-susy",
  "crampe-vinet-zaimi-askey-wilson-centralizer",
  "crampe-frappat-vinet-bannai-ito-osp12-centralizer",
  "three-qubit-two-body-sector-lengths",
  "baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
  "ayyer-disordered-asymmetric-glauber-partition-function",
  "wyderka-guhne-sector-length-binomial",
  "koornwinder-cauchy-two-boundaries",
  "kieburg-polya-hard-edge-kernel",
  "shigechi-two-boundary-tl-ground-state",
  "degier-pyatov-tl-qkz-separation",
  "drumond-terra-cunha-finite-time-disentanglement",
  "brak-moore-five-parameter-asep-bimoment-ldu",
  "chen-li-zhu-aklt-projector-spectral-bound",
  "matsui-multistate-asep-positivity-tasep",
  "chiribella-real-ipt-squared",
  "christandl-ppt2-d4-clifford",
  "serrano-ensastiga-martin",
]);

export const BIOLOGY_SLUGS = new Set<string>([
  "conradi-obatake-shiu-tang-erk-three-steady-states",
  "feliu-helmer-fewnomial-crnt-three",
  "tang-wang-sequestration-three-steady-states",
  "duong-han-random-evolutionary-equilibria-density-monotonicity",
  "kaufman-soule-crnt-multistationarity",
  "banaji-fully-open-crn-no-imaginary-eigenvalues",
  "joshi-shiu-crnt-nondegeneracy",
  "czabarka-dossou-olory-szekely-wagner-dary-tree-inducibility",
  "ahmed-shiu-directed-cycle-singular-locus",
  "crawford-kahrl-gedeon-genetic-network-distinguishability",
  "phylogenetic-arity-stability",
]);

export const CS_SLUGS = new Set<string>([
  "amarilli-paperman-constrained-shuffle-finite-star",
  "constantinescu-wattenhofer-k-crossing-recognition",
  "wooltorton-brown-colbeck-mabk-randomness",
  "ivanov-viola-symmetric-mod-correlation",
  "csirmaz-ingleton-region-erasure",
  "rauh-jost-unique-info-keyrate",
  "nadimpalli-yuen-qac0-pauli",
  "vippathalla-chan-kashyap-fls-omniscience",
  "abin-gohari-xor-source-key-capacity",
  "himelfarb-schwartz-dual-melas-poisson",
  "chen-cheraghchi-folded-rs-list-recovery",
  "fang-rs-repair-subpacketization",
  "binary-deletion-intersection",
  "five-state-reset-frontier-six-state-cutoffs",
  "six-state-threshold-13-alphabet-bounds",
  "grunbaum-yaakobi-regular-coverage-stage-2",
  "constantinescu-elkind-scg-laminar-tilings",
  "chen-zwicker-ef1-graph-spectrum",
  "zhang-tepedelenlioglu-nonnegative-projection",
  "freixas-kurz-nakamura-number-types-bound",
  "log-rank-column-quadratic-boolean",
  "chen-zwicker-ef1-unbounded",
  "pernice-deletion-channel-symmetry",
]);

export type ImpactClassifiable = {
  slug?: string;
  result?: string;
  domain?: ResearchDomain;
  subject_area?: string;
  subject?: string;
  impact_tier?: ImpactTier;
  importance_tier?: ProofClassification["importance_tier"];
  scope?: ProofClassification["scope"];
  result_type?: ProofClassification["result_type"];
  assurance?: ProofClassification["assurance"];
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export function classifyDomain(entry: Pick<ImpactClassifiable, "slug" | "result" | "domain" | "subject_area" | "subject">): ResearchDomain {
  if (entry.domain) return entry.domain;
  const key = entry.slug ?? entry.result ?? "";
  if (key && BIOLOGY_SLUGS.has(key)) return "biology";
  if (key && PHYSICS_SLUGS.has(key)) return "physics";
  if (key && CS_SLUGS.has(key)) return "cs";
  const area = (entry.subject_area ?? "").trim();
  const combined = `${area} ${entry.subject ?? ""}`.toLowerCase();
  if (/^92\b/.test(area) || /\b(?:biology|chemical reaction network|biochem|epidemiol|ecolog)/.test(combined)) {
    return "biology";
  }
  if (/^(?:70|74|76|78|80|81|82|83|85)\b/.test(area) || /\b(?:statistical mechanics|quantum spin|integrable systems|temperley|askey-wilson|physics)\b/.test(combined)) {
    return "physics";
  }
  if (/^(?:68|94)\b/.test(area) || /\b(?:computer science|information theory|coding theory|automata theory|computational complexity|quantum circuit)\b/.test(combined)) {
    return "cs";
  }
  return "math";
}

export function classifyImpact(entry: ImpactClassifiable): ImpactTier {
  if (entry.impact_tier) return entry.impact_tier;
  const key = entry.slug ?? entry.result ?? "";
  if (key && MAJOR_SLUGS.has(key)) return "major";
  if (key && MAJOR_WHEN_FULL_SLUGS.has(key) && entry.scope === "full") return "major";
  if (key && FLAGSHIP_SLUGS.has(key)) return "flagship";
  if (entry.compendiumCitation) return "note";
  if (entry.scope === "degenerate" || entry.scope === "supporting") return "note";
  if (entry.importance_tier === "A") {
    return key && STANDARD_A_SLUGS.has(key) ? "standard" : "flagship";
  }
  if (entry.importance_tier === "C" || entry.importance_tier === "D") return "note";
  if (key && NOTE_B_SLUGS.has(key)) return "note";
  if (entry.isLegacyRelease) return "note";
  if (entry.importance_tier === "B") return "standard";
  return "note";
}

export function classifyOutcome(entry: Pick<ImpactClassifiable, "scope" | "result_type">): OutcomeKind {
  if (entry.result_type === "disproof_counterexample") return "disproof";
  if (entry.scope === "full") return "full_resolution";
  return "partial_progress";
}

export function classifyVerification(entry: Pick<ImpactClassifiable, "slug" | "result" | "assurance">): VerificationTier {
  const key = entry.slug ?? entry.result ?? "";
  if (entry.assurance === "lean_full" || (key && LEAN4_VERIFIED_SLUGS.has(key))) return "lean4";
  if (key && TRI_FAMILY_AUDITED_SLUGS.has(key)) return "tri_family";
  return "cross_family";
}

export function impactRank(tier: ImpactTier): number {
  return impactOrder[tier];
}
