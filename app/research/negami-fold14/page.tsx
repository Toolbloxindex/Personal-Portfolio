import { pageMetadata, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const title = "A computer-assisted exclusion of 14-fold planar covers of K₁,₂,₂,₂";
const status = "Computer-assisted result. The finite search is machine-checked by two implementations with replayable certificates. The mathematical reduction and its correspondence to the code await human expert review.";
const aiUse = "OpenAI Codex (GPT-6 family) developed the mathematical reduction, implemented the search and independent checker, and drafted the exposition. A separate Codex session reviewed the reduction and replayed the certificates. Codex also revised the exposition and checked the bibliography for version 1.1. Codex corrected the release checker for version 1.2. The author takes responsibility for the content as published.";
const abstract = "We give a computer-assisted exclusion of 14-fold planar covers of K₁,₂,₂,₂, raising the lower bound on any planar cover of this graph to 16 by reducing to an exhaustive search over finite disk semi-covers whose certificates are machine-checked, with the reduction and its correspondence to the code awaiting human expert review.";
const pdfPath = "/research/negami-fold14.pdf";

export const metadata = {
  ...pageMetadata("/research/negami-fold14", title, abstract, "2026-12-04"),
  other: {
    citation_title: title,
    citation_author: "Tomás Correia",
    citation_publication_date: "2026/12/04",
    citation_doi: "10.5281/zenodo.24843416",
    citation_pdf_url: siteUrl(pdfPath),
  },
};

export default function NegamiFold14Page() {
  return (
    <main id="main" className="main container">
      <header className="page-head">
        <h1 className="page-title">A computer-assisted exclusion of 14-fold planar covers of <i>K</i><sub>1,2,2,2</sub></h1>
        <p>Tomás Correia · Independent researcher · <time dateTime="2026-12-04">4 December 2026</time> · Version 1.2</p>
      </header>
      <article className="prose proof-text">
        <p><strong>{status}</strong></p>
        <ul>
          <li><a href={pdfPath} download>Download the PDF</a></li>
          <li><a href="https://doi.org/10.5281/zenodo.24843416">Zenodo preprint (10.5281/zenodo.24843416)</a></li>
          <li><a href="https://github.com/Toolbloxindex/solved-problems/tree/79677c7ed5321865344065fb13a5b61be3b8f022/research/negami-fold14">Code and review on GitHub</a></li>
          <li><a href="https://zenodo.org/records/24843416/files/negami-fold14-certificates.tar.gz?download=1">Download certificates and replay code</a></li>
          <li><a href="https://zenodo.org/records/24843416/files/negami-fold14-sources.tar.gz?download=1">Download the LaTeX and BibTeX sources</a></li>
        </ul>
        <h2>Abstract</h2>
        <p>{abstract}</p>
        <h2>Theorem</h2>
        <p>There is no 14-fold planar cover of <i>K</i><sub>1,2,2,2</sub>. Consequently, <i>K</i><sub>1,2,2,2</sub> has no planar cover of positive fold less than 16.</p>
        <h2>AI-use statement</h2>
        <p>{aiUse}</p>
        <h2>Data and code availability</h2>
        <p>Certificate archive SHA-256 <code style={{ overflowWrap: "anywhere" }}>0f5bc92efc2953aa68667128c3cbad4e15ddf6357966c2efd40dc19ee59a019e</code>.</p>
        <p>The paper is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> and the code under <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</a>.</p>
        <h2>How to cite</h2>
        <p>Tomás Correia. <cite>{title}</cite>. Version 1.2, 2026. Zenodo. <a href="https://doi.org/10.5281/zenodo.24843416">10.5281/zenodo.24843416</a>.</p>
      </article>
    </main>
  );
}
