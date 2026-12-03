/** @param {string} version @param {string} result */
export function proofPdfPath(version, result) {
  if (!/^v\d+\.\d+\.\d+$/.test(version) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result))
    return undefined;
  return `/proof-pdfs/${version}/${result}.pdf`;
}
