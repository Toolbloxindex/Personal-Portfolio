Write \(R(G)\) for the normalized tail. The coefficient of \(q\) in the original tail is the number of vertices minus the number of edges minus one, so \(R(G)\) has constant term one and zero linear term. Define the factor of a graph \(H\) by
\[
  \Psi_H=\prod_{S\subseteq V(H)}R(H[S])^{(-1)^{|V(H)|-|S|}}.
\]
Multiplying these factors over all induced vertex sets cancels every \(R(H[S])\) except the full graph's term. The factor of the full graph occurs once, so induction gives uniqueness.

Suppose the graph is a union of two proper induced pieces along the empty set or a clique. For a common triangle, first put the pieces on opposite sides in a planar drawing. For every induced vertex set, the gluing laws express its normalized tail as the product of the two induced-piece tails divided by the tail on their common vertices. In the displayed product each of these three quantities depends on a proper vertex set. Its two occurrences obtained by toggling a vertex outside that set cancel. This gives trivial factors for disconnected graphs, cut vertices and separating edges.

If a separating triangle has no smaller clique separator, every component off the triangle reaches all three corners. A tree from one component that reaches all three corners cuts its side of the triangle into three regions, each incident to only two corners. There can therefore be only one such component on each side, and the facial gluing identity applies. For a separating four-clique, a component in one face is separated from the opposite corner by that facial triangle.

For the complete bipartite graph, the published pretzel tail expresses the normalized tails as a sequence of moments. In the subset product, induced forests contribute one. The logarithm of the remaining product is the \(r\)-th forward difference of the logarithms of the moments. At degree \(m\) the coefficient before the difference is a polynomial in the second part size of degree at most \(m-1\). At \(m=r+1\), its single term of degree \(r\) in the binomial basis has coefficient one. This proves both the first possible degree and its coefficient. The PDF gives the gluing identities and the full moment calculation.
