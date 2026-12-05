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
        <p>Settles an open problem posed in a paper or by a named author, improves a published bound, or fully solves a nontrivial family left open by its source. This tier requires independent evidence of mathematical importance.</p>
        <h2>C · Contributing</h2>
        <p>Covers a narrow result such as a catalogue formula, a special case, a correction, or exact values over a finite range.</p>
        <h2>D · Supporting</h2>
        <p>Covers known results, including new proofs and formalizations of them, as well as degenerate cases and single-instance refutations of general claims.</p>
        <h2>Partial results and badges</h2>
        <p>A partial result is placed one tier below what the full result would earn, with B as the highest possible tier. A formal statement narrower than the source claim is capped at C.</p>
        <p>Badges show the tier, how much of the original claim the result covers, and how the work was verified. Entries also show their publication date.</p>
      </div>
    </main>
  );
}
