"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { categoryFilters, formalizationFilters, labels, searchable, type Formalization, type ProofClassification } from "@/lib/proof-catalogue";
import { newestFirst } from "@/lib/research-entry";
import { impactRank, type ImpactTier } from "@/lib/research-impact";
import ResearchBadges from "./ResearchBadges";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";
import { replaceDirectoryQuery, useDirectoryQuery } from "./directory-query";

const sizes = [10, 15, 20];
const sorts = { impact: "Impact (Flagships first)", date: "Newest first" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

const secondaryResultKeys = ["impact_tier", "scope", "result_type", "source", "status_before", "importance_tier"] as const;

export type DirectoryEntry = {
  path: string;
  title: string;
  description: string;
  published_at: string;
  impact: ImpactTier;
  tier?: ProofClassification["importance_tier"];
  originalStatus?: ProofClassification["status_before"];
  coverage?: ProofClassification["scope"];
  source?: ProofClassification["source"];
  result_type?: ProofClassification["result_type"];
  assurance?: ProofClassification["assurance"];
  problem_status?: Formalization["problem_status"];
  proof_status?: Formalization["proof_status"];
  subject?: string;
  subject_area?: string;
  search: string;
};

type Props = {
  results: DirectoryEntry[];
  statements: DirectoryEntry[];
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
  const rawSort = read("sort");
  const sort = rawSort === "date" ? "date" : "impact";
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 20;
  const terms = searchable(q).split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => {
    if (subject && (!entry.subject_area || !entry.subject || subjectValue(entry.subject_area, entry.subject) !== subject)) return false;
    const categories: Record<string, string | undefined> = {
      ...entry, impact_tier: entry.impact, importance_tier: entry.tier, status_before: entry.originalStatus, scope: entry.coverage,
    };
    for (const [key] of activeFilters) {
      const selected = filters[key];
      if (selected && categories[key] !== selected) return false;
    }
    return terms.every(term => entry.search.includes(term));
  });
  matches.sort((a, b) => {
    if (sort === "impact") {
      const imp = impactRank(a.impact) - impactRank(b.impact);
      if (imp) return imp;
      const tier = (a.tier ?? "Z").localeCompare(b.tier ?? "Z");
      if (tier) return tier;
    }
    return newestFirst(a, b) || a.path.localeCompare(b.path);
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
  const hasSecondary = !formalizations && (
    secondaryResultKeys.some(key => Boolean(filters[key])) || size !== 20
  );
  const kind = formalizations ? "formalizations" : "";
  const state = { kind, q, ...filters, subject, sort, size: String(size) };
  const display = new URLSearchParams({ sort, size: String(size) });
  const resultLink = `/research?${display}`;
  display.set("kind", "formalizations");
  const formalizationLink = `/research?${display}`;

  function chipHref(overrides: Record<string, string>) {
    const params = new URLSearchParams();
    if (sort !== "impact") params.set("sort", sort);
    if (size !== 20) params.set("size", String(size));
    for (const [key, val] of Object.entries(overrides)) {
      if (val) params.set(key, val);
    }
    const qs = params.toString();
    return qs ? `/research?${qs}` : "/research";
  }

  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/research?${params}`;
  }

  const flagshipCount = results.filter(r => r.impact === "flagship").length;
  const fullCount = results.filter(r => r.coverage === "full").length;
  const leanCount = results.filter(r => r.assurance === "lean_full").length;

  const isAllChip = !formalizations && !filters.impact_tier && !filters.scope && !filters.assurance;
  const isFlagshipChip = !formalizations && filters.impact_tier === "flagship" && !filters.scope && !filters.assurance;
  const isFullChip = !formalizations && filters.scope === "full" && !filters.impact_tier && !filters.assurance;
  const isLeanChip = !formalizations && filters.assurance === "lean_full" && !filters.impact_tier && !filters.scope;

  const secondaryFilterMeta = secondaryResultKeys
    .map(key => activeFilters.find(([k]) => k === key))
    .filter((item): item is (typeof activeFilters)[number] => Boolean(item));

  return (
    <>
      <nav className="proof-kind" aria-label="Kind">
        <DirectoryLink href={resultLink} aria-current={formalizations ? undefined : "page"}>Results</DirectoryLink>
        <DirectoryLink href={formalizationLink} aria-current={formalizations ? "page" : undefined}>Formalizations</DirectoryLink>
      </nav>
      {!formalizations && (
        <nav className="proof-chips" aria-label="Quick views">
          <DirectoryLink href={chipHref({})} aria-current={isAllChip ? "true" : undefined}>
            All results ({results.length})
          </DirectoryLink>
          <DirectoryLink href={chipHref({ impact_tier: "flagship" })} aria-current={isFlagshipChip ? "true" : undefined}>
            Flagships ({flagshipCount})
          </DirectoryLink>
          <DirectoryLink href={chipHref({ scope: "full" })} aria-current={isFullChip ? "true" : undefined}>
            Full resolutions ({fullCount})
          </DirectoryLink>
          <DirectoryLink href={chipHref({ assurance: "lean_full" })} aria-current={isLeanChip ? "true" : undefined}>
            Lean-verified ({leanCount})
          </DirectoryLink>
        </nav>
      )}
      <ProofSearch key={JSON.stringify(state)}>
        {kind && <input type="hidden" name="kind" value={kind} />}
        <label className="proof-search-field">Search<input name="q" type="search" defaultValue={q} placeholder="Title, author, keyword" /></label>
        <button type="submit">Search</button>
        <div className="proof-filter-grid">
          <label>Subject<select name="subject" defaultValue={subject}>
            <option value="">All subjects</option>
            {groups.map(([area, fields]) => <optgroup key={area} label={area}>
              {[...fields].sort().map(field => <option key={field} value={subjectValue(area, field)}>{field}</option>)}
            </optgroup>)}
          </select></label>
          {!formalizations && <label>Verification<select name="assurance" defaultValue={filters.assurance}>
            <option value="">All</option>
            {Object.entries(labels.assurance).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
          </select></label>}
          {formalizations && activeFilters.map(([key, label]) => (
            <label key={key}>{label}<select name={key} defaultValue={filters[key]}>
              <option value="">All</option>
              {Object.entries(labels[key]).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
            </select></label>
          ))}
          <label>Sort<select name="sort" defaultValue={sort} disabled={!query}>
            {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select></label>
          {formalizations && <label>Formalizations per page<select name="size" defaultValue={size}>
            {sizes.map(value => <option key={value}>{value}</option>)}
          </select></label>}
        </div>
        {!formalizations && (
          <details className="proof-more-filters" open={hasSecondary}>
            <summary>More filters{hasSecondary ? " (active)" : ""}</summary>
            <div className="proof-filter-grid">
              {secondaryFilterMeta.map(([key, label]) => (
                <label key={key}>{label}<select name={key} defaultValue={filters[key]}>
                  <option value="">All</option>
                  {Object.entries(labels[key]).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
                </select></label>
              ))}
              <label>Results per page<select name="size" defaultValue={size}>
                {sizes.map(value => <option key={value}>{value}</option>)}
              </select></label>
            </div>
          </details>
        )}
      </ProofSearch>
      <div className="proof-count" id="proof-results">
        <strong role="status">{resultCount}</strong>
        {hasFilters && <DirectoryLink href={formalizations ? formalizationLink : "/research"}>Clear search and filters</DirectoryLink>}
      </div>
      {matches.length === 0 && <p className="proof-empty">{formalizations && !entries.length
        ? "Formal statements appear here once accepted."
        : `No ${itemName}s match the search and filters.`}</p>}
      <ul className="proof-results">
        {matches.slice(offset, offset + size).map(entry =>
          <DirectoryCard key={entry.path} entry={entry} formalization={formalizations} />)}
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


function DirectoryCard({ entry, formalization }: { entry: DirectoryEntry; formalization: boolean }) {
  const title = formalization ? entry.title : <ProofMarkdown inline preserveWording>{entry.title}</ProofMarkdown>;
  return <li className="proof-entry">
    <h2><Link href={entry.path} prefetch={false}>{title}</Link></h2>
    <p>{entry.description}</p>
    <ResearchBadges entry={{
      impact_tier: entry.impact, importance_tier: entry.tier, scope: entry.coverage, assurance: entry.assurance, published_at: entry.published_at,
    }} verification={formalization ? "Lean statement" : undefined} />
  </li>;
}
