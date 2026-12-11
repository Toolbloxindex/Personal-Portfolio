import type { Formalization, ProofClassification } from "./proof-catalogue";
import { newestFirst } from "./research-entry";
import {
  impactRank,
  type ImpactTier,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationTier,
} from "./research-impact";

export const domainOrderList: ResearchDomain[] = ["math", "physics", "biology", "cs"];
export const impactOrderList: ImpactTier[] = ["major", "flagship", "standard", "note"];
export const outcomeOrderList: OutcomeKind[] = ["full_resolution", "disproof", "partial_progress"];
export const verificationOrderList: VerificationTier[] = ["lean4", "tri_family", "cross_family"];

export type DirectoryEntry = {
  path: string;
  title: string;
  description: string;
  published_at: string;
  domain: ResearchDomain;
  impact: ImpactTier;
  outcome: OutcomeKind;
  verificationTier: VerificationTier;
  tier?: ProofClassification["importance_tier"];
  source?: ProofClassification["source"];
  problem_status?: Formalization["problem_status"];
  proof_status?: Formalization["proof_status"];
  subject?: string;
  subject_area?: string;
};

export type SubjectGroup = [string, string[]];

export type InitialCounts = {
  domain: Record<ResearchDomain, number>;
  impact: Record<ImpactTier, number>;
  outcome: Record<OutcomeKind, number>;
  verification: Record<VerificationTier, number>;
};

export const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

export function compareDirectoryEntries(
  a: Pick<DirectoryEntry, "impact" | "tier" | "published_at" | "path">,
  b: Pick<DirectoryEntry, "impact" | "tier" | "published_at" | "path">,
  sort: "impact" | "date",
) {
  if (sort === "impact") {
    const imp = impactRank(a.impact) - impactRank(b.impact);
    if (imp) return imp;
    const tier = (a.tier ?? "Z").localeCompare(b.tier ?? "Z");
    if (tier) return tier;
  }
  return newestFirst(a, b) || a.path.localeCompare(b.path);
}

export function buildSubjectGroups(entries: Pick<DirectoryEntry, "subject_area" | "subject">[]): SubjectGroup[] {
  const subjects = new Map<string, Set<string>>();
  for (const { subject_area, subject } of entries) {
    if (!subject_area || !subject) continue;
    if (!subjects.has(subject_area)) subjects.set(subject_area, new Set());
    subjects.get(subject_area)?.add(subject);
  }
  return [...subjects]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([area, fields]) => [area, [...fields].sort()]);
}

export function computeFacetCounts(entries: Pick<DirectoryEntry, "domain" | "impact" | "outcome" | "verificationTier">[]): InitialCounts {
  const domain = Object.fromEntries(domainOrderList.map(k => [k, 0])) as Record<ResearchDomain, number>;
  const impact = Object.fromEntries(impactOrderList.map(k => [k, 0])) as Record<ImpactTier, number>;
  const outcome = Object.fromEntries(outcomeOrderList.map(k => [k, 0])) as Record<OutcomeKind, number>;
  const verification = Object.fromEntries(verificationOrderList.map(k => [k, 0])) as Record<VerificationTier, number>;
  for (const entry of entries) {
    domain[entry.domain]++;
    impact[entry.impact]++;
    outcome[entry.outcome]++;
    verification[entry.verificationTier]++;
  }
  return { domain, impact, outcome, verification };
}
