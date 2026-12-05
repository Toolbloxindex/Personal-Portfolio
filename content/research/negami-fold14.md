### Reduction to scores 15 and 16

A planar cover of fold 22 would be connected and have minimum fold by Version 4. In the spherical normal form of Annor, Nikolayevsky and Payne, a minimal disk bounded by a long octahedral triangle lift contains a semi-cover. Its negative $K_4$ core has fold $h$, and its bounded faces contain $t$ positive facial triangles. The extracted subgraph has $h+t$ vertices in each opposite pair of octahedral labels.

Each octahedral vertex is on a long triangle lift. The four short triangle lifts through that vertex would require four adjacencies after cutting the rotation at the apex direction, but only three adjacencies remain. A long lift through an interior negative core vertex leaves the chosen minimal disk and meets its boundary. This gives a repeated incidence. All lift lengths are multiples of three, so their total is at least 135.

The long lifts fall into four families from opposite pairs of octahedral triangle types. In each nonempty family the cycles are disjoint, and the region adjacency tree has two disk leaves. The leaf interiors give disjoint extractions off the fixed family. If every extraction had score $h+t$ at least 17, the two extractions would use at least 34 of the 44 vertices of each opposite label pair. That leaves at most 10 per pair for the family, hence at most 30 vertices across its cycles. All four families would have total length at most 120. Thus some extraction has score at most 16. Version 4 excludes scores through 14 using conditions on the extraction alone.

### Exact finite search

Contract the negative triangles of the core and suppress the bead strings. The resulting plane multigraph is cubic and bipartite. Perimeter and spoke bounds reduce the search to nine $(h,t)$ pairs with at most five vertices per side of the reduced graph. Two map enumerators agree on 5,652 distinct exterior-marked maps. The enumeration considers 27,989,696 color and face-occupancy rows. A Hall test for the attachment quotas retains 24,632 cases, matching the slot-based enumeration.

Inside each face, replace the positive triangles by trees. After ordering coincident spokes into separate boundary leaves, any noncrossing partition has a tree in one contiguous interval. Remove that tree and restrict the remaining trees to the complementary closed arc. The recursion tries every cut and tests the resulting attachment factors. The complete join requires pairwise disjoint face port sets covering every interior port. Both traversals reject all 24,632 cases. Among the two cases with disjoint products in the unconditioned traversal, each of the 20 products misses a required interior port. The shared reduction and the checks using a separate implementation are described in the PDF and certificate replay guide.

The exclusion of scores 15 and 16 contradicts the length bound. The previous lower bound and Archdeacon–Richter parity then give even fold at least 24 for any finite planar cover of this graph.
