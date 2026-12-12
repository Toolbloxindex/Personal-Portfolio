import { JsonLd } from "@/app/research/JsonLd";
import archivedPublications from "@/content/archived-publication-links.json";
import proofData from "@/content/proof-data.json";
import { formalizationPath, graffiti138Formalization, proofPath } from "@/lib/proof-catalogue";
import { getPalomarStatus, getProofCatalogue, palomarEntryUrl, proofAssurance, proofMetadata, proofStructuredData } from "@/lib/proof-seo";
import { getCorrections, getProofEdition, getProofOverview, getZenodoProofPdf, proofRepository } from "@/lib/proofs";
import { proofSections, requireInlineProof } from "@/lib/proof-sections";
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
  const { addresses, formalizations, releases } = await getProofCatalogue();
  const path = proofPath({ version, result: slug });
  const page = addresses.get(path);
  if (!page) notFound();
  const canonicalRelease = addresses.get(page.canonical)!.release;
  const resultAddresses = [path, page.canonical].flatMap(address => [siteUrl(address), `https://tomdco.com${address}`]);
  const formalization = formalizations.find(entry => entry.result_url && resultAddresses.includes(entry.result_url));
  const publishedPath = publishedEditions[path];
  const publishedRelease = addresses.get(publishedPath)?.release;
  const successor = releases.find(entry => entry.result === page.release.result && entry.previous_version === page.release.version);
  return { ...page, canonicalRelease, formalization, publishedPath, publishedRelease, successor };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { canonicalRelease, canonical } = await findRelease(params);
  const zenodoPdf = canonicalRelease.commitment ? undefined : await getZenodoProofPdf(canonicalRelease.doi);
  const base = proofMetadata(canonicalRelease, canonical, zenodoPdf);
  return { ...base, other: { ...base.other, "proof-data-revision": proofData.revision } };
}

export default async function ProofPage({ params }: { params: Promise<Params> }) {
  const [{ release, canonicalRelease, canonical, formalization, publishedPath, publishedRelease, successor }, palomarStatus] = await Promise.all([
    findRelease(params),
    getPalomarStatus(),
  ]);
  const source = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const address = `${release.version}/${release.result}`;
  const history = (await getCorrections()).filter(entry => entry.address === address);
  const correction = history.at(-1);
  const claimCorrection = history.findLast(entry => entry.claim_changed);
  const revisedClaim = Boolean(claimCorrection);
  const requiresInline = [release, ...history.map(entry => entry.before)].some(
    entry => entry.importance_tier === "A" || entry.importance_tier === "B",
  ) && !release.commitment;
  const correctedClaim = claimCorrection ? `/research/corrections#correction-${claimCorrection.id}`
    : successor && proofPath(successor);
  const edition = release.commitment ? null : await getProofEdition(release, { archived: requiresInline && Boolean(correctedClaim), inline: requiresInline });
  const archivalPaper = address === "v1.68.0/a181198-order-two" ? "/research/a181198-order-two-v1.68.0.pdf" : undefined;
  const pdf = edition?.pdf ?? archivalPaper ?? await getZenodoProofPdf(release.doi);
  const documents = edition?.written ?? [];
  const leanFiles = edition?.formal ?? [];
  const sourceCode = leanFiles.find(file => file.name === "proof.lean")?.source ?? source;
  const documentLinks = Object.fromEntries([
    ...documents.map(({ name }) => [name, `#proof-${name.toLowerCase()}`]),
    ...leanFiles.map(({ name, source }) => [name, source]),
  ]);
  const statement = release.statement_url ?? leanFiles.find(({ name }) => /(?:statement|claim)\.lean$/i.test(name))?.source;
  const parsed = documents.map(document => ({ document, sections: proofSections(document.text) }));
  const proofTexts = parsed.map(({ document, sections }) =>
    sections.proof || (requiresInline && document.name === "PROOF.md" ? document.text : ""));
  const formalProof = edition?.formalProof;
  if (requiresInline) requireInlineProof([...proofTexts, formalProof?.text ?? ""], address);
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

  return <ResearchEntry entry={{ ...release, isLegacyRelease: true }} description={release.short_description} path={canonical} sourceCode={sourceCode}
    pdf={pdf} doi={doi} publishedEdition={publishedEdition} edition={release.version} correctionId={correction?.id} palomarAddress={address}
    result={<ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>
      {[...statementSetup, primary?.result || claim].join("\n\n")}
    </ProofMarkdown>}
    scope={<>
      {sourceQuestion && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{sourceQuestion}</ProofMarkdown>}
      {release.source_url && <p><a href={release.source_url}>Original problem or result</a>{release.source_credit && ` · ${release.source_credit}`}</p>}
      {scope && scope !== sourceQuestion && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{scope}</ProofMarkdown>}
      {claim !== (primary?.result || claim) && <ProofMarkdown preserveWording>{claim}</ProofMarkdown>}
      {!release.commitment && release.importance_reason && <p>{release.importance_reason}</p>}
      {!release.source_credit && sourceReference && <ProofMarkdown source={primarySource} documentLinks={documentLinks} preserveWording>{sourceReference}</ProofMarkdown>}
    </>}
    proof={revisedClaim && !requiresInline ? <>
      <p>The archived proof accompanies the earlier claim. See <a href={correctedClaim}>the corrected claim</a>.</p>
      {documents.map(document => <p key={document.name}><a href={document.reader?.url ?? document.source}>Archived {document.name}</a></p>)}
    </> : parsed.length ? <>
      {requiresInline && correctedClaim && <p>This proof accompanies the earlier claim; see <a href={correctedClaim}>the corrected claim</a>.</p>}
      {parsed.map(({ document }, index) => {
        const id = documentLinks[document.name].slice(1);
        return <div className="proof-document" id={id} key={document.name} data-proof-version={release.version}
          data-proof-path={document.path} data-proof-sha256={document.sha256} data-reader-sha256={document.reader?.sha256}
          data-inline-proof={requiresInline ? "true" : undefined}>
          {proofTexts[index] ? <ProofMarkdown source={document.source} documentLinks={documentLinks} anchorPrefix={id} preserveWording keepLeanCode={requiresInline}>
            {proofTexts[index]}
          </ProofMarkdown> : <p><a href={document.reader?.url ?? document.source}>Read the proof document on GitHub</a></p>}
        </div>;
      })}
      {formalProof && <div className="proof-document" id="proof-proof.lean" data-inline-proof="true"
        data-proof-version={release.version} data-proof-path={formalProof.path} data-proof-sha256={formalProof.sha256}>
        <pre><code className="language-lean">{formalProof.text}</code></pre>
      </div>}
    </> : overview ? <ProofMarkdown source={source.replace("/tree/", "/blob/") + "/"} preserveWording>{overview}</ProofMarkdown>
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
    <JsonLd value={proofStructuredData(
      canonicalRelease,
      canonical,
      palomarEntryUrl(palomarStatus, `${canonicalRelease.version}/${canonicalRelease.result}`),
      pdf ?? publishedEdition?.pdf,
    )} />
  </ResearchEntry>;
}
