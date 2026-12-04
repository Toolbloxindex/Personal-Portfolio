import { catalogueName, categoryLabel, classificationLabels, proofPath, type ProofClassification } from "@/lib/proof-catalogue";
import { getProofCatalogue } from "@/lib/proof-seo";
import { entryDescription, newestFirst } from "@/lib/research-entry";
import { researchPapers, researchPaperPath } from "@/lib/research-papers";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

type Item = Partial<ProofClassification> & { title: string; published_at: string; path: string; summary: string; what_this_settles?: string };

function item(entry: Item) {
  const url = escapeXml(siteUrl(entry.path));
  const categories = [categoryLabel("result_type", entry.result_type), ...classificationLabels(entry)]
    .filter(category => category !== undefined)
    .map(category => `<category>${escapeXml(category)}</category>`).join("");
  return `<item><title>${escapeXml(entry.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(entry.published_at).toUTCString()}</pubDate>${categories}<description>${escapeXml(entryDescription(entry))}</description></item>`;
}

export async function GET() {
  const { proofs } = await getProofCatalogue();
  const items = [
    ...researchPapers.map(paper => ({ ...paper, path: researchPaperPath(paper) })),
    ...proofs.map(proof => ({ ...proof, path: proofPath(proof) })),
  ].sort(newestFirst).map(item);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(catalogueName)}</title><link>${siteUrl("/research")}</link><description>Published mathematical results</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
