### Reduction to score 17

A planar cover of fold 24 would be connected and have minimum fold by Version 5. In the spherical normal form of Annor, Nikolayevsky and Payne, a minimal disk bounded by a long octahedral triangle lift contains a semi-cover. Its negative $K_4$ core has fold $h$, and its bounded faces contain $t$ positive facial triangles. The extracted subgraph has $h+t$ vertices in each opposite pair of octahedral labels.

Each octahedral vertex lies on a long triangle lift. The four short triangle lifts through that vertex would require four adjacencies after cutting the rotation at the apex direction, but only three adjacencies remain. A long lift through an interior negative core vertex leaves a minimal long-lift disk and meets its boundary. That gives a repeated incidence. All lift lengths are multiples of three, so their total is at least 147.

The long lifts fall into four families from opposite pairs of octahedral triangle types. In each nonempty family the cycles are disjoint, and the region adjacency tree has two disk leaves. The leaf interiors give disjoint extractions off the fixed family. If every extraction had score $h+t$ at least 18, the two extractions would use at least 36 of the 48 vertices of each opposite label pair. That leaves at most 12 per pair for the family, hence at most 36 vertices across its cycles. The four families would have total length at most 144. Thus some extraction has score at most 17. Version 5 excludes scores through 16 using conditions on the extraction alone.

### Exact finite search

Contract the negative triangles of the core and suppress the bead strings. The resulting plane multigraph is cubic and bipartite. Perimeter and spoke bounds reduce the search to four $(h,t)$ pairs, with at most six vertices per side of the reduced graph. Two map enumerators agree on 10,026 distinct exterior-marked maps. The enumeration considers 56,863,744 color and face-occupancy rows. A Hall test for the attachment quotas retains 35,486 cases, matching the slot-based enumeration.

Inside each face, replace the positive triangles by trees. After ordering coincident spokes into separate boundary leaves, any noncrossing partition has a tree in one contiguous interval. Remove that tree and restrict the remaining trees to the complementary closed arc. The recursion tries every cut and tests the resulting attachment factors. The complete join requires pairwise disjoint face port sets covering every interior port. The conditioned traversal tests 73,698 compatible projections onto the last disk and finds zero joins in the full inventory.

A separate complete traversal uses a boundary-word grammar to test drawable disk layouts at fixed occupancies. A port incidence is deleted if no complete quota matching or no drawable disk can use it. These deletions preserve every genuine extraction. The basic chart rejects 33,320 cases, mandatory-port tests reject 2,160 more, and alternating geometry and quota support rejects the final six. The PDF gives precise hypotheses and citations, the auxiliary cyclic-interval result, and the replay coverage and limits.

The exclusion of score 17 contradicts the length bound. The previous bound and Archdeacon–Richter parity then give even fold at least 26 for any finite planar cover of this graph.
