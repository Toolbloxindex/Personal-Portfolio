"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { categoryFilters, formalizationFilters, formalizationPath, labels, proofPath, searchable, type Formalization } from "@/lib/proof-catalogue";
import { researchPaperPath, type ResearchPaper } from "@/lib/research-papers";
import type { ProofRelease } from "@/lib/proofs";
import { entryDescription, newestFirst } from "@/lib/research-entry";
import ResearchBadges from "./ResearchBadges";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";
import { replaceDirectoryQuery, useDirectoryQuery } from "./directory-query";

const sizes = [10, 15, 20];
const sorts = { importance: "Importance", date: "Newest first" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

type DirectoryResult = ProofRelease | ResearchPaper;

type Props = {
  results: DirectoryResult[];
  statements: Formalization[];
};

export default function ProofDirectory(props: Props) {
  const query = useDirectoryQuery();
  return <ProofDirectoryView {...props} query={query} />;
}

function ProofDirectoryView({ results, statements, query }: Props & {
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
    return [key, Object.hasOwn(labels[key], selected) ? selected : ""];
  }));
  const subject = subjectOptions.includes(read("subject")) ? read("subject") : "";
  const q = read("q");
  const defaultSort = formalizations ? "importance" : "date";
  const sort = Object.hasOwn(sorts, read("sort")) ? read("sort") : defaultSort;
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 20;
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
      "slug" in entry ? [entry.slug, entry.summary, entry.claim_note, entry.keywords, entry.doi] :
        [entry.result, entry.summary, entry.what_this_settles, entry.explainer, entry.claim_note, entry.keywords, entry.doi];
    const index = searchable([...common, ...details].filter(Boolean).join(" "));
    return terms.every(term => index.includes(term));
  });
  matches.sort((a, b) => {
    if (sort === "importance") {
      const tier = (a.importance_tier ?? "Z").localeCompare(b.importance_tier ?? "Z");
      if (tier) return tier;
    }
    return newestFirst(a, b) || cardPath(a).localeCompare(cardPath(b));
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
  const resultLink = `/research?${display}`;
  display.set("kind", "formalizations");
  const formalizationLink = `/research?${display}`;
  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/research?${params}`;
  }

  return (
    <>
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
          : <ResultCard key={cardPath(entry)} entry={entry} />)}
      </ul>
      {pageCount > 1 && <nav aria-label="Pagination" className="proof-pagination">
        {page > 1 ? <DirectoryLink rel="prev" href={pageLink(page - 1)}>Previous</DirectoryLink> : <span aria-disabled="true">Previous</span>}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <DirectoryLink key={number} aria-label={`Page ${number}`} href={pageLink(number)}>{number}</DirectoryLink>)}
        {page < pageCount ? <DirectoryLink rel="next" href={pageLink(page + 1)}>Next</DirectoryLink> : <span aria-disabled="true">Next</span>}
      </nav>}
    </>
  );
}

function DirectoryLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link {...props} href={href} prefetch={false} onNavigate={event => {
    event.preventDefault();
    replaceDirectoryQuery(href);
  }} />;
}

function cardPath(entry: DirectoryResult | Formalization) {
  if ("lean_file" in entry) return formalizationPath(entry.id);
  return "slug" in entry ? researchPaperPath(entry) : proofPath(entry);
}

function ResultCard({ entry }: { entry: DirectoryResult }) {
  return <li className="proof-entry">
    <h2><Link href={cardPath(entry)} prefetch={false}><ProofMarkdown inline preserveWording>{entry.title}</ProofMarkdown></Link></h2>
    <p>{entryDescription(entry)}</p>
    <ResearchBadges entry={entry} />
  </li>;
}

function FormalizationCard({ entry }: { entry: Formalization }) {
  return <li className="proof-entry">
    <h2><Link href={formalizationPath(entry.id)} prefetch={false}>{entry.title}</Link></h2>
    <p>{entryDescription({ title: entry.title, summary: entry.publication?.formal_statement || entry.reading })}</p>
    <ResearchBadges entry={entry} verification="Lean statement" />
  </li>;
}
