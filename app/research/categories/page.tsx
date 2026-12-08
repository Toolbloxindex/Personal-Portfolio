import { pageMetadata } from "@/lib/site-metadata";
import { BackLink } from "../BackLink";

export const metadata = pageMetadata(
  "/research/categories",
  "How we categorize",
  "How mathematical results are organized by impact tier, scope, and verification level.",
);

export default function CategoriesPage() {
  return (
    <main id="main" className="main container">
      <BackLink parent="/research" />
      <header className="page-head">
        <h1 className="page-title">How we categorize</h1>
      </header>
      <div className="prose proof-text">
        <p>Every research entry is labeled along three independent axes: <strong>Impact</strong>, <strong>Scope</strong>, and <strong>Verification</strong>. Separating impact from scope avoids burying major partial breakthroughs on famous problems below narrower full resolutions, while keeping every claim strictly transparent about what is and is not settled.</p>

        <h2>1. Impact Tier</h2>
        <h3>Flagship</h3>
        <p>Reserved for high-impact original results: either full resolutions of recognized named or published conjectures, or landmark partial breakthroughs on famous multi-year open problems (such as major infinite-family proofs, sharp asymptotic or structural thresholds, or record bounds).</p>
        <h3>Standard</h3>
        <p>Substantive standalone research papers: genuine structural theorems, sharp special-case resolutions, or narrower full resolutions that merit an independent Zenodo preprint and reproducible archive.</p>
        <h3>Note</h3>
        <p>Compendium technical notes, finite range extensions, observed deductions from existing theorems, superseded earlier standalone editions, and smaller formalization records. Kept searchable and archived for transparency without crowding flagship work.</p>

        <h2>2. Scope</h2>
        <p><strong>Full resolution</strong> means the stated conjecture or open problem is completely settled. <strong>Partial</strong>, <strong>Special case</strong>, and <strong>Auxiliary</strong> indicate genuine progress where the full general conjecture remains open.</p>

        <h2>3. Verification</h2>
        <ul>
          <li><strong>Lean-verified:</strong> Machine-checked in Lean 4 with zero <code>sorry</code> and standard axioms only. Human review focuses on formal-statement faithfulness and exposition.</li>
          <li><strong>Partly Lean-verified:</strong> Key lemmas or finite reductions are kernel-checked in Lean 4, while remaining steps rely on written proof or exact computation.</li>
          <li><strong>Computer-verified:</strong> Exact integer, rational, SAT, or symbolic computational proof with reproducible replay scripts and checksums.</li>
          <li><strong>AI cross-reviewed:</strong> Written proof audited independently across distinct AI model families plus exact computational spot checks. Human specialist refereeing remains pending unless explicitly noted otherwise.</li>
        </ul>

        <h2>Internal Scope Labels (Legacy Tiers A to D)</h2>
        <p>For backwards compatibility with archival metadata and automated checks, entries retain an internal scope tier (<code>A</code> full conjecture resolution, <code>B</code> substantial partial result or bound improvement, <code>C</code> narrow contribution, <code>D</code> known or superseded record), accessible inside <em>More filters</em> on the research directory.</p>
      </div>
    </main>
  );
}
