### Reduction to a semi-cover

Suppose an 18-fold planar cover exists. In the spherical normal form, take an innermost disk bounded by a long lift of an octahedral triangle. Extract a negative $K_4$ core of fold $h$ and the $t$ positive triangles in its bounded faces. The extraction uses $h+t$ vertices in each opposite label pair. The long-lift incidence bound gives total length at least 111. If all extractions had score $h+t\ge 14$, two disjoint extractions for each nonempty family of opposite lifts would bound the total by 96. Thus some extraction has score at most 13. The earlier edition excludes scores at most 11.

### Perimeters and finite cases

Contract the negative triangles and suppress the bead chains. The reduced spherical map is cubic and bipartite, with $a$ vertices on each side and $b=h-a$ beads. Its $a+2$ faces have perimeters $3q$ summing to $3(3a+2b)$. The inner faces all have $q\ge 3$, with at least one $q\ge 4$. For an outer perimeter of $3m$, this gives $m\le 2b-4$ and $a\le h-\lceil(m+4)/2\rceil$. With the spoke and port constraints, only scores 12 and 13 and reduced maps with $2\le a\le 4$ remain.

### Disk layouts and joins

Both computations enumerate the reduced maps, bead placements and face occupancies. They agree on 176,192 occupancy vectors and the 858 that pass the port quotas. A facial triangle and its spokes become a tree with three branches. Within a disk, the leaf blocks must respect the boundary order, and trees cannot have alternating leaves. The programs enumerate the disk layouts and then test that the selected layouts use disjoint ports and exhaust the interior ports.

For $(h,t)=(8,4)$, 164 of 228 cases have an empty required disk and the other cases give 492 candidate joins. For $(h,t)=(8,5)$, 620 of 630 cases have an empty required disk and the others give 52 candidates. Neither implementation finds a consistent join. This excludes every remaining extraction and hence fold 18. The earlier edition excludes positive folds below 18, and parity excludes fold 19.
