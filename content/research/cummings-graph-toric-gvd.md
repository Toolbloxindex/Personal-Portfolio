## A basis from paths and cycles

Let $I_G$ be the kernel of the map sending the variable for edge $ij$ to $x_ix_j$. Write $A_i,B_i$ for the products of odd- and even-position edges of a cycle rooted at $u$. Write $C_j,D_j$ for the corresponding products at $v$. Put the odd-position blocks first in a lexicographic variable order. With $t$ the variable for $uv$, the two-root basis includes the same-root swaps and the cross-root binomials $A_iC_j-B_iD_jt^2$. When $u,v$ are in the same part of the core $H$, include $A_iP_v-B_itP_u$ and $C_jP_u-D_jtP_v$ for every simple path from $u$ to $v$ in $H$. Here $P_u,P_v$ are the products of the odd-position edges read from the indicated endpoint.

To see why these suffice, subtract two exponent vectors with the same vertex degrees. On the core, orient each positive difference from one bipartition part to the other, and each negative difference in reverse. Use the absolute values as flow multiplicities. An imbalance at a root forces a directed path out of a source into a sink. The resulting alternating path gives one of the displayed leading terms. With no imbalances, the bipartite core relations handle the remaining difference. The square-free leading terms thus leave at most one standard monomial per fiber.

## Splitting a cycle block

At the first edge of a cycle block, the deletion $N$ removes that cycle and the link is $N+XM$, where $X$ is the product of its remaining odd-position edges. In the same-part two-root case, $M$ is the sum of disjoint cycle-product ideals and a link of $I_{H^+}$, where $H^+$ adds a new two-edge path from $u$ to $v$. That link is covered by the bipartite path-ordered-matching theorem. The height of the proper link is one above the deletion height in the nondegenerate cases. This lets the decomposition continue through the remaining variables of the block.

For three roots, split first at the cycles at the common neighbor $w$. The basis also contains $U_kt-V_kpq$, where $U_k,V_k$ are the cycle products at $w$ and $p,q$ are the variables of $uw,vw$. In the flow argument a path from $v$ reaching $w$ can be extended along $wu$ without changing its odd-position edges. The link at a $w$-cycle is controlled by the core ideal and monomials with disjoint supports. Removing the $w$-cycles leaves the two-root case.

The PDF gives the complete basis and the proof of the link heights. It also gives a direct proof of the known normality obstruction when the two roots are nonadjacent.
