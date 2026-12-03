/** @param {string} version @param {string} result */
export function proofPdfPath(version, result) {
  if (!/^v\d+\.\d+\.\d+$/.test(version) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result))
    return undefined;
  return `/proof-pdfs/${version}/${result}.pdf`;
}

export const zenodoProofPdfIndex = "zenodo-proof-pdfs.generated.json";

/** @param {string | undefined} doi */
export function zenodoRecordId(doi) {
  return /^10\.5281\/zenodo\.([1-9][0-9]*)$/.exec(doi ?? "")?.[1];
}
