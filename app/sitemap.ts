import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { getProofCatalogue, lastModified } from "@/lib/proof-seo";
import { getCorrections } from "@/lib/proofs";
import {
  classifyImpact,
  isSelectedHighlight,
  selectedHighlightRank,
  type ImpactLevel,
} from "@/lib/research-impact";
import { researchPapers, researchPaperPath } from "@/lib/research-papers";
import { siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

function impactPriority(impact: ImpactLevel, highlighted: boolean): number {
  if (highlighted || impact === "major") return 0.9;
  if (impact === "flagship") return 0.8;
  if (impact === "standard") return 0.7;
  return 0.5;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ proofs, formalizations }, corrections] = await Promise.all([getProofCatalogue(), getCorrections()]);

  const paperEntries = [...researchPapers]
    .sort((a, b) => {
      const aHl = isSelectedHighlight(a);
      const bHl = isSelectedHighlight(b);
      if (aHl !== bHl) return Number(bHl) - Number(aHl);
      if (aHl && bHl) return selectedHighlightRank(a.slug) - selectedHighlightRank(b.slug);
      return b.published_at.localeCompare(a.published_at);
    })
    .map((paper): MetadataRoute.Sitemap[number] => {
      const highlighted = isSelectedHighlight(paper);
      const impact = classifyImpact(paper);
      return {
        url: siteUrl(researchPaperPath(paper)),
        lastModified: paper.published_at,
        changeFrequency: "monthly",
        priority: impactPriority(impact, highlighted),
      };
    });

  const proofEntries = proofs.map((proof): MetadataRoute.Sitemap[number] => {
    const highlighted = isSelectedHighlight(proof);
    const impact = classifyImpact({ ...proof, isLegacyRelease: true });
    return {
      url: siteUrl(proofPath(proof)),
      lastModified: lastModified(proof),
      changeFrequency: "monthly",
      priority: impactPriority(impact, highlighted),
    };
  });

  const formalizationEntries = formalizations.map((entry): MetadataRoute.Sitemap[number] => ({
    url: siteUrl(formalizationPath(entry.id)),
    lastModified: lastModified(entry),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const researchEntries = [...paperEntries, ...proofEntries, ...formalizationEntries];
  const latest = researchEntries
    .map(entry => (typeof entry.lastModified === "string" ? entry.lastModified : ""))
    .filter(Boolean)
    .sort()
    .at(-1);
  const latestCorrection = corrections.map(entry => entry.date).sort().at(-1) ?? latest;

  const coreEntries: MetadataRoute.Sitemap = [
    { url: siteUrl("/research"), lastModified: latest, changeFrequency: "daily", priority: 1.0 },
    { url: siteUrl("/"), lastModified: latest, changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl("/llms.txt"), lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    { url: siteUrl("/research/categories"), lastModified: latest, changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl("/about"), lastModified: latest, changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/projects"), lastModified: latest, changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/experience"), lastModified: latest, changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl("/contact"), lastModified: latest, changeFrequency: "yearly", priority: 0.6 },
    { url: siteUrl("/research/corrections"), lastModified: latestCorrection, changeFrequency: "weekly", priority: 0.6 },
    ...projects.map((project): MetadataRoute.Sitemap[number] => ({
      url: siteUrl(`/projects/${project.slug}`),
      lastModified: latest,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];

  return [...coreEntries, ...researchEntries];
}
