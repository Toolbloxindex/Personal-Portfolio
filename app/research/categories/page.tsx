import { pageMetadata } from "@/lib/site-metadata";
import { BackLink } from "../BackLink";

export const metadata = pageMetadata(
  "/research/categories",
  "How we categorize",
  "How research results are organized by domain, selected highlights, impact, outcome, and verification level.",
);

export default function CategoriesPage() {
  return (
    <main id="main" className="main container">
      <BackLink parent="/research" />
      <header className="page-head">
        <h1 className="page-title">How we categorize</h1>
      </header>
      <div className="prose proof-text">
        <p>Every research entry can be browsed by <strong>Domain</strong> (Mathematics, Physics, Biology, and Computer Science), filtered to <strong>Selected Highlights</strong> in one click, and refined along three independent, composable axes: <strong>Impact</strong>, <strong>Outcome</strong>, and <strong>Verification</strong>. Separating research impact from outcome scope and verification strength keeps marquee breakthroughs easy to discover while staying transparent about what is settled and how it was checked.</p>

        <h2>Domains</h2>
        <ul>
          <li><strong>Mathematics:</strong> Combinatorics, algebra, algebraic geometry, number theory, group and representation theory, topology, discrete geometry, analysis, and probability.</li>
          <li><strong>Physics:</strong> Mathematical and statistical physics, quantum channels and nonlocality, integrable spin chains, quantum centralizer algebras, and random matrix kernels.</li>
          <li><strong>Biology:</strong> Mathematical biology, evolutionary graph theory, and chemical reaction network theory (fixation asymptotics, multistationarity, steady-state bounds, and stability).</li>
          <li><strong>Computer Science:</strong> Theoretical computer science, circuit complexity, quantum circuit complexity, information theory, coding theory, and automata theory.</li>
        </ul>

        <h2>1. Selected Highlights &amp; Impact</h2>
        <h3>Selected Highlight</h3>
        <p>Curated marker applied to our top marquee field-wide landmarks. Under default impact sorting, Selected Highlights rank strictly above all non-highlighted entries and can be isolated with a single click using the <strong>Selected Highlights</strong> filter toggle.</p>
        <h3>Major Breakthrough</h3>
        <p>Strictly reserved for top marquee field-wide landmarks: major barrier-breaking theorems, disproofs of longstanding conjectures, or sharp asymptotic resolutions backed by complete Lean 4 formalizations or exact zero-float verification.</p>
        <h3>Flagship</h3>
        <p>Strong named open-problem resolutions, sharp infinite-family disproofs, and landmark partial breakthroughs across mathematics, physics, biology, and theoretical computer science.</p>
        <h3>Standard</h3>
        <p>Focused standalone specialist conjecture resolutions, structural theorems, and certified record bounds that merit an independent Zenodo preprint and reproducible archive.</p>
        <h3>Note</h3>
        <p>Compendium technical notes, finite range extensions, superseded earlier stepping stones, and smaller formalization records. Kept searchable and archived for transparency without crowding flagship work.</p>

        <h2>2. Outcome</h2>
        <ul>
          <li><strong>Full Resolution:</strong> Completely settles the stated conjecture or open problem positively across its full domain.</li>
          <li><strong>Disproof:</strong> Refutes a stated conjecture or proposed bound via a certified counterexample or infinite counterexample family.</li>
          <li><strong>Partial Progress:</strong> Proves genuine structural theorems, special cases, or improved bounds where the general conjecture remains open.</li>
        </ul>

        <h2>3. Verification</h2>
        <ul>
          <li><strong>Lean 4 Verified:</strong> Complete zero-<code>sorry</code> formalization in Lean 4 compiled with <code>-DwarningAsError=true</code> and standard foundational axioms only.</li>
          <li><strong>Tri-Family Audited:</strong> Proof independently derived, stress-tested, and audited across all three distinct model families (OpenAI, Google, and Anthropic) alongside clean-room computational falsification.</li>
          <li><strong>Cross-Family Checked:</strong> Written or computer-assisted proof audited independently across distinct AI model families with reproducible replay scripts and checksums. Human specialist refereeing remains pending unless explicitly noted otherwise.</li>
        </ul>
      </div>
    </main>
  );
}
