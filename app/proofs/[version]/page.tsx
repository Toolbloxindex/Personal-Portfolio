import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/BackLink";
import { JsonLd } from "@/components/JsonLd";
import { cardLine, classificationLabels } from "@/lib/proof-catalogue";
import { researchPaperStructuredData } from "@/lib/proof-seo";
import { researchPapers, researchPaperPath, researchPaperPdf } from "@/lib/research-papers";
import { pageMetadata, siteAuthor, siteUrl } from "@/lib/site-metadata";
import ProofMarkdown from "../ProofMarkdown";
import PublicationLicense from "../PublicationLicense";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { version: string };

// Papers use a single path segment. Versioned proof editions also have a result slug.
export function generateStaticParams() {
  return researchPapers.map(paper => ({ version: paper.slug }));
}

async function findPaper(params: Promise<Params>) {
  const { version } = await params;
  const paper = researchPapers.find(entry => entry.slug === version);
  if (!paper) notFound();
  return paper;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const paper = await findPaper(params);
  return {
    ...pageMetadata(researchPaperPath(paper), paper.title, paper.summary, paper.date),
    keywords: classificationLabels(paper),
    other: {
      citation_title: paper.title,
      citation_author: siteAuthor.name,
      citation_publication_date: paper.date.replaceAll("-", "/"),
      citation_doi: paper.doi,
      citation_pdf_url: siteUrl(researchPaperPdf(paper)),
    },
  };
}

export default async function ResearchPaperPage({ params }: { params: Promise<Params> }) {
  const paper = await findPaper(params);
  const doiUrl = `https://doi.org/${paper.doi}`;
  return (
    <main id="main" className="main container">
      <JsonLd value={researchPaperStructuredData(paper)} />
      <BackLink parent="/proofs" />
      <header className="page-head">
        <p className="proof-meta">{cardLine(paper)} · <time dateTime={paper.date}>{paper.date}</time></p>
        <h1 className="page-title">{paper.title}</h1>
        <p>{siteAuthor.name} · Independent researcher · Version {paper.edition}</p>
      </header>
      <article className="prose proof-text">
        {(paper.importance_tier === "B" || !paper.publishedBeforeLicenseLine) && <PublicationLicense />}
        <h2>Claim status</h2>
        <p>{paper.claim_note}</p>
        <ul>
          <li><a href={researchPaperPdf(paper)} download>Download the PDF</a></li>
          <li><a href={doiUrl}>Zenodo preprint ({paper.doi})</a></li>
          <li><a href={paper.repository}>Code and paper files on GitHub</a></li>
          {paper.files.map(({ url, label }) => <li key={url}><a href={url}>{label}</a></li>)}
        </ul>
        <h2>Abstract</h2>
        <p>{paper.summary}</p>
        <h2>Theorem</h2>
        <ProofMarkdown preserveWording>{paper.theorem}</ProofMarkdown>
        <h2>AI-use statement</h2>
        <p>{paper.aiUse}</p>
        {paper.certificateSha256 && <>
          <h2>Data and code availability</h2>
          <p>Certificate archive SHA-256 <code style={{ overflowWrap: "anywhere" }}>{paper.certificateSha256}</code>.</p>
          {paper.importance_tier !== "B" && paper.publishedBeforeLicenseLine && <p>The paper is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> and the code under <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</a>.</p>}
        </>}
        <h2>How to cite</h2>
        <p>{siteAuthor.name}. <cite>{paper.title}</cite>. Version {paper.edition}, {paper.date.slice(0, 4)}. Zenodo. <a href={doiUrl}>{paper.doi}</a>.</p>
        {paper.previousDoi && <p>Earlier edition on Zenodo. <a href={`https://doi.org/${paper.previousDoi}`}>{paper.previousDoi}</a></p>}
      </article>
    </main>
  );
}
