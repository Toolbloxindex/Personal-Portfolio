import type { ProofClassification } from "./proof-catalogue";

export type ImpactTier = "flagship" | "standard" | "note";

export const impactLabels: Record<ImpactTier, string> = {
  flagship: "Flagship",
  standard: "Standard",
  note: "Note",
};

const impactOrder: Record<ImpactTier, number> = {
  flagship: 0,
  standard: 1,
  note: 2,
};

/**
 * Curated Flagship works: full resolutions of prestigious named conjectures
 * plus landmark partial breakthroughs on famous multi-year open problems.
 */
export const FLAGSHIP_SLUGS = new Set<string>([
  // Flagship full resolutions
  "berestycki-romik-percolation-dyadic",
  "dolega-multivariate-qt-kostka",
  "vinzant-valuated-delta-matroids",
  "moreto-picky-elements-mckay",
  "kanakubo-crystal-monomial-polyhedral",
  "friz-marcinkiewicz-expected-signatures",
  "csirmaz-ingleton-region-erasure",
  "letellier-nam-unipotent-tensor-square",
  "galuppi-tensor-eigenvalue-multiplicity",
  "binary-upcycle-powers-two",
  "generalized-conway-infinite-concordance-order",
  "planar-graphs-chorded-six-dp4",
  // Flagship partial breakthroughs & named-conjecture resolutions
  "heilbronn-square-eleven-upper-bound",
  "arbor-ehrhart-real-roots",
  "sylow-generation-even-psl2-extensions",
  "passman-pgroup-max-degree-kernel",
  "reading-cluster-scattering-mutation-fan",
  "faifman-funk-hanner-volume",
  "kuehnel-spreer-hopf-cyclic-polytope",
  "belonogov-semiproportional-characters",
  "kohn-polynomial-composition-independence",
  "andrews-omega-mock-theta-periodicity",
  "chen-larson-strata-tautological-relations",
  "cassaigne-smooth-words-bispecial",
  "odd-pretzel-slice-torus",
  "odd-conjugacy-class-counts-through-100000001",
  "centrally-symmetric-four-polytope-edges",
  "plane-thrackle-edge-bound-1991-1602",
  "songsuwan-node-kayles-counterexample",
]);

/** Narrower full resolutions kept in Standard rather than Flagship. */
export const STANDARD_A_SLUGS = new Set<string>([
  "binary-deletion-intersection",
]);

/**
 * Superseded earlier standalone siblings or narrow finite-range-only B records
 * that belong in Note rather than cluttering Standard/Flagship views.
 */
export const NOTE_B_SLUGS = new Set<string>([
  "generalized-conway-nonzero-twists",
  "generalized-conway-r3-infinite-concordance-order",
  "generalized-conway-r4-infinite-concordance-order",
  "generalized-conway-r4-nonzero-twists",
  "generalized-conway-r5-infinite-concordance-order",
  "frankl-union-closed-families-at-most-64",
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
]);

export type ImpactClassifiable = {
  slug?: string;
  result?: string;
  impact_tier?: ImpactTier;
  importance_tier?: ProofClassification["importance_tier"];
  scope?: ProofClassification["scope"];
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export function classifyImpact(entry: ImpactClassifiable): ImpactTier {
  if (entry.impact_tier) return entry.impact_tier;
  const key = entry.slug ?? entry.result ?? "";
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

export function impactRank(tier: ImpactTier): number {
  return impactOrder[tier];
}
