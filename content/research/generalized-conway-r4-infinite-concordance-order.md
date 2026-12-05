# Statement of results

## Theorem 1

For every integer $n\ne0$, the generalized Conway knot $C_{4,n}$ in the left panel of Figure 2 of Golla and Pinzón-Caicedo has infinite order in the smooth knot concordance group. Equivalently, every positive connected-sum multiple fails to bound a smooth disk in the standard four-ball.

## Corollary 2

Every nonempty connected sum of $C_{4,n}$ with parameters all of the same sign fails to bound a smooth disk in the standard four-ball.

The upper box in Figure 2 has $2n$ signed half-twists. The theorem settles the $r=4$ branch of Conjecture 1.4.

## Reduced obstruction for sums

Let $V(K)=\widetilde{\operatorname{Kh}}(K;\mathbb F_3)$, with the quotient by the basepoint dot and the unknot in grading $(h,q)=(0,0)$. Use Sano's quantum convention. Write $E=\mathsf e$, of bidegree $(-2,4)$, and $\delta=q+2h$. Sano's Theorem 5.42 for the ordinary Frobenius parameters $h=t=0$ requires a graded one-dimensional $\mathbb F_3[E]$-direct summand in $(0,0)$ if $K$ bounds a smooth disk (Sano 2026, Proposition 4.98, Remark 4.102 and Theorem 5.42).

The Stage 4 connected-sum calculation gives $E^3=0$ and identifies $E$ for a based connected sum with $E_K\otimes 1+1\otimes E_J$ on $V(K)\otimes V(J)$. To recall the argument, Corollary 4.90 identifies $E$ with Sano's chain operator $u_2$, the sum of ordered products of two signed reverse saddles from the based knot traversal. The odd passage maps lie in Sano's graded-commutative subalgebra, so their even pair products commute and square to zero. The cube vanishes in characteristic three. On based connected sums the complexes tensor over the marked-circle algebra, and quotienting by the dot gives the tensor product over the field. The traversal concatenates those of the factors. Products with one passage from each factor vanish in the sum because the sum of signed reverse saddles in each complete traversal is zero. Products internal to a factor retain its operator because each change of the starting color and each factor's constant Koszul sign appears twice (Sano 2026, Definition 4.16, Proposition 4.88 and Corollary 4.90), (Correia 2026b, Lemma 1) and (Dunfield, Lipshitz, and Schütz 2026, equation (2.3) and Lemma 2.15).

A homogeneous Jordan block of length $l$ has degrees $i,i-2,\ldots,i-2(l-1)$ on one diagonal. Its homological center is $i-l+1$. The interval multiplicities are intrinsic, as the rank formula in Section [2.2](#diagram-and-both-stabilization-bounds) shows. Call a block short when $l=1$ or $2$. If every factor of a nonempty connected sum has support on $\delta\le0$ and only strictly positive centers for short blocks on $\delta=0$, the same holds for the sum. Indeed, diagonal zero in the product requires diagonal zero in every factor. For block lengths $l,m$, let $E$ multiply by $z=a+b$ in $\mathbb F_3[a,b]/(a^l,b^m)$. A length-three factor makes this module free over $\mathbb F_3[z]/(z^3)$ with homogeneous basis $1,b,\dots,b^{m-1}$, by substituting $a=z-b$ when $l=3$. Tensoring with a singleton preserves length and adds centers. For $l=m=2$, the three vectors $1,a+b,2ab$ give the length-three block and $a-b$ spans a singleton of center the sum of the two centers. These vectors form a basis, since $a+b,a-b$ are independent in characteristic three. Induction excludes a singleton in $(0,0)$, and Sano's theorem excludes a smooth disk for the sum. This is the Stage 4 tensor argument applied to possibly different factors (Correia 2026b, Lemma 2).

## Diagram and both stabilization bounds

Take the Figure 2 left diagram for $n<0$, with lower half-twist counts $(5,-4,-5,4)$ and the upper box of length $k=2|n|$. The upper crossings are positive with antiparallel strands. The lower boxes have signs $(+,-,-,+)$ in the oriented diagram, with nine crossings of each sign. The basepoint is on the outside wire incident to the northwest corner of the first lower box. The exterior degree range is therefore $[-9,9]$. Adding a pair of upper crossings preserves the oriented strand matching. Relabel the first and third lower boxes and the second and fourth lower boxes, keeping their port orders, and rotate the upper box by a half turn in the plane. This preserves the exterior pairing and exchanges opposite lower twist labels, identifying the figure at $n<0$ with the mirror at $-n$. The planar diagram checks record this correspondence through $|n|=12$. The same port permutation establishes it for all lengths. Reflection preserves the disk test for every multiple (Golla and Pinzón-Caicedo 2026, fig. 2).

Use the ordinary normalized positive antiparallel two-strand complex from Stage 4, §3. It has a turnback $U\{-2j-1\}$ at each local degree $0\le j<k$, and a terminal through matching $I\{-2k\}$ at $j=k$. Its internal differential from $j$ to $j+1$ is $b-(-1)^{k-j-2}a$ for $j<k-1$, with dots on the top and bottom turnback arcs denoted by $a$ and $b$. The final map is the saddle. The normalization follows by stacking one crossing above the complex and cancelling the undotted coordinate of the intermediate circle against the identity component of the merge. The retained dotted coordinate has inclusion $t\mapsto(-at,t)$ and projection $(s,t)\mapsto t$. These send the old top dot to $-a$ and leave the old bottom dot fixed. Neck-cutting expresses fixed-boundary maps between turnbacks using $1,a,b,ab$. Evaluating the horizontal merge into the untouched terminal pair on $(-at,t)$ gives $b-a$, with the final saddle coming from that pair. The horizontal differential preserves the new cube row, so the vertical cancellation homotopy has $H\partial H=0$. The retained inclusion on low columns and the projection on row-zero input are the displayed formulas. The resulting recurrence verifies the stated full normal form, including its endpoint (Bar-Natan 2007, Lemmas 4.1 and 4.2) and (Correia 2026b, sec. 3 and Lemma 3).

**Support window.** When $k$ increases by two, the low turnback columns with indices below $k$ agree and the columns starting at two identify with the smaller complex shifted by $(2,-4)$, including the smaller terminal map. The shift is even in homological degree, so the exterior tensor signs agree. To compute homology in degree $s$ we use chain degrees $s-1,s,s+1$. The first comparison applies for $s\le k-11$, where the largest possible local index is $s+1+9<k$. The shifted comparison applies for $s\ge12$, where the smallest index is $s-1-9\ge2$. For $k\ge22$, the two intervals cover every $s$. The shifted comparison identifies the larger homology at $(s,q)$ with the smaller at $(s-2,q+4)$. Both comparisons preserve $\delta$, so support on $\delta\le0$ propagates.

**Short-block window.** Let $R_i^j$ be the rank of $E^j$ from degree $i$ to $i-2j$ along $\delta=0$. The count of blocks of length $l$ with top degree $i$ is

$$
R_i^{l-1}-R_{i+2}^{l}-R_i^{l}+R_{i+2}^{l+1}.
$$

This is inclusion--exclusion for Jordan intervals extending past either endpoint. For $l\le2$ and center $i-l+1\le0$, the highest possible source is $i+2\le3$. Adjacent chain degrees through 4 suffice. Their local indices are at most $4+9=13$, so the low comparison applies at $k\ge14$. In this window the Stage 2 transfer applies to whole ordered products of signed reverse saddles. Put the two inserted crossings first in the cube. Both their bits are zero on the retained inclusion, so any reverse saddle at a new crossing kills such a product. Old products lower local degree by zero, one or two and preserve both new bits. Each retained entry between old turnbacks undergoes the top-dot substitution twice, which restores it. Two new passages on each strand preserve the old passage order and colors. The external basepoint dot commutes with the transfer. Hence the ranks in the displayed formula agree, and the absence of short blocks with nonpositive centers propagates (Sano 2026, equations (4.10), (4.16), (4.19) and Corollary 4.90), (Correia 2026a, operator transfer) and (Correia 2026b, Lemma 4).

## Finite certificates and conclusion

For $1\le |n|\le12$ on the negative ray, the exact computation gives support on $\delta=-2,0$, of respective dimensions $112|n|$ and $112|n|+1$. Every short block on $\delta=0$ has center at least 1, with equality attained in each case. At $n=-11$ the two dimensions are $1232,1233$. The cut covers all smaller twists and the support seed $k=22$. It also includes $k=24$, an independent finite check past the support boundary. The support and short-block windows now establish both conditions in Section [2.1](#reduced-obstruction-for-sums) for all $n<0$. The tensor argument excludes a smooth disk for every positive multiple, and the mirror symmetry gives the other ray.

For example, at the support seed the ranks on diagonal zero in source degrees $0,1,2,3$ are

| Source degree | $R_i^0$ | $R_i^1$ | $R_i^2$ |
|--------------:|--------:|--------:|--------:|
|           $0$ |       6 |       0 |       0 |
|             1 |      10 |       2 |       0 |
|             2 |      18 |       6 |       0 |
|             3 |      26 |       9 |       2 |

The singleton multiplicity at degree zero is $6-6=0$. The length-two multiplicity at center zero is $2-2=0$. The full replay applies the rank formula at every supported degree.

*Proof of Corollary [2](#corollary-2).* For negative parameters apply the tensor argument of Section [2.1](#reduced-obstruction-for-sums) directly. For positive parameters reflect the entire connected sum and apply the negative result. ◻

# Computation

The first computation uses the cut-tangle YUI backend at commit `5fa6f2765db65763297a3497c6e5a03d07cf50fd`, built with Rust 1.96.0. Delooping and unit cancellation transfer the operator by Sano's algorithm (Sano 2026, Proposition 4.93, Corollary 4.94, Algorithm 6.1 and Remark 6.4(4)). The JSON Lines certificates store diagram digests, bigradings and the sparse scalar and marked-dot coefficients of the differential and operator. The residual differential is a multiple of the dot, so the scalar part of the operator gives the action on reduced homology. The verifier checks map degrees, $dE=Ed$ before the quotient and $E^3=0$ on the quotient. The twelve YUI cases used 398.79 CPU seconds and 66,836 KiB peak RSS.

The second implementation builds the five-box complexes from the signed lengths and exterior wires using dotted Frobenius maps. It computes the based traversal, local reductions and glued differential and action without YUI or saved matrices. It checks $d^2=0$ and $dE=Ed$. For $A=E^j$, it computes the rank on homology by starting with the rank of $(x,y)\mapsto(dx,Ax+dy)$, where $dy$ ranges over target boundaries. Subtracting the rank of $d$ on $x$ and the target boundary rank gives the induced rank. The computation checks $E^3=0$ on homology. All bigraded dimensions and the ranks of $E$ and $E^2$ match the first computation for the twelve twists. Two reconstructions agree on the homogeneous Jordan intervals. The five-box run used 83.66 CPU seconds and 55,124 KiB peak RSS under Python 3.14.4 on an Intel Core i5-10400.

The independent AI review used a separate rank routine with the five-box constructor. It tracked images of cycles during elimination, reduced them modulo target boundaries, matched both original paths and tested $n=-13$ and the comparison windows at their endpoints. This used 93.46 CPU seconds and 83,664 KiB peak RSS. An additional YUI run reversed crossing-order ties at $n=-1,-7,-11$ and matched all induced ranks. It used the same YUI backend and took 117.76 CPU seconds with 76,040 KiB peak RSS.

From the extracted certificate archive, run the following to replay the frozen ranks on Python 3.14.4.

    nice -n 10 sha256sum --check data/stage5-sha256.txt
    nice -n 10 python3 -I -B code/stage5_verify.py > replay.json
    cmp replay.json data/stage5-verification.json

The archive's `REPLAY.md` gives the five-box and independent rank regeneration commands, as well as a pinned YUI build and replay. The GitHub release path is .
