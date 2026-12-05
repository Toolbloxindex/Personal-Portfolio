### Reduction to three boundary families

Write $r=1/12$ for twice the ordinary-area threshold. A strict counterexample would require $|\det(B-A,C-A)|>r$ for all 165 triples. A minimum enclosing parallelogram maps affinely to the unit square with area multiplier at least one. Endpoint shears give flush sides on the left and bottom. Opposite contact intervals overlap, as follows from the one-sided derivatives of the widths at the minimum. Reflections, relabeling and corner coincidences give the three families below. [Panorias v1.1, Theorem 3.1 and §§3.2–3.4](https://doi.org/10.5281/zenodo.24186293) · [Correia v1.0, boundary reduction](https://doi.org/10.5281/zenodo.24876835)

| Family | Support points | Orders | Free points |
|---|---|---|---:|
| F4 | $(0,0),(1,0),(0,b),(f,1)$ | none | 7 |
| F5 | $(0,0),(0,b),(d,0),(1,e),(f,1)$ | $e\le b,\ f\le d$ | 6 |
| F6 | $(0,a),(0,b),(c,0),(d,0),(1,e),(f,1)$ | $a\le e\le b,\ c\le f\le d$ | 5 |

In the remaining case three specified corners are occupied. An area-preserving shear either gives F4 or puts all points in their corner triangle. In the latter case the triangulation on the eleven points has 17 faces of total area $1/2$, so a face has area at most $1/34$. This is below the theorem's threshold.

For upper bounds $L,B$ on the two flush-pair lengths, a strict counterexample requires $x>r/L$ outside the left pair and $y>r/B$ outside the bottom pair. A base of length at most $r$ already gives a triangle of area at most $r/2$. Each strip has nine available points and can use the eight-point cap scaled by its rectangle area. Their intersection contains eight points for F4 and F5, and seven for F6. These exclusions use the exact rational upper bounds $181/2500$ and $7/80$ from the published eight- and seven-point results. [Panorias v1.1, §4, (12)](https://doi.org/10.5281/zenodo.24186293) · [Dehbi–Zeng, Theorem 1.1, p. 2453](https://doi.org/10.1007/s11424-022-1220-7) · [Zeng–Chen, pp. 196–197](https://doi.org/10.1007/978-3-642-21046-4_11)

### Exact exclusion of the supported configurations

The split locations from the corrected ten-point archives cover the support parameter cubes with 240, 838 and 2,607 closed boxes. The replay reconstructs both children of every split and uses only the split locations. The determinant is affine separately in its six scalar inputs, so its extrema on each coordinate box occur at corners. Exact shoelace corner tests audit every accepted determinant cut and every discarded slab in signed interval contraction. [Panorias v1.1, Lemma 7.1 and §§7–8](https://doi.org/10.5281/zenodo.24186293)

Two free points in the same closed $32\times32$ grid cell would give absolute determinant at most $2/32$ with any third point. Because $2/32<r$, a strict counterexample uses distinct cell labels even on grid lines. Tighten the shared support box using the strip restrictions and signed determinant contractions. For each candidate cell apply the necessary inequalities again to a fresh copy of the supports and one free point in that cell. Its remaining rectangle contains that free point in every counterexample using the cell. Pair tests use the shared support box and the clipped rectangles. Triple tests use the original cells and therefore also cover their subrectangles.

Increasing cell labels cover all assignments. Pair and triple filters and a coloring bound rule out incompatible extensions. At each complete assignment the checker refines the clipped rectangles with the support box and checks both children of each split. A support box closes only when all its possible assignments are excluded. The initial runs closed all F4 and F5 boxes and all but two F6 boxes. A deeper retry closed both, exhausting all 3,685 input leaves. The article gives the contraction formulas, numeric scales and replay commands.
