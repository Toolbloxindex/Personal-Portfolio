"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { categoryFilters, formalizationFilters, labels, searchable, type Formalization, type ProofClassification } from "@/lib/proof-catalogue";
import { newestFirst } from "@/lib/research-entry";
import {
  domainLabels,
  impactLabels,
  impactRank,
  outcomeLabels,
  verificationLabels,
  type ImpactTier,
  type OutcomeKind,
  type ResearchDomain,
  type VerificationTier,
} from "@/lib/research-impact";
import ResearchBadges from "./ResearchBadges";
import ProofMarkdown from "./ProofMarkdown";
import ProofSearch from "./ProofSearch";
import { replaceDirectoryQuery, useDirectoryQuery } from "./directory-query";

const sizes = [10, 15, 20];
const sorts = { impact: "By impact", date: "Newest" };
const subjectValue = (area: string, subject: string) => `${area.slice(0, 2)} ${subject}`;

const domainOrderList: ResearchDomain[] = ["math", "physics", "biology", "cs"];
const impactOrderList: ImpactTier[] = ["major", "flagship", "standard", "note"];
const outcomeOrderList: OutcomeKind[] = ["full_resolution", "disproof", "partial_progress"];
const verificationOrderList: VerificationTier[] = ["lean4", "tri_family", "cross_family"];

export type DirectoryEntry = {
  path: string;
  slug?: string;
  result?: string;
  title: string;
  description: string;
  published_at: string;
  domain: ResearchDomain;
  impact: ImpactTier;
  outcome: OutcomeKind;
  verificationTier: VerificationTier;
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
  const filters = Object.fromEntries(activeFilters.map(([key]) => {
    const selected = read(key);
    return [key, Object.hasOwn(labels[key], selected) ? selected : ""];
  }));

  const domainEntries = !formalizations && filters.domain
    ? entries.filter(entry => entry.domain === filters.domain)
    : entries;

  const subjects = new Map<string, Set<string>>();
  for (const { subject_area, subject } of domainEntries) {
    if (!subject_area || !subject) continue;
    if (!subjects.has(subject_area)) subjects.set(subject_area, new Set());
    subjects.get(subject_area)?.add(subject);
  }
  const groups = [...subjects].sort(([a], [b]) => a.localeCompare(b));
  const subjectOptions = groups.flatMap(([area, fields]) => [...fields].map(field => subjectValue(area, field)));
  const subject = subjectOptions.includes(read("subject")) ? read("subject") : "";
  const q = read("q");
  const rawSort = read("sort");
  const sort = rawSort === "date" ? "date" : "impact";
  const size = sizes.map(String).includes(read("size")) ? Number(read("size")) : 20;
  const terms = searchable(q).split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => {
    if (subject && (!entry.subject_area || !entry.subject || subjectValue(entry.subject_area, entry.subject) !== subject)) return false;
    const categories: Record<string, string | undefined> = {
      ...entry,
      domain: entry.domain,
      impact_tier: entry.impact,
      outcome: entry.outcome,
      verification_tier: entry.verificationTier,
      importance_tier: entry.tier,
      status_before: entry.originalStatus,
      scope: entry.coverage,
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
    ? `${offset + 1}-${Math.min(offset + size, matches.length)} of ${matches.length} ${itemName}s`
    : matches.length === 1 ? `1 ${itemName}` : `0 ${itemName}s`;
  const hasFilters = [q, subject, ...Object.values(filters)].some(Boolean);
  const kind = formalizations ? "formalizations" : "";
  const state = { kind, q, ...filters, subject, sort, size: String(size) };
  const display = new URLSearchParams({ sort, size: String(size) });
  display.set("kind", "formalizations");
  const formalizationLink = `/research?${display}`;

  function buildHref(overrides: Partial<Record<"domain" | "impact_tier" | "outcome" | "verification_tier" | "subject", string>>) {
    const next: Record<string, string> = {
      domain: filters.domain,
      impact_tier: filters.impact_tier,
      outcome: filters.outcome,
      verification_tier: filters.verification_tier,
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

  function toggleHref(axis: "impact_tier" | "outcome" | "verification_tier", value: string) {
    return buildHref({ [axis]: filters[axis] === value ? "" : value });
  }

  function pageLink(number: number) {
    const params = new URLSearchParams(Object.entries(state).filter(([, value]) => value));
    params.set("page", String(number));
    return `/research?${params}`;
  }

  const matchesWithout = (omit: "domain" | "impact_tier" | "outcome" | "verification_tier") =>
    results.filter(entry => {
      if (omit !== "domain" && filters.domain && entry.domain !== filters.domain) return false;
      if (omit !== "impact_tier" && filters.impact_tier && entry.impact !== filters.impact_tier) return false;
      if (omit !== "outcome" && filters.outcome && entry.outcome !== filters.outcome) return false;
      if (omit !== "verification_tier" && filters.verification_tier && entry.verificationTier !== filters.verification_tier) return false;
      return true;
    });
  const domainSlice = matchesWithout("domain");
  const impactSlice = matchesWithout("impact_tier");
  const outcomeSlice = matchesWithout("outcome");
  const verificationSlice = matchesWithout("verification_tier");

  const domainCounts = Object.fromEntries(domainOrderList.map(k => [k, domainSlice.filter(r => r.domain === k).length])) as Record<ResearchDomain, number>;
  const impactCounts = Object.fromEntries(impactOrderList.map(k => [k, impactSlice.filter(r => r.impact === k).length])) as Record<ImpactTier, number>;
  const outcomeCounts = Object.fromEntries(outcomeOrderList.map(k => [k, outcomeSlice.filter(r => r.outcome === k).length])) as Record<OutcomeKind, number>;
  const verificationCounts = Object.fromEntries(verificationOrderList.map(k => [k, verificationSlice.filter(r => r.verificationTier === k).length])) as Record<VerificationTier, number>;

  return (
    <>
      <section className="proof-controls" aria-label="Filter and search research">
        {formalizations ? (
          <div className="proof-mode-bar">
            <span><strong>Standalone Lean statements</strong> ({statements.length})</span>
            <DirectoryLink href="/research">Back to all research</DirectoryLink>
          </div>
        ) : (
          <div className="proof-filter-bars" role="region" aria-label="Research filters">
            <div className="proof-filter-row">
              <span className="proof-filter-label">Domain</span>
              <nav className="proof-chips" aria-label="Filter by domain">
                <DirectoryLink href={domainHref("")} aria-current={!filters.domain ? "true" : undefined}>
                  All <span className="proof-chip-count">{domainSlice.length}</span>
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
              <nav className="proof-chips" aria-label="Filter by impact">
                {impactOrderList.map(tier => (
                  <DirectoryLink
                    key={tier}
                    href={toggleHref("impact_tier", tier)}
                    aria-current={filters.impact_tier === tier ? "true" : undefined}
                    data-empty={impactCounts[tier] === 0 && filters.impact_tier !== tier ? "true" : undefined}
                  >
                    {impactLabels[tier]} <span className="proof-chip-count">{impactCounts[tier]}</span>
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
                    href={toggleHref("verification_tier", vKey)}
                    aria-current={filters.verification_tier === vKey ? "true" : undefined}
                    data-empty={verificationCounts[vKey] === 0 && filters.verification_tier !== vKey ? "true" : undefined}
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
          {!formalizations && filters.domain && <input type="hidden" name="domain" value={filters.domain} />}
          {!formalizations && filters.impact_tier && <input type="hidden" name="impact_tier" value={filters.impact_tier} />}
          {!formalizations && filters.outcome && <input type="hidden" name="outcome" value={filters.outcome} />}
          {!formalizations && filters.verification_tier && <input type="hidden" name="verification_tier" value={filters.verification_tier} />}
          <label className="proof-search-field">Search<input name="q" type="search" defaultValue={q} placeholder="Title, author, keyword" /></label>
          <button type="submit">Search</button>
          <div className={formalizations ? "proof-filter-grid" : "proof-filter-grid proof-filter-grid-main"}>
            <label>Subject<select name="subject" defaultValue={subject}>
              <option value="">All subjects</option>
              {groups.map(([area, fields]) => <optgroup key={area} label={area}>
                {[...fields].sort().map(field => <option key={field} value={subjectValue(area, field)}>{field}</option>)}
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
      <nav className="more-links" aria-label="Research resources">
        <a href="https://zenodo.org/communities/tomas-correia-research" target="_blank" rel="noopener noreferrer">Selected papers on Zenodo</a>
        <a href="/research/feed.xml">RSS</a>
        <Link href="/research/corrections">Corrections</Link>
        <Link href="/research/categories">How we categorize</Link>
        {!formalizations && statements.length > 0 && (
          <DirectoryLink href="/research?kind=formalizations" onClick={() => window.scrollTo({ top: 0 })}>
            Lean statements ({statements.length})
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
        slug: entry.slug,
        result: entry.result,
        domain: entry.domain,
        impact_tier: entry.impact,
        importance_tier: entry.tier,
        scope: entry.coverage,
        result_type: entry.result_type,
        assurance: entry.assurance,
        subject_area: entry.subject_area,
        subject: entry.subject,
        published_at: entry.published_at,
      }}
      domain={entry.domain}
      impact={entry.impact}
      outcome={formalization ? undefined : entry.outcome}
      verificationTier={formalization ? undefined : entry.verificationTier}
      verification={formalization ? "Lean statement" : undefined}
    />
  </li>;
}
