import { entryDescription, plainProse } from "./research-entry";
import { catalogueName, classificationLabels, formalizationPath, labels, proofPath, type Formalization } from "./proof-catalogue";
import { getFormalizations, getReleases, proofRepository, type ProofRelease } from "./proofs";
import { researchPapers, researchPaperPath, researchPaperPdf, type ResearchPaper } from "./research-papers";
import { pageMetadata, siteAuthor, siteUrl, socialImage } from "./site-metadata";

export const directoryTitle = catalogueName;
export const directoryDescription = "Research papers, Lean 4 proofs and computer-verified results from our AI-assisted mathematics lab. See each claim, its status and how it was checked.";
export const directoryKeywords = [
  ...Object.values(labels.importance_tier).map(label => `Tier ${label}`),
  ...Object.values(labels.scope).map(label => `${label} scope`),
];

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

export function proofMetadata(release: ProofRelease, canonical: string) {
  return { ...pageMetadata(canonical, `${plainProse(release.title)} | ${proofLabel(release)}`,
    entryDescription(release), release.commitment ? undefined : release.published_at), keywords: classificationLabels(release) };
}

export function formalizationDescription(entry: Formalization) {
  return entryDescription({ title: entry.title, summary: entry.publication?.formal_statement || entry.reading });
}

export function formalizationMetadata(entry: Formalization) {
  return { ...pageMetadata(formalizationPath(entry.id), plainProse(entry.title), formalizationDescription(entry)),
    keywords: classificationLabels(entry) };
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
  const title = plainProse(entry.title);
  const url = siteUrl(path);
  return {
    "@context": schema,
    "@graph": [{
      "@id": `${url}#result`, url, name: title, headline: title, author: siteAuthor,
      datePublished: entry.published_at, dateModified: entry.date_modified ?? entry.published_at, inLanguage: "en",
      about: { "@type": "Thing", name: entry.subject || title },
      ...(entry.source_url && /^https?:\/\//.test(entry.source_url) ? { citation: entry.source_url } : {}),
      ...properties,
    }, breadcrumbs(title, path)],
  };
}

export function proofStructuredData(release: ProofRelease, canonical: string) {
  const doi = !release.commitment && release.doi ? `https://doi.org/${release.doi}` : undefined;
  const collection = !release.commitment && release.collection_doi
    ? `https://doi.org/${release.collection_doi}` : undefined;
  const repository = `${proofRepository}/tree/${release.version}/results/${release.result}`;
  return resultGraph(release, canonical, {
    "@type": release.commitment ? "CreativeWork" : "ScholarlyArticle",
    description: entryDescription(release),
    keywords: classificationLabels(release),
    identifier: doi ? { "@type": "PropertyValue", propertyID: "DOI", value: release.doi, url: doi }
      : `${release.version}/${release.result}`,
    ...(collection ? { isPartOf: { "@type": "Collection", "@id": collection } } : {}),
    ...(release.commitment ? {} : { image: socialImage.url, sameAs: doi ? [doi, repository] : [repository] }),
  });
}

export function formalizationStructuredData(entry: Formalization) {
  return resultGraph(entry, formalizationPath(entry.id), {
    "@type": "ScholarlyArticle", description: formalizationDescription(entry), keywords: classificationLabels(entry),
    identifier: entry.id, sameAs: entry.lean_file,
  });
}

export function researchPaperStructuredData(paper: ResearchPaper) {
  const doi = `https://doi.org/${paper.doi}`;
  return resultGraph(paper, researchPaperPath(paper), {
    "@type": "ScholarlyArticle",
    description: entryDescription(paper),
    keywords: classificationLabels(paper),
    identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi, url: doi },
    encoding: { "@type": "MediaObject", contentUrl: siteUrl(researchPaperPdf(paper)), encodingFormat: "application/pdf" },
    sameAs: [doi, paper.repository],
  });
}

export function directoryStructuredData(releases: ProofRelease[], formalizations: Formalization[]) {
  const entries = [...researchPapers.map(paper => ({ name: paper.title, path: researchPaperPath(paper) })),
    ...releases.map(release => ({ name: release.title, path: proofPath(release) })),
    ...formalizations.map(entry => ({ name: entry.title, path: formalizationPath(entry.id) }))];
  const url = siteUrl("/research");
  return {
    "@context": schema, "@type": "CollectionPage", url, name: directoryTitle, description: directoryDescription,
    keywords: directoryKeywords,
    mainEntity: {
      "@type": "ItemList", numberOfItems: entries.length,
      itemListElement: entries.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, url: siteUrl(path),
      })),
    },
  };
}
