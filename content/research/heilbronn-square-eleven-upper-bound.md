### Boundary reduction and strip inequalities

The following three families suffice. In each row the unnamed points are arbitrary square points, with the displayed support parameters in $[0,1]$.

| Family | Support points | Additional order | Free points |
|---|---|---|---:|
| F4 | $(0,0),(1,0),(0,b),(f,1)$ | none | 7 |
| F5 | $(0,0),(0,b),(d,0),(1,e),(f,1)$ | $e\le b,\ f\le d$ | 6 |
| F6 | $(0,a),(0,b),(c,0),(d,0),(1,e),(f,1)$ | $a\le e\le b,\ c\le f\le d$ | 5 |

Panorias v1.1, §§3.2–3.4, normalizes by mapping a minimum enclosing parallelogram affinely to the square, increasing all triangle areas by the same factor or preserving them. A horizontal shear to an endpoint of the interval of minimizing shears makes a vertical side flush. The analogous vertical shear preserves that flush side and makes a horizontal side flush. The one-sided derivatives of the widths at the minimum give overlap of the two opposite contact intervals in each direction. Reflect to put the longer spans on the left and bottom. They each have two points, and the shorter opposite contact span has an endpoint inside the selected longer one. This produces the indicated orders. The contact coincidences give F4, F5, F6 or the three corners $(0,0),(1,0),(0,1)$, as in Panorias's §3.4. This part uses no count of interior points.

In the last case let $\tau=\min_{x_i>0}(1-y_i)/x_i$. If $\tau<1$, the determinant-one map $(x,y)\mapsto(1-y-\tau x,x)$ sends the square points into the square and the three corners and a minimizer into the F4 support pattern. If $\tau=1$ the remaining eight points lie strictly inside the corner triangle. Its triangulation on the eleven points has 17 faces of total area $1/2$, so a face has area at most $1/34$. This excludes that case at the theorem's threshold. The reduction and this adjusted count prove exhaustiveness for eleven points. [Panorias v1.1, §3 and (5)–(11)](https://doi.org/10.5281/zenodo.24186293).

Each normalized family has a flush pair on the left and one on the bottom. Write $L$ and $B$ for real upper bounds on their separations over a support box. A counterexample forces every point outside the left pair to have $x>r/L$, and every point outside the bottom pair to have $y>r/B$, by taking the pair as a triangle base. If $L\le r$ or $B\le r$, there is no counterexample. Otherwise, each single strip contains nine points, hence contains an eight-point subset. The intersection contains eight points for F4 and F5 (pairs share a corner), and seven for F6 (pairs are disjoint). Let $u_8=181/2500$ and $u_7=7/80$. The published smaller-square results [Dehbi–Zeng, Theorem 1.1](https://doi.org/10.1007/s11424-022-1220-7) and [Zeng–Chen, pp. 196–197](https://doi.org/10.1007/978-3-642-21046-4_11) give $\Delta_8=(\sqrt{13}-1)/36<u_8$ and $\Delta_7<u_7$. An affine rescaling transfers a smaller-square upper bound to a rectangle by multiplication by its area. Thus a counterexample requires
$$
u_8(1-r/L)>r/2,\qquad u_8(1-r/B)>r/2,\qquad
u_k(1-r/L)(1-r/B)>r/2,
$$
where $k=8,8,7$ in F4, F5, F6. These tests are used by cross multiplication. The strip argument adapts [Panorias v1.1, §4 and (12)](https://doi.org/10.5281/zenodo.24186293). The checker also rounds the lower bounds $r/L,r/B$ down to the current endpoint grid and intersects the appropriate coordinate intervals. The two small-point results are imported mathematical premises.

### Exact box-cover proof

**Outer cover.** The support coordinates start in full unit cubes of dimension 2, 4 and 6. The numerical split locations come from the three Panorias v1.1 archive states. The replay starts at the full cubes and constructs both closed children at each split, checking every midpoint is strictly interior and every split is consumed. It uses no closure label or leaf proof from those archives. Each reconstructed leaf is decided from the eleven-point constraints below. When a leaf is unresolved, the checker may bisect its widest support interval and require both children to close.

**Determinant cuts.** Coordinates of every interval endpoint are integers divided by $Q=65536$. The determinant is affine in each of its six scalar inputs, so its extrema on a Cartesian box occur at corners. See [Panorias v1.1, Lemma 7.1](https://doi.org/10.5281/zenodo.24186293). At scale $Q$, a determinant corner value is integral and may be compared with $\lfloor rQ^2\rfloor$. The fast routine tries a center expansion and, when needed, obtains exact extrema by taking all corner pairs of the first two points and optimizing the two affine coordinates of the third separately. In the audit build every accepted cut is also checked with all corners and the shoelace determinant.

**Cell assignment.** Cover the whole square with $32\times32$ closed cells. Two free points occupying the same cell have absolute determinant at most $2/32$ with any third square point, by expanding along their difference vector. Since $2/32<r$, we can assign distinct cell labels to all free points of a counterexample, including points lying on cell boundaries. Remove a candidate cell if its intersection with the strip bounds is empty or a determinant with two support points is uniformly small. Remove an edge if a determinant with one support point and two cells is uniformly small. With three free cells, remove a triple if their point boxes have a uniformly small determinant. All these conditions are necessary, and using whole cells for pair and triple tests weakens the cuts safely. Free labels are interchangeable, so enumerate cell IDs in increasing order. After selecting a cell, intersect the remaining candidates with its neighbor set and with the compatible triple masks for it and each earlier cell. Too few candidates, or a proper coloring of the remaining pair graph with fewer colors than required points, excludes the branch. The greedy coloring constructs each color class by removing neighbors of every selected member from that class.

**Partial assignments and local boxes.** A partial choice of cells restricts the assigned points to their intersections, and retains the support boxes. The checker may rule it out by the strip, order and signed determinant contractions. At a complete assignment, all intervals are checked by the same rules and the direct determinant test. If needed, split the widest coordinate interval into two closed children. Every combination of visited cells is either excluded by an exact test or accounted for in this recursion. Search limits cause an unresolved status and may trigger more outer splitting. A family counts as closed only if all initial leaves close.

**Signed contraction.** Write the determinant at integer scale $2Q$ as
$$
V+\sum_j g_j h_j+E(h),\qquad |h_j|\le w_j,\qquad
|E(h)|\le q.
$$
Here $V$ is its center value, $g_j$ are the six derivatives at the center, $w_j$ are the interval widths at scale $Q$, and $q$ is the sum of products of the relevant horizontal and vertical radii in the six bilinear terms. The quantity $S=\sum_j|g_j|w_j$ bounds the linear variation. Set $T=\lfloor 4rQ^2\rfloor$. If $|V|+S+q\le T$, the box is excluded. If $|V|-S-q\ge -T$, choose the sign so the center is nonnegative. Then throughout the box the opposite signed determinant is at most $T$ and cannot exceed $4rQ^2$. A counterexample therefore needs the chosen signed value to exceed $T$. After changing the signs of $V$ and $g$ if needed, this gives the necessary bound
$$
g_j h_j > T - V - q - (S-|g_j|w_j).
$$
A positive $g_j$ gives a lower coordinate endpoint and a negative $g_j$ an upper one. The checker rounds outwards, including for negative numerators. In the audit build, every discarded slab through the rounded cut endpoint is also checked for $|D|\le r$ by shoelace at all rectangle corners. This check is performed after any earlier coordinate restrictions in the same pass, so sequential slab discards together are sound.

These rules cover every configuration whose minimum triangle area exceeds $r/2$. Successful exhaustion of each of the three support trees therefore proves Theorem 1.

### Computation and replay

The exact checker closed all 240, 838 and 2,607 support leaves in F4, F5 and F6.
The independent AI review reconstructed the complete support partition,
replayed every leaf and matched every counter. Separate rational oracles
tested the strip and determinant cuts and exhaustive combinations checked
the graph search on small cases. The reduction and the imported seven- and
eight-point bounds were checked by reading their sources. The PDF gives
the replay commands and the archive contains the checker and review.
