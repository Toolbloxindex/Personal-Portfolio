import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import proofData from "@/content/proof-data.json";
import { formalizationMetadata, formalizationStructuredData } from "@/lib/proof-seo";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { categoryLabel, tierLabel } from "@/lib/proof-catalogue";
import { getFormalizations } from "@/lib/proofs";
import ProofMarkdown from "../../ProofMarkdown";

export const dynamic = "force-static";
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return (await getFormalizations()).map(({ id }) => ({ id }));
}

async function findFormalization(params: Props["params"]) {
  const { id } = await params;
  const entry = (await getFormalizations()).find(item => item.id === id);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await findFormalization(params);
  return { ...formalizationMetadata(entry), other: { "proof-data-revision": proofData.revision } };
}

export default async function FormalizationPage({ params }: Props) {
  const entry = await findFormalization(params);
  const classification = [
    tierLabel(entry.importance_tier), entry.subject,
    categoryLabel("problem_status", entry.problem_status),
    categoryLabel("proof_status", entry.proof_status),
    categoryLabel("acceptance", entry.acceptance),
  ].filter(Boolean).join(" · ");

  return (
    <main id="main" className="main container">
      <JsonLd value={formalizationStructuredData(entry)} />
      <BackLink parent="/proofs?kind=formalizations" />
      <header className="page-head">
        <p className="proof-meta">{classification} · <time dateTime={entry.date}>{entry.date}</time></p>
        <h1 className="page-title">{entry.title}</h1>
        <p className="sub">{entry.importance_reason}</p>
      </header>
      <article>
        <h2>Modelling conventions</h2>
        <ProofMarkdown>{entry.conventions}</ProofMarkdown>
        <div className="proof-actions">
          <a href={entry.lean_file}>Lean statement</a>
          <a href={entry.source_url}>Source claim</a>
          {entry.result_url && <a href={entry.result_url}>Read result</a>}
        </div>
      </article>
    </main>
  );
}
