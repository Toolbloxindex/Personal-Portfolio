import type { Metadata } from "next";
import Link from "next/link";
import { BackLink } from "@/components/BackLink";
import { projects } from "@/lib/data";
import { cardLine, catalogueName, categoryFilters, categoryLabel, formalizationFilters, labels, normalizePrecedence, searchable, type Formalization } from "@/lib/proof-catalogue";
import { getFormalizations, getReleases, proofPath, proofRepository, type ProofRelease } from "@/lib/proofs";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";

export const metadata: Metadata = {
  title: catalogueName,
  description: "Browse AI-assisted proofs, counterexamples and progress on open problems by importance, subject and assurance.",
  alternates: { types: { "application/rss+xml": "/proofs/feed.xml" } },
};

type Query = Record<string, string | string[] | undefined>;
const proofsProject = projects.find(project => project.primaryLink?.href === "/proofs");
const proofsProjectPath = proofsProject ? `/projects/${proofsProject.slug}` : null;
const sizes = [10, 15, 20];
const sorts = { importance: "Importance", date: "Newest first" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

export default async function ProofDirectory({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const read = (key: string) => typeof query[key] === "string" ? query[key].trim() : "";
  const formalizations = read("kind") === "formalizations";
  const entries = formalizations ? await getFormalizations() : await currentResults();
  const activeFilters = formalizations ? formalizationFilters : categoryFilters;

  const subjects = new Map<string, Set<string>>();
  for (const { subject_area, subject } of entries) {
    if (!subject_area || !subject) continue;
    if (!subjects.has(subject_area)) subjects.set(subject_area, new Set());
    subjects.get(subject_area)?.add(subject);
  }
  const groups = [...subjects].sort(([a], [b]) => a.localeCompare(b));
  const subjectOptions = groups.flatMap(([area, fields]) => [...fields].map(field => subjectValue(area, field)));
  const filters = Object.fromEntries(activeFilters.map(([key]) => {
    const selected = read(key);
    if (key === "precedence") return [key, normalizePrecedence(selected || read("priority")) ?? ""];
    return [key, Object.hasOwn(labels[key], selected) ? selected : ""];
  }));
  const subject = subjectOptions.includes(read("subject")) ? read("subject") : "";
  const q = read("q");
  const sort = Object.hasOwn(sorts, read("sort")) ? read("sort") : "importance";
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 15;
  const terms = searchable(q).split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => {
    if (subject && (!entry.subject_area || !entry.subject || subjectValue(entry.subject_area, entry.subject) !== subject)) return false;
    const categories: Partial<Record<keyof typeof labels, string>> = entry;
    for (const [key] of activeFilters) {
      const selected = filters[key];
      if (selected && categories[key] !== selected) return false;
    }
    if (!terms.length) return true;
    const common = [entry.title, entry.importance_reason, entry.subject, entry.subject_area];
    const details = "lean_file" in entry ? [entry.id, entry.conventions] :
      [entry.result, entry.summary, entry.what_this_settles, entry.explainer, entry.claim_note, entry.keywords, entry.doi];
    const index = searchable([...common, ...details].filter(Boolean).join(" "));
    return terms.every(term => index.includes(term));
  });
  matches.sort((a, b) => {
    if (sort === "importance") {
      const tier = (a.importance_tier ?? "Z").localeCompare(b.importance_tier ?? "Z");
      if (tier) return tier;
    }
    return b.date.localeCompare(a.date) ||
      ("version" in a && "version" in b ? b.version.localeCompare(a.version, "en", { numeric: true }) : 0);
  });

  const pageCount = Math.max(1, Math.ceil(matches.length / size));
  const requestedPage = /^\d+$/.test(read("page")) ? Number(read("page")) : 1;
  const page = Math.min(pageCount, Math.max(1, requestedPage));
  const offset = (page - 1) * size;
  const itemName = formalizations ? "formalization" : "result";
  const resultCount = matches.length > 1
    ? `${offset + 1}–${Math.min(offset + size, matches.length)} of ${matches.length} ${itemName}s`
    : matches.length === 1 ? `1 ${itemName}` : `0 ${itemName}s`;
  const hasFilters = [q, subject, ...Object.values(filters)].some(Boolean);
  const kind = formalizations ? "formalizations" : "";
  const state = { kind, q, ...filters, subject, sort, size: String(size) };
  const display = new URLSearchParams({ sort, size: String(size) });
  const resultLink = `/proofs?${display}`;
  display.set("kind", "formalizations");
  const formalizationLink = `/proofs?${display}`;
  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/proofs?${params}`;
  }

  return (
    <main id="main" className="main container proof-index">
      <div><BackLink parent={proofsProjectPath ?? "/"} /></div>
      {proofsProjectPath && <Link className="crumb" href={proofsProjectPath}>About the project</Link>}
      <header className="page-head">
        <h1 className="page-title">{catalogueName}</h1>
        <p className="sub">{formalizations
          ? "AI-assisted formal statements in Lean, with sources and modelling conventions."
          : "AI-assisted proofs, counterexamples, and partial results, with sources, verification files, and timestamps."}</p>
      </header>
      <nav className="proof-kind" aria-label="Kind">
        <Link href={resultLink} aria-current={formalizations ? undefined : "page"}>Results</Link>
        <Link href={formalizationLink} aria-current={formalizations ? "page" : undefined}>Formalizations</Link>
      </nav>
      <ProofSearch key={JSON.stringify(state)}>
        {kind && <input type="hidden" name="kind" value={kind} />}
        <label className="proof-search-field">Search<input name="q" type="search" defaultValue={q} placeholder="Title, author, keyword" /></label>
        <button type="submit">Search</button>
        <div className="proof-filter-grid">
          {activeFilters.filter(([key]) => key !== "proof_status").map(([key, label]) => (
            <label key={key}>{label}<select name={key} defaultValue={filters[key]}>
              <option value="">All</option>
              {Object.entries(labels[key]).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
            </select></label>
          ))}
          <label>Subject<select name="subject" defaultValue={subject}>
            <option value="">All subjects</option>
            {groups.map(([area, fields]) => <optgroup key={area} label={area}>
              {[...fields].sort().map(field => <option key={field} value={subjectValue(area, field)}>{field}</option>)}
            </optgroup>)}
          </select></label>
          {formalizations && <label>Proof status<select name="proof_status" defaultValue={filters.proof_status}>
            <option value="">All</option>
            {Object.entries(labels.proof_status).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
          </select></label>}
          <label>Sort<select name="sort" defaultValue={sort}>
            {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
          <label>{formalizations ? "Formalizations per page" : "Results per page"}<select name="size" defaultValue={size}>
            {sizes.map(value => <option key={value}>{value}</option>)}
          </select></label>
        </div>
      </ProofSearch>
      <div className="proof-count" id="proof-results">
        <strong role="status">{resultCount}</strong>
        {hasFilters && <Link href={formalizations ? formalizationLink : resultLink} scroll={false}>Clear search and filters</Link>}
      </div>
      {matches.length === 0 && <p className="proof-empty">{formalizations && !entries.length
        ? "Formal statements appear here once accepted."
        : `No ${itemName}s match the search and filters.`}</p>}
      <ul className="proof-results">
        {matches.slice(offset, offset + size).map(entry => "lean_file" in entry
          ? <FormalizationCard key={entry.id} entry={entry} />
          : <ResultCard key={proofPath(entry)} entry={entry} />)}
      </ul>
      {pageCount > 1 && <nav aria-label="Pagination" className="proof-pagination">
        {page > 1 ? <Link rel="prev" prefetch={false} href={`${pageLink(page - 1)}#proof-results`}>Previous</Link> : <span aria-disabled="true">Previous</span>}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <Link key={number} prefetch={false} aria-label={`Page ${number}`} href={`${pageLink(number)}#proof-results`}>{number}</Link>)}
        {page < pageCount ? <Link rel="next" prefetch={false} href={`${pageLink(page + 1)}#proof-results`}>Next</Link> : <span aria-disabled="true">Next</span>}
      </nav>}
      {!formalizations && <div className="more-links"><a href="/proofs/feed.xml">Release feed (RSS)</a></div>}
    </main>
  );
}


async function currentResults() {
  const releases = await getReleases();
  const superseded = new Set(releases.filter(row => row.previous_version).map(row => `${row.previous_version}/${row.result}`));
  return releases.filter(row => !superseded.has(`${row.version}/${row.result}`));
}

function ResultCard({ entry }: { entry: ProofRelease }) {
  return (
    <li className="proof-entry">
      <p className="proof-meta">{cardLine(entry) || "Categorization pending"}</p>
      <h2><Link href={proofPath(entry)} prefetch={false}>{entry.title}</Link></h2>
      {entry.importance_reason && <p className="proof-reason">{entry.importance_reason}</p>}
      <p><ProofMarkdown inline>{entry.what_this_settles ?? entry.summary}</ProofMarkdown></p>
      {entry.claim_note && <p className="proof-check">{entry.claim_note}</p>}
      <div className="proof-actions">
        {entry.commitment ? <>
          <Link href={proofPath(entry)} prefetch={false}>View commitment</Link>
          <a href={entry.commitment.url}>Precedence record</a>
        </> : <>
          <Link href={proofPath(entry)} prefetch={false}>Read proof</Link>
          <a href={`${proofRepository}/tree/${entry.version}/results/${entry.result}`}>Verification files</a>
        </>}
        <time dateTime={entry.date}>{entry.date}</time>
      </div>
    </li>
  );
}

function FormalizationCard({ entry }: { entry: Formalization }) {
  const meta = [`Tier ${entry.importance_tier}`, entry.subject,
    categoryLabel("problem_status", entry.problem_status), categoryLabel("proof_status", entry.proof_status)];
  return (
    <li className="proof-entry">
      <p className="proof-meta">{meta.join(" · ")}</p>
      <h2><Link href={`/proofs/formalizations/${encodeURIComponent(entry.id)}`}>{entry.title}</Link></h2>
      <p className="proof-reason">{entry.importance_reason}</p>
      <p><ProofMarkdown inline>{entry.conventions}</ProofMarkdown></p>
      <div className="proof-actions">
        <a href={entry.lean_file}>Lean statement</a>
        <a href={entry.source_url}>Source claim</a>
        {entry.result_url && <a href={entry.result_url}>Read result</a>}
        <time dateTime={entry.date}>{entry.date}</time>
      </div>
    </li>
  );
}
