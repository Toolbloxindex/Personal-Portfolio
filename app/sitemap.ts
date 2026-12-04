import type { MetadataRoute } from "next";
import { formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, lastModified } from "@/lib/proof-seo";
import { getCorrections } from "@/lib/proofs";
import { researchPapers, researchPaperPath } from "@/lib/research-papers";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ proofs, formalizations }, corrections] = await Promise.all([getProofCatalogue(), getCorrections()]);
  const entries = [...researchPapers.map(paper => ({ url: siteUrl(researchPaperPath(paper)), lastModified: paper.published_at })),
    ...proofs.map(proof => ({ url: siteUrl(proofPath(proof)), lastModified: lastModified(proof) })),
    ...formalizations.map(entry => ({ url: siteUrl(formalizationPath(entry.id)), lastModified: lastModified(entry) }))];
  const latest = entries.map(entry => entry.lastModified).sort().at(-1);
  return [{ url: siteUrl("/") }, { url: siteUrl("/research"), lastModified: latest },
    { url: siteUrl("/research/corrections"), lastModified: corrections.map(entry => entry.date).sort().at(-1) },
    ...entries];
}
