import { catalogueName, classificationLabels, cleanProofText, formalizationPath, labels, proofPath, type Formalization } from "./proof-catalogue";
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
    const alias = `/proofs/${release.previous_commitment}`;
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

function plainProse(value: string) {
  return cleanProofText(value)
    .replace(/^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)[^\n]*$/gm, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\$`([^`]+)`\$/g, "$$$1$$")
    .replace(/`[^`]*`/g, " ")
    .replace(/\\(?:operatorname|mathrm|mathbb|text)\{([^{}]*)\}/g, "$1")
    .replace(/\\(?:geq?|leq?|neq?|cdot|times|in|to|ldots|dots|rho|pi|alpha|beta)(?![a-z])/g, token => ({
      ge: " ≥ ", geq: " ≥ ", le: " ≤ ", leq: " ≤ ", ne: " ≠ ", neq: " ≠ ", cdot: "·", times: "×",
      in: " ∈ ", to: " → ", ldots: "…", dots: "…", rho: "ρ", pi: "π", alpha: "α", beta: "β",
    })[token.slice(1)] ?? token)
    .replace(/\$|\*\*/g, "")
    .replace(/\s+/g, " ").trim();
}

function sentence(value: string) {
  return /[.!?]$/.test(value) ? value : `${value}.`;
}

export function proofClaim(release: ProofRelease) {
  const claim = plainProse(release.what_this_settles || release.summary || release.title);
  // Use the existing descriptive title when the claim needs typeset math.
  return sentence(!claim || /\\[a-z]+|[{}]/i.test(claim) ? plainProse(release.title) : claim);
}

const proofContext = [
  "See scope and sources.",
  "See the source and scope.",
  "See the source problem and scope.",
  "See the source and verification details.",
  "See the source problem and verification details.",
  "See the original problem, scope and verification details.",
  "Read the original problem, scope and proof verification records.",
  "See the original problem, mathematical scope and verification details.",
  "See the source problem, scope and verification details for this result.",
];

function describe(claims: string[], status: string, context: string[]) {
  const descriptions = claims.map(claim => [claim, status].filter(Boolean).join(" "));
  const candidates = [...descriptions, ...descriptions.flatMap(text => context.map(note => `${text} ${note}`))];
  const complete = candidates.find(text => text.length >= 150 && text.length <= 160);
  if (complete) return complete;

  const overlong = descriptions.find(text => text.length > 160);
  const text = overlong ? claims[descriptions.indexOf(overlong)] : candidates.find(text => text.length > 160);
  if (!text) return candidates.at(-1)!;
  const suffix = overlong && status ? ` ${status}` : "";
  const limit = 159 - suffix.length;
  const clipped = text.slice(0, limit);
  const wholeWords = clipped.replace(/\s+\S*$/, "").replace(/[ ,;:.]+$/, "");
  return `${wholeWords.length + suffix.length >= 149 ? wholeWords : clipped.trimEnd()}…${suffix}`;
}

export function proofHistory(release: ProofRelease) {
  const reason = release.importance_reason ?? "";
  return /^The .+ problem had no posted answer for .+ by the audit\.$/.test(reason) ? reason : "";
}

export function proofMetadata(release: ProofRelease, canonical: string) {
  const history = proofHistory(release).replace(/^The .+ problem had no posted answer for /, "Unanswered for ");
  const status = [proofAssurance(release), history].filter(Boolean).join(" ");
  const metadata = pageMetadata(canonical, `${plainProse(release.title)} | ${proofLabel(release)}`,
    describe([proofClaim(release), sentence(plainProse(release.title))], status, proofContext),
    release.commitment ? undefined : release.date);
  return { ...metadata, keywords: classificationLabels(release) };
}

export function formalizationMetadata(entry: Formalization) {
  const metadata = pageMetadata(formalizationPath(entry.id), plainProse(entry.title),
    describe([sentence(plainProse(entry.importance_reason))], "A formal statement in Lean 4.", ["See the source problem and modelling conventions."]));
  return { ...metadata, keywords: classificationLabels(entry) };
}

const schema = "https://schema.org";

function breadcrumbs(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[siteAuthor.name, "/"], [catalogueName, "/proofs"], [name, path]].map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: siteUrl(path),
    })),
  };
}

function resultGraph(entry: { title: string; source_url?: string; subject?: string; date: string; date_modified?: string }, path: string,
  properties: Record<string, unknown>) {
  const title = plainProse(entry.title);
  const url = siteUrl(path);
  return {
    "@context": schema,
    "@graph": [{
      "@id": `${url}#result`, url, name: title, headline: title, author: siteAuthor,
      datePublished: entry.date, dateModified: lastModified(entry), inLanguage: "en",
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
  const description = [proofClaim(release), proofAssurance(release), proofHistory(release)].filter(Boolean).join(" ");
  return resultGraph(release, canonical, {
    "@type": release.commitment ? "CreativeWork" : ["Article", "ScholarlyArticle"],
    description,
    keywords: classificationLabels(release),
    identifier: doi ? { "@type": "PropertyValue", propertyID: "DOI", value: release.doi, url: doi }
      : `${release.version}/${release.result}`,
    ...(collection ? { isPartOf: { "@type": "Collection", "@id": collection } } : {}),
    ...(release.commitment ? {} : { image: socialImage.url, sameAs: doi ? [doi, repository] : [repository] }),
  });
}

export function formalizationStructuredData(entry: Formalization) {
  return resultGraph(entry, formalizationPath(entry.id), {
    "@type": "CreativeWork", description: formalizationMetadata(entry).description, keywords: classificationLabels(entry),
    identifier: entry.id, sameAs: entry.lean_file,
  });
}

export function researchPaperStructuredData(paper: ResearchPaper) {
  const doi = `https://doi.org/${paper.doi}`;
  return resultGraph(paper, researchPaperPath(paper), {
    "@type": "ScholarlyArticle",
    description: paper.summary,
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
  const url = siteUrl("/proofs");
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
