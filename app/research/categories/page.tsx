import { pageMetadata } from "@/lib/site-metadata";
import { BackLink } from "../BackLink";

export const metadata = pageMetadata(
  "/research/categories",
  "How we categorize",
  "How mathematical results are assigned importance tiers and what their badges mean.",
);

export default function CategoriesPage() {
  return (
    <main id="main" className="main container">
      <BackLink parent="/research" />
      <header className="page-head">
        <h1 className="page-title">How we categorize</h1>
      </header>
      <div className="prose proof-text">
        <h2>A · Major</h2>
        <p>Fully settles a problem from a recognized curated list, a named conjecture, or a conjecture explicitly numbered in a research paper or arXiv preprint. The numbered-conjecture route requires at least one author with a permanent research or faculty position, past or present, or at least ten prior research publications.</p>
        <p>Problem age, citations and publication venue do not affect Tier A.</p>
        <h2>B · Notable</h2>
        <p>Settles an open question, improves a bound, or fully solves an open family from a journal or conference paper, arXiv preprint, book, or PhD thesis by an author with a permanent faculty or research post, past or present, or at least ten prior research publications.</p>
        <p>Compare improvements with the best external result. A better asymptotic exponent or leading constant, a numerical improvement of at least 5%, a verified range extension of at least 10%, or a qualitatively new method or certificate can qualify.</p>
        <p>Any genuine bound or range improvement on an A-level problem or a famous constant qualifies for Tier B. Genuine partial results on A-level problems remain Tier B, subject to the caps below.</p>
        <h2>C · Contributing</h2>
        <p>Covers a narrow result such as a catalogue formula, a special case, a correction, or exact values over a finite range.</p>
        <h2>D · Supporting</h2>
        <p>Covers results already explicitly known or recorded as solved, new proofs and formalizations of known results, degenerate cases, and single-instance refutations of general claims.</p>
        <p>An observed resolution gives the first explicit, fully attributed verification that a problem posed as open follows from published results. It sits one tier below an original full solution. An A-level problem becomes B and a B-level problem becomes C.</p>
        <h2>Partial results and badges</h2>
        <p>A partial result is placed one tier below what the full result would earn, with B as the highest possible tier. A formal statement narrower than the source claim is capped at C.</p>
        <p>Badges show the tier, how much of the original claim the result covers, and how the work was verified. Entries also show their publication date.</p>
      </div>
    </main>
  );
}
