import type { ReactNode } from "react";
import { BackLink } from "@/app/research/BackLink";
import { plainProse } from "@/lib/research-entry";
import { siteAuthor, siteUrl } from "@/lib/site-metadata";
import ProofMarkdown from "./ProofMarkdown";
import PublicationLicense from "./PublicationLicense";
import PalomarRegistration from "./PalomarRegistration";
import ResearchBadges, { type Badged } from "./ResearchBadges";

type Props = {
  entry: Badged & { title: string };
  description: string;
  path: string;
  sourceCode: string;
  sourceLabel?: string;
  pdf?: string;
  doi?: string;
  compendiumCitation?: string;
  edition?: string;
  publishedEdition?: { path: string; version: string; doi: string; pdf?: string };
  extra?: { label: string; url: string }[];
  result: ReactNode;
  scope: ReactNode;
  proof: ReactNode;
  verification: ReactNode;
  verificationLabel?: string;
  references: ReactNode;
  credits: ReactNode;
  correctionId?: string;
  palomarAddress?: string;
  back?: string;
  children: ReactNode;
};

function bibValue(text: string) {
  return text.replaceAll("\\", "\\textbackslash{}").replace(/[{}%&#_]/g, "\\$&");
}

export default function ResearchEntry({ entry, description, path, sourceCode, sourceLabel = "Source code / Lean", pdf, doi, compendiumCitation,
  edition, publishedEdition, extra, result, scope, proof, verification, verificationLabel, references, credits, correctionId,
  back = "/research", palomarAddress, children }: Props) {
  const bibtex = compendiumCitation ?? [
    `@misc{correia-${path.split("/").at(-1)},`,
    `  author = {${siteAuthor.name}},`,
    `  title = {${bibValue(plainProse(entry.title))}},`,
    `  year = {${entry.published_at.slice(0, 4)}},`,
    ...(edition ? [`  version = {${edition}},`] : []),
    ...(doi ? [`  doi = {${doi}},`] : []),
    `  url = {${siteUrl(path)}}`,
    "}",
  ].join("\n");
  const actionPdf = pdf ?? publishedEdition?.pdf;
  const actionDoi = doi ?? publishedEdition?.doi;
  const zenodoRecord = /^10\.5281\/zenodo\.([1-9]\d*)$/.exec(doi ?? "")?.[1];
  const registrationAddress = palomarAddress ?? (zenodoRecord && !compendiumCitation ? `zenodo/${zenodoRecord}` : undefined);
  const editionNote = publishedEdition ? "published-edition-note" : undefined;
  return <main id="main" className="main container research-entry">
    {children}
    <BackLink parent={back} />
    <article data-claim-correction={correctionId}>
      <header className="research-header">
        <h1 className="page-title"><ProofMarkdown inline preserveWording>{entry.title}</ProofMarkdown></h1>
        <p className="research-description">{description}</p>
        <ResearchBadges entry={entry} verification={verificationLabel} />
      </header>
      <nav className="research-actions" aria-label="Publication actions">
        {actionPdf && <a href={actionPdf} aria-describedby={editionNote}>PDF</a>}
        {actionDoi && <a href={`https://doi.org/${actionDoi}`} aria-describedby={editionNote}>DOI</a>}
        <a href={sourceCode}>{sourceLabel}</a>
        <a href="#cite">Cite</a>
        {registrationAddress && <PalomarRegistration address={registrationAddress} />}
        {extra?.map(({ label, url }) => <a href={url} key={url}>{label}</a>)}
      </nav>
      {publishedEdition && <p className="research-publication-note" id={editionNote}>
        {actionPdf ? "PDF and DOI are for " : "The DOI is for "}
        <a href={publishedEdition.path}>the published edition ({publishedEdition.version})</a>.
      </p>}
      <div className="prose proof-text">
        <section><h2>Result</h2>{result}</section>
        <section><h2>Source and scope</h2>{scope}</section>
        <section><h2 id="full-proof">Proof</h2>{proof}</section>
        <section><h2>Verification</h2>{verification}</section>
        <section><h2>References</h2>{references}</section>
        <section><h2>Credits and license</h2>{credits}<PublicationLicense /></section>
        <details id="cite" open><summary>BibTeX citation</summary><pre><code>{bibtex}</code></pre></details>
      </div>
    </article>
  </main>;
}
