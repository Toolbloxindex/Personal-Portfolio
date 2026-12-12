import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/app/research/JsonLd";
import { classificationLabels } from "@/lib/proof-catalogue";
import { classifyImpact } from "@/lib/research-impact";
import { requireInlineProof } from "@/lib/proof-sections";
import { researchPaperStructuredData } from "@/lib/proof-seo";
import { archivedResearchPapers, researchPapers, researchPaperPath, researchPaperPdf } from "@/lib/research-papers";
import { pageMetadata, siteAuthor, siteUrl } from "@/lib/site-metadata";
import ProofMarkdown from "../ProofMarkdown";
import ResearchEntry from "../ResearchEntry";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { version: string };
const editions = [...researchPapers, ...archivedResearchPapers];

export function generateStaticParams() {
  return editions.map(paper => ({ version: paper.slug }));
}

async function findPaper(params: Promise<Params>) {
  const { version } = await params;
  const paper = editions.find(entry => entry.slug === version);
  if (!paper) notFound();
  return paper;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const paper = await findPaper(params);
  return {
    ...pageMetadata(researchPaperPath(paper), paper.title, paper.short_description, paper.published_at),
    keywords: classificationLabels(paper),
    other: {
      citation_title: paper.title,
      citation_author: siteAuthor.name,
      citation_publication_date: paper.date.replaceAll("-", "/"),
      citation_doi: paper.doi,
      ...(paper.markdownOnly ? {} : { citation_pdf_url: siteUrl(researchPaperPdf(paper)) }),
    },
  };
}

export default async function ResearchPaperPage({ params }: { params: Promise<Params> }) {
  const paper = await findPaper(params);
  const proof = await readFile(path.join(process.cwd(), "content/research", `${paper.slug}.md`), "utf8");
  const pdf = paper.markdownOnly ? undefined : researchPaperPdf(paper);
  const requiresInline = classifyImpact(paper) !== "note";
  if (requiresInline) {
    if (!paper.proofSource) throw new Error(`${paper.slug}: standalone paper needs a full proof source`);
    requireInlineProof([proof], paper.slug);
  }
  const proofSource = paper.proofSource && `${paper.repository.replace("/tree/", "/blob/")}/${paper.proofSource}`;
  const earlierPaper = archivedResearchPapers.find(entry => entry.doi === paper.previousDoi);
  const structuredData = researchPaperStructuredData(paper);
  if (paper.markdownOnly) {
    Reflect.deleteProperty(structuredData["@graph"][0], "encoding");
  }
  return <ResearchEntry entry={paper} description={paper.short_description} path={researchPaperPath(paper)} sourceCode={paper.repository}
    pdf={pdf} doi={paper.doi} compendiumCitation={paper.compendiumCitation} edition={paper.edition} extra={paper.files}
    result={<ProofMarkdown preserveWording>{paper.theorem}</ProofMarkdown>}
    scope={<>
      <p><a href={paper.source_url}>Original problem or result</a> · {paper.sourceCredit}</p>
      <p>{paper.short_description} {paper.remainsOpen}</p>
      <p>{paper.importance_reason}</p>
    </>}
    proof={<>
      <div data-inline-proof={requiresInline ? "true" : undefined} data-proof-source={proofSource}>
        <ProofMarkdown source={proofSource} anchorPrefix={requiresInline ? "paper-proof" : undefined} preserveWording>{proof}</ProofMarkdown>
      </div>
      {!requiresInline && pdf && <p><a href={pdf}>Read the full mathematical argument and computation in the PDF</a>.</p>}
    </>}
    verification={<>
      <p><a href={`${paper.repository.replace("/tree/", "/blob/")}/REPLAY.md`}>Certificate replay instructions</a></p>
      {paper.certificateSha256 && <p>Certificate archive SHA-256 <code>{paper.certificateSha256}</code></p>}
      <p className="research-claim-status">{paper.claim_note}</p>
    </>}
    references={<ul>
      {paper.references.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
      {paper.previousDoi && <li><a href={`https://doi.org/${paper.previousDoi}`}>Earlier edition on Zenodo</a></li>}
      {earlierPaper && <li><a href={researchPaperPath(earlierPaper)}>Earlier paper on this site</a></li>}
    </ul>}
    credits={<><p>{paper.compendiumCitation ? "Note" : "Paper and statement"} by {siteAuthor.name}.</p><p>{paper.aiUse}</p></>}>
    <JsonLd value={structuredData} />
  </ResearchEntry>;
}
