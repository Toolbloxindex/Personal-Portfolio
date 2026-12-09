import type { ProofClassification } from "@/lib/proof-catalogue";
import {
  classifyDomain,
  classifyImpact,
  classifyOutcome,
  classifyVerification,
  domainLabels,
  impactLabels,
  outcomeLabels,
  verificationLabels,
  type ImpactTier,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationTier,
} from "@/lib/research-impact";

export type Badged = Pick<Partial<ProofClassification>, "domain" | "impact_tier" | "importance_tier" | "scope" | "result_type" | "assurance" | "subject_area" | "subject"> & {
  published_at: string;
  slug?: string;
  result?: string;
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export default function ResearchBadges({ entry, verification, domain, impact, outcome, verificationTier }: {
  entry: Badged;
  verification?: string;
  domain?: ResearchDomain;
  impact?: ImpactTier;
  outcome?: OutcomeKind;
  verificationTier?: VerificationTier;
}) {
  const dom = domain ?? classifyDomain(entry);
  const tier = impact ?? classifyImpact(entry);
  const out = outcome ?? (entry.scope || entry.result_type ? classifyOutcome(entry) : undefined);
  const vTier = verificationTier ?? classifyVerification(entry);
  const verifyLabel = verification ?? verificationLabels[vTier];
  const impactClass = tier === "major"
    ? "research-badge-major"
    : tier === "flagship"
      ? "research-badge-flagship"
      : undefined;
  return <ul className="research-badges" aria-label="Classification">
    <li className={impactClass}>{impactLabels[tier]}</li>
    {!verification && <li>{domainLabels[dom]}</li>}
    {out && <li>{outcomeLabels[out]}</li>}
    {verifyLabel && <li className={vTier === "lean4" && !verification ? "research-badge-lean" : undefined}>{verifyLabel}</li>}
    <li><time dateTime={entry.published_at}>{entry.published_at.slice(0, 10)}</time></li>
  </ul>;
}
