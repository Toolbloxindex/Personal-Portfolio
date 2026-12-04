import { categoryLabel, type ProofClassification } from "@/lib/proof-catalogue";
import { verificationBadge } from "@/lib/research-entry";

export type Badged = Pick<Partial<ProofClassification>, "importance_tier" | "scope" | "assurance"> & { published_at: string };

export default function ResearchBadges({ entry, verification }: { entry: Badged; verification?: string }) {
  const scope = entry.scope === "degenerate" ? "Degenerate" : categoryLabel("scope", entry.scope);
  const labels = [entry.importance_tier && `Tier ${entry.importance_tier}`, scope, verification ?? verificationBadge(entry.assurance)];
  return <ul className="research-badges" aria-label="Classification">
    {labels.filter(Boolean).map(label => <li key={label}>{label}</li>)}
    <li><time dateTime={entry.published_at}>{entry.published_at.slice(0, 10)}</time></li>
  </ul>;
}
