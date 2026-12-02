import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/lib/data";
import { catalogueName, formalizationPath, proofPath } from "@/lib/proof-catalogue";
import { getFormalizations, getReleases } from "@/lib/proofs";
import ProofDirectory, { ProofDirectoryView } from "./ProofDirectory";

export const metadata: Metadata = {
  title: catalogueName,
  description: "Browse AI-assisted proofs, counterexamples and progress on open problems by importance, subject and assurance.",
  alternates: { types: { "application/rss+xml": "/proofs/feed.xml" } },
};

export const revalidate = 86400;

const proofsProject = projects.find(project => project.primaryLink?.href === "/proofs");
const proofsProjectPath = proofsProject ? `/projects/${proofsProject.slug}` : null;

export default async function ProofsPage() {
  const [releases, statements] = await Promise.all([getReleases(), getFormalizations()]);
  const superseded = new Set(releases.flatMap(row => row.previous_version
    ? [proofPath({ version: row.previous_version, result: row.result })]
    : []));
  const results = releases.filter(row => !superseded.has(proofPath(row)));
  const props = { results, statements, proofsProjectPath };

  return <>
    <Suspense fallback={<ProofDirectoryView {...props} />}>
      <ProofDirectory {...props} />
    </Suspense>
    {/* Keep the statement links available to readers and the factory verifier without JavaScript. */}
    <noscript>
      <section className="container" aria-label="Formalizations">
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
  </>;
}
