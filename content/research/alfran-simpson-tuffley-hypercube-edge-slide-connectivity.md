## Proof

Split the cube along a direction of maximum count. An upright spanning tree assigns to each nonempty subset of directions an outgoing edge that deletes a single direction. Balance the counts on the lower face by repeatedly decrementing their leftmost maximum. The resulting signature is irreducible. The upper face has one tile per nonempty subset of the remaining directions. A tile marks a horizontal edge, and its color must belong to its subset. A vacancy marks a vertical edge.

Two adjacent cells that accept each other's colors can exchange them by using two auxiliary vacancies. In dimensions at least six the count bounds provide enough vacancies to clear the auxiliary cells while keeping the two colors fixed. Move one color around three sides of the resulting square and the other directly across its fourth side. Compositions give swaps between any two mutually eligible cells. Directed cycles in the discrepancy between two assignments then give a path of swaps.

Al Fran's four-slide move lifts each tile slide to the cube after matching two lower-face labels. The lower-face count bounds guarantee that matching. In dimension five, exhaustive traversal and an independent union–find check agree across 176 signatures, 46 quota classes and 629,604 admissible states, completing the induction. The published paper gives the matching, routing and induction proofs.
