Project each basis injectively to its parallel classes and keep the row labels. An independent column lifts by taking the labelled occurrence of each class. For offline packing first restrict to the union of the five rows.

In the fixed simple host $N$, arrange the first four rows into independent columns $C_j$ and write $H_j=\operatorname{cl}_N(C_j)$. A fifth basis $B$ can complete column $j$ using any element of $B\setminus H_j$. Hall’s theorem gives a completion precisely when $|B\setminus\bigcap_{j\in J}H_j|\ge |J|$ for each nonempty set $J$ of columns. Since an independent set spanning an intersection extends to a basis of $N$, the greatest possible intersection size with a fifth basis is the rank of the intersection. Therefore the grid works for every fifth basis of $N$ exactly when
$$
r_N\!\left(\bigcap_{j\in J}H_j\right)\le 5-|J|
\qquad(\varnothing\ne J\subseteq\{1,2,3,4,5\}).
$$

On five to eight points the dual rank ranges from zero to three. The host census enumerates simple duals, using line systems in rank three, adds all parallel multiplicities and loops, and keeps only simple complements. When adding a point in rank three, the enlarged old lines are disjoint, with two-point lines implicit. The rank-raising case starts with a single line. An independent census by modular cuts gives the same isomorphism classes and matches the counts of Mayhew and Royle.

| Host points | Hosts | Four-row multisets | Orbits |
|---:|---:|---:|---:|
| 5 | 1 | 1 | 1 |
| 6 | 4 | 246 | 19 |
| 7 | 22 | 70,504 | 2,217 |
| 8 | 217 | 33,284,811 | 4,582,658 |
| **Total** | **244** | **33,355,562** | **4,584,895** |

Each four-row multiset is covered up to a point automorphism. Reordering labelled rows preserves the transversal property, and a common column permutation sorts the first row. The compressed certificate provides three permutation indices per orbit representative. The main checker validates each decoded grid with the 31 intersection-rank tests and cross-checks the orbit counts with Burnside’s lemma. A separate checker validates the same grids by direct matching against each fifth basis, for 215,853,228 cases. This proves the fixed-host statement, and projection to parallel classes then gives the offline partition.
