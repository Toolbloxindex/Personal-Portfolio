import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { proofPdfPath } from "../lib/proof-pdf-path.mjs";

const { revision } = JSON.parse(await readFile("content/proof-data.json", "utf8"));
if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error("Invalid proof data revision");
const origin = `https://raw.githubusercontent.com/Toolbloxindex/solved-problems/${revision}/`;

async function fetchFile(file) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(origin + file, {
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

const manifest = await fetchFile("proof-editions/formatting.json");
if (!manifest.ok) throw new Error(`Could not load the proof edition manifest (${manifest.status})`);
const entries = (await manifest.json()).filter(entry => entry.pdf !== undefined);
await rm("public/proof-pdfs", { recursive: true, force: true });
const destinations = new Set();
const pdfs = entries.map(entry => {
  const match = /^results\/([a-z0-9]+(?:-[a-z0-9]+)*)\/(?:PROOF|README)\.md$/.exec(entry.source);
  const target = match && proofPdfPath(entry.version, match[1]);
  const folder = target && `proof-editions/${entry.version}/${match[1]}/`;
  const version = target && /^v2-[1-9][0-9]*\/proof\.pdf$/.test(entry.pdf.slice(folder.length));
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
    const response = await fetchFile(entry.pdf);
    if (!response.ok) throw new Error(`Could not download ${entry.pdf} (${response.status})`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.subarray(0, 5).toString() !== "%PDF-" || createHash("sha256").update(bytes).digest("hex") !== entry.pdf_sha256)
      throw new Error(`PDF checksum or format mismatch for ${entry.pdf}`);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, bytes);
  }
}));
console.log(`Copied ${destinations.size} proof PDFs from ${revision}`);
