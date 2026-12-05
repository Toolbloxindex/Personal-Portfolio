### The horizontal cutoff

Contract the four lower two-strand boxes of signed lengths $(r+1,-r,-r-1,r)$ to through and horizontal terms using dotted delooping and Gaussian elimination. Let $(a,b,c,d)$ be their local degrees. Positive through terms occur at $a=0$ or $d=0$, and negative through terms occur at $b=r$ or $c=r+1$. The upper horizontal closure has two circles when all four terms are horizontal. Otherwise the number of circles is the number of through terms.

At fixed $h\le-2$ on the unknot diagonal, the total lower degree is $t=h+2r+1$. The two negative endpoints cannot both occur. Put $x=r-b$ and $y=r+1-c$. A target with no positive through term has $a,d\ge1$ and $x+y=a+d-h\ge a+d+2$. Order these targets by $(W,-a-d)$, where the incoming marginal costs of $W$ in box order are $(a,x,y,d)$. The function $W$ is the sum of those marginal costs along the four coordinate axes. Write $u=\min(a,d)$.

If $x,y>u$ and $u=1$, the predecessor with the smaller positive degree set to zero splits the marked circle. Its internal dot arrows vanish and the reduced saddle gives a unit coefficient at the desired target. If $x,y>u$ and $u\ge2$, decrement that positive degree. The other positive arrow costs more, while either negative arrow costs at least $u$ and in a tie has smaller output $a+d$. If $\min(x,y)\le u$, decrement the negative box of smaller deficit. Its degree is positive by $t\le2r-1$. The other deficit is at least $u+2$, so every competing arrow costs more. A negative endpoint merge still has a unit coefficient on the undotted source. In each case the desired target is the first output. Eliminating in reverse order gives every such target as a boundary.

When a target has a positive through term, it must have one negative through term. Replace that negative endpoint by its last horizontal term and dot every unmarked circle. Internal dot arrows vanish. The other negative endpoint cannot compete, since its predecessor degree would force $h\ge-1$. The endpoint split gives the desired target with unit coefficient. A competing positive endpoint can contribute only to the class of targets already eliminated. This proves the cutoff. The upper filtration shifts horizontal columns by $(j,-2j)$ and ends in shifted unknot homology. The columns are supported on diagonals $-2,0$, and the tail $F^2$ of columns $j\ge2$ has no diagonal-zero class below $h=1$.

### Why two columns suffice

For an upper box with $k=2|n|$ crossings, the two passes in the based traversal have signed reverse-saddle words $(A_1,\ldots,A_k)$ and $(-A_k,\ldots,-A_1)$. Terms of Sano’s ordered sum using two upper saddles cancel by anticommutation and $\Xi_k^2=0$, where $\Xi_k=\sum A_i$. If the first exterior word sums to $L$, its complement sums to $-L$. The mixed term is $2\Xi_k L$ and lowers the upper degree by at most one.

At $k=2$, the two degree-one terms have a common incoming undotted coordinate. After cancelling it, projection is $(u,v)\mapsto v-u$. The two reverses from the terminal term have equal coefficients because the cube sign compensates for the opposite traversal sign. They project to zero. When another crossing is prepended, the retained inclusions lie in the new zero row, where the contracting homotopy vanishes. The new reverse kills them, and old reverses transfer through the old contraction first. Thus the entry from column two to one stays zero. Two insertions restore the old traversal signs and dot substitutions on the retained terms. The quotient $Q_r$ by $F^2$ therefore carries the same differential and induced $E$ at every negative twist. See Sano’s equation (4.16) and Propositions 4.88, 4.93 and 4.101 for the action, its transfer and the reduced quotient.

On diagonal zero, the homology map to $H(Q_r)$ is onto since the next degree at fixed $q$ is on diagonal two, absent from $H(F^2)$. It is an isomorphism at $h=0,-1$ by the cutoff for the tail. It commutes with $E$ and $E^2$. The full maps thus have the same ranks and target dimensions as the two quotient maps.

### The order obstruction and seeds

In characteristic three, $E^3=0$. On a reduced connected sum, $E$ acts as $E\otimes1+1\otimes E$ since the complete reverse-saddle sum on each factor is zero. A length-three Jordan block tensored with any block gives only length-three blocks. A pair of length-two blocks gives a length-three block and a singleton whose homological center is the sum of their centers. Surjectivity of $E^2$ onto degree $-1$ removes short blocks meeting that degree, and surjectivity of $E$ onto degree zero excludes a singleton there. All short blocks on diagonal zero therefore have positive center. Nonpositive diagonal support and this center property persist in every positive tensor power. This excludes the degree-$(0,0)$ unknot summand required by Sano’s Theorem 5.42 for a smooth slice disk. Mirroring gives the conclusion at positive twists.

At $n=-1$, the pairs below give (rank, target dimension) over $\mathbb F_3$.

| $r$ | $E$ | $E^2$ |
|---:|:---:|:---:|
| 3 | (4, 4) | (1, 1) |
| 4 | (6, 6) | (2, 2) |
| 5 | (7, 7) | (2, 2) |
| 6 | (9, 9) | (3, 3) |

### Jones breadth

For $s=|n|$, let $D=-A^2-A^{-2}$ and let $H_r$ be the bracket of the upper horizontal closure with a factor $D$ per circle. Adequacy at both monochromatic states gives endpoints $\pm(8r+4)$ for $H_r$. The through closure has bracket $D$. The negative full twist has eigenvalues $A^{-2}$ and $A^6$ on the through and turnback channels, so the bracket is $A^{-2s}D+(A^{6s}-A^{-2s})H_r/D$. Its extreme exponents are $-8r-2-2s$ and $8r+2+6s$. Removing one circle factor and passing to the Jones variable gives breadth $4r+2s$. The exact proof and certificate archive give the diagram conventions, the local contraction and the integer bracket checks.


[Full frozen proof](https://github.com/Toolbloxindex/solved-problems/blob/a9ec4b59b7164260bf910a5f6c40f4e1410b08b1/research/generalized-conway-r3-infinite-concordance-order/v2/STAGE-7-UNIFORM.md) · [Precedence and earlier branches](https://github.com/Toolbloxindex/solved-problems/blob/a9ec4b59b7164260bf910a5f6c40f4e1410b08b1/research/generalized-conway-r3-infinite-concordance-order/v2/novelty.md)
