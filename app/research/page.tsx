import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/app/research/BackLink";
import { projects } from "@/lib/data";
import { catalogueName, formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { JsonLd } from "@/app/research/JsonLd";
import { directoryDescription, directoryKeywords, directoryStructuredData, directoryTitle, getProofCatalogue } from "@/lib/proof-seo";
import { researchPapers } from "@/lib/research-papers";
import { pageMetadata, siteUrl } from "@/lib/site-metadata";
import ProofDirectory from "./ProofDirectory";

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
  const props = { results: [...researchPapers, ...results], statements };

  return <>
    <JsonLd value={directoryStructuredData(proofs, statements)} />
    <main id="main" className="main container proof-index">
      <div><BackLink parent="/" /></div>
      {proofsProjectPath && <Link className="crumb" href={proofsProjectPath}>About the project</Link>}
      <header className="page-head">
        <h1 className="page-title">{catalogueName}</h1>
        <p className="sub">{directoryDescription} Published papers include a PDF and DOI.</p>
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
