import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/app/research/BackLink";
import { projects } from "@/lib/data";
import { catalogueName, formalizationPath, proofPath, searchable } from "@/lib/proof-catalogue";
import { JsonLd } from "@/app/research/JsonLd";
import { directoryDescription, directoryKeywords, directoryStructuredData, directoryTitle, getProofCatalogue } from "@/lib/proof-seo";
import {
  classifyDomain,
  classifyImpact,
  classifyOutcome,
  classifyVerification,
  domainLabels,
  impactLabels,
  outcomeLabels,
  verificationLabels,
} from "@/lib/research-impact";
import { researchPaperPath, researchPapers } from "@/lib/research-papers";
import { pageMetadata, siteUrl } from "@/lib/site-metadata";
import ProofDirectory, { type DirectoryEntry } from "./ProofDirectory";

const directoryMetadata = pageMetadata("/research", directoryTitle, directoryDescription);
export const metadata: Metadata = {
  ...directoryMetadata,
  keywords: directoryKeywords,
  alternates: { ...directoryMetadata.alternates, types: { "application/rss+xml": siteUrl("/research/feed.xml") } },
};

export const dynamic = "force-static";

const proofsProject = projects.find(project => project.primaryLink?.href === "/research");
const proofsProjectPath = proofsProject ? `/projects/${proofsProject.slug}` : null;

export default async function ProofsPage() {
  const { releases, proofs, formalizations: statements } = await getProofCatalogue();
  const superseded = new Set(releases.flatMap(row => row.previous_version
    ? [proofPath({ version: row.previous_version, result: row.result })]
    : []));
  const results = releases.filter(row => !superseded.has(proofPath(row)));
  const props = {
    results: [...researchPapers, ...results].map((row): DirectoryEntry => {
      const isPaper = "slug" in row;
      const slug = isPaper ? row.slug : undefined;
      const result = isPaper ? undefined : row.result;
      const domain = classifyDomain({
        slug,
        result,
        domain: "domain" in row ? row.domain : undefined,
        subject_area: row.subject_area,
        subject: row.subject,
      });
      const impact = classifyImpact({
        slug,
        result,
        impact_tier: "impact_tier" in row ? row.impact_tier : undefined,
        importance_tier: row.importance_tier,
        scope: row.scope,
        result_type: row.result_type,
        assurance: row.assurance,
        compendiumCitation: isPaper ? row.compendiumCitation : undefined,
        isLegacyRelease: !isPaper,
      });
      const outcome = classifyOutcome({ scope: row.scope, result_type: row.result_type });
      const verificationTier = classifyVerification({ slug, result, assurance: row.assurance });
      return {
        path: isPaper ? researchPaperPath(row) : proofPath(row),
        slug,
        result,
        title: row.title,
        description: row.short_description,
        published_at: row.published_at,
        domain,
        impact,
        outcome,
        verificationTier,
        tier: row.importance_tier,
        originalStatus: row.status_before,
        coverage: row.scope,
        source: row.source,
        result_type: row.result_type,
        assurance: row.assurance,
        subject: row.subject,
        subject_area: row.subject_area,
        search: searchable([
          row.title, row.importance_reason, row.subject, row.subject_area, row.summary,
          row.claim_note, row.keywords, row.doi,
          domain, domainLabels[domain],
          impact, impactLabels[impact], outcome, outcomeLabels[outcome], verificationTier, verificationLabels[verificationTier],
          ...(isPaper ? [row.slug] : [row.result, row.what_this_settles, row.explainer]),
        ].filter(Boolean).join(" ")),
      };
    }),
    statements: statements.map((row): DirectoryEntry => ({
      path: formalizationPath(row.id),
      result: row.id,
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
      verificationTier: "lean4",
      tier: row.importance_tier,
      source: row.source,
      problem_status: row.problem_status,
      proof_status: row.proof_status,
      subject: row.subject,
      subject_area: row.subject_area,
      search: searchable([
        row.title, row.importance_reason, row.subject, row.subject_area, row.id, row.conventions,
      ].filter(Boolean).join(" ")),
    })),
  };

  return <>
    <JsonLd value={directoryStructuredData(proofs, statements)} />
    <main id="main" className="main container proof-index">
      <div><BackLink parent="/" /></div>
      {proofsProjectPath && <Link className="crumb" href={proofsProjectPath}>About the project</Link>}
      <header className="page-head">
        <h1 className="page-title">{catalogueName}</h1>
        <p className="sub">{directoryDescription}</p>
        <p><a href="https://zenodo.org/communities/tomas-correia-research">Selected papers on Zenodo</a></p>
      </header>
      <ProofDirectory {...props} />
      {/* Keep the statement links available to readers without JavaScript. */}
      <noscript>
        <section aria-label="Formalizations">
          <h2>Formalizations</h2>
          <ul>
            {statements.map(entry => <li key={entry.id}>
              <a href={formalizationPath(entry.id)}>{entry.title}</a>{" · "}
              <a href={entry.lean_file}>Lean statement</a>
              {entry.result_url && <> · <a href={entry.result_url}>Read result</a></>}
            </li>)}
          </ul>
        </section>
      </noscript>
      <nav className="more-links" aria-label="Research resources">
        <a href="/research/feed.xml">RSS</a>
        <Link href="/research/corrections">Corrections</Link>
        <Link href="/research/categories">How we categorize</Link>
      </nav>
    </main>
  </>;
}
