import type { MetadataRoute } from "next";
import { formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, lastModified } from "@/lib/proof-seo";
import { getCorrections } from "@/lib/proofs";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ proofs, formalizations }, corrections] = await Promise.all([getProofCatalogue(), getCorrections()]);
  const entries = [...proofs.map(proof => ({ url: siteUrl(proofPath(proof)), lastModified: lastModified(proof) })),
    ...formalizations.map(entry => ({ url: siteUrl(formalizationPath(entry.id)), lastModified: lastModified(entry) }))];
  const latest = entries.map(entry => entry.lastModified).sort().at(-1);
  return [{ url: siteUrl("/") }, { url: siteUrl("/proofs"), lastModified: latest },
    { url: siteUrl("/proofs/corrections"), lastModified: corrections.map(entry => entry.date).sort().at(-1) },
    { url: siteUrl("/research/negami-fold14"), lastModified: "2026-12-04" },
    { url: siteUrl("/research"), lastModified: "2026-12-04" },
    { url: siteUrl("/research/integer-complexity-a52"), lastModified: "2026-12-04" },
    ...entries];
}
