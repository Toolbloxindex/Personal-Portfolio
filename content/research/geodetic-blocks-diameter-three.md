#### Root domain.

The self-centeredness theorem of Parthasarathy and Srinivasan gives eccentricity three at every vertex of a geodetic block of diameter three. This applies to every graph in the result above. Choose a vertex $`r`$ of minimum degree $`\delta`$. The unique shortest paths from $`r`$ form a spanning tree of height three. Each non-root vertex has one neighbor in the previous distance layer, and an edge cannot skip a layer. Thus the remaining edges join vertices within layers. If $`v`$ is at distance three from $`r`$, then $`N(r)`$ and $`N(v)`$ are disjoint, and the two endpoints are outside both open neighborhoods. Hence $`3\leq\delta\leq\lfloor(n-2)/2\rfloor`$. For each unordered rooted tree of this height and root-degree range we exhaust the same-layer edge completions on one labeling. An isomorphism of rooted trees transports every completion to the chosen labeling.

#### Edge propagation.

The search maintains a graph of present edges and a supergraph of possible edges. The degree constraint forces incident edges when the possible degree reaches the floor, and forbids incident edges when the present degree reaches the cap. Two present length-two paths force the endpoint edge. For a fixed nonedge with a present length-two path, a candidate edge that completes a second such path is forbidden. When neither length one nor length two is possible, exactly one length-three path must survive, so zero possible paths reject the branch and a unique possible path forces its edges. Two present length-three paths require a shorter path. Every vertex must have a distance-three partner, which is impossible if its present edges already put all vertices within distance two. Each rule is necessary for a graph in the theorem. Branching on an undecided edge covers both remaining choices.

# Computation

Neither search recorded a terminal candidate surviving propagation or a matching graph.
