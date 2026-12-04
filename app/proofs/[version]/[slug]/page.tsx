import { JsonLd } from "@/components/JsonLd";
import proofData from "@/content/proof-data.json";
import { getProofCatalogue, proofAssurance, proofMetadata, proofStructuredData } from "@/lib/proof-seo";
import { BackLink } from "@/components/BackLink";
import { cardLine, categoryLabel, cleanProofText, formalizationPath, graffiti138Formalization } from "@/lib/proof-catalogue";
import ProofMarkdown from "../../ProofMarkdown";
import PublicationLicense from "../../PublicationLicense";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCorrections, getProofEdition, getProofOverview, getZenodoProofPdf, proofRepository } from "@/lib/proofs";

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
  const { addresses, formalizations } = await getProofCatalogue();
  const page = addresses.get(`/proofs/${version}/${slug}`);
  if (!page) notFound();
  const canonicalRelease = addresses.get(page.canonical)!.release;
  const resultAddresses = [`/proofs/${version}/${slug}`, page.canonical];
  const formalization = formalizations.find(entry => entry.result_url && resultAddresses.some(
    path => entry.result_url === `https://www.tomdco.com${path}` || entry.result_url === `https://tomdco.com${path}`,
  ));
  return { ...page, canonicalRelease, formalization };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { canonicalRelease, canonical } = await findRelease(params);
  return { ...proofMetadata(canonicalRelease, canonical), other: { "proof-data-revision": proofData.revision } };
}

export default async function ProofPage({ params }: { params: Promise<Params> }) {
  const { release, canonicalRelease, canonical, formalization } = await findRelease(params);
  const source = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const [overview, edition, corrections] = await Promise.all([
    getProofOverview(release), release.commitment ? null : getProofEdition(release), getCorrections(),
  ]);
  const history = corrections.filter(entry => entry.address === `${release.version}/${release.result}`);
  const paperEdition = release.verification?.includes(
    `[Download the paper PDF](/proof-pdfs/${release.version}/${release.result}.pdf)`,
  ) ?? false;
  const correction = history.at(-1);
  const revisedClaim = history.some(entry => entry.claim_changed);
  const republished = history.some(entry => entry.republished_doi && entry.republished_doi === release.doi);
  const pdf = edition && (edition.pdf ?? await getZenodoProofPdf(release.doi));
  const documents = edition?.written ?? [];
  const leanFiles = edition?.formal ?? [];
  const leanProof = leanFiles.find(file => file.name === "proof.lean");
  const formalProofOnly = leanProof && documents.length === 1 && documents[0].name === "README.md";
  const documentLinks = Object.fromEntries([
    ...documents.map(({ name }) => [name, `#proof-${name.toLowerCase()}`]),
    ...leanFiles.map(({ name, source }) => [name, source]),
  ]);
  const statement = release.statement_url ?? leanFiles.find(({ name }) => /(?:statement|claim)\.lean$/i.test(name))?.source;
  const method = release.method || overview;
  const details = cardLine(release);
  const citation = release.collection_doi ?? release.doi;
  return (
    <main id="main" className="main container">
      <JsonLd value={proofStructuredData(canonicalRelease, canonical)} />
      <BackLink parent="/proofs" />
      <header className="page-head">
        <p className="proof-meta">{details}{details && " · "}<time dateTime={release.date}>{release.date}</time></p>
        <h1 className="page-title">{edition?.pdf
          ? <ProofMarkdown inline preserveWording>{release.title}</ProofMarkdown>
          : release.title}</h1>
        {release.previous_version && <p><Link href={`/proofs/${release.previous_version}/${release.result}`}>Earlier written release</Link></p>}
        {citation && <p><a className="project-action" href={`https://doi.org/${citation}`}>
          {`${release.collection_doi ? "Included in" : "Cite"}: ${citation}`}
        </a></p>}
      </header>
      <article className="prose proof-text" data-claim-correction={correction?.id}>
        {(release.importance_tier === "B" || release.publication_license || release.date > "2026-12-04") && <PublicationLicense />}
        {correction && <p>Corrected <time dateTime={correction.date}>{correction.date}</time>.{" "}
          <Link href={`/proofs/corrections#correction-${correction.id}`}>See what changed</Link>{" · "}
          <a href={`${proofRepository}/blob/${proofData.revision}/${correction.edition}`}>Corrected GitHub edition</a>
        </p>}
        <section>
          <h2>What this settles</h2>
          <ProofMarkdown>{release.what_this_settles || release.summary || release.title}</ProofMarkdown>
          <p>{proofAssurance(release)}</p>
        </section>
        <section>
          <h2>Source problem</h2>
          {release.source_question && <ProofMarkdown>{release.source_question}</ProofMarkdown>}
          {release.source_url && <p><a href={release.source_url}>Read the original problem or result</a></p>}
        </section>
        <section>
          <h2>Scope and assurance</h2>
          <dl className="proof-facts">
            <dt>Scope</dt><dd>{categoryLabel("scope", release.scope)}</dd>
            <dt>Assurance</dt><dd>{categoryLabel("assurance", release.assurance)}</dd>
            {correction && <><dt>Precedence</dt><dd>{categoryLabel("precedence", correction.after.precedence)}</dd></>}
          </dl>
          {release.claim_note && <ProofMarkdown>{release.claim_note}</ProofMarkdown>}
          {release.verification && <ProofMarkdown preserveWording={paperEdition}>{release.verification}</ProofMarkdown>}
          {release.importance_reason && <ProofMarkdown>{release.importance_reason}</ProofMarkdown>}
        </section>
        {!revisedClaim && (method || edition) && <section>
          <h2>Method</h2>
          {method && cleanProofText(method) && <ProofMarkdown source={source.replace("/tree/", "/blob/") + "/"} nestedHeadings>
            {method.replace(/^# [^\n]+\n/, "")}
          </ProofMarkdown>}
          {edition && <p><a href="#full-proof">Read the full proof</a></p>}
        </section>}
        <section>
          <h2>Lean statement</h2>
          {formalization && <p><Link href={formalizationPath(formalization.id)}>Read the formal statement</Link></p>}
          {statement && <p><a href={statement}>View the Lean statement on GitHub</a></p>}
          {leanFiles.some(file => file.source !== statement) && <ul>
            {leanFiles.filter(file => file.source !== statement).map(file => (
              <li key={file.name}><a href={file.source}>{file.name}</a></li>
            ))}
          </ul>}
          {release.result === "wowii-138" && release.version === "v1.1.0" && <p><a href={graffiti138Formalization}>EvanDashRust’s Lean verification of the same 19-vertex counterexample</a></p>}
          {!statement && !leanFiles.length && release.result !== "wowii-138" && <p>
            {edition ? <a href="#full-proof">Read the statement in the written edition</a> : "A public Lean statement is unavailable for this result."}
          </p>}
        </section>
        {revisedClaim ? <section>
          <h2 id="full-proof">Archived proof</h2>
          <p><a href={source}>Tagged proof and verification files</a></p>
          {pdf && <p><a href={pdf}>{republished || paperEdition ? "Download PDF" : "Original PDF"}</a></p>}
          {documents.map(document => <p key={document.name}><a href={document.reader?.url ?? document.source}>
            Archived {document.name}
          </a></p>)}
        </section> : edition && <>
          <h2 id="full-proof">Full proof</h2>
          {pdf && <p><a className="project-action" href={pdf} download={Boolean(edition.pdf)}>Download PDF</a></p>}
          {formalProofOnly && <p><a href={leanProof.source}>Read the Lean proof on GitHub</a></p>}
          {documents.map(document => (
            <section className="proof-document" id={documentLinks[document.name].slice(1)}
              data-proof-version={release.version} data-proof-path={document.path}
              data-proof-sha256={document.sha256} data-reader-sha256={document.reader?.sha256} key={document.name}>
              <ProofMarkdown source={document.source} documentLinks={documentLinks} nestedHeadings
                anchorPrefix={documentLinks[document.name].slice(1)} preserveWording={Boolean(edition.pdf && document.reader)}>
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
