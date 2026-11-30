import type { Metadata } from "next";
import Link from "next/link";
import { cardLine, catalogueName, categoryFilters, labels, searchable } from "@/lib/proof-catalogue";
import { getReleases, proofPath, proofRepository } from "@/lib/proofs";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";

export const metadata: Metadata = {
  title: catalogueName,
  description: "Browse AI-assisted proofs, counterexamples and progress on open problems by importance, subject and assurance.",
  alternates: { types: { "application/rss+xml": "/proofs/feed.xml" } },
};

type Query = Record<string, string | string[] | undefined>;
const sizes = [10, 15, 20];
const sorts = { importance: "Importance", date: "Newest first", difficulty: "Highest difficulty" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

export default async function ProofDirectory({ searchParams }: { searchParams: Promise<Query> }) {
  const [releases, query] = await Promise.all([getReleases(), searchParams]);
  const superseded = new Set(releases.filter(row => row.previous_version).map(row => `${row.previous_version}/${row.result}`));
  const entries = releases.filter(row => !superseded.has(`${row.version}/${row.result}`));
  const read = (key: string) => typeof query[key] === "string" ? query[key].trim() : "";

  const subjects = new Map<string, Set<string>>();
  for (const { subject_area, subject } of entries) {
    if (!subject_area || !subject) continue;
    if (!subjects.has(subject_area)) subjects.set(subject_area, new Set());
    subjects.get(subject_area)?.add(subject);
  }
  const groups = [...subjects].sort(([a], [b]) => a.localeCompare(b));
  const subjectOptions = groups.flatMap(([area, fields]) => [...fields].map(field => subjectValue(area, field)));
  const difficulties = [...new Set(entries.flatMap(entry => entry.difficulty ? [entry.difficulty] : []))].sort((a, b) => a - b);
  const filters = Object.fromEntries(categoryFilters.map(([key]) => {
    const selected = read(key);
    return [key, Object.hasOwn(labels[key], selected) ? selected : ""];
  }));
  const subject = subjectOptions.includes(read("subject")) ? read("subject") : "";
  const difficulty = difficulties.map(String).includes(read("difficulty")) ? read("difficulty") : "";
  const q = read("q");
  const sort = Object.hasOwn(sorts, read("sort")) ? read("sort") : "importance";
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 15;
  const terms = searchable(q).split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => {
    if (subject && (!entry.subject_area || !entry.subject || subjectValue(entry.subject_area, entry.subject) !== subject)) return false;
    if (difficulty && String(entry.difficulty) !== difficulty) return false;
    for (const [key] of categoryFilters) {
      const selected = filters[key];
      if (!selected) continue;
      if (key === "recognition" ? !entry.recognition?.some(value => value === selected) : entry[key] !== selected) return false;
    }
    if (!terms.length) return true;
    const index = searchable([
      entry.title, entry.result, entry.summary, entry.what_this_settles, entry.explainer,
      entry.importance_reason, entry.claim_note, entry.keywords, entry.subject, entry.subject_area, entry.doi,
    ].filter(Boolean).join(" "));
    return terms.every(term => index.includes(term));
  });
  matches.sort((a, b) => {
    if (sort === "importance") {
      const tier = (a.importance_tier ?? "Z").localeCompare(b.importance_tier ?? "Z");
      if (tier) return tier;
    }
    if (sort === "difficulty" && a.difficulty !== b.difficulty) return (b.difficulty ?? 0) - (a.difficulty ?? 0);
    return b.date.localeCompare(a.date) || b.version.localeCompare(a.version, "en", { numeric: true });
  });

  const pageCount = Math.max(1, Math.ceil(matches.length / size));
  const requestedPage = /^\d+$/.test(read("page")) ? Number(read("page")) : 1;
  const page = Math.min(pageCount, Math.max(1, requestedPage));
  const offset = (page - 1) * size;
  const resultCount = matches.length > 1
    ? `${offset + 1}–${Math.min(offset + size, matches.length)} of ${matches.length} results`
    : matches.length === 1 ? "1 result" : "0 results";
  const hasFilters = [q, subject, difficulty, ...Object.values(filters)].some(Boolean);
  const state = { q, ...filters, subject, difficulty, sort, size: String(size) };
  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/proofs?${params}`;
  }

  return (
    <main id="main" className="main container proof-index">
      <Link className="crumb" href="/projects/solved-problems">About the project</Link>
      <header className="page-head">
        <h1 className="page-title">{catalogueName}</h1>
        <p className="sub">AI-assisted proofs, counterexamples, and partial results, with sources and verification records.</p>
      </header>
      <ProofSearch key={JSON.stringify(state)}>
        <label className="proof-search-field">Search<input name="q" type="search" defaultValue={q} placeholder="Title, author, keyword" /></label>
        <button type="submit">Search</button>
        <div className="proof-filter-grid">
          {categoryFilters.map(([key, label]) => (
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
          <label>Difficulty<select name="difficulty" defaultValue={difficulty}>
            <option value="">All difficulties</option>
            {difficulties.map(value => <option key={value}>{value}</option>)}
          </select></label>
          <label>Sort<select name="sort" defaultValue={sort}>
            {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
          <label>Results per page<select name="size" defaultValue={size}>
            {sizes.map(value => <option key={value}>{value}</option>)}
          </select></label>
        </div>
      </ProofSearch>
      <div className="proof-count" id="proof-results">
        <strong role="status">{resultCount}</strong>
        {hasFilters && <Link href={`/proofs?sort=${sort}&size=${size}`} scroll={false}>Clear search and filters</Link>}
      </div>
      {matches.length === 0 && <p className="proof-empty">No results match the search and filters.</p>}
      <ul className="proof-results">
        {matches.slice(offset, offset + size).map(entry => <li className="proof-entry" key={proofPath(entry)}>
          <p className="proof-meta">{cardLine(entry) || "Categorization pending"}</p>
          <h2><Link href={proofPath(entry)} prefetch={false}>{entry.title}</Link></h2>
          {entry.importance_reason && <p className="proof-reason">{entry.importance_reason}</p>}
          <p><ProofMarkdown inline>{entry.what_this_settles ?? entry.summary}</ProofMarkdown></p>
          {entry.claim_note && <p className="proof-check">{entry.claim_note}</p>}
          <div className="proof-actions">
            <Link href={proofPath(entry)} prefetch={false}>Read proof</Link>
            <a href={`${proofRepository}/tree/${entry.version}/results/${entry.result}`}>Verification files</a>
            <time dateTime={entry.date}>{entry.date}</time>
          </div>
        </li>)}
      </ul>
      {pageCount > 1 && <nav aria-label="Pagination" className="proof-pagination">
        {page > 1 ? <Link rel="prev" prefetch={false} href={`${pageLink(page - 1)}#proof-results`}>Previous</Link> : <span aria-disabled="true">Previous</span>}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <Link key={number} prefetch={false} aria-label={`Page ${number}`} href={`${pageLink(number)}#proof-results`}>{number}</Link>)}
        {page < pageCount ? <Link rel="next" prefetch={false} href={`${pageLink(page + 1)}#proof-results`}>Next</Link> : <span aria-disabled="true">Next</span>}
      </nav>}
      <div className="more-links"><a href="/proofs/feed.xml">Release feed (RSS)</a></div>
    </main>
  );
}
