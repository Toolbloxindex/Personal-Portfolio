import { catalogueName, categoryLabel, classificationLabels, proofPath, type ProofClassification } from "@/lib/proof-catalogue";
import { getProofCatalogue, proofAssurance, proofClaim } from "@/lib/proof-seo";
import { researchPapers, researchPaperPath } from "@/lib/research-papers";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function item(entry: Partial<ProofClassification> & { title: string }, path: string, description: string) {
  const url = escapeXml(siteUrl(path));
  const categories = [categoryLabel("result_type", entry.result_type), ...classificationLabels(entry)]
    .filter(category => category !== undefined)
    .map(category => `<category>${escapeXml(category)}</category>`).join("");
  return `<item><title>${escapeXml(entry.title)}</title><link>${url}</link><guid>${url}</guid>${categories}<description>${escapeXml(description)}</description></item>`;
}

export async function GET() {
  const { proofs } = await getProofCatalogue();
  const items = [
    ...researchPapers.map(paper => item(paper, researchPaperPath(paper), `${paper.summary} ${paper.claim_note}`)),
    ...proofs.map(proof => item(proof, proofPath(proof), `${proofClaim(proof)} ${proofAssurance(proof)}`.trim())),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(catalogueName)}</title><link>${siteUrl("/proofs")}</link><description>Published mathematical results</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
