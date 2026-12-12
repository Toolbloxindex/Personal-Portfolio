import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/app/research/BackLink";
import { projects } from "@/lib/data";
import { catalogueName } from "@/lib/proof-catalogue";
import { JsonLd } from "@/app/research/JsonLd";
import { directoryDescription, directoryKeywords, directoryStructuredData, directoryTitle } from "@/lib/proof-seo";
import { getResearchDirectoryData } from "@/lib/research-directory-data";
import { pageMetadata } from "@/lib/site-metadata";
import ProofDirectory from "./ProofDirectory";

const directoryMetadata = pageMetadata("/research", directoryTitle, directoryDescription);
export const metadata: Metadata = {
  ...directoryMetadata,
  keywords: directoryKeywords,
};

export const dynamic = "force-static";

const proofsProject = projects.find(project => project.primaryLink?.href === "/research");
const proofsProjectPath = proofsProject ? `/projects/${proofsProject.slug}` : null;

export default async function ProofsPage() {
  const {
    results,
    statements,
    initialCounts,
    initialSubjectGroups,
  } = await getResearchDirectoryData();
  const initialResults = results.slice(0, 20);

  return <>
    <JsonLd value={directoryStructuredData(results.length, statements.length, initialResults)} />
    <main id="main" className="main container proof-index">
      <div><BackLink parent="/" /></div>
      {proofsProjectPath && <Link className="crumb" href={proofsProjectPath} prefetch={false}>About the project</Link>}
      <header className="page-head">
        <h1 className="page-title">{catalogueName}</h1>
        <p className="sub">{directoryDescription}</p>
      </header>
      <ProofDirectory
        initialResults={initialResults}
        totalResults={results.length}
        statementCount={statements.length}
        initialCounts={initialCounts}
        initialSubjectGroups={initialSubjectGroups}
      />
      <noscript>
        <p className="sub">
          Full directory index is available via <a href="/llms.txt">llms.txt</a>, <a href="/research-catalog.json">research-catalog.json</a>, and <a href="/sitemap.xml">sitemap.xml</a>.
        </p>
      </noscript>
    </main>
  </>;
}
