import type { Metadata } from "next";
import { JsonLd } from "@/app/research/JsonLd";
import proofData from "@/content/proof-data.json";
import { formalizationMetadata, formalizationStructuredData } from "@/lib/proof-seo";
import { notFound } from "next/navigation";
import { formalizationPath, categoryLabel } from "@/lib/proof-catalogue";
import { getFormalizations } from "@/lib/proofs";
import ProofMarkdown from "../../ProofMarkdown";
import ResearchEntry from "../../ResearchEntry";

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
  const base = formalizationMetadata(entry);
  return { ...base, other: { ...base.other, "proof-data-revision": proofData.revision } };
}

const statusLabels = {
  open: "Open",
  proved_by_us: "Proved by us",
  proved_elsewhere: "Proved elsewhere",
  lefttosolve_pr: "Open",
  merged_upstream: "Open",
};

export default async function FormalizationPage({ params }: Props) {
  const entry = await findFormalization(params);
  const record = entry.publication;
  const externalProof = record?.external_proof_url;
  const publicProof = externalProof && !/(?:lefttosolve|open-math-agents)/i.test(externalProof);
  return <ResearchEntry entry={{ ...entry, result: entry.id, isLegacyRelease: true }} description={entry.short_description} path={formalizationPath(entry.id)}
    sourceCode={entry.lean_file} sourceLabel="Source code / Lean" verificationLabel="Lean statement" back="/research?kind=formalizations"
    result={<ProofMarkdown preserveWording>{record?.formal_statement || entry.reading || entry.conventions}</ProofMarkdown>}
    scope={<>
      <p><a href={entry.source_url}>Original problem</a>{record && ` (${record.source_year})`}</p>
      {record?.source_problem && <ProofMarkdown preserveWording>{record.source_problem}</ProofMarkdown>}
      {(record || entry.reading) && <ProofMarkdown preserveWording>{entry.conventions}</ProofMarkdown>}
      {record?.scope_notes && <ProofMarkdown preserveWording>{record.scope_notes}</ProofMarkdown>}
      {entry.importance_reason && <p>{entry.importance_reason}</p>}
    </>}
    proof={<p>{entry.result_url ? <a href={entry.result_url}>{entry.proof_status === "partial" ? "Read the partial result" : "Read the result"}</a>
      : publicProof ? <a href={externalProof}>Read the external proof</a> : "This entry publishes a Lean statement."}</p>}
    verification={<>
      {record && <><p>Lean 4 verified the statement at revision <code>{record.checker_revision}</code>.</p>
        <p>Statement SHA-256 <code>{record.statement_sha256}</code></p></>}
      <p className="research-claim-status">{entry.proof_status === "disproved" ? "Disproved by us" : record ? statusLabels[record.status] : categoryLabel("proof_status", entry.proof_status)}.</p>
    </>}
    references={<ul>
      <li><a href={entry.source_url}>Original problem</a></li>
    </ul>}
    credits={entry.authored_by_us && <p>Formalized with AI assistance.</p>}>
    <JsonLd value={formalizationStructuredData(entry)} />
  </ResearchEntry>;
}
