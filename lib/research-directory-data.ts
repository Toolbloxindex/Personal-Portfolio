import { formalizationPath, proofPath, searchable } from "./proof-catalogue";
import { getProofCatalogue } from "./proof-seo";
import {
  buildSubjectGroups,
  compareDirectoryEntries,
  computeFacetCounts,
  type DirectoryEntry,
} from "./research-directory";
import {
  classifyDomain,
  classifyImpact,
  classifyOutcome,
  classifyVerification,
  domainLabels,
  impactLabels,
  isSelectedHighlight,
  outcomeLabels,
  selectedHighlightLabel,
  verificationLabels,
} from "./research-impact";
import { researchPaperPath, researchPapers } from "./research-papers";

export async function getResearchDirectoryData() {
  const { releases, proofs, formalizations: rawStatements } = await getProofCatalogue();
  const superseded = new Set(releases.flatMap(row => row.previous_version
    ? [proofPath({ version: row.previous_version, result: row.result })]
    : []));
  const activeReleases = releases.filter(row => !superseded.has(proofPath(row)));

  const searchIndex: Record<string, string> = {};

  const results: DirectoryEntry[] = [...researchPapers, ...activeReleases].map((row): DirectoryEntry => {
    const isPaper = "slug" in row;
    const slug = isPaper ? row.slug : undefined;
    const result = isPaper ? undefined : row.result;
    const path = isPaper ? researchPaperPath(row) : proofPath(row);
    const domain = classifyDomain({
      slug,
      result,
      domain: "domain" in row ? row.domain : undefined,
      subject_area: row.subject_area,
      subject: row.subject,
    });
    const selectedHighlight = isSelectedHighlight({
      slug,
      result,
      selectedHighlight: isPaper ? row.selectedHighlight : undefined,
    });
    const impact = classifyImpact({
      slug,
      result,
      impact: "impact" in row ? row.impact : undefined,
      importance_tier: row.importance_tier,
      scope: row.scope,
      result_type: row.result_type,
      assurance: row.assurance,
      compendiumCitation: isPaper ? row.compendiumCitation : undefined,
      isLegacyRelease: !isPaper,
    });
    const outcome = classifyOutcome({ scope: row.scope, result_type: row.result_type });
    const verification = classifyVerification({ slug, result, assurance: row.assurance });

    searchIndex[path] = searchable([
      row.title, row.importance_reason, row.subject, row.subject_area, row.summary,
      row.claim_note, row.keywords, row.doi,
      selectedHighlight ? selectedHighlightLabel : undefined,
      domain, domainLabels[domain],
      impact, impactLabels[impact], outcome, outcomeLabels[outcome], verification, verificationLabels[verification],
      ...(isPaper ? [row.slug] : [row.result, row.what_this_settles, row.explainer]),
    ].filter(Boolean).join(" "));

    const doi = isPaper ? row.doi : (!row.commitment ? (row.doi ?? row.collection_doi) : undefined);

    return {
      path,
      title: row.title,
      description: row.short_description,
      published_at: row.published_at,
      ...(doi ? { doi } : {}),
      domain,
      impact,
      ...(selectedHighlight ? { selectedHighlight: true } : {}),
      outcome,
      verification,
      ...(row.source !== undefined ? { source: row.source } : {}),
      ...(row.subject !== undefined ? { subject: row.subject } : {}),
      ...(row.subject_area !== undefined ? { subject_area: row.subject_area } : {}),
    };
  });
  results.sort((a, b) => compareDirectoryEntries(a, b, "impact"));

  const statements: DirectoryEntry[] = rawStatements.map((row): DirectoryEntry => {
    const path = formalizationPath(row.id);
    searchIndex[path] = searchable([
      row.title, row.importance_reason, row.subject, row.subject_area, row.id, row.conventions,
    ].filter(Boolean).join(" "));

    return {
      path,
      title: row.title,
      description: row.short_description,
      published_at: row.published_at,
      domain: classifyDomain({ result: row.id, subject_area: row.subject_area, subject: row.subject }),
      impact: classifyImpact({
        result: row.id,
        importance_tier: row.importance_tier,
        isLegacyRelease: true,
      }),
      outcome: "partial_progress",
      verification: "lean4",
      source: row.source,
      problem_status: row.problem_status,
      proof_status: row.proof_status,
      subject: row.subject,
      subject_area: row.subject_area,
    };
  });
  statements.sort((a, b) => compareDirectoryEntries(a, b, "impact"));

  return {
    releases,
    proofs,
    rawStatements,
    results,
    statements,
    searchIndex,
    initialCounts: computeFacetCounts(results),
    initialSubjectGroups: buildSubjectGroups(results),
  };
}
