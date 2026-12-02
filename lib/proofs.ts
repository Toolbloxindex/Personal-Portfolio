import { normalizePrecedence, proofPath, proofRepository, type Formalization, type ProofClassification } from "./proof-catalogue";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

export { proofPath, proofRepository } from "./proof-catalogue";
export type ProofRelease = Partial<ProofClassification> & {
  version: string;
  result: string;
  title: string;
  date: string;
  summary: string;
  what_this_settles?: string;
  verification: string;
  previous_version?: string;
  keywords?: string;
  doi?: string;
  explainer?: string;
  proof_documents?: string[];
  commitment?: {
    url: string;
    audited_utc: string;
    statement_sha256: string;
    proof_sha256: string;
  };
};

type LedgerEntry = { version: string; result: string; keywords?: string };
type PortfolioEntry = Omit<ProofRelease, "precedence"> & { precedence?: string; priority?: string };

const rawSource = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems";
const refreshDaily = { next: { revalidate: 86400 } };

function fetchPublishedFile(file: string) {
  const url = new URL(`${rawSource}/main/${file}`);
  // The data cache can survive redeployments. Read the current archive on each new deployment.
  if (process.env.VERCEL_URL) url.searchParams.set("deployment", process.env.VERCEL_URL);
  return fetch(url.href, refreshDaily);
}

async function loadManifest<T>(file: string): Promise<T[]> {
  const response = await fetchPublishedFile(file);
  if (file === "formalizations.json" && response.status === 404) return [];
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

export function getFormalizations() {
  return loadManifest<Formalization>("formalizations.json");
}

export async function getReleases() {
  const [rows, ledger] = await Promise.all([
    loadManifest<PortfolioEntry>("portfolio.json"),
    loadManifest<LedgerEntry>("publications.json"),
  ]);
  const publications = new Map(ledger.map(row => [`${row.version}/${row.result}`, row]));
  const releases = rows.map(({ priority, ...row }) => {
    if (!/^v\d+\.\d+\.\d+$/.test(row.version) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.result))
      throw new Error("Invalid proof address");
    if (row.commitment && !/^https:\/\/github\.com\/Toolbloxindex\/solved-problems\/blob\/[a-f0-9]{40}\/commitments\/COMMITMENTS\.jsonl$/.test(row.commitment.url))
      throw new Error("Invalid commitment address");
    const record = publications.get(`${row.version}/${row.result}`);
    // The independently cached manifests can briefly be out of sync after publication.
    return { ...row, precedence: normalizePrecedence(row.precedence ?? priority ?? ""), keywords: record?.keywords,
      doi: row.doi && /^10\.\d{4,9}\/[!-~]+$/.test(row.doi) ? row.doi : undefined };
  });
  return releases.reverse();
}

export async function getProofOverview(release: ProofRelease) {
  if (release.explainer?.trim()) return release.explainer;
  try {
    return await readFile(path.join(process.cwd(), "content", proofPath(release) + ".md"), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

const historicalCompanions: Record<string, string[]> = {
  "v1.40.0/gessel-lin-zeng-eventual-four-deletion-comparison": ["FIXED-COLLAR.md", "MOVING-NEAR-ZERO.md"],
  "v1.69.0/a181199-two-winding-reduction": ["SOURCE-OPERATOR.md", "WINDING-FORMULA.md"],
};

type ReaderEdition = { version: string; source: string; reader: string; sha256: string; reader_sha256?: string; typeset?: boolean };

export type ProofDocument = {
  name: string; path: string; text: string; source: string; sha256: string;
  reader?: { url: string; sha256: string };
};

async function loadProofDocument(release: ProofRelease, name: string): Promise<ProofDocument | null> {
  if (!/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(name)) throw new Error("Invalid proof filename");
  const path = `results/${release.result}/${name}`;
  const response = await fetch(`${rawSource}/${release.version}/${path}`, refreshDaily);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not load ${release.version}/${path} (${response.status})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const text = bytes.toString("utf8");
  if (!text.trim()) throw new Error(`Empty proof file ${release.version}/${path}`);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  return { name, path, text, source: `${proofRepository}/blob/${release.version}/${path}`, sha256 };
}

export async function getProofEdition(release: ProofRelease) {
  const directory = `results/${release.result}`;
  const [formatting, verification] = await Promise.all([
    loadManifest<ReaderEdition>("proof-editions/formatting.json"),
    loadProofDocument(release, "LeanVerification.json"),
  ]);
  const readers = new Map(formatting.filter(entry => entry.typeset && entry.version === release.version)
    .map(entry => [entry.source, entry]));

  async function requireDocument(name: string) {
    const document = await loadProofDocument(release, name);
    if (!document) throw new Error(`Missing proof file ${release.version}/${release.result}/${name}`);
    return document;
  }

  async function typesetDocument(document: ProofDocument) {
    const entry = readers.get(document.path);
    const reader = `proof-editions/${release.version}/${release.result}/${document.name}`;
    if (entry?.sha256 !== document.sha256 || entry.reader !== reader) return document;
    const response = await fetchPublishedFile(reader);
    if (!response.ok) throw new Error(`Could not load the typeset edition ${reader} (${response.status})`);
    const bytes = Buffer.from(await response.arrayBuffer());
    const text = bytes.toString("utf8");
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    if (!text.trim() || sha256 !== entry.reader_sha256) throw new Error(`Invalid typeset edition ${reader}`);
    return { ...document, text, reader: { url: `${proofRepository}/blob/main/${reader}`, sha256 } };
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

  const [typeset, formal] = await Promise.all([
    Promise.all(written.map(typesetDocument)),
    Promise.all(formalNames.map(requireDocument)),
  ]);
  return { written: typeset, formal, reproductionLink };
}
