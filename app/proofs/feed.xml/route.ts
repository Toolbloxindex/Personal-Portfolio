import { catalogueName, categoryLabel, classificationLabels, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, proofAssurance, proofClaim } from "@/lib/proof-seo";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export async function GET() {
  const { proofs } = await getProofCatalogue();
  const items = proofs.map(r => {
    const url = escapeXml(siteUrl(proofPath(r)));
    const categories = [categoryLabel("result_type", r.result_type), ...classificationLabels(r)]
      .filter(category => category !== undefined)
      .map(category => `<category>${escapeXml(category)}</category>`).join("");
    return `<item><title>${escapeXml(r.title)}</title><link>${url}</link><guid>${url}</guid>${categories}<description>${escapeXml(`${proofClaim(r)} ${proofAssurance(r)}`.trim())}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(catalogueName)}</title><link>${siteUrl("/proofs")}</link><description>Published mathematical results</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
