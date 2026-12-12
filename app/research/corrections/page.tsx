import Link from "next/link";
import individual from "./individual.json";
import { BackLink } from "@/app/research/BackLink";
import { categoryLabel } from "@/lib/proof-catalogue";
import { classifyImpact, impactLabels } from "@/lib/research-impact";
import { getCorrections, type ProofCorrection, type PublishedClaim } from "@/lib/proofs";
import { pageMetadata } from "@/lib/site-metadata";
import proofData from "@/content/proof-data.json";
import ProofMarkdown from "../ProofMarkdown";

export const dynamic = "force-static";

export const metadata = {
  ...pageMetadata("/research/corrections", "Corrections", "A dated record of corrections to published research results."),
  other: { "proof-data-revision": proofData.revision },
};

function Claim({ value }: { value: PublishedClaim }) {
  const labels = [categoryLabel("scope", value.scope), impactLabels[classifyImpact(value)],
    categoryLabel("precedence", value.precedence)].filter(Boolean);
  return <>
    <p><strong><ProofMarkdown inline preserveWording>{value.title}</ProofMarkdown></strong></p>
    <ProofMarkdown preserveWording>{value.what_this_settles}</ProofMarkdown>
    {value.claim_note && <ProofMarkdown preserveWording>{value.claim_note}</ProofMarkdown>}
    <p>{labels.join(" · ")}</p>
    {value.importance_reason && <ProofMarkdown preserveWording>{value.importance_reason}</ProofMarkdown>}
  </>;
}

export default async function CorrectionsPage() {
  const individualCorrections = individual as ProofCorrection[];
  const records = [...(await getCorrections()).slice().reverse(), ...individualCorrections]
    .sort((a, b) => b.date.localeCompare(a.date));
  return <main id="main" className="main container">
    <BackLink parent="/research" />
    <header className="page-head"><h1 className="page-title">Corrections</h1></header>
    <div className="prose proof-text">
      {records.length === 0 && <p>No corrections have been published.</p>}
      {records.map(record => <article key={record.id} id={`correction-${record.id}`}>
        <h2><Link href={`/research/${record.address}`} prefetch={false}>
          <ProofMarkdown inline preserveWording>{record.after.title}</ProofMarkdown>
        </Link></h2>
        <p><time dateTime={record.date}>{record.date}</time></p>
        <h3>Previous claim</h3>
        <Claim value={record.before} />
        <h3>Corrected claim</h3>
        <Claim value={record.after} />
        <h3>Reason</h3>
        <ProofMarkdown preserveWording>{record.reason}</ProofMarkdown>
      </article>)}
    </div>
  </main>;
}
