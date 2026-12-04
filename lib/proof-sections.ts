// Tagged and reviewed Markdown remains the source for every excerpt.
export function proofSections(markdown: string) {
  const sections: Record<"proof" | "result" | "scope" | "verification" | "references" | "credits", string[]> = {
    proof: [], result: [], scope: [], verification: [], references: [], credits: [],
  };
  let section: keyof typeof sections = "proof";
  let fence: string | undefined;
  let displayMath = false;
  for (const [index, line] of markdown.trimStart().split(/\r?\n/).entries()) {
    if (!index && /^#\s/.test(line)) continue;
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    const heading = !fence && !displayMath && /^##\s+(.+?)\s*#*\s*$/.exec(line)?.[1].toLowerCase();
    if (marker && !displayMath) {
      if (!fence) fence = marker;
      else if (line.trim() === marker && marker.startsWith(fence)) fence = undefined;
    }
    if (!fence && /^\s*\$\$\s*$/.test(line)) displayMath = !displayMath;
    if (heading) {
      switch (heading) {
        case "proof": section = "proof"; continue;
        case "theorem": case "result": case "statement": section = "result"; continue;
        case "source and exact scope": case "source and scope": section = "scope"; continue;
        case "lean statements": case "verification": section = "verification"; continue;
        case "references": case "bibliography": section = "references"; continue;
        case "ai-use statement": case "credits and license": section = "credits"; continue;
        default: section = "proof";
      }
    }
    sections[section].push(line);
  }
  if (!sections.result.join("").trim()) {
    // Current reviewed proofs put the full statement at the end of their scope preamble.
    const index = sections.scope.findIndex(line => /^\*\*(?:Theorem|Counterexample|Proposition|Result)[.:]\*\*/i.test(line));
    if (index >= 0) sections.result = sections.scope.splice(index);
  }
  const scope = sections.scope.join("\n").trim();
  const references = sections.references.join("\n").trim();
  const statementCredit = references.split("\n").find(line => /^\s*(?:[-*] )?Formal statement\s+[—–-]/i.test(line));
  return {
    result: sections.result.join("\n").trim(), scope, proof: sections.proof.join("\n").trim(),
    verification: sections.verification.join("\n").trim(), references, credits: sections.credits.join("\n").trim(),
    statementCredit: statementCredit?.replace(/^\s*[-*] /, "").trim(),
  };
}
