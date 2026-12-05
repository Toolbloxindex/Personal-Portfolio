### Fourier identification of the full space

Let $A_n$ be the incidence matrix of balanced nonzero vectors $s\in(\mathbb F_5^\times)^n$ against set partitions $P$ of the positions. Its entry is 1 if the coordinates of $s$ sum to zero on every block of $P$, and 0 otherwise. In the five-color permutation representation of $S_5$, equality-pattern indicators span the invariant tensors. Project each tensor factor to the zero-sum subspace $V$. In additive Fourier coordinates the projection drops zero frequencies, and the Fourier coefficient of the constancy indicator for $P$ is $5^{|P|-n}A_n(s,P)$. Hence the full incidence rank is $\dim (V^{\otimes n})^{S_5}$, namely

$$\frac{4^n+10\,2^n+20+44(-1)^n}{120}.$$

### Comparing the cycle rows

A boundary extends to the cycle exactly when its cyclic prefix sums omit some residue. Proper cyclic colorings on four colors, counted for each possible missing residue and then identified under translation, bound the number of labelled good boundaries by $3^n+3$. Scaling by nonzero residues identifies four good boundaries per incidence-row representative. The full rank exceeds $(3^n+3)/4$ at every length $n\ge12$.

Dihedral orbit sums identify the averaged column space with $(V^{\otimes n})^{S_5\times D_n}$. Its dimension is an average of mixed traces: for each terminal cycle of length $\ell$ the factor is $\operatorname{fix}(\sigma^\ell)-1$. Exact trace and Burnside calculations handle $n=12,13,14$; elementary exponential bounds handle every $n\ge15$. At length 12 the averaged full rank is 6,226, against only 5,697 cycle-extendible orbits.

### Two-pair replacements at length 12

In a simple connected cyclically 6-edge-connected cubic graph with a shortest 12-cycle, replacing any two disjoint terminal pairs by edges and carrying the other eight terminals on an eight-cycle in order gives a smaller connected bridgeless graph. The cut proof uses that a putative cut of size at most one, after contracting the new cycle, comes from an original cut of size at most five. Its side away from the cycle is then a forest, whose cubic degree sum contradicts the putative cut size.

Every one of the 1,485 labelled pair choices admits a boundary that fails to extend to the original cycle. All 84 dihedral orbits give an integer union-incidence matrix of rank at least 5,698 modulo 2, strictly greater than the rational upper bound of 5,697 for the original cycle matrix. Thus none of these replacements satisfies the averaged span inclusion. The remaining positivity-aware exterior-count criterion is not ruled out.
