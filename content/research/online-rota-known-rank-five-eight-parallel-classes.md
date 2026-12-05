Project each incoming basis to distinct points of the simplification. Independent point sets lift to independent sets of the original matroid, with each element retaining its row label.

An independent column with closure $F$ can accept a point $e$ exactly when $e\notin F$, and its new closure is $\operatorname{cl}(F\cup\{e\})$. Therefore the future game depends on the multiset of five closures. Sort the closure masks, breaking ties by permanent column label, to read the next move and map it back to the labelled grid.

At depth four and for any fifth basis $B$, the legal assignments are the perfect matchings between the columns and the points of $B$ outside their closures. For a nonempty column set $J$, the union of its neighborhoods excludes exactly the points in $B\cap\bigcap_{j\in J}F_j$. A basis of that intersection extends to a basis of the host. Hall’s theorem therefore says that the grid accepts every fifth basis exactly when
$$
r\!\left(\bigcap_{j\in J}F_j\right)\le 5-|J|
\qquad(\varnothing\ne J\subseteq\{1,2,3,4,5\}).
$$

At smaller depths, each certified winning position supplies a legal move to a winning successor for every basis of the host. Backward induction gives a deterministic policy from each winning root. The universal test at each position applies to arrivals chosen in response to the labelled history.

The host census covers the $1,4,22,217$ simple rank-five matroids on five through eight points up to isomorphism. The dual census uses ranks at most three. The separate extension audit uses modular cuts containing the top flat and excluding the rank-zero and rank-one flats. Every larger simple host has a noncoloop whose deletion preserves rank. Explicit point bijections match the enumerated extensions to the host table, and the counts agree with Mayhew and Royle. Transfer each policy along the host isomorphism and lift the placements from parallel classes to occurrences.

The replays checked 244 winning roots, 3,710,116 records and 171,474,492 replies. At depth four, the matching checker tested 1,812,202,997 terminal basis pairs over 36,518,617 positions. The independent layer-by-layer checker tested those positions with the Hall inequalities. Seven altered certificates were rejected. The certificate and pinned full proof ship with the replay instructions on the DOI record.
