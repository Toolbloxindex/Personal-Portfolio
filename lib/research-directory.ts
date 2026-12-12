import type { Formalization, ProofClassification } from "./proof-catalogue";
import { newestFirst } from "./research-entry";
import {
  impactRank,
  selectedHighlightRank,
  verificationRank,
  type ImpactLevel,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationLevel,
} from "./research-impact";

export const domainOrderList: ResearchDomain[] = ["math", "physics", "biology", "cs"];
export const impactOrderList: ImpactLevel[] = ["major", "flagship", "standard", "note"];
export const outcomeOrderList: OutcomeKind[] = ["full_resolution", "disproof", "partial_progress"];
export const verificationOrderList: VerificationLevel[] = ["lean4", "tri_family", "cross_family"];

export type DirectoryEntry = {
  path: string;
  title: string;
  description: string;
  published_at: string;
  doi?: string;
  domain: ResearchDomain;
  impact: ImpactLevel;
  selectedHighlight?: boolean;
  outcome: OutcomeKind;
  verification: VerificationLevel;
  source?: ProofClassification["source"];
  problem_status?: Formalization["problem_status"];
  proof_status?: Formalization["proof_status"];
  subject?: string;
  subject_area?: string;
};

export type SubjectGroup = [string, string[]];

export type InitialCounts = {
  highlights: number;
  domain: Record<ResearchDomain, number>;
  impact: Record<ImpactLevel, number>;
  outcome: Record<OutcomeKind, number>;
  verification: Record<VerificationLevel, number>;
};

export const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

export function compareDirectoryEntries(
  a: Pick<DirectoryEntry, "selectedHighlight" | "impact" | "verification" | "published_at" | "path">,
  b: Pick<DirectoryEntry, "selectedHighlight" | "impact" | "verification" | "published_at" | "path">,
  sort: "impact" | "date",
) {
  if (sort === "impact") {
    const hl = Number(Boolean(b.selectedHighlight)) - Number(Boolean(a.selectedHighlight));
    if (hl) return hl;
    if (a.selectedHighlight && b.selectedHighlight) {
      const rankDiff = selectedHighlightRank(a.path) - selectedHighlightRank(b.path);
      if (rankDiff) return rankDiff;
    }
    const imp = impactRank(a.impact) - impactRank(b.impact);
    if (imp) return imp;
    const ver = verificationRank(a.verification) - verificationRank(b.verification);
    if (ver) return ver;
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

export function computeFacetCounts(
  entries: Pick<DirectoryEntry, "selectedHighlight" | "domain" | "impact" | "outcome" | "verification">[],
): InitialCounts {
  let highlights = 0;
  const domain = Object.fromEntries(domainOrderList.map(k => [k, 0])) as Record<ResearchDomain, number>;
  const impact = Object.fromEntries(impactOrderList.map(k => [k, 0])) as Record<ImpactLevel, number>;
  const outcome = Object.fromEntries(outcomeOrderList.map(k => [k, 0])) as Record<OutcomeKind, number>;
  const verification = Object.fromEntries(verificationOrderList.map(k => [k, 0])) as Record<VerificationLevel, number>;
  for (const entry of entries) {
    if (entry.selectedHighlight) highlights++;
    domain[entry.domain]++;
    impact[entry.impact]++;
    outcome[entry.outcome]++;
    verification[entry.verification]++;
  }
  return { highlights, domain, impact, outcome, verification };
}
