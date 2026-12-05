### Column orbits

Undoing the independent symbol relabelings preserves orthogonality. Compare the base square with each of $LP$, $LQ$ and $L(QP^{-1})$. The last comparison comes from comparing $LP$ with $LQ$ and writing $c'=P(c)$. For any comparison map $D$, the two entries agree exactly when $D(c)=c$, by injectivity along each row. An orthogonal overlay contains ten diagonal pairs, so precisely one fixed column accounts for all of them. The three maps share $c_0$, and $c,P(c),Q(c)$ are distinct everywhere else. Every remaining orbit has at least three points. Intransitivity on nine points leaves the partitions $3+3+3$, $3+6$ and $4+5$.

On each orbit, enumerate transitive pairs of derangements $p,q$ with $p(i)\ne q(i)$. Take one $p$ of each cycle type and every $q$. To test simultaneous conjugation, start at each possible root and index points in order of discovery, following first $p$ then $q$ from each indexed point. A transitive action reaches every point. The rooted encodings are unchanged under relabeling, and a shared encoding gives a conjugating bijection. This gives $1,4,7,48$ local classes at sizes $3,4,5,6$.

Combine the local pairs on the specified orbit sizes. For a global reordering of the squares, let $f_i$ be the column map of the new base and write the other two maps as $f_j,f_k$, with original maps $I,P,Q$. Reindex every square by $c'=f_i(c)$, giving maps $f_jf_i^{-1},f_kf_i^{-1}$ relative to $L$. These generate the same action. Minimize the encoding over the six global reorderings, sorting the orbit encodings within each. The independent enumeration expanded all labeled local pairs under every relabeling and checked that every global class was represented once by the stored maps.

| Orbit sizes | Classes | Order-three comparison | Single-triangle comparison | Exact-cover certificates |
|---|---:|---:|---:|---:|
| $3+3+3$ | 1 | 1 | 0 | 0 |
| $3+6$ | 15 | 9 | 1 | 5 |
| $4+5$ | 8 | 0 | 2 | 6 |

### Two comparison obstructions

**Order three.** If $D$ has order three and $L,LD$ are orthogonal, all pairs in $L,LD,LD^2$ are orthogonal. Inverting the column comparison reverses overlay pairs after reindexing. Comparing $LD$ with $LD^2$ reindexes to the original pair. In the orthogonal array with coordinates $(r,c,L(r,c),(LD)(r,c),(LD^2)(r,c))$, shifting the column by $D$ cycles the three symbol coordinates. Project onto these three coordinates, with the first two as cell indices and the last as symbol. This gives a Latin square with a nonidentity autoparatopism. The discarded coordinates give mutually orthogonal mates of that square because every pair projection is bijective. McKay, Meynert and Myrvold’s published census rules this out at order ten. This covers ten of the 24 classes.

**One triangle and transpositions.** Suppose $D$ has one fixed point, one 3-cycle and only transpositions otherwise. In row $r$, write $u_r(c)=L(r,c)$. The overlay contributes the arcs of $u_rDu_r^{-1}$ on the symbols. A transposition uses both orientations of an edge, so every triangle arc must have its reverse in another triangle. Each symbol occurs in the three moved columns once each, giving degree three in the undirected graph of triangle edges. At each vertex the three triangles match its incoming neighbors bijectively to its outgoing neighbors, with no fixed point. This matching is a 3-cycle, so each pair of neighbors is joined by a triangle edge. Each vertex and its neighbors form a $K_4$ component by degree three. The order must therefore be divisible by four. This excludes comparison type $(1,2,2,2,3)$ at order ten.

### Exact-cover certificates

For the remaining inputs, relabel symbols to make a chosen row the identity and name each row by its entry in column $c_0=0$. Row and symbol relabeling preserve all three column maps. Require every column-symbol pair $(c,s)$ and every directed overlay pair $(D,a,b)$ once. A candidate row $u$ is a permutation contributing ten column-symbol pairs $(c,u(c))$ and thirty overlay pairs $(D,u(c),u(D(c)))$. The column-zero requirements enforce distinct row names. A completion of the identity row is equivalent to an exact cover of these 400 requirements.

The producer branches on an uncovered requirement, considering every compatible row containing it. The certificate stores each pivot as a two-byte integer in preorder. The checker reconstructs the candidate universe from the maps and traverses every compatible child in lexicographic row order. It accepts a leaf only when the pivot has no child, rejects a full cover and requires the input to end exactly with the tree. Exhausting a full tree rules out the input by induction on the tree. The inventory binds the 11 accepted trees to all remaining classes.
