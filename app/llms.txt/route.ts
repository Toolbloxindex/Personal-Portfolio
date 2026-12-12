import { proofPath, proofRepository } from "@/lib/proof-catalogue";
import { directoryDescription, directoryTitle, paperLeanUrl, stripEmDashes } from "@/lib/proof-seo";
import {
  domainOrderList,
  impactOrderList,
  outcomeOrderList,
  verificationOrderList,
  type DirectoryEntry,
} from "@/lib/research-directory";
import { getResearchDirectoryData } from "@/lib/research-directory-data";
import { plainProse } from "@/lib/research-entry";
import {
  domainLabels,
  impactLabels,
  outcomeLabels,
  selectedHighlightLabel,
  verificationLabels,
} from "@/lib/research-impact";
import { researchPapers, researchPaperPath, researchPaperPdf, type ResearchPaper } from "@/lib/research-papers";
import type { ProofRelease } from "@/lib/proofs";
import {
  githubResearchUrl,
  orcidUrl,
  palomarSearchUrl,
  siteAffiliation,
  siteName,
  siteOrigin,
  siteUrl,
  zenodoCommunityUrl,
} from "@/lib/site-metadata";

export const dynamic = "force-static";

function cleanLabel(text: string): string {
  return stripEmDashes(plainProse(text)).replace(/[\[\]\\]/g, "\\$&").replace(/\s+/g, " ").trim();
}

function cleanText(text: string): string {
  return stripEmDashes(plainProse(text)).replace(/\s+/g, " ").trim();
}

function formatBreakdown<T extends string>(order: T[], labels: Record<T, string>, counts: Record<T, number>): string {
  return order.map(key => `${labels[key]}: ${counts[key]}`).join(", ");
}

function formatHighlight(
  index: number,
  entry: DirectoryEntry,
  paper: ResearchPaper | undefined,
  release: ProofRelease | undefined,
): string[] {
  const title = cleanLabel(entry.title);
  const url = siteUrl(entry.path);
  const doi = entry.doi ? `https://doi.org/${entry.doi}` : undefined;
  const pdf = paper && (!paper.markdownOnly || Boolean(paper.pdfUrl)) ? siteUrl(researchPaperPdf(paper)) : undefined;
  const leanUrl = paper ? paperLeanUrl(paper) : undefined;
  const repoUrl = paper?.repository ?? (release ? `${proofRepository}/tree/${release.version}/results/${release.result}` : undefined);

  const lines = [
    `${index}. [${title}](${url})`,
    `   - Result: ${cleanText(entry.description)}`,
    `   - Classification: Domain: ${domainLabels[entry.domain]} | Impact: ${impactLabels[entry.impact]} (${selectedHighlightLabel}) | Outcome: ${outcomeLabels[entry.outcome]} | Verification: ${verificationLabels[entry.verification]} | Published: ${entry.published_at.slice(0, 10)}`,
  ];
  if (doi) lines.push(`   - Zenodo DOI: ${doi}`);
  if (pdf) lines.push(`   - PDF: ${pdf}`);
  if (leanUrl) lines.push(`   - GitHub Lean 4: ${leanUrl}`);
  if (repoUrl) lines.push(`   - Source Archive: ${repoUrl}`);
  return lines;
}

function formatDirectoryLine(entry: DirectoryEntry, paper?: ResearchPaper): string {
  const title = cleanLabel(entry.title);
  const url = siteUrl(entry.path);
  const meta = [
    domainLabels[entry.domain],
    impactLabels[entry.impact],
    outcomeLabels[entry.outcome],
    verificationLabels[entry.verification],
    entry.published_at.slice(0, 10),
    ...(entry.doi ? [`DOI: ${entry.doi}`] : []),
  ];
  const leanUrl = paper ? paperLeanUrl(paper) : undefined;
  const leanSuffix = leanUrl ? ` Lean 4: ${leanUrl}` : "";
  return `- [${title}](${url}): ${cleanText(entry.description)} [${meta.join(" | ")}]${leanSuffix}`;
}

function formatStatementLine(entry: DirectoryEntry): string {
  const title = cleanLabel(entry.title);
  const url = siteUrl(entry.path);
  const meta = [
    domainLabels[entry.domain],
    impactLabels[entry.impact],
    "Lean 4 Statement",
    entry.published_at.slice(0, 10),
  ];
  return `- [${title}](${url}): ${cleanText(entry.description)} [${meta.join(" | ")}]`;
}

export async function GET() {
  const { releases, results, statements, initialCounts } = await getResearchDirectoryData();
  const paperByPath = new Map(researchPapers.map(paper => [researchPaperPath(paper), paper]));
  const releaseByPath = new Map(releases.map(release => [proofPath(release), release]));

  const highlights = results.filter(entry => entry.selectedHighlight);
  const otherMajor = results.filter(entry => !entry.selectedHighlight && entry.impact === "major");
  const flagship = results.filter(entry => !entry.selectedHighlight && entry.impact === "flagship");
  const standard = results.filter(entry => !entry.selectedHighlight && entry.impact === "standard");
  const notes = results.filter(entry => !entry.selectedHighlight && entry.impact === "note");

  const lines: string[] = [
    `# ${directoryTitle} by ${siteName}`,
    "",
    `> ${stripEmDashes(directoryDescription)}`,
    "",
    "## Author and Identity",
    "",
    `- Author: ${siteName}`,
    `- Affiliation: ${siteAffiliation.name} (${siteAffiliation.alternateName}), Delft, Netherlands`,
    `- Canonical Website: ${siteOrigin}`,
    `- Research Directory: ${siteUrl("/research")}`,
    `- ORCID: ${orcidUrl}`,
    `- Zenodo Community: ${zenodoCommunityUrl}`,
    `- GitHub Research Archive: ${githubResearchUrl}`,
    `- Palomar Registry: ${palomarSearchUrl}`,
    "",
    "## Machine-Readable Endpoints and Feeds",
    "",
    `- Unified Research Directory (HTML): ${siteUrl("/research")}`,
    `- Categorization Taxonomy (HTML): ${siteUrl("/research/categories")}`,
    `- Full Results Catalog (JSON): ${siteUrl("/research-catalog.json")}`,
    `- Full-Text Search Index (JSON): ${siteUrl("/research-search.json")}`,
    `- Standalone Lean 4 Statements (JSON): ${siteUrl("/research-statements.json")}`,
    `- RSS Feed (XML): ${siteUrl("/research/feed.xml")}`,
    `- XML Sitemap: ${siteUrl("/sitemap.xml")}`,
    "",
    "## Independent Verification Standard",
    "",
    "- Every Lean 4 Verified entry compiles cleanly against pinned Lean 4 and Mathlib with zero sorry, zero admit, zero native_decide, zero custom axioms, and #print axioms restricted strictly to [propext, Classical.choice, Quot.sound].",
    "- Complete Lean 4 source trees, build manifests, and STATEMENT_CHECK.md fidelity maps are published in https://github.com/Toolbloxindex/solved-problems alongside permanent versioned Zenodo DOIs and Palomar Registry submissions.",
    "- Every release explicitly distinguishes machine-checked formal proofs and standalone zero-float verification scripts from independent human specialist peer review.",
    "",
    "## Live Catalog Summary",
    "",
    `- Total Published Results: ${results.length} (plus ${statements.length} standalone Lean 4 problem statements)`,
    `- Selected Highlights: ${initialCounts.highlights}`,
    `- Domain Breakdown: ${formatBreakdown(domainOrderList, domainLabels, initialCounts.domain)}`,
    `- Impact Breakdown: ${formatBreakdown(impactOrderList, impactLabels, initialCounts.impact)}`,
    `- Outcome Breakdown: ${formatBreakdown(outcomeOrderList, outcomeLabels, initialCounts.outcome)}`,
    `- Verification Breakdown: ${formatBreakdown(verificationOrderList, verificationLabels, initialCounts.verification)}`,
    "",
    `## Selected Highlights (Top ${highlights.length})`,
    "",
    ...highlights.flatMap((entry, idx) => [
      ...formatHighlight(idx + 1, entry, paperByPath.get(entry.path), releaseByPath.get(entry.path)),
      "",
    ]),
    "## Full Research Directory (Sorted by Importance)",
    "",
  ];

  if (otherMajor.length > 0) {
    lines.push(`### Additional Major Breakthroughs (${otherMajor.length})`, "");
    for (const entry of otherMajor) lines.push(formatDirectoryLine(entry, paperByPath.get(entry.path)));
    lines.push("");
  }

  lines.push(`### Flagship (${flagship.length})`, "");
  for (const entry of flagship) lines.push(formatDirectoryLine(entry, paperByPath.get(entry.path)));
  lines.push("");

  lines.push(`### Standard (${standard.length})`, "");
  for (const entry of standard) lines.push(formatDirectoryLine(entry, paperByPath.get(entry.path)));
  lines.push("");

  lines.push(`### Notes (${notes.length})`, "");
  for (const entry of notes) lines.push(formatDirectoryLine(entry));
  lines.push("");

  lines.push(`## Standalone Lean 4 Formalizations (${statements.length})`, "");
  for (const entry of statements) lines.push(formatStatementLine(entry));
  lines.push("");

  return new Response(stripEmDashes(lines.join("\n")), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
