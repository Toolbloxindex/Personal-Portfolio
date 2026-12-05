### Reduction to score 14

Suppose a 20-fold planar cover exists. Version 3 makes it a minimum-fold cover. In the spherical normal form of Annor, Nikolayevsky and Payne, an innermost disk bounded by a long octahedral triangle lift yields a semi-cover. Its negative $K_4$ core has fold $h$, and its bounded faces contain $t$ positive facial triangles. The extracted subgraph uses $h+t$ vertices in each opposite pair of octahedral labels.

Every octahedral vertex belongs to a long lift, because the four short triangle lifts through it would require four adjacent edge pairs after cutting the rotation at the apex direction, but only three pairs remain. A long lift through an interior negative vertex of the selected disk meets the boundary at a vertex and leaves the disk. Counting that vertex twice and using divisibility by three gives a total long-lift length of at least 123.

Each nonempty family of lifts from an opposite pair of triangle types has two leaf regions with disjoint extractions. If every extraction had score $h+t\ge 15$, these extractions would use at least 30 of the 40 vertices in each coordinate pair. Each family would contribute at most 30 to the length, so all four would contribute at most 120. Thus some extraction has score at most 14. Version 3 excludes scores at most 13, using constraints on the extraction alone.

### Exact finite search

Contracting the negative triangles and suppressing bead strings gives a cubic bipartite plane multigraph. Spoke counts, the core perimeter and the necessary internal face of length at least 12 restrict score 14 to $(h,t)=(7,7),(8,6),(9,5),(10,4)$. A matrix enumeration and a perfect-matching enumeration agree on 970 marked maps and 1,137,664 labeled color-and-occupancy cases. Exactly 1,555 cases pass the attachment quotas, all with $(h,t)=(8,6)$.

Within each bounded face, replace each positive triangle by a tree and split coincident boundary leaves in their local order. A noncrossing partition of the split leaves has a tree whose leaves occupy one contiguous interval. Remove that tree and restrict the other trees to the complementary closed arc. Recursion tests disk layouts, and combining their attachment masks checks that every interior attachment is used once. Conditioned and unconditioned traversals both give zero joins. A cyclic-word check independently reproduces the one-tree decisions in the conditioned traversal.

This excludes score 14 and contradicts the long-lift length bound. The previous exclusion below 20 and the parity theorem then exclude every positive fold below 22.
