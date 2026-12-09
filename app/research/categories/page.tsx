import { pageMetadata } from "@/lib/site-metadata";
import { BackLink } from "../BackLink";

export const metadata = pageMetadata(
  "/research/categories",
  "How we categorize",
  "How research results are organized by impact, outcome, and verification level.",
);

export default function CategoriesPage() {
  return (
    <main id="main" className="main container">
      <BackLink parent="/research" />
      <header className="page-head">
        <h1 className="page-title">How we categorize</h1>
      </header>
      <div className="prose proof-text">
        <p>Every research entry can be browsed by scientific <strong>Domain</strong> (Mathematics, Physics, Biology, and Computer Science) using the top bar, and filtered along three independent, composable axes: <strong>Impact</strong>, <strong>Outcome</strong>, and <strong>Verification</strong>. Separating scientific impact from outcome scope and verification strength keeps landmark proofs and disproofs easy to discover while staying transparent about what is settled and how it was checked.</p>

        <h2>Domains</h2>
        <ul>
          <li><strong>Mathematics:</strong> Combinatorics, algebra, algebraic geometry, number theory, group and representation theory, topology, discrete geometry, analysis, and probability.</li>
          <li><strong>Physics:</strong> Mathematical and statistical physics, integrable spin chains, quantum centralizer algebras, and random matrix kernels.</li>
          <li><strong>Biology:</strong> Mathematical biology and chemical reaction network theory (multistationarity, steady-state bounds, and stability).</li>
          <li><strong>Computer Science:</strong> Theoretical computer science, circuit complexity, quantum circuit complexity, information theory, coding theory, and automata theory.</li>
        </ul>

        <h2>1. Impact</h2>
        <h3>Major Breakthrough</h3>
        <p>Reserved for our most significant results: full resolutions or major refutations of longstanding, influential open conjectures across pure mathematics, mathematical physics, mathematical biology, information theory, and theoretical computer science, especially those backed by complete Lean 4 formalizations or tri-family independent audits.</p>
        <h3>Flagship</h3>
        <p>High-impact standalone results: full resolutions of recognized published conjectures, sharp infinite-family disproofs, and landmark partial breakthroughs on well-known multi-year open problems.</p>
        <h3>Standard</h3>
        <p>Substantive standalone research papers: genuine structural theorems, sharp special-case resolutions, or narrower full resolutions that merit an independent Zenodo preprint and reproducible archive.</p>
        <h3>Note</h3>
        <p>Compendium technical notes, finite range extensions, observed deductions from existing theorems, superseded earlier standalone editions, and smaller formalization records. Kept searchable and archived for transparency without crowding flagship work.</p>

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
