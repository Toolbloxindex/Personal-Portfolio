import { classify, verificationChecks, releaseLeanStatus } from "./proof-catalogue";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const proofRepository = "https://github.com/Toolbloxindex/solved-problems";
export type ProofRelease = {
  version: string;
  result: string;
  title: string;
  date: string;
  summary: string;
  what_this_settles?: string;
  verification: string;
  verification_method?: string;
  lean_status?: string;
  previous_version?: string;
  doi?: string;
  explainer?: string;
  significance?: "Focused contribution" | "Substantial advance" | "Major advance";
  why_it_matters?: string;
  significance_source?: string;
  proof_documents?: string[];
};

export function proofPath(release: ProofRelease) {
  return `/proofs/${release.version}/${release.result}`;
}

type LedgerEntry = { version: string; result: string; kind?: string; keywords?: string; subject?: string };

const rawSource = "https://raw.githubusercontent.com/Toolbloxindex/solved-problems";

async function loadManifest<T>(file: string, revision = "main"): Promise<T[]> {
  const response = await fetch(`${rawSource}/${revision}/${file}`, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

export async function getReleases() {
  const [rows, ledger] = await Promise.all([
    loadManifest<ProofRelease>("portfolio.json"),
    loadManifest<LedgerEntry>("publications.json"),
  ]);
  const releases = await Promise.all(rows.map(async ({ version, result, title, date, summary, what_this_settles, verification, verification_method, lean_status, previous_version, doi, explainer, significance, why_it_matters, significance_source, proof_documents }) => {
    if (!/^v\d+\.\d+\.\d+$/.test(version) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result))
      throw new Error("Invalid proof address");
    const matchesRelease = (row: LedgerEntry) => row.version === version && row.result === result;
    // The two main-branch manifests can refresh at different times after a release.
    const record = ledger.find(matchesRelease) ??
      (await loadManifest<LedgerEntry>("publications.json", version)).find(matchesRelease);
    if (!record) throw new Error(`Missing publication record for ${version}/${result}`);
    const classification = classify(result, record);
    const method = verification_method ?? (result === "wowii-138" ? "Written proof" : /\bLean\b/i.test(verification) ? "Lean-verified proof" : undefined);
    const checks = verificationChecks(method, verification);
    const verificationLabel = method && verification !== method && !verification.startsWith(method + " · ")
      ? method + " · " + verification : verification;
    return { ...classification, leanStatus: releaseLeanStatus(version, result, method, lean_status), checks, method, what_this_settles, previous_version, verificationLabel, version, result, title, date, summary, verification, explainer, significance, why_it_matters, significance_source, proof_documents,
      doi: doi && /^10\.5281\/zenodo\.\d+$/.test(doi) ? doi : undefined };
  }));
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
  const response = await fetch(`${rawSource}/${release.version}/${path}`, { next: { revalidate: 3600 } });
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
    const response = await fetch(`${rawSource}/main/${reader}`, { next: { revalidate: 60 } });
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
