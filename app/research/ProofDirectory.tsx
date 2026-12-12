"use client";

import Link from "next/link";
import { useEffect, useState, type ComponentProps } from "react";
import { categoryFilters, formalizationFilters, labels, searchable } from "@/lib/proof-catalogue";
import {
  buildSubjectGroups,
  compareDirectoryEntries,
  domainOrderList,
  impactOrderList,
  outcomeOrderList,
  subjectValue,
  verificationOrderList,
  type DirectoryEntry,
  type InitialCounts,
  type SubjectGroup,
} from "@/lib/research-directory";
import {
  domainLabels,
  impactLabels,
  outcomeLabels,
  verificationLabels,
  type ImpactLevel,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationLevel,
} from "@/lib/research-impact";
import ResearchBadges from "./ResearchBadges";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";
import { replaceDirectoryQuery, useDirectoryQuery } from "./directory-query";

export type { DirectoryEntry } from "@/lib/research-directory";

const sizes = [10, 15, 20];
const sorts = { impact: "By impact", date: "Newest" };

let catalogCache: DirectoryEntry[] | null = null;
let catalogPromise: Promise<DirectoryEntry[]> | null = null;
let statementsCache: DirectoryEntry[] | null = null;
let statementsPromise: Promise<DirectoryEntry[]> | null = null;
let searchCache: Record<string, string> | null = null;
let searchPromise: Promise<Record<string, string>> | null = null;

function fetchCatalog(): Promise<DirectoryEntry[]> {
  if (catalogCache) return Promise.resolve(catalogCache);
  if (!catalogPromise) {
    catalogPromise = fetch("/research-catalog.json")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DirectoryEntry[]>;
      })
      .then(data => {
        catalogCache = data;
        return data;
      })
      .catch(err => {
        catalogPromise = null;
        throw err;
      });
  }
  return catalogPromise;
}

function fetchStatements(): Promise<DirectoryEntry[]> {
  if (statementsCache) return Promise.resolve(statementsCache);
  if (!statementsPromise) {
    statementsPromise = fetch("/research-statements.json")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DirectoryEntry[]>;
      })
      .then(data => {
        statementsCache = data;
        return data;
      })
      .catch(err => {
        statementsPromise = null;
        throw err;
      });
  }
  return statementsPromise;
}

function fetchSearchIndex(): Promise<Record<string, string>> {
  if (searchCache) return Promise.resolve(searchCache);
  if (!searchPromise) {
    searchPromise = fetch("/research-search.json")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Record<string, string>>;
      })
      .then(data => {
        searchCache = data;
        return data;
      })
      .catch(err => {
        searchPromise = null;
        throw err;
      });
  }
  return searchPromise;
}

type Props = {
  initialResults: DirectoryEntry[];
  totalResults: number;
  statementCount: number;
  initialCounts: InitialCounts;
  initialSubjectGroups: SubjectGroup[];
};

export default function ProofDirectory(props: Props) {
  const query = useDirectoryQuery();
  return <ProofDirectoryView {...props} query={query} />;
}

function ProofDirectoryView({
  initialResults,
  totalResults,
  statementCount,
  initialCounts,
  initialSubjectGroups,
  query,
}: Props & {
  query?: Pick<URLSearchParams, "getAll">;
}) {
  const [catalog, setCatalog] = useState<DirectoryEntry[] | null>(() => catalogCache);
  const [statements, setStatements] = useState<DirectoryEntry[] | null>(() => statementsCache);
  const [searchIndex, setSearchIndex] = useState<Record<string, string> | null>(() => searchCache);
  const [loadError, setLoadError] = useState(false);

  const read = (key: string) => {
    const values = query?.getAll(key);
    return values?.length === 1 ? values[0].trim() : "";
  };
  const formalizations = read("kind") === "formalizations";
  const highlightOnly = !formalizations && read("highlight") === "1";
  const activeFilters = formalizations ? formalizationFilters : categoryFilters;
  const filters = Object.fromEntries(activeFilters.map(([key]) => {
    const selected = read(key);
    return [key, Object.hasOwn(labels[key], selected) ? selected : ""];
  }));

  const rawSubject = read("subject");
  const q = read("q");
  const rawSort = read("sort");
  const sort = rawSort === "date" ? "date" : "impact";
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 20;
  const requestedPage = /^\d+$/.test(read("page")) ? Number(read("page")) : 1;
  const terms = searchable(q).split(/\s+/).filter(Boolean);

  const hasFilterParam = Boolean(q || rawSubject || highlightOnly || Object.values(filters).some(Boolean));
  const needsCatalog = !formalizations && (hasFilterParam || sort !== "impact" || requestedPage > 1);
  const needsStatements = formalizations;
  const needsSearch = terms.length > 0;

  useEffect(() => {
    let cancelled = false;
    if (needsCatalog && !catalog) {
      fetchCatalog()
        .then(data => {
          if (!cancelled) {
            setCatalog(data);
            setLoadError(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoadError(true);
        });
    }
    if (needsStatements && !statements) {
      fetchStatements()
        .then(data => {
          if (!cancelled) {
            setStatements(data);
            setLoadError(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoadError(true);
        });
    }
    if (needsSearch && !searchIndex) {
      fetchSearchIndex()
        .then(data => {
          if (!cancelled) {
            setSearchIndex(data);
            setLoadError(false);
          }
        })
        .catch(() => {
          if (!cancelled) setLoadError(true);
        });
    }
    return () => {
      cancelled = true;
    };
  }, [needsCatalog, catalog, needsStatements, statements, needsSearch, searchIndex]);

  function warmSearch() {
    void fetchSearchIndex().catch(() => {});
    if (formalizations) {
      void fetchStatements().catch(() => {});
    } else {
      void fetchCatalog().catch(() => {});
    }
  }

  let groups: SubjectGroup[];
  if (formalizations) {
    groups = statements ? buildSubjectGroups(statements) : [];
  } else if (catalog) {
    const domainEntries = filters.domain
      ? catalog.filter(entry => entry.domain === filters.domain)
      : catalog;
    groups = buildSubjectGroups(domainEntries);
  } else {
    groups = initialSubjectGroups;
  }

  const subjectOptions = groups.flatMap(([area, fields]) => fields.map(field => subjectValue(area, field)));
  const subject = subjectOptions.includes(rawSubject) ? rawSubject : "";

  const isLoading = !loadError && (
    (needsCatalog && catalog === null)
    || (needsStatements && statements === null)
    || (needsSearch && searchIndex === null)
  );

  const itemName = formalizations ? "formalization" : "result";
  let totalMatchCount: number;
  let visibleEntries: DirectoryEntry[];

  if (isLoading) {
    totalMatchCount = formalizations ? statementCount : totalResults;
    visibleEntries = [];
  } else if (!formalizations && catalog === null) {
    totalMatchCount = totalResults;
    visibleEntries = initialResults.slice(0, size);
  } else {
    const entries = formalizations ? (statements ?? []) : (catalog ?? []);
    const matches = entries.filter(entry => {
      if (highlightOnly && !entry.selectedHighlight) return false;
      if (subject && (!entry.subject_area || !entry.subject || subjectValue(entry.subject_area, entry.subject) !== subject)) return false;
      const categories: Record<string, string | undefined> = {
        domain: entry.domain,
        impact: entry.impact,
        outcome: entry.outcome,
        verification: entry.verification,
        source: entry.source,
        problem_status: entry.problem_status,
        proof_status: entry.proof_status,
      };
      for (const [key] of activeFilters) {
        const selected = filters[key];
        if (selected && categories[key] !== selected) return false;
      }
      if (terms.length > 0) {
        const haystack = searchIndex?.[entry.path] ?? "";
        if (!terms.every(term => haystack.includes(term))) return false;
      }
      return true;
    });
    matches.sort((a, b) => compareDirectoryEntries(a, b, sort));
    totalMatchCount = matches.length;
    const computedPageCount = Math.max(1, Math.ceil(totalMatchCount / size));
    const computedPage = Math.min(computedPageCount, Math.max(1, requestedPage));
    const computedOffset = (computedPage - 1) * size;
    visibleEntries = matches.slice(computedOffset, computedOffset + size);
  }

  const pageCount = Math.max(1, Math.ceil(totalMatchCount / size));
  const page = Math.min(pageCount, Math.max(1, requestedPage));
  const offset = (page - 1) * size;
  const resultCount = isLoading
    ? `Loading ${itemName}s...`
    : totalMatchCount > 1
      ? `${offset + 1}-${Math.min(offset + size, totalMatchCount)} of ${totalMatchCount} ${itemName}s`
      : totalMatchCount === 1 ? `1 ${itemName}` : `0 ${itemName}s`;
  const hasFilters = [q, subject, highlightOnly ? "1" : "", ...Object.values(filters)].some(Boolean);
  const kind = formalizations ? "formalizations" : "";
  const state = { kind, highlight: highlightOnly ? "1" : "", q, ...filters, subject, sort, size: String(size) };
  const display = new URLSearchParams({ sort, size: String(size) });
  display.set("kind", "formalizations");
  const formalizationLink = `/research?${display}`;

  function buildHref(overrides: Partial<Record<"domain" | "highlight" | "impact" | "outcome" | "verification" | "subject", string>>) {
    const next: Record<string, string> = {
      domain: filters.domain,
      highlight: highlightOnly ? "1" : "",
      impact: filters.impact,
      outcome: filters.outcome,
      verification: filters.verification,
      source: filters.source,
      subject,
      q,
      ...overrides,
    };
    const params = new URLSearchParams();
    if (sort !== "impact") params.set("sort", sort);
    if (size !== 20) params.set("size", String(size));
    for (const [k, v] of Object.entries(next)) {
      if (v) params.set(k, v);
    }
    const qs = params.toString();
    return qs ? `/research?${qs}` : "/research";
  }

  function domainHref(value: ResearchDomain | "") {
    return buildHref({ domain: value, subject: "" });
  }

  function toggleHighlightHref() {
    return buildHref({ highlight: highlightOnly ? "" : "1" });
  }

  function toggleHref(axis: "impact" | "outcome" | "verification", value: string) {
    return buildHref({ [axis]: filters[axis] === value ? "" : value });
  }

  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/research?${params}`;
  }

  let domainTotal: number;
  let highlightCount: number;
  let domainCounts: Record<ResearchDomain, number>;
  let impactCounts: Record<ImpactLevel, number>;
  let outcomeCounts: Record<OutcomeKind, number>;
  let verificationCounts: Record<VerificationLevel, number>;

  if (!formalizations && catalog !== null) {
    const matchesWithout = (omit: "domain" | "highlight" | "impact" | "outcome" | "verification") =>
      catalog.filter(entry => {
        if (omit !== "domain" && filters.domain && entry.domain !== filters.domain) return false;
        if (omit !== "highlight" && highlightOnly && !entry.selectedHighlight) return false;
        if (omit !== "impact" && filters.impact && entry.impact !== filters.impact) return false;
        if (omit !== "outcome" && filters.outcome && entry.outcome !== filters.outcome) return false;
        if (omit !== "verification" && filters.verification && entry.verification !== filters.verification) return false;
        return true;
      });
    const domainSlice = matchesWithout("domain");
    const highlightSlice = matchesWithout("highlight");
    const impactSlice = matchesWithout("impact");
    const outcomeSlice = matchesWithout("outcome");
    const verificationSlice = matchesWithout("verification");
    domainTotal = domainSlice.length;
    highlightCount = highlightSlice.filter(r => r.selectedHighlight).length;
    domainCounts = Object.fromEntries(domainOrderList.map(k => [k, domainSlice.filter(r => r.domain === k).length])) as Record<ResearchDomain, number>;
    impactCounts = Object.fromEntries(impactOrderList.map(k => [k, impactSlice.filter(r => r.impact === k).length])) as Record<ImpactLevel, number>;
    outcomeCounts = Object.fromEntries(outcomeOrderList.map(k => [k, outcomeSlice.filter(r => r.outcome === k).length])) as Record<OutcomeKind, number>;
    verificationCounts = Object.fromEntries(verificationOrderList.map(k => [k, verificationSlice.filter(r => r.verification === k).length])) as Record<VerificationLevel, number>;
  } else {
    domainTotal = totalResults;
    highlightCount = initialCounts.highlights;
    domainCounts = initialCounts.domain;
    impactCounts = initialCounts.impact;
    outcomeCounts = initialCounts.outcome;
    verificationCounts = initialCounts.verification;
  }

  return (
    <>
      <section className="proof-controls" aria-label="Filter and search research">
        {formalizations ? (
          <div className="proof-mode-bar">
            <span><strong>Standalone Lean statements</strong> ({statements ? statements.length : statementCount})</span>
            <DirectoryLink href="/research">Back to all research</DirectoryLink>
          </div>
        ) : (
          <div className="proof-filter-bars" role="region" aria-label="Research filters">
            <div className="proof-filter-row">
              <span className="proof-filter-label">Domain</span>
              <nav className="proof-chips" aria-label="Filter by domain">
                <DirectoryLink href={domainHref("")} aria-current={!filters.domain ? "true" : undefined}>
                  All <span className="proof-chip-count">{domainTotal}</span>
                </DirectoryLink>
                {domainOrderList.map(dom => (
                  <DirectoryLink
                    key={dom}
                    href={domainHref(dom)}
                    aria-current={filters.domain === dom ? "true" : undefined}
                    data-empty={domainCounts[dom] === 0 && filters.domain !== dom ? "true" : undefined}
                  >
                    {domainLabels[dom]} <span className="proof-chip-count">{domainCounts[dom]}</span>
                  </DirectoryLink>
                ))}
              </nav>
            </div>
            <div className="proof-filter-row">
              <span className="proof-filter-label">Impact</span>
              <nav className="proof-chips" aria-label="Filter by impact and highlights">
                <DirectoryLink
                  href={toggleHighlightHref()}
                  aria-current={highlightOnly ? "true" : undefined}
                  data-empty={highlightCount === 0 && !highlightOnly ? "true" : undefined}
                  className="proof-chip-highlight"
                >
                  Selected Highlights <span className="proof-chip-count">{highlightCount}</span>
                </DirectoryLink>
                <span className="proof-chips-divider" aria-hidden="true" />
                {impactOrderList.map(level => (
                  <DirectoryLink
                    key={level}
                    href={toggleHref("impact", level)}
                    aria-current={filters.impact === level ? "true" : undefined}
                    data-empty={impactCounts[level] === 0 && filters.impact !== level ? "true" : undefined}
                  >
                    {impactLabels[level]} <span className="proof-chip-count">{impactCounts[level]}</span>
                  </DirectoryLink>
                ))}
              </nav>
            </div>
            <div className="proof-filter-row">
              <span className="proof-filter-label">Outcome</span>
              <nav className="proof-chips" aria-label="Filter by outcome">
                {outcomeOrderList.map(kindKey => (
                  <DirectoryLink
                    key={kindKey}
                    href={toggleHref("outcome", kindKey)}
                    aria-current={filters.outcome === kindKey ? "true" : undefined}
                    data-empty={outcomeCounts[kindKey] === 0 && filters.outcome !== kindKey ? "true" : undefined}
                  >
                    {outcomeLabels[kindKey]} <span className="proof-chip-count">{outcomeCounts[kindKey]}</span>
                  </DirectoryLink>
                ))}
              </nav>
            </div>
            <div className="proof-filter-row">
              <span className="proof-filter-label">Verification</span>
              <nav className="proof-chips" aria-label="Filter by verification">
                {verificationOrderList.map(vKey => (
                  <DirectoryLink
                    key={vKey}
                    href={toggleHref("verification", vKey)}
                    aria-current={filters.verification === vKey ? "true" : undefined}
                    data-empty={verificationCounts[vKey] === 0 && filters.verification !== vKey ? "true" : undefined}
                  >
                    {verificationLabels[vKey]} <span className="proof-chip-count">{verificationCounts[vKey]}</span>
                  </DirectoryLink>
                ))}
              </nav>
            </div>
          </div>
        )}
        <ProofSearch key={JSON.stringify(state)}>
          {kind && <input type="hidden" name="kind" value={kind} />}
          {!formalizations && highlightOnly && <input type="hidden" name="highlight" value="1" />}
          {!formalizations && filters.domain && <input type="hidden" name="domain" value={filters.domain} />}
          {!formalizations && filters.impact && <input type="hidden" name="impact" value={filters.impact} />}
          {!formalizations && filters.outcome && <input type="hidden" name="outcome" value={filters.outcome} />}
          {!formalizations && filters.verification && <input type="hidden" name="verification" value={filters.verification} />}
          <label className="proof-search-field">Search<input name="q" type="search" defaultValue={q} placeholder="Title, author, keyword" onFocus={warmSearch} onChange={warmSearch} /></label>
          <button type="submit">Search</button>
          <div className={formalizations ? "proof-filter-grid" : "proof-filter-grid proof-filter-grid-main"}>
            <label>Subject<select name="subject" defaultValue={subject}>
              <option value="">All subjects</option>
              {groups.map(([area, fields]) => <optgroup key={area} label={area}>
                {fields.map(field => <option key={field} value={subjectValue(area, field)}>{field}</option>)}
              </optgroup>)}
            </select></label>
            {formalizations && activeFilters.map(([key, label]) => (
              <label key={key}>{label}<select name={key} defaultValue={filters[key]}>
                <option value="">All</option>
                {Object.entries(labels[key]).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
              </select></label>
            ))}
            <label>Sort<select name="sort" defaultValue={sort} disabled={!query}>
              {Object.entries(sorts).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select></label>
            {!formalizations && (
              <label>Source<select name="source" defaultValue={filters.source}>
                <option value="">All sources</option>
                {Object.entries(labels.source).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
              </select></label>
            )}
            <label>{formalizations ? "Formalizations per page" : "Per page"}<select name="size" defaultValue={size}>
              {sizes.map(value => <option key={value}>{value}</option>)}
            </select></label>
          </div>
        </ProofSearch>
      </section>
      <div className="proof-count" id="proof-results">
        <strong role="status">{resultCount}</strong>
        {hasFilters && <DirectoryLink href={formalizations ? formalizationLink : "/research"}>Reset filters</DirectoryLink>}
      </div>
      {loadError && (
        <p className="proof-empty">Could not load research directory data. Please refresh and try again.</p>
      )}
      {!isLoading && !loadError && totalMatchCount === 0 && <p className="proof-empty">{formalizations && !(statements?.length)
        ? "Formal statements appear here once accepted."
        : `No ${itemName}s match the search and filters.`}</p>}
      <ul className="proof-results">
        {visibleEntries.map(entry =>
          <DirectoryCard key={entry.path} entry={entry} formalization={formalizations} />)}
      </ul>
      {pageCount > 1 && <nav aria-label="Pagination" className="proof-pagination">
        {page > 1 ? <DirectoryLink rel="prev" href={pageLink(page - 1)}>Previous</DirectoryLink> : <span aria-disabled="true">Previous</span>}
        {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <DirectoryLink key={number} aria-label={`Page ${number}`} href={pageLink(number)}>{number}</DirectoryLink>)}
        {page < pageCount ? <DirectoryLink rel="next" href={pageLink(page + 1)}>Next</DirectoryLink> : <span aria-disabled="true">Next</span>}
      </nav>}
      <nav className="more-links" aria-label="Research resources">
        <a href="https://zenodo.org/communities/tomas-correia-research" target="_blank" rel="noopener noreferrer">Selected papers on Zenodo</a>
        <a href="/research/feed.xml">RSS</a>
        <a href="/llms.txt">LLMs.txt</a>
        <Link href="/research/corrections" prefetch={false}>Corrections</Link>
        <Link href="/research/categories" prefetch={false}>How we categorize</Link>
        {!formalizations && statementCount > 0 && (
          <DirectoryLink href="/research?kind=formalizations" onClick={() => window.scrollTo({ top: 0 })}>
            Lean statements ({statementCount})
          </DirectoryLink>
        )}
      </nav>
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
    <ResearchBadges
      entry={{
        domain: entry.domain,
        impact: entry.impact,
        selectedHighlight: entry.selectedHighlight,
        subject_area: entry.subject_area,
        subject: entry.subject,
        published_at: entry.published_at,
      }}
      domain={entry.domain}
      impact={entry.impact}
      selectedHighlight={formalization ? false : entry.selectedHighlight}
      outcome={formalization ? undefined : entry.outcome}
      verificationLevel={formalization ? undefined : entry.verification}
      verification={formalization ? "Lean statement" : undefined}
      doi={formalization ? undefined : entry.doi}
    />
  </li>;
}
