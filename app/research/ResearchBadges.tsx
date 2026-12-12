import type { ProofClassification } from "@/lib/proof-catalogue";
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
  type ImpactLevel,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationLevel,
} from "@/lib/research-impact";

export type Badged = Pick<Partial<ProofClassification>, "domain" | "impact" | "importance_tier" | "scope" | "result_type" | "assurance" | "subject_area" | "subject"> & {
  published_at: string;
  slug?: string;
  result?: string;
  selectedHighlight?: boolean;
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export default function ResearchBadges({ entry, verification, domain, impact, selectedHighlight, outcome, verificationLevel, doi }: {
  entry: Badged;
  verification?: string;
  domain?: ResearchDomain;
  impact?: ImpactLevel;
  selectedHighlight?: boolean;
  outcome?: OutcomeKind;
  verificationLevel?: VerificationLevel;
  doi?: string;
}) {
  const dom = domain ?? classifyDomain(entry);
  const level = impact ?? classifyImpact(entry);
  const highlighted = selectedHighlight ?? isSelectedHighlight(entry);
  const out = outcome ?? (entry.scope || entry.result_type ? classifyOutcome(entry) : undefined);
  const vLevel = verificationLevel ?? classifyVerification(entry);
  const verifyLabel = verification ?? verificationLabels[vLevel];
  const impactClass = level === "major"
    ? "research-badge-major"
    : level === "flagship"
      ? "research-badge-flagship"
      : undefined;
  return <ul className="research-badges" aria-label="Classification">
    {highlighted && !verification && <li className="research-badge-highlight">{selectedHighlightLabel}</li>}
    <li className={impactClass}>{impactLabels[level]}</li>
    {!verification && <li>{domainLabels[dom]}</li>}
    {out && <li>{outcomeLabels[out]}</li>}
    {verifyLabel && <li className={vLevel === "lean4" && !verification ? "research-badge-lean" : undefined}>{verifyLabel}</li>}
    <li><time dateTime={entry.published_at}>{entry.published_at.slice(0, 10)}</time></li>
    {doi && <li className="research-badge-doi"><a href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer">DOI {doi}</a></li>}
  </ul>;
}
