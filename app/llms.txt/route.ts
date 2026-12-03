import { classificationLabels, formalizationPath, proofPath, type ProofClassification } from "@/lib/proof-catalogue";
import { directoryDescription, getProofCatalogue, proofAssurance, proofClaim, proofHistory } from "@/lib/proof-seo";
import { siteName, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

function item(title: string, path: string, summary: string, entry: Partial<ProofClassification>) {
  const label = title.replace(/[\[\]\\]/g, "\\$&").replace(/\s+/g, " ");
  const classification = classificationLabels(entry);
  return `- [${label}](${siteUrl(path)}): ${[summary, ...classification.map(name => `${name}.`)].join(" ")}`;
}

export async function GET() {
  const { proofs, formalizations } = await getProofCatalogue();
  const lines = [
    `# Mathematical results by ${siteName}`, "", `> ${directoryDescription}`, "",
    "## Proofs and counterexamples", "",
    ...proofs.map(proof => item(proof.title, proofPath(proof), [proofClaim(proof), proofAssurance(proof), proofHistory(proof)].filter(Boolean).join(" "), proof)),
    "", "## Formalizations", "",
    ...formalizations.map(entry => item(entry.title, formalizationPath(entry.id), "Formal statement in Lean 4.", entry)), "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
