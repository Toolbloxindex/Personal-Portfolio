import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { categoryLabel } from "@/lib/proof-catalogue";
import { getFormalizations } from "@/lib/proofs";
import ProofMarkdown from "../../ProofMarkdown";

export const dynamic = "force-static";
export const revalidate = 86400;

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
  return { title: entry.title, description: entry.importance_reason };
}

export default async function FormalizationPage({ params }: Props) {
  const entry = await findFormalization(params);
  const classification = [
    `Tier ${entry.importance_tier}`, entry.subject,
    categoryLabel("problem_status", entry.problem_status),
    categoryLabel("proof_status", entry.proof_status),
    categoryLabel("acceptance", entry.acceptance),
  ].filter(Boolean).join(" · ");

  return (
    <main id="main" className="main container">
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
