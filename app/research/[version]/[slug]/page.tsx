import { JsonLd } from "@/components/JsonLd";
import archivedPublications from "@/content/archived-publication-links.json";
import proofData from "@/content/proof-data.json";
import { formalizationPath, graffiti138Formalization, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, proofAssurance, proofMetadata, proofStructuredData } from "@/lib/proof-seo";
import { getCorrections, getProofEdition, getProofOverview, getZenodoProofPdf, proofRepository } from "@/lib/proofs";
import { proofSections } from "@/lib/proof-sections";
import { entryDescription } from "@/lib/research-entry";
import { siteUrl } from "@/lib/site-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProofMarkdown from "../../ProofMarkdown";
import ResearchEntry from "../../ResearchEntry";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { version: string; slug: string };
const publishedEditions: Record<string, string> = archivedPublications;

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
  const path = proofPath({ version, result: slug });
  const page = addresses.get(path);
  if (!page) notFound();
  const canonicalRelease = addresses.get(page.canonical)!.release;
  const resultAddresses = [path, page.canonical].flatMap(address => [siteUrl(address), `https://tomdco.com${address}`]);
  const formalization = formalizations.find(entry => entry.result_url && resultAddresses.includes(entry.result_url));
  const publishedPath = publishedEditions[path];
  const publishedRelease = addresses.get(publishedPath)?.release;
  return { ...page, canonicalRelease, formalization, publishedPath, publishedRelease };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { canonicalRelease, canonical } = await findRelease(params);
  return { ...proofMetadata(canonicalRelease, canonical), other: { "proof-data-revision": proofData.revision } };
}

export default async function ProofPage({ params }: { params: Promise<Params> }) {
  const { release, canonicalRelease, canonical, formalization, publishedPath, publishedRelease } = await findRelease(params);
  const source = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const [edition, corrections] = await Promise.all([
    release.commitment ? null : getProofEdition(release), getCorrections(),
  ]);
  const history = corrections.filter(entry => entry.address === `${release.version}/${release.result}`);
  const correction = history.at(-1);
  const revisedClaim = history.some(entry => entry.claim_changed);
  const pdf = edition?.pdf ?? await getZenodoProofPdf(release.doi);
  const documents = edition?.written ?? [];
  const leanFiles = edition?.formal ?? [];
  const sourceCode = leanFiles.find(file => file.name === "proof.lean")?.source ?? source;
  const documentLinks = Object.fromEntries([
    ...documents.map(({ name }) => [name, `#proof-${name.toLowerCase()}`]),
    ...leanFiles.map(({ name, source }) => [name, source]),
  ]);
  const statement = release.statement_url ?? leanFiles.find(({ name }) => /(?:statement|claim)\.lean$/i.test(name))?.source;
  const parsed = documents.map(document => ({ document, sections: proofSections(document.text) }));
  const primary = revisedClaim ? undefined : parsed.at(0)?.sections;
  const primarySource = documents.at(0)?.source;
  const claim = release.what_this_settles || release.summary || release.title;
  const sourceQuestion = !/^The linked source describes/.test(release.source_question ?? "") && release.source_question;
  const [scope, ...setup] = primary?.scope.split(/\n\s*\n/) ?? [];
  const provenance = setup.filter(paragraph => /upstream (?:Lean )?repository|\b[Aa]I-assisted\b|statement credited to/i.test(paragraph));
  const statementSetup = setup.filter(paragraph => !provenance.includes(paragraph));
  const overview = !revisedClaim && !parsed.length && (release.method || await getProofOverview(release));
  const verification = release.verification.split(/\n\s*\n/).filter(paragraph =>
    !/\[Download the paper PDF\]|AI-assisted\.$/i.test(paragraph.trim()) || /Lean|checker/i.test(paragraph))
    .join("\n\n").replace(/\s*\[Download the paper PDF\]\([^)]*\)|\s*AI-assisted\.$/gi, "");
  const claimStatus = release.claim_note || (release.commitment ? "The full proof is awaiting publication." : proofAssurance(release));
  const sourceReference = primary?.references.split("\n").find(line => /^\s*(?:[-*] )?\[Source problem\]/i.test(line));
  const credit = release.statement_credit || primary?.statementCredit || parsed.flatMap(({ sections }) =>
    sections.scope.match(/[^\n]*\bstatement (?:credited to|by) [^\n]*/gi) ?? []).at(0);
  const doi = release.doi ?? release.collection_doi;
  const publishedEdition = !pdf && !doi && publishedRelease?.doi && !publishedRelease.commitment ? {
    path: publishedPath,
    version: publishedRelease.version,
    doi: publishedRelease.doi,
    pdf: (await getProofEdition(publishedRelease)).pdf ?? await getZenodoProofPdf(publishedRelease.doi),
  } : undefined;

  return <ResearchEntry entry={release} description={entryDescription(release)} path={canonical} sourceCode={sourceCode}
    pdf={pdf} doi={doi} publishedEdition={publishedEdition} edition={release.version} correctionId={correction?.id}
    result={<ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>
      {[...statementSetup, primary?.result || claim].join("\n\n")}
    </ProofMarkdown>}
    scope={<>
      {sourceQuestion && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{sourceQuestion}</ProofMarkdown>}
      {release.source_url && <p><a href={release.source_url}>Original problem or result</a>{release.source_credit && ` · ${release.source_credit}`}</p>}
      {scope && scope !== sourceQuestion && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{scope}</ProofMarkdown>}
      {claim !== (primary?.result || claim) && <ProofMarkdown preserveWording>{claim}</ProofMarkdown>}
      {!release.source_credit && sourceReference && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{sourceReference}</ProofMarkdown>}
    </>}
    proof={revisedClaim ? <>
      <p>The archived proof accompanies the earlier claim. See <a href={`/research/corrections#correction-${correction?.id}`}>the corrected claim</a>.</p>
      {documents.map(document => <p key={document.name}><a href={document.reader?.url ?? document.source}>Archived {document.name}</a></p>)}
    </> : parsed.length ? parsed.map(({ document, sections }) => {
      const id = documentLinks[document.name].slice(1);
      return <div className="proof-document" id={id} key={document.name} data-proof-version={release.version}
        data-proof-path={document.path} data-proof-sha256={document.sha256} data-reader-sha256={document.reader?.sha256}>
        {sections.proof ? <ProofMarkdown source={document.source} documentLinks={documentLinks} anchorPrefix={id} preserveWording>
          {sections.proof}
        </ProofMarkdown> : <p><a href={document.reader?.url ?? document.source}>Read the proof document on GitHub</a></p>}
      </div>;
    }) : overview ? <ProofMarkdown source={source.replace("/tree/", "/blob/") + "/"} preserveWording>{overview}</ProofMarkdown>
      : <p>{release.commitment ? "The full proof is awaiting publication." : "Read the proof in the source files."}</p>}
    verification={<>
      {verification && verification !== claimStatus && <ProofMarkdown preserveWording>{verification}</ProofMarkdown>}
      {primary?.verification && <ProofMarkdown source={documents[0].source} documentLinks={documentLinks} preserveWording>{primary.verification}</ProofMarkdown>}
      {formalization && <p><a href={formalizationPath(formalization.id)}>Read the formal statement</a></p>}
      {statement && <p><a href={statement}>Lean statement on GitHub</a></p>}
      {edition && <p><a href={edition.reproductionLink}>Reproduction instructions</a>{" · "}<a href={source}>Tagged proof and verification files</a></p>}
      {release.result === "wowii-138" && release.version === "v1.1.0" && <p><a href={graffiti138Formalization}>EvanDashRust’s Lean verification of the same counterexample</a></p>}
      {claimStatus && <div className="research-claim-status"><ProofMarkdown preserveWording>{claimStatus}</ProofMarkdown></div>}
    </>}
    references={<>
      {parsed.filter(({ sections }) => sections.references).map(({ document, sections }) =>
        <ProofMarkdown key={document.name} source={document.source} documentLinks={documentLinks} preserveWording>{sections.references}</ProofMarkdown>)}
      {!parsed.some(({ sections }) => sections.references) && release.source_url && <ul><li><a href={release.source_url}>Original problem or result</a></li></ul>}
      {release.previous_version && <p><a href={proofPath({ ...release, version: release.previous_version })}>Earlier written release</a></p>}
      {release.collection_doi && release.doi && <p><a href={`https://doi.org/${release.collection_doi}`}>Zenodo collection</a></p>}
    </>}
    credits={<>
      {credit && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{credit}</ProofMarkdown>}
      {provenance.filter(paragraph => paragraph !== credit).map(paragraph => <ProofMarkdown key={paragraph} source={primarySource} documentLinks={documentLinks} preserveWording>{paragraph}</ProofMarkdown>)}
      {primary?.credits ? <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{primary.credits}</ProofMarkdown>
        : release.ai_assisted && <p>AI-assisted proof development, verification or exposition.</p>}
      {correction && <p>Corrected <time dateTime={correction.date}>{correction.date}</time>.{" "}
        <a href={`/research/corrections#correction-${correction.id}`}>See what changed</a>{" · "}
        <a href={`${proofRepository}/blob/${proofData.revision}/${correction.edition}`}>Corrected GitHub edition</a>
      </p>}
    </>}>
    <JsonLd value={proofStructuredData(canonicalRelease, canonical)} />
  </ResearchEntry>;
}
