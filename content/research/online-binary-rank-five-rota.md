A position after $k$ rows consists of the five $k$-dimensional column spans, $U_1,\ldots,U_5$. An assignment of an incoming basis is legal if each vector lies outside its matched span. It raises every span dimension by one. A dependence at any level persists to the final column, so the spans determine all possible continuations.

The level-five position is winning. At each earlier level a position is winning exactly when every incoming basis admits a legal assignment to a winning successor. This follows by induction on the remaining rows. A common invertible map and a column relabelling preserve this recurrence. The strategy tests permutations in a fixed order and takes the first winning reply in the original coordinates.

At level four, independent normals to the five hyperplanes give an invertible matrix of evaluations on any incoming basis. A nonzero determinant term supplies an assignment. Dependent normals give a common nonzero vector, and any basis containing it defeats the position. This is the binary rank-five instance of Bollen's Theorem 4.2.

| Rows assigned | Column-span orbits | Winning | Losing |
| ---: | ---: | ---: | ---: |
| 0 | 1 | 1 | 0 |
| 1 | 16 | 1 | 15 |
| 2 | 390 | 93 | 297 |
| 3 | 390 | 85 | 305 |
| 4 | 16 | 1 | 15 |

The certificate covers all 813 orbits, including positions outside legal histories. The primary checker builds the ordered orbit tree by successive stabilizers, then identifies orbits connected by adjacent column swaps. It checks all 83,328 possible row bases at each winning representative. For losing representatives below level four it checks a supplied basis against all 120 permutations. A Burnside count checks orbit totals separately. The independent review reconstructs the multiset orbits by normalizing each possible first subspace and enumerating its stabilizer. It checks all 15,082,368 winning state and input pairs and all 632 losing records. The empty position is winning, which proves the theorem.

For the corollary, normalize a binary representation on the ordered first basis $B_1=(b_1,\ldots,b_5)$. The $j$-th coordinate of an arriving element $x$ is one exactly when $(B_1\setminus\{b_j\})\cup\{x\}$ is independent. These queries use only the first and arriving rows and recover consistent coordinates throughout. Apply the vector strategy and transport each assignment back to its labelled elements, including parallel copies.
