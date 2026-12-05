Let $S_n$ be the cyclically ordered balanced lists of nonzero values in $\mathbb F_5$, with $n\ge3$. For a partition $P$ of the terminal positions, let $\chi_P(s)$ be 1 when each block of $P$ has total value zero and 0 otherwise. Let $W_n$ be their real span. A boundary is good if it extends to a nowhere-zero flow on the cycle, and bad otherwise. The cycle edge values have the form $x+p_i$, where $p_i$ are the cyclic prefixes and $x$ is free. Good boundaries are exactly those with a missing prefix residue.

### Why universal count equalities give the incidence space

Inclusion–exclusion on zero internal edge values expresses each exterior-flow count vector as a linear combination of the partition columns. For each internal spanning subgraph, flows with prescribed demands exist exactly when every connected component has zero total demand. On those demands their number is the size of one fixed kernel. Conversely every nonsingleton partition column is realized by a marked graph with a vertex for each block and one edge per terminal to the mark. Such a graph is bridgeless. The universal homogeneous equalities for unrestricted networks are therefore exactly the linear equations of $W_n$.

### Exact length-12 witness and lift

The certificate is an integer linear combination of dihedral orbit sums of partition columns. Both exact replays verify zero on all 5,697 good orbits and strict positivity on all 29,825 bad orbits. One checker uses integer lower bounds on the bad-orbit sums, with minimum floor-sum 309,004,697,674. The independent checker reconstructs 61,638,150 incidences and evaluates the sums in arbitrary-precision integers.

Merge two adjacent terminal values, extending the evaluation of a shorter vector by zero when their sum vanishes. The pullback of a partition column is the difference of two columns, with the old terminal pair either kept in its merged block or split off as a zero-sum pair. An allowed merge deletes one prefix position whose neighbors differ. In a proper cyclic word using all five residues, of length greater than five, some repeated residue has unequal neighbors. If singleton and repeated residues both occur, take an adjacent repeated position next to a singleton. If every residue recurs and each position has equal neighbors, the word would have period dividing two. Thus every longer bad boundary permits an allowed deletion that stays bad. Summing all merges lifts the integral witness, preserving dihedral invariance, zero on good boundaries, and strict positivity on every bad boundary.

### Why lengths 3–11 force vanishing

At length 11 the dihedrally invariant incidence space has dimension 1,699 by the Fourier and character calculation. Good rows already have rank 1,699 modulo 2, yielding a nonzero integer minor of that size. The restriction to good rows is injective on the real invariant space. Dihedral averaging preserves nonzeroness of any nonzero nonnegative vector, hence there is no such vector vanishing on good rows. A shorter witness would lift to a nonzero one by splitting one nonzero entry at a positive coordinate and then summing all merges, contradicting the length-11 conclusion.

### Consequence for one-edge contraction

On a bad boundary a specified contraction admits a flow exactly when the deleted prefix position is the only one with its residue. Every specified edge has some such bad boundary, using cyclic words with a singleton in that position. The witness has strictly positive total on every replacement support meeting the bad set, simultaneously. This rules out Li's proposed nonnegative Farkas certificate for each contraction from length 12 onward. The full article gives the exact certificate format, rank calculation, replay instructions and limits for graph-level conclusions.
