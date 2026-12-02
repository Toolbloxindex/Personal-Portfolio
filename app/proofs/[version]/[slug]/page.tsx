import { JsonLd } from "@/components/JsonLd";
import proofData from "@/content/proof-data.json";
import { getProofCatalogue, proofAssurance, proofMetadata, proofStructuredData } from "@/lib/proof-seo";
import { BackLink } from "@/components/BackLink";
import { cardLine, categoryLabel, cleanProofText, graffiti138Formalization } from "@/lib/proof-catalogue";
import ProofMarkdown from "../../ProofMarkdown";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProofEdition, getProofOverview, proofRepository } from "@/lib/proofs";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { version: string; slug: string };

export async function generateStaticParams() {
  const { addresses } = await getProofCatalogue();
  return Array.from(addresses.keys(), path => {
    const [, , version, slug] = path.split("/");
    return { version, slug };
  });
}

async function findRelease(params: Promise<Params>) {
  const { version, slug } = await params;
  const { addresses } = await getProofCatalogue();
  const page = addresses.get(`/proofs/${version}/${slug}`);
  if (!page) notFound();
  return { ...page, canonicalRelease: addresses.get(page.canonical)!.release };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { canonicalRelease, canonical } = await findRelease(params);
  return { ...proofMetadata(canonicalRelease, canonical), other: { "proof-data-revision": proofData.revision } };
}

const precedenceNotes = {
  first_known: "We found no solution that predates this work.",
  independent: "An earlier or concurrent solution was found after this work was done.",
  superseded: "Another solver submitted or had a solution accepted before ours.",
};

export default async function ProofPage({ params }: { params: Promise<Params> }) {
  const { release, canonicalRelease, canonical } = await findRelease(params);
  const pending = Boolean(release.commitment);
  const record = release.commitment ?? release.precedence_record;
  const source = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const [overview, edition] = pending ? [null, null] : await Promise.all([
    getProofOverview(release), getProofEdition(release),
  ]);
  const documents = edition?.written ?? [];
  const leanFiles = edition?.formal ?? [];
  const leanProof = leanFiles.find(file => file.name === "proof.lean");
  const proofOnGitHub = leanProof && documents.length === 1 && documents[0].name === "README.md";
  const documentLinks = Object.fromEntries([
    ...documents.map(({ name }) => [name, `#proof-${name.toLowerCase()}`]),
    ...leanFiles.map(({ name, source }) => [name, source]),
  ]);
  const statement = release.statement_url ?? leanFiles.find(({ name }) => /(?:statement|claim)\.lean$/i.test(name))?.source;
  const method = release.method || overview;
  const priorWork = pending ? undefined : release.priority_evidence?.find(item =>
    !/lefttosolve|publication status|catalogue label/i.test(item),
  );
  const prior = priorWork?.replace(/^\d{4}-\d{2}-\d{2}\s+—\s+/, "").match(/^(.*?)\s+(https:\/\/\S+)$/);
  const precedenceNote = release.precedence === "independent" && release.status_before === "known_result"
    ? "An earlier proof of this result is known."
    : release.precedence && precedenceNotes[release.precedence];
  const details = cardLine(release);
  return (
    <main id="main" className="main container">
      <JsonLd value={proofStructuredData(canonicalRelease, canonical)} />
      <BackLink parent="/proofs" />
      <header className="page-head">
        <p className="proof-meta">{details}{details && " · "}<time dateTime={release.date}>{release.date}</time>{pending && " · Proof pending review"}</p>
        <h1 className="page-title">{release.title}</h1>
        {release.previous_version && <p><Link href={`/proofs/${release.previous_version}/${release.result}`}>Earlier written release</Link></p>}
        {release.doi && <p><a className="project-action" href={`https://doi.org/${release.doi}`}>Cite this result · {release.doi}</a></p>}
      </header>
      <article className="prose proof-text">
        <section>
          <h2>What this settles</h2>
          <ProofMarkdown>{release.what_this_settles || release.summary || release.title}</ProofMarkdown>
          <p>{proofAssurance(release)}</p>
        </section>
        <section>
          <h2>Source question</h2>
          {release.source_question && <ProofMarkdown>{release.source_question}</ProofMarkdown>}
          {release.source_url && <p><a href={release.source_url}>Read the original question or result</a></p>}
        </section>
        <section>
          <h2>Scope and assurance</h2>
          <dl className="proof-facts">
            <dt>Scope</dt><dd>{categoryLabel("scope", release.scope)}</dd>
            <dt>Assurance</dt><dd>{categoryLabel("assurance", release.assurance)}</dd>
          </dl>
          {release.claim_note && <ProofMarkdown>{release.claim_note}</ProofMarkdown>}
          {release.verification && <ProofMarkdown>{release.verification}</ProofMarkdown>}
          {release.importance_reason && <ProofMarkdown>{release.importance_reason}</ProofMarkdown>}
        </section>
        {edition && <section>
          <h2>Method</h2>
          {method && cleanProofText(method) && <ProofMarkdown source={source.replace("/tree/", "/blob/") + "/"} nestedHeadings>
            {method.replace(/^# [^\n]+\n/, "")}
          </ProofMarkdown>}
          <p><a href="#full-proof">Read the full proof</a></p>
        </section>}
        <section>
          <h2>Prior work</h2>
          {prior && <p><ProofMarkdown inline>{prior[1]}</ProofMarkdown>{" "}<a href={prior[2]}>Reference</a></p>}
          {precedenceNote && <p>{precedenceNote}</p>}
        </section>
        <section>
          <h2>Lean statement</h2>
          {statement && <p><a href={statement}>View the Lean statement on GitHub</a></p>}
          {leanFiles.some(file => file.source !== statement) && <ul>
            {leanFiles.filter(file => file.source !== statement).map(file => (
              <li key={file.name}><a href={file.source}>{file.name}</a></li>
            ))}
          </ul>}
          {release.result === "wowii-138" && release.version === "v1.1.0" && <p><a href={graffiti138Formalization}>EvanDashRust’s Lean verification of the same 19-vertex counterexample</a></p>}
          {!statement && !leanFiles.length && release.result !== "wowii-138" && <p>
            {pending ? "A public Lean statement is unavailable for this result." : <a href="#full-proof">Read the statement in the written edition</a>}
          </p>}
        </section>
        {pending && <aside className="proof-pending" aria-label="Proof availability">
          <strong>Awaiting upstream acceptance</strong>
          <p>Full proof published after the problem is accepted upstream. Precedence record below.</p>
        </aside>}
        <section>
          <h2>Precedence record</h2>
          {release.precedence && <p>Precedence · {categoryLabel("precedence", release.precedence)}</p>}
          {record ? <>
            <dl className="proof-facts">
              <dt>Audited</dt><dd><time dateTime={record.audited_utc}>{record.audited_utc}</time></dd>
              <dt>Statement SHA-256</dt><dd><code>{record.statement_sha256}</code></dd>
              <dt>Proof SHA-256</dt><dd><code>{record.proof_sha256}</code></dd>
            </dl>
            <p><a href={record.url}>View the public commitment log</a></p>
          </> : <p><a href={release.priority_evidence_url ?? source}>
            {release.priority_evidence_url ? "View precedence evidence" : "View the dated GitHub release"}
          </a></p>}
        </section>
        {edition && <>
          <h2 id="full-proof">Full proof</h2>
          {proofOnGitHub ? <p><a href={leanProof.source}>Read the Lean proof on GitHub</a></p> : documents.map(document => (
            <section className="proof-document" id={documentLinks[document.name].slice(1)}
              data-proof-version={release.version} data-proof-path={document.path}
              data-proof-sha256={document.sha256} data-reader-sha256={document.reader?.sha256} key={document.name}>
              <ProofMarkdown source={document.source} documentLinks={documentLinks} nestedHeadings anchorPrefix={documentLinks[document.name].slice(1)}>
                {document.text}
              </ProofMarkdown>
              <p className="proof-meta"><a href={document.source}>Source at {release.version} · {document.name}</a>
                {document.reader && <> · <a href={document.reader.url}>Typeset GitHub edition</a></>}
              </p>
            </section>
          ))}
          <h2>Reproduce the result</h2>
          <p><a href={edition.reproductionLink}>Reproduction instructions</a>{" · "}<a href={source}>Tagged proof and verification files</a></p>
        </>}
      </article>
    </main>
  );
}
