"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, type ComponentProps } from "react";
import { BackLink, proofsQueryKey } from "@/components/BackLink";
import { cardLine, catalogueName, categoryFilters, categoryLabel, formalizationFilters, formalizationPath, labels, normalizePrecedence, proofPath, proofRepository, searchable, type Formalization } from "@/lib/proof-catalogue";
import type { ProofRelease } from "@/lib/proofs";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";

const sizes = [10, 15, 20];
const sorts = { importance: "Importance", date: "Newest first" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

type Props = {
  results: ProofRelease[];
  statements: Formalization[];
  proofsProjectPath: string | null;
};

export default function ProofDirectory(props: Props) {
  const query = useSearchParams();
  const queryString = query.toString();
  useEffect(() => {
    try {
      sessionStorage.setItem(proofsQueryKey, queryString ? `?${queryString}` : "");
    } catch {
      // Filtering and browsing still work without session storage.
    }
  }, [queryString]);

  return <ProofDirectoryView {...props} query={query} />;
}

export function ProofDirectoryView({ results, statements, proofsProjectPath, query }: Props & {
  query?: Pick<URLSearchParams, "getAll">;
}) {
  const read = (key: string) => {
    const values = query?.getAll(key);
    return values?.length === 1 ? values[0].trim() : "";
  };
  const formalizations = read("kind") === "formalizations";
  const entries = formalizations ? statements : results;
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
        <DirectoryLink href={resultLink} aria-current={formalizations ? undefined : "page"}>Results</DirectoryLink>
        <DirectoryLink href={formalizationLink} aria-current={formalizations ? "page" : undefined}>Formalizations</DirectoryLink>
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
        {hasFilters && <DirectoryLink href={formalizations ? formalizationLink : resultLink}>Clear search and filters</DirectoryLink>}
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
        {page > 1 ? <DirectoryLink rel="prev" href={`${pageLink(page - 1)}#proof-results`}>Previous</DirectoryLink> : <span aria-disabled="true">Previous</span>}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <DirectoryLink key={number} aria-label={`Page ${number}`} href={`${pageLink(number)}#proof-results`}>{number}</DirectoryLink>)}
        {page < pageCount ? <DirectoryLink rel="next" href={`${pageLink(page + 1)}#proof-results`}>Next</DirectoryLink> : <span aria-disabled="true">Next</span>}
      </nav>}
      {!formalizations && <div className="more-links"><a href="/proofs/feed.xml">Release feed (RSS)</a></div>}
    </main>
  );
}


function DirectoryLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link {...props} href={href} prefetch={false} onNavigate={event => {
    event.preventDefault();
    window.history.pushState(null, "", href);
    if (href.endsWith("#proof-results")) document.getElementById("proof-results")?.scrollIntoView();
  }} />;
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
      <h2><Link href={formalizationPath(entry.id)}>{entry.title}</Link></h2>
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
