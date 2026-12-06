## Result

For eleven distinct points anywhere in the closed unit square, the largest possible value of the smallest ordinary area among their triangles is $1/27$. A collinear triple has area zero.

## Source and scope

Hans Heilbronn's question was recorded by K. F. Roth in 1951. Brass, Moser and Pach pose the finite threshold problem for arbitrary $n$ in §11.2, Problem 1, p. 443. This determines the case $n=11$. The general threshold function and classification of maximizing placements remain open. The exact value also implies the author's upper bounds of $18614967833/400000000000$, $221/5000$, $1/24$, $1/25$ and $1/26$. The first two public editions are dated 5 December 2026. Version 3.0 proved the exact value on 6 December 2026. [Roth, p. 198](https://doi.org/10.1112/jlms/s1-26.3.198) · [Brass, Moser and Pach, §11.2, Problem 1](https://link.springer.com/chapter/10.1007/0-387-29929-7_12) · [Version 1.0, Theorem 1](https://doi.org/10.5281/zenodo.24876835) · [Version 2.0, §1 and Theorem 1](https://doi.org/10.5281/zenodo.24877923) · [Version 3.0, Theorem 1](https://doi.org/10.5281/zenodo.24886957)

## Proof

Michael Goldberg's integer coordinate pairs $(6,0),(12,0),(0,4),(18,4),(6,8),(12,8),(0,12),(18,12),(9,14),(3,18),(15,18)$, divided by 18, attain the bound. The least absolute integer determinant among the 165 triples is 24. Hence the least ordinary area is $24/(2\cdot18^2)=1/27$. [Goldberg, 1972, pp. 135–144](https://doi.org/10.1080/0025570X.1972.11976214) · [Sudermann-Merx v3, Appendix B, Table 14](https://arxiv.org/html/2603.11107v3#A2.T14)

For the other inequality, suppose all triangle areas exceed $1/27$. Mapping a minimum-area enclosing parallelogram to the square can only increase the areas. Area-preserving shears and square symmetries show that the placement has one of three support families. They have four, five or six specified points on the boundary. The three-corner collision case either falls into the four-support family by an explicit shear and rotation or lies in a triangle with a triangulation into seventeen faces of total area $1/2$. [Panorias v1.1, §§3.2–3.4](https://doi.org/10.5281/zenodo.24186293)

For each family, a finite subdivision covers every possible arrangement of the supports. The seven- and eight-point theorems bound the area of strips containing free points. Since two free points in a single cell of the closed $32$ by $32$ grid would force a small triangle, a counterexample needs distinct cells. Exact corner tests, interval contractions and clique search exhaust every compatible cell assignment. Rational dual identities also exclude neighborhoods of Goldberg's placement and individual boxes where a weighted sum of contact determinants contradicts the strict area inequalities. The PDF gives the reduction, exact tests and replay inputs. [Zeng and Chen, pp. 196–197](https://doi.org/10.1007/978-3-642-21046-4_11) · [Dehbi and Zeng, Theorem 1.1](https://doi.org/10.1007/s11424-022-1220-7) · [Shen, Online Resource 1, Part C](https://doi.org/10.5281/zenodo.24471446)

## Verification

The fully instrumented replay closed all 3,685 original boxes and matched the eight integer counters for every case. The replay uses the submitted search code with runtime checks and an alternate exact corner evaluator. Independent implementations checked full coverage, selected exact exclusions, contact coefficients and all 165 attaining areas. The full theorem is computer-verified and independently machine-reviewed. Human expert review and a Lean kernel proof of the full theorem remain outstanding.

[Lean code](https://github.com/Toolbloxindex/solved-problems/tree/main/research/heilbronn-eleven-lean) for the partial Lean 4 verification.

## References

- K. F. Roth, *On a problem of Heilbronn* (1951), p. 198. [Original paper](https://doi.org/10.1112/jlms/s1-26.3.198)
- Peter Brass, William O. J. Moser and János Pach, *Research Problems in Discrete Geometry* (2005), §11.2, Problem 1, p. 443. [Problem source](https://link.springer.com/chapter/10.1007/0-387-29929-7_12)
- Michael Goldberg, *Maximizing the Smallest Triangle made by N Points in a Square* (1972), pp. 135–144. [Original construction](https://doi.org/10.1080/0025570X.1972.11976214)
- Nathan Sudermann-Merx, *From Global Optimization to Exact Coordinates* (2026), §6 and Appendix B, Table 14. [Version 3](https://arxiv.org/html/2603.11107v3)
- Christos Panorias, *An Exact Computer-Assisted Proof for Ten Points in Heilbronn's Triangle Problem* (2026), Theorem 1.1, Eq. (3), §§3 and 7–8. [Corrected version 1.1](https://doi.org/10.5281/zenodo.24186293)
- Zhekai Shen, *An equiareal flex governs the stability of the ten-point Heilbronn optimum*, Online Resource 1, Part C, pp. 8–9, and Online Resource 2, eleven-point basis masks (2026). [Proof supplement](https://doi.org/10.5281/zenodo.24471446) · [Software and certificates](https://doi.org/10.5281/zenodo.24464829)

## Credits and license

Goldberg supplied the attaining construction, Panorias supplied the affine method and split locations, and Shen supplied the contact basis masks. OpenAI Codex (GPT-6 family) assisted the mathematical analysis, checker, computations and exposition. Separate Codex sessions performed independent machine review. The author takes responsibility for the content as published.

License: text and PDF [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); code [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).

Third-party Lean provenance. [Leaps in Bounds repository](https://github.com/daniel-munro/leaps-in-bounds) · [MIT license](https://github.com/daniel-munro/leaps-in-bounds/blob/main/LICENSE).
