import { cleanProofText, proofRepository, type Formalization, type ProofClassification } from "./proof-catalogue";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import legacyPublicationTimes from "@/content/legacy-publication-times.json";
import { isFormalProofReceipt } from "./proof-sections";
import { publicationTime, researchUrl, validateShortDescription } from "./research-entry";
import proofData from "@/content/proof-data.json";
import { proofPdfPath, zenodoProofPdfIndex, zenodoRecordId } from "./proof-pdf-path.mjs";

export { proofPath, proofRepository } from "./proof-catalogue";
export type ProofRelease = Partial<ProofClassification> & {
  version: string;
  result: string;
  title: string;
  date: string;
  published_at: string;
  date_modified?: string;
  summary: string;
  short_description: string;
  what_this_settles?: string;
  source_question?: string;
  method?: string;
  statement_url?: string;
  previous_commitment?: string;
  verification: string;
  previous_version?: string;
  reader_version?: string;
  keywords?: string;
  doi?: string;
  collection_doi?: string;
  explainer?: string;
  proof_documents?: string[];
  publication_license?: boolean;
  ai_assisted?: boolean;
  statement_credit?: string;
  source_credit?: string;
  commitment?: boolean;
};

type LedgerEntry = { version: string; result: string; date: string; keywords?: string };
type PortfolioEntry = Omit<ProofRelease, "commitment" | "published_at"> & { commitment?: { url: string }; published_at?: string };
const legacyTimes: Record<string, string> = legacyPublicationTimes;

const rawSource = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems";
const immutableFetch = { cache: "force-cache", headers: { "User-Agent": "Toolbloxindex-LTS-Factory/1" } } as const;

async function fetchArchiveFile(revision: string, file: string) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(`${rawSource}/${revision}/${file}`, {
        ...immutableFetch, signal: AbortSignal.timeout(20_000),
      });
      if (response.status < 500 && response.status !== 429 || attempt === 4) return response;
    } catch (error) {
      if (attempt === 4) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 750 * (attempt + 1)));
  }
}

function fetchPublishedFile(file: string) {
  return fetchArchiveFile(proofData.revision, file);
}

async function loadManifest<T>(file: string): Promise<T[]> {
  const response = await fetchPublishedFile(file);
  if (["formalizations.json", "corrections.json"].includes(file) && response.status === 404) return [];
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

export async function getFormalizations() {
  const rows = await loadManifest<Omit<Formalization, "published_at"> & { published_at?: string }>("formalizations.json");
  return rows.map((row): Formalization => {
    validateShortDescription(row.short_description, `formalizations.json/${row.id}`);
    return { ...row, published_at: publicationTime(row.published_at ?? row.date), result_url: researchUrl(row.result_url) };
  });
}

export type PublishedClaim = Pick<Partial<ProofClassification>, "scope" | "importance_tier" | "precedence" | "importance_reason" | "claim_note"> & {
  title: string;
  what_this_settles: string;
};

export type ProofCorrection = {
  id: string;
  address: string;
  date: string;
  reason: string;
  before: PublishedClaim;
  after: PublishedClaim;
  edition: string;
  claim_changed: boolean;
  republished_doi?: string;
};

export function getCorrections() {
  return loadManifest<ProofCorrection>("corrections.json");
}

const releaseTimes = new Map<string, Promise<string>>();

function githubPublicationTime(version: string) {
  let stamp = releaseTimes.get(version);
  if (!stamp) {
    // During migration, an older publisher can advance the pin before it emits timestamps.
    stamp = fetch(`https://api.github.com/repos/Toolbloxindex/solved-problems/releases/tags/${version}`, {
      ...immutableFetch, signal: AbortSignal.timeout(10_000),
    }).then(async response => {
      if (!response.ok) throw new Error(`Could not load publication time for ${version} (${response.status})`);
      const release = await response.json();
      if (release.tag_name !== version || typeof release.published_at !== "string") {
        throw new Error(`Missing publication time for ${version}`);
      }
      return publicationTime(release.published_at);
    });
    releaseTimes.set(version, stamp);
  }
  return stamp;
}

export async function getReleases() {
  const [rows, ledger] = await Promise.all([
    loadManifest<PortfolioEntry>("portfolio.json"),
    loadManifest<LedgerEntry>("publications.json"),
  ]);
  const publications = new Map(ledger.map(row => [`${row.version}/${row.result}`, row]));
  const releases = await Promise.all(rows.map(async (row): Promise<ProofRelease> => {
    if (!/^v\d+\.\d+\.\d+$/.test(row.version) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.result))
      throw new Error("Invalid proof address");
    if (row.reader_version && !/^v\d+\.\d+\.\d+$/.test(row.reader_version))
      throw new Error("Invalid proof reader tag");
    if (row.previous_commitment && !/^v\d+\.\d+\.\d+\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.previous_commitment))
      throw new Error("Invalid previous commitment address");
    validateShortDescription(row.short_description, `portfolio.json/${row.version}/${row.result}`);
    const record = publications.get(`${row.version}/${row.result}`);
    const commitment = Boolean(row.commitment && !row.proof_documents?.length);
    const timestamp = row.published_at ?? legacyTimes[row.version] ?? (
      !commitment && /^v0\.0\.\d{12}$/.test(row.version) ? await githubPublicationTime(row.version) : record?.date ?? row.date
    );
    const publicFields = {
      version: row.version, result: row.result, date: row.date, date_modified: row.date_modified, title: row.title,
      published_at: publicationTime(timestamp), short_description: row.short_description,
      publication_license: row.publication_license, ai_assisted: row.ai_assisted,
      statement_credit: row.statement_credit, source_credit: row.source_credit,
      summary: cleanProofText(commitment ? row.what_this_settles || row.title : row.summary),
      what_this_settles: cleanProofText(row.what_this_settles ?? ""),
      source_question: cleanProofText(row.source_question ?? ""), statement_url: githubStatement(row.statement_url),
      importance_tier: row.importance_tier, importance_reason: cleanProofText(row.importance_reason ?? ""),
      status_before: row.status_before, source: row.source, source_url: row.source_url,
      result_type: row.result_type,
      scope: row.scope, assurance: row.assurance, subject_area: row.subject_area, subject: row.subject,
      claim_note: cleanProofText(row.claim_note ?? ""), verification: cleanProofText(row.verification ?? ""),
    };
    if (commitment) return { ...publicFields, commitment };
    return { ...publicFields, keywords: record?.keywords, method: row.method, explainer: row.explainer,
      previous_version: row.previous_version, reader_version: row.reader_version, previous_commitment: row.previous_commitment, proof_documents: row.proof_documents,
      doi: row.doi && /^10\.\d{4,9}\/[!-~]+$/.test(row.doi) ? row.doi : undefined,
      collection_doi: row.collection_doi && zenodoRecordId(row.collection_doi) ? row.collection_doi : undefined };
  }));
  return releases.reverse();
}

function githubStatement(url?: string) {
  if (url && /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/blob\/[\w./%-]+\.lean(?:#L\d+(?:-L\d+)?)?$/.test(url)) return url;
}

export async function getProofOverview(release: ProofRelease) {
  if (release.explainer?.trim()) return release.explainer;
  try {
    return await readFile(path.join(process.cwd(), "content/proofs", release.version, `${release.result}.md`), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

let zenodoPdfIds: Promise<Set<string>> | undefined;

export async function getZenodoProofPdf(doi?: string) {
  const id = zenodoRecordId(doi);
  if (!id) return;
  zenodoPdfIds ??= readFile(path.join(process.cwd(), "content", zenodoProofPdfIndex), "utf8")
    .then(text => new Set<string>(JSON.parse(text)))
    .catch(error => {
      if (process.env.NODE_ENV === "development" && error.code === "ENOENT") return new Set<string>();
      throw error;
    });
  if ((await zenodoPdfIds).has(id)) return `https://zenodo.org/records/${id}/files/proof.pdf?download=1`;
}

const historicalCompanions: Record<string, string[]> = {
  "v1.40.0/gessel-lin-zeng-eventual-four-deletion-comparison": ["FIXED-COLLAR.md", "MOVING-NEAR-ZERO.md"],
  "v1.69.0/a181199-two-winding-reduction": ["SOURCE-OPERATOR.md", "WINDING-FORMULA.md"],
};

type ReaderEdition = {
  version: string; source: string; reader: string; sha256: string; reader_sha256?: string; typeset?: boolean;
  pdf?: string;
};

export type ProofDocument = {
  name: string; path: string; text: string; source: string; sha256: string;
  reader?: { url: string; sha256: string };
};

async function loadProofDocument(release: ProofRelease, name: string, version = release.version): Promise<ProofDocument | null> {
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(name)) throw new Error("Invalid proof filename");
  const path = `results/${release.result}/${name}`;
  const response = await fetchArchiveFile(version, path);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not load ${version}/${path} (${response.status})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const text = bytes.toString("utf8");
  if (!text.trim()) throw new Error(`Empty proof file ${version}/${path}`);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  return { name, path, text, source: `${proofRepository}/blob/${version}/${path}`, sha256 };
}

export async function getProofEdition(release: ProofRelease, { archived = false, inline = false } = {}) {
  if (release.commitment) throw new Error("Proof documents require a published release");
  const directory = `results/${release.result}`;
  const [formatting, verification] = await Promise.all([
    loadManifest<ReaderEdition>("proof-editions/formatting.json"),
    loadProofDocument(release, "LeanVerification.json"),
  ]);
  const readers = new Map(formatting.filter(entry => entry.typeset && entry.version === release.version)
    .map(entry => [entry.source, entry]));
  const primaryEdition = readers.get(`${directory}/PROOF.md`) ?? readers.get(`${directory}/README.md`);

  async function requireDocument(name: string) {
    const document = await loadProofDocument(release, name);
    if (!document) throw new Error(`Missing proof file ${release.version}/${release.result}/${name}`);
    return document;
  }

  async function typesetDocument(document: ProofDocument) {
    const entry = readers.get(document.path);
    if (!entry) return document;
    if (entry.sha256 !== document.sha256 && entry.pdf && release.reader_version) {
      const taggedReader = await loadProofDocument(release, document.name, release.reader_version);
      if (taggedReader?.sha256 === entry.sha256) document = taggedReader;
    }
    if (entry.sha256 !== document.sha256) {
      if (entry.pdf) throw new Error(`Invalid tagged source checksum for ${document.path}`);
      return document;
    }
    const prefix = `proof-editions/${release.version}/${release.result}/`;
    const reader = entry.reader;
    const name = reader.slice(prefix.length);
    const valid = reader.startsWith(prefix) &&
      (name === document.name || /^PROOF-[a-f0-9]{16}\.md$/.test(name) ||
       entry.pdf && /^(?:v2-[1-9][0-9]*|collection-[a-f0-9]{64})\/PROOF\.md$/.test(name));
    if (!valid) {
      if (entry.pdf) throw new Error(`Invalid v2 reader path for ${document.path}`);
      return document;
    }
    const response = await fetchPublishedFile(reader);
    if (!response.ok) throw new Error(`Could not load the typeset edition ${reader} (${response.status})`);
    const bytes = Buffer.from(await response.arrayBuffer());
    const text = bytes.toString("utf8");
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    if (!text.trim() || sha256 !== entry.reader_sha256) throw new Error(`Invalid typeset edition ${reader}`);
    const revision = entry.pdf ? proofData.revision : "main";
    return { ...document, text, reader: { url: `${proofRepository}/blob/${revision}/${reader}`, sha256 } };
  }

  const modules: string[] = verification
    ? JSON.parse(verification.text).modules
    : release.result === "first-column" ? ["FirstColumn"] : [];
  const reproduction = readers.get(`${directory}/README.md`);
  const reproductionPath = `proof-editions/${release.version}/${release.result}/README.md`;
  const reproductionLink = reproduction?.reader === reproductionPath
    ? `${proofRepository}/blob/main/${reproductionPath}`
    : `${proofRepository}/blob/${release.version}/${directory}/README.md`;

  let written: ProofDocument[];
  let formalNames = modules.map(module => `${module}.lean`);
  if (release.proof_documents?.length) {
    const names = [...new Set(release.proof_documents)];
    if (!names.some(name => name.endsWith(".md")) || names.some(name => !/\.(md|lean)$/.test(name)))
      throw new Error("Invalid proof document list");
    written = await Promise.all(names.filter(name => name.endsWith(".md")).map(requireDocument));
    formalNames = [...new Set([...formalNames, ...names.filter(name => name.endsWith(".lean"))])];
  } else {
    const primary = await loadProofDocument(release, "PROOF.md");
    const companions = historicalCompanions[`${release.version}/${release.result}`] ?? [];
    written = primary
      ? [primary, ...await Promise.all(companions.map(requireDocument))]
      : [await requireDocument("README.md")];
  }

  const typeset = await Promise.all(written.map(typesetDocument));
  const formal = formalNames.map(name => {
    if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*\.lean$/.test(name)) throw new Error("Invalid Lean filename");
    return { name, source: `${proofRepository}/blob/${release.version}/${directory}/${name}` };
  });
  const pdf = primaryEdition?.pdf && typeset.some(doc => doc.path === primaryEdition.source && doc.reader)
    ? proofPdfPath(release.version, release.result)
    : undefined;
  const selected = archived ? written : typeset;
  const formalProof = inline && selected.some(document => isFormalProofReceipt(document.text))
    ? await requireDocument("proof.lean") : undefined;
  return { written: selected, formal, reproductionLink, pdf, formalProof };
}
