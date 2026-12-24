import type { ProofClassification } from "./proof-catalogue";

export type ResearchDomain = "math" | "physics" | "biology" | "cs";
export type ImpactLevel = "major" | "flagship" | "standard" | "note";
export type OutcomeKind = "full_resolution" | "disproof" | "partial_progress";
export type VerificationLevel = "lean4" | "tri_family" | "cross_family";

export const selectedHighlightLabel = "Selected Highlight";

export const domainLabels: Record<ResearchDomain, string> = {
  math: "Mathematics",
  physics: "Physics",
  biology: "Biology",
  cs: "Computer Science",
};

export const impactLabels: Record<ImpactLevel, string> = {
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

export const verificationLabels: Record<VerificationLevel, string> = {
  lean4: "Lean 4 Verified",
  tri_family: "Tri-Family Audited",
  cross_family: "Cross-Family Checked",
};

const impactOrder: Record<ImpactLevel, number> = {
  major: 0,
  flagship: 1,
  standard: 2,
  note: 3,
};

const verificationOrder: Record<VerificationLevel, number> = {
  lean4: 0,
  tri_family: 1,
  cross_family: 2,
};

/**
 * Selected Highlights: curated marquee field-wide landmarks featured at the top
 * of the unified research catalog under Importance sort and one-click filtering.
 */
export const SELECTED_HIGHLIGHT_ORDER = [
  // Core Lean 4 / Tri-Family / Human-Vetted Landmarks
  "pptk-unbounded-eb-index",
  "ppt2-ipt2-dim10-single-channel",
  "evo-moran-sharp-asymptotics",
  "bunkbed-exact-counterexamples-54v",
  "sendov-critical-gap-world-record",
  "woodall-strict-quarter-bound",
  "dp-borodin-kostochka-degree-473",
  "ryser-5-partite-matching-two",
  "santa-claus-19-5-quasi-polynomial",
  // Non-Redundant Marquee Breakthroughs (One Strongest Result per Problem Family)
  "fei-dnf-pdt-robp",
  "turan-tetrahedron-0557305",
  "randomized-online-makespan-1913",
  "chromatic-zeros-below-367-cubic-594",
  "poset-neighbors-above-0311",
  "pfr-shear-polarization-bounded-torsion",
] as const;

export const SELECTED_HIGHLIGHT_SLUGS = new Set<string>(SELECTED_HIGHLIGHT_ORDER);

const selectedHighlightIndex = new Map<string, number>(
  SELECTED_HIGHLIGHT_ORDER.map((slug, index) => [slug, index]),
);

export function selectedHighlightRank(keyOrPath: string): number {
  const slug = keyOrPath.includes("/") ? (keyOrPath.split("/").at(-1) ?? keyOrPath) : keyOrPath;
  return selectedHighlightIndex.get(slug) ?? Number.POSITIVE_INFINITY;
}

/**
 * Major Breakthroughs: strictly reserved for top marquee field-wide landmarks.
 */
export const MAJOR_SLUGS = new Set<string>([
  // Selected Highlights (15)
  "pptk-unbounded-eb-index",
  "ppt2-ipt2-dim10-single-channel",
  "evo-moran-sharp-asymptotics",
  "bunkbed-exact-counterexamples-54v",
  "sendov-critical-gap-world-record",
  "woodall-strict-quarter-bound",
  "dp-borodin-kostochka-degree-473",
  "ryser-5-partite-matching-two",
  "santa-claus-19-5-quasi-polynomial",
  "fei-dnf-pdt-robp",
  "turan-tetrahedron-0557305",
  "randomized-online-makespan-1913",
  "chromatic-zeros-below-367-cubic-594",
  "poset-neighbors-above-0311",
  "pfr-shear-polarization-bounded-torsion",
  // Additional Non-Superseded Major Breakthroughs (44)
  "pcst-17-10-approximation",
  "max-bisection-08781",
  "correlation-clustering-cluster-lp-13485",
  "caccetta-haggkvist-triangles-033837",
  "moran-bd-temperature-adversarial-time",
  "positive-p-energy-path-minimality",
  "delta-matroid-ultra-log-concavity",
  "egz-below-4-product-codes",
  "tetrahedron-packing-499999-500000",
  "steiner-forest-39-20-approximation",
  "potts-list-coloring-zeros-1607",
  "hardcore-zeros-polygons-18735",
  "codegree-turan-k43-c53",
  "deterministic-submodular-matroid-4-9",
  "prophet-secretary-0708",
  "oblivious-ranking-matching-upper-bounds",
  "quantum-maxcut-qubit-06305",
  "matching-ocrs-rcrs-bounds",
  "evo-moran-db-weak-selection",
  "sierksma-tverberg-4-2-planar",
  "xor-protocol-fourier-growth",
  "mms4-22-27-additive",
  "rainbow-cycle-number-27-10",
  "max-nae-sat-gaps-moments",
  "santa-claus-clp-gap-13-4",
  "chowla-cosine-quarter-log",
  "minimum-latency-routing-bounds",
  "pcsf-below-two-approximation",
  "cvrp-carp-mdcvrp-bounds",
  "reed-local-density-vu-coloring",
  "crnt-planar-hilbert-limit-cycles",
  "width2-shifted-cylindric-order-positivity",
  "refined-bmv-lower-bound-three-letters-44",
  "transposition-diamond-norm-133-200",
  "multibit-courtade-kumar-bounds",
  "gmas-complex-balanced-stability",
  "as-appt-spectral-thresholds",
  "davenport-incidence-identities",
  "matroid-prophet-four-rates-second-offer",
  "woodall-tau3-binary-paving-dijoins",
  "rota-basis-four-row-types",
  "strong-edge-coloring-finite-degree",
  "borodin-kostochka-degree-279",
  "dp-reed-locally-sparse-coloring",
  "hard-core-z2-critical-fugacity",
  "grothendieck-werner-cubic-bell-locality",
  "lebesgue-universal-cover-08382",
  "erdos-minimum-overlap-36",
  "grothendieck-real-17740",
  "lebesgue-universal-cover-upper-08440809-sprague",
  "moser-worm-two-hexagons-02439-02485",
  "generalized-sidon-weighted-collisions",
  "ea-shannon-exponential-separation",
]);

/**
 * Flagship works: strong named open-problem resolutions, sharp infinite-family
 * disproofs, and landmark partial breakthroughs across mathematics, physics,
 * biology, and theoretical computer science.
 */
export const FLAGSHIP_SLUGS = new Set<string>([
  // Recalibrated Flagship Records & Historical Predecessors (Dec 16)
  "superactivation-onset-thresholds",
  "quantum-sdpi-kappa-alpha-threshold",
  "parking-polytopes-3param-magic",
  "cross-product-conjecture-bft",
  "fourier-growth-f2-polynomials",
  "signed-rectangle-rank-bounds",
  "boolean-degree-block-sensitivity-b6",
  "related-machines-online-makespan-barriers",
  "binary-adder-multiuser-udcp",
  "poset-balance-29-100",
  "chromatic-zeros-below-4delta",
  "oriented-percolation-vector-tomaszewski",
  "caccetta-haggkvist-4-5-cycles",
  "pfr-optimal-log-torsion",
  "qudit-su-d-qmc",
  "union-closed-labelled-040111",
  "inducibility-p4-p5-lower-bounds",
  "online-allocation-barriers-adwords",
  "stationary-general-graph-ocrs",
  "codegree-turan-k53-k54",
  "online-makespan-17-9",
  "vector-tomaszewski-r2-hilbert",
  "oriented-percolation-d234-exact",
  "qudit-qmc-entangled-asymptotics",
  "large-girth-regular-indep-maxcut",
  // Dec 15 Flagship
  "akmpz-positive-square-energy",
  "spectral-square-energy-zhang-bn",
  "quantum-spin-chain-gap-threshold",
  "depolarizing-coherent-info-additivity",
  "crnt-minimal-reversible-bt-codim3",
  "crnt-minimal-weakly-reversible-hopf",
  "moran-temperature-bd-triangle-extremality",
  "fei-read-k-decision-trees",
  "fair-div-efx4-mms",
  "zero-error-shannon-haemers",
  "planar-sq-energy-brandt",
  "matroid-merino-welsh-counterexample",
  "rainbow-zerosum-k",
  "weaver-ksr-partition-constant",
  "ternary-codes-a3-15-16-10",
  "hadwiger-illumination-facet-lines",
  "boninger-knot-symmetry-mconvex",
  "abpng-list-dp-bipartite-coloring",
  "notik-simplicial-sidon-bounds",
  "deletion-packing-reverse-hypercontractivity",
  "competitive-lv-15-cycles-discrete-rellich",
  // Dec 12 Flagship
  "complex-chsh-all-n",
  // Strong named open-problem resolutions & structural theorems
  "dolega-multivariate-qt-kostka",
  "crampe-vinet-zaimi-askey-wilson-centralizer",
  "crampe-frappat-vinet-bannai-ito-osp12-centralizer",
  "ayyer-disordered-asymmetric-glauber-partition-function",
  "blachere-hollander-steif-scenery",
  "bona-lackner-sagan-skew-merged-lis",
  "amarilli-paperman-constrained-shuffle-finite-star",
  "banaji-fully-open-crn-no-imaginary-eigenvalues",
  "feliu-helmer-fewnomial-crnt-three",
  "conradi-obatake-shiu-tang-erk-three-steady-states",
  "wooltorton-brown-colbeck-mabk-randomness",
  "herr-rehn-schurmann-core-points",
  "heninger-rains-sloane-bch-weight-enumerator-roots",
  "vinzant-valuated-delta-matroids",
  "christandl-ppt2-d4-clifford",
  "hagendorf-fendley-eight-vertex-susy",
  "three-qubit-two-body-sector-lengths",
  "tang-wang-sequestration-three-steady-states",
  "constantinescu-wattenhofer-k-crossing-recognition",
  "baseilhac-gainutdinov-lemarthe-q-onsager-universal-k",
  "garoufalidis-norin-vuong-stable-jones",
  "berestycki-romik-percolation-dyadic",
  "koornwinder-cauchy-two-boundaries",
  "duong-han-random-evolutionary-equilibria-density-monotonicity",
  "drumond-terra-cunha-finite-time-disentanglement",
  "constantinescu-elkind-scg-laminar-tilings",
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
  "dadderio-riccardi-siconolfi-dyck",
  "serrano-ensastiga-martin",
  "phylogenetic-arity-stability",
  "dolega-kowalski-llt",
  "rsw-spectral-classification",
  "dairyko-hogben-lin-graph-entropies",
  "pernice-deletion-channel-symmetry",
  "kieburg-polya-hard-edge-kernel",
  "mulcahy-sinclair-malnormal-matrices",
  "ivanov-viola-symmetric-mod-correlation",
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
  "wyderka-guhne-sector-length-binomial",
  "reiner-saliola-welker-symmetrized-shuffling-commutativity",
  "nadimpalli-yuen-qac0-pauli",
  "songsuwan-node-kayles-counterexample",
  "chen-zwicker-ef1-unbounded",
  "bunkbed-w4-minor-free-planar-records",
  "hard-core-complex-zero-free-records",
  "one-third-two-thirds-height3-thresholds",
  "ocec-reset-clocks-online-allocation",
  "inverse-kl-first-turan-modular-y",
  "metric-ufl-finite-gap-bounds",
  "two-qudit-stabilizer-purity-stability",
]);

/** Clean focused single-paper specialist conjectures kept in Standard. */
export const STANDARD_SLUGS = new Set<string>([
  "behrend-fischer-gangl-gog-magog-pentagons",
  "kanakubo-crystal-monomial-polyhedral",
  "galuppi-tensor-eigenvalue-multiplicity",
  "moreto-picky-elements-mckay",
  "letellier-nam-unipotent-tensor-square",
  "capset-f3-7-upper-bound-284",
  "binary-deletion-intersection",
  "mub6-heron-rotation-positivstellensatz",
  "log-rank-column-quadratic-boolean",
  "rota-basis-explicit-packing",
]);

/**
 * Compact notes, superseded stepping stones, and narrow finite-range records
 * that belong in Note rather than crowding Flagship or Standard views.
 */
export const NOTE_SLUGS = new Set<string>([
  // Superseded stepping stones
  "union-closed-resampling-03905",
  "chiribella-real-ipt-squared",
  "pfr-bounded-torsion-exponents",
  // Prior superseded siblings & finite-range notes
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
  "pfr-optimal-log-torsion",
  "union-closed-labelled-040111",
  "ppt2-ipt2-dim10-single-channel",
  "bunkbed-exact-counterexamples-54v",
  "pptk-unbounded-eb-index",
  "evo-moran-sharp-asymptotics",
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
  "poset-neighbors-above-0311",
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
  "refined-bmv-lower-bound-three-letters-44",
  "transposition-diamond-norm-133-200",
  "sierksma-tverberg-4-2-planar",
  "santa-claus-clp-gap-13-4",
  "delta-matroid-ultra-log-concavity",
  "egz-below-4-product-codes",
  "davenport-incidence-identities",
  "pfr-shear-polarization-bounded-torsion",
  "chromatic-zeros-below-367-cubic-594",
  "woodall-strict-quarter-bound",
  "randomized-online-makespan-1913",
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
  "crnt-planar-hilbert-limit-cycles",
  "width2-shifted-cylindric-order-positivity",
  "refined-bmv-lower-bound-three-letters-44",
  "transposition-diamond-norm-133-200",
]);

/** Curated scientific domain assignments (with automatic MSC fallback below). */
export const PHYSICS_SLUGS = new Set<string>([
  "qudit-su-d-qmc",
  "quantum-spin-chain-gap-threshold",
  "depolarizing-coherent-info-additivity",
  "ppt2-ipt2-dim10-single-channel",
  "pptk-unbounded-eb-index",
  "complex-chsh-all-n",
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
  "refined-bmv-lower-bound-three-letters-44",
  "transposition-diamond-norm-133-200",
  "two-qudit-stabilizer-purity-stability",
  "as-appt-spectral-thresholds",
  "ea-shannon-exponential-separation",
]);

export const BIOLOGY_SLUGS = new Set<string>([
  "crnt-minimal-reversible-bt-codim3",
  "crnt-minimal-weakly-reversible-hopf",
  "moran-temperature-bd-triangle-extremality",
  "evo-moran-sharp-asymptotics",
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
  "crnt-planar-hilbert-limit-cycles",
  "gmas-complex-balanced-stability",
]);

export const CS_SLUGS = new Set<string>([
  "fei-dnf-pdt-robp",
  "fei-read-k-decision-trees",
  "fair-div-efx4-mms",
  "zero-error-shannon-haemers",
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
  "metric-ufl-finite-gap-bounds",
  "multibit-courtade-kumar-bounds",
  "matroid-prophet-four-rates-second-offer",
]);

export type ImpactClassifiable = {
  slug?: string;
  result?: string;
  domain?: ResearchDomain;
  subject_area?: string;
  subject?: string;
  impact?: ImpactLevel;
  selectedHighlight?: boolean;
  importance_tier?: ProofClassification["importance_tier"];
  scope?: ProofClassification["scope"];
  result_type?: ProofClassification["result_type"];
  assurance?: ProofClassification["assurance"];
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export function isSelectedHighlight(entry: Pick<ImpactClassifiable, "slug" | "result" | "selectedHighlight">): boolean {
  if (entry.selectedHighlight) return true;
  const key = entry.slug ?? entry.result ?? "";
  return Boolean(key && SELECTED_HIGHLIGHT_SLUGS.has(key));
}

export function classifyDomain(entry: Pick<ImpactClassifiable, "slug" | "result" | "domain" | "subject_area" | "subject">): ResearchDomain {
  if (entry.domain) return entry.domain;
  const key = entry.slug ?? entry.result ?? "";
  if (key && BIOLOGY_SLUGS.has(key)) return "biology";
  if (key && PHYSICS_SLUGS.has(key)) return "physics";
  if (key && CS_SLUGS.has(key)) return "cs";
  const area = (entry.subject_area ?? "").trim();
  const combined = `${area} ${entry.subject ?? ""}`.toLowerCase();
  if (/^92\b/.test(area) || /\b(?:biology|chemical reaction network|biochem|epidemiol|ecolog|evolutionary graph)/.test(combined)) {
    return "biology";
  }
  if (/^(?:70|74|76|78|80|81|82|83|85)\b/.test(area) || /\b(?:statistical mechanics|quantum|integrable systems|temperley|askey-wilson|physics)\b/.test(combined)) {
    return "physics";
  }
  if (/^(?:68|94)\b/.test(area) || /\b(?:computer science|information theory|coding theory|automata theory|computational complexity|quantum circuit)\b/.test(combined)) {
    return "cs";
  }
  return "math";
}

export function classifyImpact(entry: ImpactClassifiable): ImpactLevel {
  if (entry.impact) return entry.impact;
  const key = entry.slug ?? entry.result ?? "";
  if (key && MAJOR_SLUGS.has(key)) return "major";
  if (key && NOTE_SLUGS.has(key)) return "note";
  if (key && STANDARD_SLUGS.has(key)) return "standard";
  if (key && FLAGSHIP_SLUGS.has(key)) return "flagship";
  if (entry.compendiumCitation) return "note";
  if (entry.scope === "degenerate" || entry.scope === "supporting") return "note";
  if (entry.importance_tier === "A") return "flagship";
  if (entry.importance_tier === "C" || entry.importance_tier === "D") return "note";
  if (entry.isLegacyRelease) return "note";
  if (entry.importance_tier === "B") return "standard";
  return "note";
}

export function classifyOutcome(entry: Pick<ImpactClassifiable, "scope" | "result_type">): OutcomeKind {
  if (entry.result_type === "disproof_counterexample") return "disproof";
  if (entry.scope === "full") return "full_resolution";
  return "partial_progress";
}

export function classifyVerification(entry: Pick<ImpactClassifiable, "slug" | "result" | "assurance">): VerificationLevel {
  const key = entry.slug ?? entry.result ?? "";
  if (entry.assurance === "lean_full" || (key && LEAN4_VERIFIED_SLUGS.has(key))) return "lean4";
  if (key && TRI_FAMILY_AUDITED_SLUGS.has(key)) return "tri_family";
  return "cross_family";
}

export function impactRank(level: ImpactLevel): number {
  return impactOrder[level];
}

export function verificationRank(level: VerificationLevel): number {
  return verificationOrder[level];
}
