import { categoryLabel, type ProofClassification } from "@/lib/proof-catalogue";
import { verificationBadge } from "@/lib/research-entry";
import { classifyImpact, impactLabels, type ImpactTier } from "@/lib/research-impact";

export type Badged = Pick<Partial<ProofClassification>, "impact_tier" | "importance_tier" | "scope" | "assurance"> & {
  published_at: string;
  slug?: string;
  result?: string;
  compendiumCitation?: string;
  isLegacyRelease?: boolean;
};

export default function ResearchBadges({ entry, verification, impact }: {
  entry: Badged;
  verification?: string;
  impact?: ImpactTier;
}) {
  const tier = impact ?? classifyImpact(entry);
  const scope = entry.scope === "degenerate"
    ? "Degenerate"
    : entry.scope === "full"
      ? "Full resolution"
      : categoryLabel("scope", entry.scope);
  const verify = verification ?? verificationBadge(entry.assurance);
  return <ul className="research-badges" aria-label="Classification">
    <li className={tier === "flagship" ? "research-badge-flagship" : undefined}>{impactLabels[tier]}</li>
    {scope && <li>{scope}</li>}
    {verify && <li>{verify}</li>}
    <li><time dateTime={entry.published_at}>{entry.published_at.slice(0, 10)}</time></li>
  </ul>;
}
