import { pageMetadata, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const title = "A computer-assisted exclusion of 14-fold planar covers of K₁,₂,₂,₂";
const status = "Computer-assisted result. The exhaustive search is machine-checked (two independent implementations, replayable certificates). The reduction argument was written and reviewed by AI agents (OpenAI Codex) and an independent AI red-team found no gap. It has NOT yet been checked by a human expert. AI-assisted; author: Tomás Correia.";
const abstract = "A hypothetical 14-fold planar cover of the complete multipartite graph K₁,₂,₂,₂ would contain a semi-cover with at most ten vertices per opposite pair of labels. We enumerate the possible cores and check the ways to place positive triangles in their faces. Each of the 14 configurations that passes the port quotas requires a two-triangle disk with no planar embedding. The search excludes all 304,029,696 numbered allocations. Together with the published bound and the even-fold theorem, the exclusion gives a lower bound of 16 for the fold of any planar cover.";
const pdfPath = "/research/negami-fold14.pdf";

export const metadata = {
  ...pageMetadata("/research/negami-fold14", title, abstract, "2026-12-04"),
  other: {
    citation_title: title,
    citation_author: "Tomás Correia",
    citation_publication_date: "2026/12/04",
    citation_doi: "10.5281/zenodo.24842695",
    citation_pdf_url: siteUrl(pdfPath),
  },
};

export default function NegamiFold14Page() {
  return (
    <main id="main" className="main container">
      <header className="page-head">
        <h1 className="page-title">A computer-assisted exclusion of 14-fold planar covers of <i>K</i><sub>1,2,2,2</sub></h1>
        <p>Tomás Correia · <time dateTime="2026-12-04">4 December 2026</time></p>
      </header>
      <article className="prose proof-text">
        <p><strong>{status}</strong></p>
        <ul>
          <li><a href={pdfPath} download>Download the PDF</a></li>
          <li><a href="https://doi.org/10.5281/zenodo.24842695">Zenodo preprint (10.5281/zenodo.24842695)</a></li>
          <li><a href="https://github.com/Toolbloxindex/solved-problems/tree/2460fdcce6fcc783f0928e6033a13b04dc6d0f36/research/negami-fold14">Code and review on GitHub</a></li>
          <li><a href="https://zenodo.org/records/24842695/files/negami-fold14-certificates.tar.gz?download=1">Download certificates and replay code</a></li>
        </ul>
        <h2>Abstract</h2>
        <p>{abstract}</p>
        <h2>Theorem</h2>
        <p>There is no 14-fold planar cover of <i>K</i><sub>1,2,2,2</sub>. Consequently, <i>K</i><sub>1,2,2,2</sub> has no planar cover of positive fold less than 16.</p>
      </article>
    </main>
  );
}
