import type { ProofClassification } from "@/lib/proof-catalogue";
import {
  classifyImpact,
  classifyOutcome,
  classifyVerification,
  impactLabels,
  outcomeLabels,
  verificationLabels,
  type ImpactTier,
  type OutcomeKind,
  type VerificationTier,
} from "@/lib/research-impact";

export type Badged = Pick<Partial<ProofClassification>, "impact_tier" | "importance_tier" | "scope" | "result_type" | "assurance"> & {
  published_at: string;
  slug?: string;
  result?: string;
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export default function ResearchBadges({ entry, verification, impact, outcome, verificationTier }: {
  entry: Badged;
  verification?: string;
  impact?: ImpactTier;
  outcome?: OutcomeKind;
  verificationTier?: VerificationTier;
}) {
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
    {out && <li>{outcomeLabels[out]}</li>}
    {verifyLabel && <li className={vTier === "lean4" && !verification ? "research-badge-lean" : undefined}>{verifyLabel}</li>}
    <li><time dateTime={entry.published_at}>{entry.published_at.slice(0, 10)}</time></li>
  </ul>;
}
