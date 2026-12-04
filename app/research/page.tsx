import { pageMetadata } from "@/lib/site-metadata";

export const dynamic = "force-static";
export const metadata = pageMetadata("/research", "Research", "Research papers and replayable results by Tomás Correia.");

export default function ResearchPage() {
  return (
    <main id="main" className="main container">
      <header className="page-head"><h1 className="page-title">Research</h1></header>
      <section className="prose proof-text">
        <ul>
          <li><a href="/research/integer-complexity-a52">Integer complexity of 2<sup>a</sup> 3<sup>b</sup> through <var>a</var> = 52 (computer-verified)</a></li>
          <li><a href="/research/negami-fold14">A computer-assisted exclusion of 14-fold planar covers of <i>K</i><sub>1,2,2,2</sub></a></li>
        </ul>
      </section>
    </main>
  );
}
