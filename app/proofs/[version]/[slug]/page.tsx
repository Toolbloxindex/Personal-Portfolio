import { graffiti138Formalization } from "@/lib/proof-catalogue";
import ProofMarkdown from "../../ProofMarkdown";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProofEdition, getProofOverview, getReleases, proofRepository } from "@/lib/proofs";

export const revalidate = 60;

type Params = { version: string; slug: string };

export async function generateStaticParams() {
  return (await getReleases()).map(r => ({ version: r.version, slug: r.result }));
}

async function findRelease(params: Promise<Params>) {
  const { version, slug } = await params;
  const release = (await getReleases()).find(r => r.version === version && r.result === slug);
  if (!release) notFound();
  return release;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const release = await findRelease(params);
  return { title: release.title, description: release.summary };
}

export default async function ProofPage({ params }: { params: Promise<Params> }) {
  const release = await findRelease(params);
  const source = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const [overview, edition] = await Promise.all([getProofOverview(release), getProofEdition(release)]);
  const proofDocuments = Object.fromEntries([...edition.written, ...edition.formal]
    .map(({ name }) => [name, `#proof-${name.toLowerCase()}`]));
  const doi = release.doi;
  return (
    <main id="main" className="main container">
      <Link className="crumb" href="/proofs">Mathematical results</Link>
      <header className="page-head">
        <p className="proof-meta">{[release.resultType, release.scope, release.leanStatus].filter(Boolean).join(" · ")} · <time dateTime={release.date}>{release.date}</time></p>
        <h1 className="page-title">{release.title}</h1>
        <p className="sub"><strong>What this settles</strong> <ProofMarkdown inline>{release.what_this_settles ?? release.summary}</ProofMarkdown></p>
        <p className="sub"><strong>Verification.</strong> {release.verificationLabel}</p>
        {release.result === "wowii-138" && release.version === "v1.1.0" && <p><a href={graffiti138Formalization}>EvanDashRust’s Lean verification of the same 19-vertex counterexample</a></p>}
        {release.checks.length > 1 && <p className="proof-meta">{release.checks.slice(1).map((check, index) => <span key={check}>{index > 0 && " · "}<Link href={`/proofs?verification=${encodeURIComponent(check)}`}>{check}</Link></span>)}</p>}
        {release.previous_version && <p><Link href={`/proofs/${release.previous_version}/${release.result}`}>Earlier written release</Link></p>}
        {doi && <p className="sub"><a className="project-action" href={`https://doi.org/${doi}`}>Cite this result · {doi}</a></p>}
        <a className="project-action" href={source}>Proof files and verification code ↗</a>
        <a className="project-action" href="#full-proof">Read the full proof ↓</a>
      </header>
      <article className="prose proof-text">
        {release.significance && release.why_it_matters && <section>
          <h2>Why it matters</h2>
          <p className="proof-meta">Significance (our assessment) {release.significance}</p>
          <p><ProofMarkdown inline>{release.why_it_matters}</ProofMarkdown></p>
          {release.significance_source?.startsWith("https://") && <p><a href={release.significance_source}>Independent source on significance</a></p>}
        </section>}
        {overview && <section>
          <h2>Overview</h2>
          <ProofMarkdown source={source.replace("/tree/", "/blob/") + "/"}>{overview.replace(/^# [^\n]+\n/, "")}</ProofMarkdown>
        </section>}
        <h2 id="full-proof">Full proof</h2>
        {edition.written.map(document => (
          <section className="proof-document" id={proofDocuments[document.name].slice(1)}
            data-proof-version={release.version} data-proof-path={document.path}
            data-proof-sha256={document.sha256} data-reader-sha256={document.reader?.sha256} key={document.name}>
            <ProofMarkdown source={document.source} documentLinks={proofDocuments} nestedHeadings>
              {document.text}
            </ProofMarkdown>
            <p className="proof-meta"><a href={document.source}>Source at {release.version} · {document.name}</a>
              {document.reader && <> · <a href={document.reader.url}>Typeset GitHub edition</a></>}
            </p>
          </section>
        ))}
        {!!edition.formal.length && <section className="proof-document">
          <h3>Complete Lean source</h3>
          {edition.formal.map(document => (
            <details id={proofDocuments[document.name].slice(1)}
              data-proof-version={release.version} data-proof-path={document.path}
              data-proof-sha256={document.sha256} key={document.name}>
              <summary>{document.name}</summary>
              <pre><code className="language-lean">{document.text}</code></pre>
              <p className="proof-meta"><a href={document.source}>Source at {release.version}</a></p>
            </details>
          ))}
        </section>}
        <h2>Reproduce the result</h2>
        <p>Use the sources pinned to {release.version}. The tagged note lists the toolchain
            and commands for checking this result. <a href={edition.reproductionLink}>Read the reproduction instructions</a>.</p>
      </article>
    </main>
  );
}
