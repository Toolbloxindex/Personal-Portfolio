[Hobkirk](https://arxiv.org/abs/2610.09422v1) developed canonical folded surfaces and the folded Thurston norm. His Theorem 4.21 computes the mod-three norm for $L(3n,1)$, yielding the initial lower bound of $n$ tetrahedra in Corollary 8.1. [Hobkirk and Spreer](https://arxiv.org/abs/2611.41185v1) proved $c(L(3n,1))=3n-3$ for $n\ge2$ (Theorem 1.1), establishing layered minimality. The contribution here for odd $L(3n,2)$ is uniqueness, following the earlier count and equality reduction for that family.

## Proof outline

Put $m=(n-1)/2$. The [earlier count theorem](https://doi.org/10.5281/zenodo.24876721) gives a minimum of $3m$ tetrahedra. The [equality theorem, Theorem 2 and §§1–3](https://doi.org/10.5281/zenodo.24877453) normalizes any minimum by size-preserving octahedral moves and gives a connected mod-three cut surface of genus zero or one. That reduction uses [Hobkirk’s canonical folded surfaces](https://arxiv.org/abs/2610.09422v1) and adapts [Hobkirk and Spreer’s tetrahedron types, surplus inequalities, and normalization](https://arxiv.org/abs/2611.41185v1). Its planar conclusion identifies the starting triangulation with the minimal layered triangulation. We exclude genus one.

### Reduce the binding graph

In genus one the normalized one-vertex triangulation has $m$ blocks, each comprising a quadrilateral tetrahedron and two branched tetrahedra. Each block contains one zero edge. The branched tetrahedra meet in cyclic bindings. Regard the bindings as vertices and the blocks as edges of a connected graph of first Betti number two. A leaf would expand to a one-ended chain. [Burton's Theorem 4.6 and its last proof paragraph](https://arxiv.org/html/math/0604584#S4.SS2) then force a configuration incompatible with orientability or graph rank two. Suppressing all bivalent vertices leaves a bouquet of two loops, a theta graph, or two loops joined by an edge.

### Count the nonzero edge circuits

There are two oriented block maps and three shifts at each binding link. At a bivalent binding, unequal shifts would make all integral first homology a quotient of $\mathbb Z/3$. The two shifts therefore agree, and twistedness gives common shift 1 or 2. A path of blocks has one of three exposed edge matchings. A path of $k$ blocks contributes $2(k-1)$ internal circuits in states $A$ and $B$, and $2(k-1)-1$ in state $C$. If the suppressed graph has $e$ edges and $c$ paths in state $C$, Euler characteristic requires the remaining ports to have the following number of circuits.

$$
(2m+1)-\bigl(2(m-e)-c\bigr)=2e+1+c .
$$

Five cyclically ordered templates exhaust the three graph types. The circuit condition and twistedness leave twelve rows. All are bouquets with adjacent or interleaved pairs.

### Compare integral homology

The adjacent pairs give either positive first Betti number or a direct sum of two nontrivial cyclic groups of orders divisible by three. Interleaved pairs have first-homology order equal to one of the following expressions for positive path lengths $k,l$.

$$
3(3kl+k+l-1),\qquad 3(3kl-k+l+1).
$$

The first equality with the required order below would require $3kl-k-l-2=0$. At $(1,1)$ the left side is $-1$, and increasing either length makes it positive. The second equality would require $3k(l-1)=l$, impossible for positive $k,l$.

$$
|H_1(L(3n,2);\mathbb Z)|=3n=3(2k+2l+1).
$$

The genus-one branch is impossible. The planar conclusion applies to the starting minimum.

### Computation and precedence

The standard-library replay verifies all 27,216 finite assignments by compressed matchings and union–find on tetrahedron edges. An independent Regina implementation checks 132,678 labelled assignments and reproduces all surviving rows up to rotation. The PDF supplies the exact local maps, complete tables and arbitrary-length argument.

The [2011 census, §6.2, Theorem 9 and Table 3](https://arxiv.org/pdf/1101.3091v2#page=13) and its [closed orientable data](https://regina-normal.github.io/census/closed-or-census-11.rga) precede the cases $L(15,2)$ and $L(21,2)$. The uniform proof is independent on those two cases. [Vesnin, Matveev and Fominykh, Remark 3.5](https://www.mathnet.ru/eng/rm9829) report Tarkaev's complexity-12 census. Priority for uniqueness at $L(27,2)$ remains unresolved.
