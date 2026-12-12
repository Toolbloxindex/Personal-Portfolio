import type { Metadata } from "next";
import { plainProse } from "./research-entry";
import { catalogueName, classificationLabels, formalizationPath, labels, proofPath, type Formalization } from "./proof-catalogue";
import type { DirectoryEntry } from "./research-directory";
import { selectedHighlightLabel } from "./research-impact";
import { getFormalizations, getReleases, proofRepository, type ProofRelease } from "./proofs";
import { researchPapers, researchPaperPath, researchPaperPdf, type ResearchPaper } from "./research-papers";
import {
  citationAuthor,
  orcidUrl,
  pageMetadata,
  siteAffiliation,
  siteAuthor,
  siteName,
  siteOrigin,
  siteUrl,
  socialImage,
} from "./site-metadata";

export const directoryTitle = catalogueName;
export const directoryDescription = "Research papers, Lean 4 proofs, and computer-verified results across mathematics, physics, biology, and computer science from our AI-assisted research lab. See each claim, its status, and how it was checked.";
export const directoryKeywords = [
  selectedHighlightLabel,
  ...Object.values(labels.domain),
  ...Object.values(labels.impact),
  ...Object.values(labels.outcome),
  ...Object.values(labels.verification),
];

type PalomarRecord = { status?: string; id?: string; url?: string };
type PalomarStatusFeed = Record<string, PalomarRecord>;
const palomarFeedUrl = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems/main/palomar-status.json";
const palomarIdPattern = /^PALOMAR-\d{4}-\d{2}-\d{2}-\d{6}$/;
let palomarStatusPromise: Promise<PalomarStatusFeed> | undefined;

export function getPalomarStatus(): Promise<PalomarStatusFeed> {
  palomarStatusPromise ??= fetch(palomarFeedUrl, {
    cache: "force-cache",
    headers: { "User-Agent": "Toolbloxindex-LTS-Factory/1" },
    signal: AbortSignal.timeout(8_000),
  })
    .then(async response => (response.ok ? (await response.json() as PalomarStatusFeed) : {}))
    .catch(() => ({}));
  return palomarStatusPromise;
}

export function palomarEntryUrl(statusMap: PalomarStatusFeed, address?: string): string | undefined {
  if (!address) return undefined;
  const record = statusMap[address];
  if (record?.status?.toLowerCase() !== "registered" || typeof record.id !== "string" || !palomarIdPattern.test(record.id)) {
    return undefined;
  }
  const url = new URL("https://palomar-registry.org/entry.html");
  url.searchParams.set("id", record.id);
  if (record.url) {
    const version = /^https:\/\/palomar-registry\.org\/entry\.html\?id=PALOMAR-\d{4}-\d{2}-\d{2}-\d{6}&version=([1-9]\d*)$/
      .exec(record.url)?.[1];
    if (version) url.searchParams.set("version", version);
  }
  return url.href;
}

export function paperLeanUrl(paper: Pick<ResearchPaper, "files">): string | undefined {
  return paper.files.find(
    file => (/\/verify\/lean4\/?$/i.test(file.url) || /^lean\s*4/i.test(file.label)) && !/STATEMENT_CHECK\.md$/i.test(file.url),
  )?.url;
}

export function stripEmDashes(text: string): string {
  return text.replaceAll("\u2014", " - ");
}

function mergeKeywords(classification: string[], rawKeywords?: string): string[] {
  const extra = rawKeywords
    ? (rawKeywords.includes(",") ? rawKeywords.split(",") : [rawKeywords])
        .map(item => stripEmDashes(item).trim())
        .filter(Boolean)
    : [];
  const seen = new Set<string>();
  const merged: string[] = [];
  for (const term of [...classification, ...extra]) {
    const clean = stripEmDashes(term).trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      merged.push(clean);
    }
  }
  return merged;
}

function uniqueUrls(urls: (string | undefined)[]): string[] {
  return [...new Set(urls.filter((url): url is string => Boolean(url)))];
}

function scholarlyCitationMeta({
  title,
  date,
  path,
  doi,
  pdfUrl,
  keywords,
}: {
  title: string;
  date: string;
  path: string;
  doi?: string;
  pdfUrl?: string;
  keywords: string[];
}): Record<string, string> {
  const formattedDate = date.replaceAll("-", "/");
  return {
    citation_title: stripEmDashes(plainProse(title)),
    citation_author: citationAuthor,
    citation_author_institution: siteAffiliation.name,
    citation_author_orcid: orcidUrl,
    citation_publication_date: formattedDate,
    citation_online_date: formattedDate,
    citation_abstract_html_url: siteUrl(path),
    citation_language: "en",
    citation_publisher: doi?.startsWith("10.5281/zenodo.") ? "Zenodo" : siteName,
    ...(doi ? { citation_doi: doi } : {}),
    ...(pdfUrl ? { citation_pdf_url: siteUrl(pdfUrl) } : {}),
    ...(keywords.length > 0 ? { citation_keywords: keywords.join(", ") } : {}),
  };
}

export function proofAddresses(releases: ProofRelease[]) {
  const byPath = new Map(releases.map(release => [proofPath(release), release]));
  const successor = new Map<string, string>();
  for (const release of releases) {
    if (!release.previous_version) continue;
    const previousPath = proofPath({ version: release.previous_version, result: release.result });
    const previous = byPath.get(previousPath);
    // Treat changes to the claim, scope, verification or available proof as distinct work.
    if (previous && proofContent(previous) === proofContent(release)) successor.set(previousPath, proofPath(release));
  }
  function canonical(path: string) {
    const visited = new Set<string>();
    let next = path;
    while (successor.has(next)) {
      if (visited.has(next)) return path;
      visited.add(next);
      next = successor.get(next)!;
    }
    return next;
  }
  const addresses = new Map<string, { release: ProofRelease; canonical: string }>();
  for (const [path, release] of byPath) addresses.set(path, { release, canonical: canonical(path) });
  for (const release of releases) {
    if (!release.previous_commitment || release.commitment) continue;
    const alias = `/research/${release.previous_commitment}`;
    const previous = addresses.get(alias);
    if (!previous || previous.release.commitment) addresses.set(alias, { release, canonical: canonical(proofPath(release)) });
  }
  return addresses;
}

function proofContent(release: ProofRelease) {
  return JSON.stringify([
    Boolean(release.commitment), release.what_this_settles || release.summary, release.scope,
    release.result_type, release.assurance, release.verification, release.doi, release.collection_doi, release.claim_note,
    release.method || release.explainer, release.proof_documents,
  ]);
}

export async function getProofCatalogue() {
  const [releases, formalizations] = await Promise.all([getReleases(), getFormalizations()]);
  const addresses = proofAddresses(releases);
  const proofs = [...addresses].filter(([path, page]) => path === page.canonical).map(([, page]) => page.release);
  return { releases, addresses, proofs, formalizations };
}

export function lastModified(entry: { date: string; date_modified?: string }) {
  return entry.date_modified ?? entry.date;
}

const assuranceText = {
  lean_full: "Verified in Lean 4.",
  lean_partial: "Part of the result was verified in Lean 4.",
  exact_computation: "Checked by exact computation.",
  written_reviewed: "The written proof was independently reviewed.",
  written_only: "A written proof is available.",
};

export function proofAssurance(release: ProofRelease) {
  const assurance = release.assurance ? assuranceText[release.assurance] : undefined;
  return [assurance, release.commitment && "The full proof is awaiting publication."].filter(Boolean).join(" ");
}

function proofLabel(release: ProofRelease) {
  if (release.commitment) return "Proof awaiting publication";
  const result = release.result_type === "disproof_counterexample" ? "Counterexample" : "Proof";
  if (release.assurance === "lean_full") return `${result} verified in Lean 4`;
  if (release.assurance === "lean_partial") return `${result} with partial Lean 4 verification`;
  if (release.assurance === "exact_computation") return `${result} checked by exact computation`;
  return result;
}

export function researchPaperMetadata(paper: ResearchPaper): Metadata {
  const path = researchPaperPath(paper);
  const keywords = mergeKeywords(classificationLabels(paper), paper.keywords);
  const pdfUrl = paper.markdownOnly && !paper.pdfUrl ? undefined : researchPaperPdf(paper);
  return {
    ...pageMetadata(path, stripEmDashes(plainProse(paper.title)), stripEmDashes(paper.short_description), paper.published_at),
    keywords,
    other: scholarlyCitationMeta({
      title: paper.title,
      date: paper.date,
      path,
      doi: paper.doi,
      pdfUrl,
      keywords,
    }),
  };
}

export function proofMetadata(release: ProofRelease, canonical: string, pdfUrl?: string): Metadata {
  const keywords = mergeKeywords(classificationLabels(release), release.keywords);
  const doi = !release.commitment ? (release.doi ?? release.collection_doi) : undefined;
  return {
    ...pageMetadata(
      canonical,
      `${stripEmDashes(plainProse(release.title))} | ${proofLabel(release)}`,
      stripEmDashes(release.short_description),
      release.commitment ? undefined : release.published_at,
    ),
    keywords,
    ...(release.commitment ? {} : {
      other: scholarlyCitationMeta({
        title: release.title,
        date: release.date,
        path: canonical,
        doi,
        pdfUrl,
        keywords,
      }),
    }),
  };
}

export function formalizationMetadata(entry: Formalization): Metadata {
  const path = formalizationPath(entry.id);
  const keywords = classificationLabels(entry);
  return {
    ...pageMetadata(path, stripEmDashes(plainProse(entry.title)), stripEmDashes(entry.short_description)),
    keywords,
    other: scholarlyCitationMeta({
      title: entry.title,
      date: entry.date,
      path,
      keywords,
    }),
  };
}

const schema = "https://schema.org";

function breadcrumbs(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[siteAuthor.name, "/"], [catalogueName, "/research"], [name, path]].map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: siteUrl(path),
    })),
  };
}

function resultGraph(entry: { title: string; source_url?: string; subject?: string; date: string; date_modified?: string; published_at: string }, path: string,
  properties: Record<string, unknown>) {
  const title = stripEmDashes(plainProse(entry.title));
  const url = siteUrl(path);
  return {
    "@context": schema,
    "@graph": [{
      "@id": `${url}#result`, url, name: title, headline: title, author: siteAuthor,
      datePublished: entry.published_at, dateModified: entry.date_modified ?? entry.published_at,
      inLanguage: "en",
      isAccessibleForFree: true,
      about: { "@type": "Thing", name: entry.subject || title },
      ...(entry.source_url && /^https?:\/\//.test(entry.source_url) ? { citation: entry.source_url } : {}),
      ...properties,
    }, breadcrumbs(title, path)],
  };
}

export function proofStructuredData(release: ProofRelease, canonical: string, palomarUrl?: string, pdfUrl?: string) {
  const doi = !release.commitment && release.doi ? `https://doi.org/${release.doi}` : undefined;
  const collection = !release.commitment && release.collection_doi
    ? `https://doi.org/${release.collection_doi}` : undefined;
  const repository = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  const keywords = mergeKeywords(classificationLabels(release), release.keywords);
  return resultGraph(release, canonical, {
    "@type": release.commitment ? "CreativeWork" : "ScholarlyArticle",
    description: stripEmDashes(release.short_description),
    abstract: stripEmDashes(plainProse(release.summary || release.short_description)),
    keywords,
    identifier: doi ? { "@type": "PropertyValue", propertyID: "DOI", value: release.doi, url: doi }
      : `${release.version}/${release.result}`,
    ...(collection ? { isPartOf: { "@type": "Collection", "@id": collection } } : {}),
    ...(!release.commitment && pdfUrl
      ? { encoding: { "@type": "MediaObject", contentUrl: siteUrl(pdfUrl), encodingFormat: "application/pdf" } }
      : {}),
    ...(release.commitment ? {} : { image: socialImage.url, sameAs: uniqueUrls([doi, repository, palomarUrl]) }),
  });
}

export function formalizationStructuredData(entry: Formalization) {
  return resultGraph(entry, formalizationPath(entry.id), {
    "@type": "ScholarlyArticle",
    description: stripEmDashes(entry.short_description),
    keywords: classificationLabels(entry),
    identifier: entry.id,
    sameAs: [entry.lean_file],
  });
}

export function researchPaperStructuredData(paper: ResearchPaper, palomarUrl?: string) {
  const doi = `https://doi.org/${paper.doi}`;
  const keywords = mergeKeywords(classificationLabels(paper), paper.keywords);
  const hasPdf = !paper.markdownOnly || Boolean(paper.pdfUrl);
  return resultGraph(paper, researchPaperPath(paper), {
    "@type": "ScholarlyArticle",
    description: stripEmDashes(paper.short_description),
    abstract: stripEmDashes(plainProse(paper.summary || paper.short_description)),
    keywords,
    identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi, url: doi },
    image: socialImage.url,
    ...(hasPdf
      ? { encoding: { "@type": "MediaObject", contentUrl: siteUrl(researchPaperPdf(paper)), encodingFormat: "application/pdf" } }
      : {}),
    sameAs: uniqueUrls([doi, paper.repository, paperLeanUrl(paper), palomarUrl]),
  });
}

export function directoryStructuredData(
  totalResults: number,
  statementCount: number,
  featured: Pick<DirectoryEntry, "title" | "path" | "description" | "published_at" | "doi">[] = [],
) {
  const items = featured.length > 0
    ? featured
    : researchPapers.slice(0, 20).map(paper => ({
        title: paper.title,
        path: researchPaperPath(paper),
        description: paper.short_description,
        published_at: paper.published_at,
        doi: paper.doi,
      }));
  const url = siteUrl("/research");
  return {
    "@context": schema,
    "@type": "CollectionPage",
    url,
    name: directoryTitle,
    description: directoryDescription,
    inLanguage: "en",
    isAccessibleForFree: true,
    author: siteAuthor,
    keywords: directoryKeywords,
    mainEntity: {
      "@type": "ItemList",
      name: `${directoryTitle} results`,
      numberOfItems: totalResults,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: items.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stripEmDashes(plainProse(entry.title)),
        url: siteUrl(entry.path),
        item: {
          "@type": "ScholarlyArticle",
          name: stripEmDashes(plainProse(entry.title)),
          url: siteUrl(entry.path),
          description: stripEmDashes(entry.description),
          datePublished: entry.published_at,
          author: { "@type": "Person", name: siteAuthor.name, url: siteOrigin },
          ...(entry.doi ? { sameAs: `https://doi.org/${entry.doi}` } : {}),
        },
      })),
    },
    ...(statementCount > 0 ? {
      hasPart: {
        "@type": "ItemList",
        name: "Standalone Lean 4 problem statements",
        url: siteUrl("/research?kind=formalizations"),
        numberOfItems: statementCount,
      },
    } : {}),
  };
}
