For a fixed odd $m\ge5$, define $f(m)$ to be the least $n_0$ such that $R(T_n,C_m)=2n-1$ for every $n\ge n_0$ and every $n$-vertex tree $T_n$. The matching lower bound at each exact threshold follows from the path–cycle Ramsey formula of Faudree, Lawrence, Parsons and Schelp. [Path-cycle Ramsey numbers, pp. 269–277](https://doi.org/10.1016/0012-365X(74)90122-8)

### Uniform bounds

The block argument starts with a coloring of $K_{2n-1}$ with no red $T_n$. The Erdős–Sós theorem bounds the red edge count. Brandt’s short-cycle theorem forces a putative blue counterexample to concentrate its edges in a large nonbipartite block. The comparison with the long-cycle stability templates shows that their red complements admit the required red embeddings in the stated range. This gives the block criterion and the uniform bound $\lceil(2+\sqrt2)m/4\rceil$. A separate proof combines the red edge margin for nonstar trees with the odd-cycle extremal classification to give the square-root bound. [Brandt, author's preprint, Theorem 2](https://ftp.mi.fu-berlin.de/pub/math/publ/pre/1995/pr-a-95-24.ps) · [Füredi, Kostochka, Luo and Verstraëte, Theorem 2.2](https://arxiv.org/pdf/1704.02866v1#page=3) · [Füredi and Gunderson, Theorem 1](https://arxiv.org/pdf/1310.6766#page=3)

### Exact finite thresholds and the cycle-exchange bound

The proofs at lengths 15 through 21 use the closure of the graph on a longest blue cycle. Spanning paths in that core bound how vertices outside the cycle can attach to it. The length-15 proof treats the exact 96-edge equality case. At length 17, an enumeration of 6,665 represented cores leaves three non-Hamiltonian cases for the endpoint checks. At length 19, the deficit analysis leaves nine profiles. At length 21, the argument reduces to 94 necessary profiles and 88 representative cores. [Ma and Ning, Lemmas 2.5 and 2.7](https://arxiv.org/pdf/1708.00704v2)

For odd $m\ge1000$, the proof exchanges two edges of a Hamilton cycle in the closed core. This controls the number of blue attachments from the exterior. Trimming vertices with high blue attachment degree leaves enough room to embed the red tree greedily. The bound holds for every $n\ge\lceil17071m/20000\rceil$.

The article gives the full proofs, including the Hamilton-connected subgraph criterion and the earlier interval at 15. Section 11 and the accompanying replay guide list the input files, commands and exact outputs for the finite computations.

Third-party Lean provenance — [tadamcz/erdos548](https://github.com/tadamcz/erdos548), Apache-2.0.
