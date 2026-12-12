import { classificationLabels, formalizationPath, proofPath } from "@/lib/proof-catalogue";
import type { ImpactClassifiable } from "@/lib/research-impact";
import { directoryDescription, directoryTitle, getProofCatalogue } from "@/lib/proof-seo";
import { researchPapers, researchPaperPath } from "@/lib/research-papers";
import { siteName, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

function item(title: string, path: string, summary: string, entry: ImpactClassifiable) {
  const label = title.replace(/[\[\]\\]/g, "\\$&").replace(/\s+/g, " ");
  const classification = classificationLabels(entry);
  return `- [${label}](${siteUrl(path)}): ${[summary, ...classification.map(name => `${name}.`)].join(" ")}`;
}

export async function GET() {
  const { proofs, formalizations } = await getProofCatalogue();
  const lines = [
    `# ${directoryTitle} by ${siteName}`, "", `> ${directoryDescription}`, "",
    "## Results", "",
    ...researchPapers.map(paper => item(paper.title, researchPaperPath(paper), paper.short_description, paper)),
    ...proofs.map(proof => item(proof.title, proofPath(proof), proof.short_description, proof)),
    "", "## Formalizations", "",
    ...formalizations.map(entry => item(entry.title, formalizationPath(entry.id), "Formal statement in Lean 4.", entry)), "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
