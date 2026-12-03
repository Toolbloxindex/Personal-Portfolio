import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { proofPdfPath, zenodoProofPdfIndex, zenodoRecordId } from "../lib/proof-pdf-path.mjs";

const { revision } = JSON.parse(await readFile("content/proof-data.json", "utf8"));
if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error("Invalid proof data revision");
const origin = `https://raw.githubusercontent.com/Toolbloxindex/solved-problems/${revision}/`;

async function fetchWithRetry(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "Toolbloxindex-LTS-Factory/1" },
        signal: AbortSignal.timeout(30_000),
      });
      if (response.ok) return response;
      if (response.status < 500 && response.status !== 429) return response;
      if (attempt === 2) return response;
    } catch (error) {
      if (attempt === 2) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 1_000 * (attempt + 1)));
  }
}

async function fetchArchiveJson(file) {
  const response = await fetchWithRetry(origin + file);
  if (!response.ok) throw new Error(`Could not load ${file} (${response.status})`);
  return response.json();
}

const [manifest, portfolio] = await Promise.all([
  fetchArchiveJson("proof-editions/formatting.json"),
  fetchArchiveJson("portfolio.json"),
]);
const entries = manifest.filter(entry => entry.pdf !== undefined);
await rm("public/proof-pdfs", { recursive: true, force: true });
const destinations = new Set();
const pdfs = entries.map(entry => {
  const match = /^results\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(?:PROOF|README)\.md$/.exec(entry.source);
  const target = match && proofPdfPath(entry.version, match[1]);
  const folder = target && `proof-editions/${entry.version}/${match[1]}/`;
  const version = target && (/^v2-[1-9][0-9]*\/proof\.pdf$/.test(entry.pdf.slice(folder.length)) ||
    entry.pdf === `${folder}collection-${entry.pdf_sha256}/proof.pdf`);
  if (!target || !version || !entry.pdf.startsWith(folder) || !/^[a-f0-9]{64}$/.test(entry.pdf_sha256) ||
      destinations.has(target)) {
    throw new Error(`Invalid or duplicated proof PDF manifest entry for ${entry.source}`);
  }
  destinations.add(target);
  return { entry, destination: `public${target}` };
});

await Promise.all(Array.from({ length: Math.min(6, pdfs.length) }, async () => {
  for (let item = pdfs.shift(); item; item = pdfs.shift()) {
    const { entry, destination } = item;
    const response = await fetchWithRetry(origin + entry.pdf);
    if (!response.ok) throw new Error(`Could not download ${entry.pdf} (${response.status})`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.subarray(0, 5).toString() !== "%PDF-" || createHash("sha256").update(bytes).digest("hex") !== entry.pdf_sha256)
      throw new Error(`PDF checksum or format mismatch for ${entry.pdf}`);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, bytes);
  }
}));
console.log(`Copied ${destinations.size} proof PDFs from ${revision}`);

const recordIds = [...new Set(portfolio
  .filter(row => (!row.commitment || row.proof_documents?.length) &&
    !destinations.has(proofPdfPath(row.version, row.result)))
  .map(row => zenodoRecordId(row.doi)).filter(Boolean))].sort();
const unchecked = new Set(recordIds);
const fallbackIds = [];

function registerZenodoRecord(record) {
  const id = zenodoRecordId(record.doi);
  if (id === String(record.id) && unchecked.delete(id) &&
      record.files?.some(file => file.key === "proof.pdf" && file.size > 0)) {
    fallbackIds.push(id);
  }
}

// Zenodo limits the number of record IDs per search. Include historical records.
for (let offset = 0; offset < recordIds.length; offset += 25) {
  if (offset > 0) await new Promise(resolve => setTimeout(resolve, 1_100));
  const batch = recordIds.slice(offset, offset + 25);
  const query = new URLSearchParams({
    q: `recid:(${batch.join(" OR ")})`, all_versions: "true", size: String(batch.length),
  });
  const response = await fetchWithRetry(`https://zenodo.org/api/records?${query}`);
  if (!response.ok) throw new Error(`Could not verify Zenodo proof PDFs (${response.status})`);
  const { hits } = await response.json();
  if (hits.total !== hits.hits.length) throw new Error("Incomplete Zenodo search results");
  for (const record of hits.hits) registerZenodoRecord(record);
}

// New records may be public before they appear in search.
for (const id of unchecked) {
  await new Promise(resolve => setTimeout(resolve, 1_100));
  const response = await fetchWithRetry(`https://zenodo.org/api/records/${id}`);
  if (response.status === 404 || response.status === 410) continue;
  if (!response.ok) throw new Error(`Could not verify Zenodo record ${id} (${response.status})`);
  registerZenodoRecord(await response.json());
}
await writeFile(path.join("content", zenodoProofPdfIndex), JSON.stringify(fallbackIds));
console.log(`Verified ${fallbackIds.length} edition-specific Zenodo PDF links`);
