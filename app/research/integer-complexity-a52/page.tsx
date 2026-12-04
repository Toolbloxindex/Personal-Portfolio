import { pageMetadata, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

const title = "Integer complexity of 2^a 3^b through a = 52 (computer-verified)";
const status = "Computer-verified result: two independently implemented pipelines agree on all 3,672,706 frontier records, with replayable certificates. Not Lean-formalized; not yet checked by a human expert. AI-assisted (OpenAI Codex); author: Tomás Correia.";
const abstract = "We prove that the integer complexity of 2^a 3^b is 2a + 3b for integers 0 ≤ a ≤ 52 and b ≥ 0 with a + b > 0. The calculation extends Harry Altman’s published all-b bound a ≤ 48 using his low-defect polynomial covers and two independently implemented exhaustive searches with matching replayable certificates.";
const ai = "OpenAI Codex derived the specialized reduction from Altman’s method, implemented and cross-checked the computation, drafted the exposition, and reviewed the replay evidence. Tomás Correia takes responsibility for the content as published.";
const pdfPath = "/research/integer-complexity-a52.pdf";

export const metadata = {
  ...pageMetadata("/research/integer-complexity-a52", title, abstract, "2026-12-04"),
  other: {
    citation_title: title,
    citation_author: "Tomás Correia",
    citation_publication_date: "2026/12/04",
    citation_doi: "10.5281/zenodo.24842952",
    citation_pdf_url: siteUrl(pdfPath),
  },
};

export default function IntegerComplexityPage() {
  return (
    <main id="main" className="main container">
      <header className="page-head">
        <p><a href="/research">Research</a></p>
        <h1 className="page-title">Integer complexity of 2<sup>a</sup> 3<sup>b</sup> through <var>a</var> = 52 (computer-verified)</h1>
        <p>Tomás Correia · Independent researcher · <time dateTime="2026-12-04">4 December 2026</time> · Version 1.0</p>
      </header>
      <article className="prose proof-text">
        <p><strong>{status}</strong></p>
        <ul>
          <li><a href={pdfPath} download>Download the PDF</a></li>
          <li><a href="https://doi.org/10.5281/zenodo.24842952">Zenodo preprint (10.5281/zenodo.24842952)</a></li>
          <li><a href="https://github.com/Toolbloxindex/solved-problems/tree/a1387ffa3b0333b090622b8e158a1e00a6de6f83/research/integer-complexity-a52">Code and paper sources on GitHub</a></li>
          <li><a href="https://zenodo.org/records/24842952/files/integer-complexity-a52-certificates.tar.gz?download=1">Download certificates and replay code</a></li>
        </ul>
        <h2>Abstract</h2>
        <p>{abstract}</p>
        <h2>Theorem</h2>
        <p>For all nonnegative integers <var>a</var> and <var>b</var> with <var>a</var> ≤ 52 and <var>a</var> + <var>b</var> &gt; 0, the integer complexity of 2<sup>a</sup> 3<sup>b</sup> is 2<var>a</var> + 3<var>b</var>.</p>
        <p>The paper extends Harry Altman’s published bound using his low-defect polynomial method. <a href="https://arxiv.org/abs/1606.03635v2">Altman, Theorem 1.6 (arXiv v2)</a>.</p>
        <h2>AI-use statement</h2>
        <p>{ai}</p>
        <h2>How to cite</h2>
        <p>Correia, Tomás (2026). <cite>{title}</cite>. Version 1.0. Zenodo. <a href="https://doi.org/10.5281/zenodo.24842952">10.5281/zenodo.24842952</a>.</p>
      </article>
    </main>
  );
}
