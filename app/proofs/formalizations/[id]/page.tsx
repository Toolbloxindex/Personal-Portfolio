import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import proofData from "@/content/proof-data.json";
import { formalizationMetadata, formalizationStructuredData } from "@/lib/proof-seo";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { categoryLabel, tierLabel } from "@/lib/proof-catalogue";
import { getFormalizations } from "@/lib/proofs";
import ProofMarkdown from "../../ProofMarkdown";
import PublicationLicense from "../../PublicationLicense";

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

const statusLabels = {
  open: "Open",
  proved_by_us: "Proved by us",
  proved_elsewhere: "Proved elsewhere",
  lefttosolve_pr: "Filed with LeftToSolve",
  merged_upstream: "Merged upstream",
};

export default async function FormalizationPage({ params }: Props) {
  const entry = await findFormalization(params);
  const record = entry.publication;
  const licensed = entry.importance_tier === "B" || entry.publication_license || entry.date > "2026-12-04";
  const classification = [
    tierLabel(entry.importance_tier), entry.subject,
    categoryLabel("problem_status", entry.problem_status),
    ...(record ? [] : [
      categoryLabel("proof_status", entry.proof_status),
      categoryLabel("acceptance", entry.acceptance),
    ]),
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
      {record ? <article className="prose proof-text">
        {licensed && <PublicationLicense />}
        <section>
          <h2>Source problem</h2>
          <p><a href={entry.source_url}>Original problem</a> ({record.source_year})</p>
          <ProofMarkdown>{record.source_problem}</ProofMarkdown>
        </section>
        <section>
          <h2>What the formal statement says</h2>
          <ProofMarkdown>{record.formal_statement}</ProofMarkdown>
        </section>
        <section>
          <h2>Scope notes</h2>
          <ProofMarkdown>{entry.conventions}</ProofMarkdown>
          <ProofMarkdown>{record.scope_notes}</ProofMarkdown>
        </section>
        <section>
          <h2>Status</h2>
          <p>{entry.proof_status === "disproved" ? "Disproved by us" : statusLabels[record.status]}.
            {entry.result_url && <> <a href={entry.result_url}>{entry.proof_status === "partial" ? "Read the partial result" : "Read our result"}</a>.</>}
            {record.pr_url && <> <a href={record.pr_url}>LeftToSolve PR</a>.</>}
            {record.upstream_url && <> <a href={record.upstream_url}>Upstream statement</a>.</>}
            {record.external_proof_url && <> <a href={record.external_proof_url}>Upstream proof</a>.</>}
          </p>
        </section>
        <section>
          <h2>Verification</h2>
          <p>Accepted by the official LeftToSolve checker at pin <code>{record.checker_revision}</code>.</p>
          <p>Statement SHA-256 <code>{record.statement_sha256}</code></p>
          <p><a href={entry.lean_file}>Lean statement on GitHub</a></p>
        </section>
        <p>Formalized with AI assistance.{!licensed && <> Explanatory text licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</>}</p>
      </article> : <article className="prose proof-text">
        {licensed && <PublicationLicense />}
        <section>
          <h2>Source problem</h2>
          <p><a href={entry.source_url}>Original problem</a></p>
        </section>
        {entry.reading && <section>
          <h2>What the formal statement says</h2>
          <ProofMarkdown>{entry.reading}</ProofMarkdown>
        </section>}
        <h2>Modelling conventions</h2>
        <ProofMarkdown>{entry.conventions}</ProofMarkdown>
        <div className="proof-actions">
          <a href={entry.lean_file}>Lean statement</a>
          {entry.result_url && <a href={entry.result_url}>Read result</a>}
        </div>
      </article>}
    </main>
  );
}
