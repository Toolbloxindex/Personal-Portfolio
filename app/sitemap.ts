import type { MetadataRoute } from "next";
import { formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, lastModified } from "@/lib/proof-seo";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { proofs, formalizations } = await getProofCatalogue();
  const entries = [...proofs.map(proof => ({ url: siteUrl(proofPath(proof)), lastModified: lastModified(proof) })),
    ...formalizations.map(entry => ({ url: siteUrl(formalizationPath(entry.id)), lastModified: lastModified(entry) }))];
  const latest = entries.map(entry => entry.lastModified).sort().at(-1);
  return [{ url: siteUrl("/") }, { url: siteUrl("/proofs"), lastModified: latest }, ...entries];
}
