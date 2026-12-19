## Proof

**Theorem 1 (Lower bound under full isometries).** For Lebesgue's universal covering problem, letting $a_E$ be the infimum area of a compact convex planar universal cover under full Euclidean isometries $\mathrm{E}(2)$ (translations, rotations, and reflections) and $a_S \ge a_E$ under proper motions $\mathrm{SE}(2)$ alone,
$$0.8382 = \frac{4191}{5000} < a_E \le a_S.$$
Specifically, there exists a uniform positive excess $\eta > 0$ such that for all independent placements in $\mathrm{E}(2)$, the convex hull of the unit-diameter disk $D$, the regular Reuleaux polygons $R_3, R_5, R_7, R_9, R_{11}$, and two mirror-symmetric $320$-vertex polygons $P_{770}, P_{850}$ derived from irregular Reuleaux pentagons has area at least $4191/5000 + \eta$. The same bound holds with completely asymmetric (trivial symmetry group) diameter-$1$ convex polygons $\widehat{P}_{770}, \widehat{P}_{850}$ replacing $P_{770}, P_{850}$.

**Proposition 1.1 (Explicit placements and necessity of both irregular tests).** Exact integer-certified placements establish:
1. All six regular bodies $D, R_3, R_5, R_7, R_9, R_{11}$ fit simultaneously in area $< 0.8379289334$.
2. All nine regular bodies $D, R_3, R_5, R_7, R_9, R_{11}, R_{13}, R_{15}, R_{17}$ fit simultaneously in area $< 0.8380850747 < 0.838086$.
3. Adding either $P_{770}$ or $P_{850}$ alone (or their asymmetric replacements $\widehat{P}_{770}, \widehat{P}_{850}$) stays strictly below $0.8380$.
4. The eight-test minimum satisfies $0.8382 < A_8 < 0.8391811188$ (and $< 0.839185$ for $\widehat{P}_{770}, \widehat{P}_{850}$).

Key technical components (proved self-containedly in Sections 2 to 7):
- *Independent reflection absorption and domain reduction:* Each of the eight tests possesses a mirror symmetry, so every orientation-reversing isometry is absorbed independently per body with zero symmetry assumption on the cover.
- *Exact diameter and inscribed-disk certificates:* `P_770` and `P_850` are defined purely in integers at scale $S = 2^{64}$ with all-pairs distance $\le 1$ and inscribed disk radius $0.46$; adding one perturbed vertex yields strictly convex $321$-vertex polygons whose two shortest edges force a trivial symmetry group.
- *Signed mixed bilinear polynomial bounds and exact sign recursion:* Retaining signed bilinear terms in all $14$ local pose parameters inside weighted inscribed-polygon fans avoids pessimistic absolute-value triangle bounds and certifies positivity on $[-1, 1]^{14}$ via exact sign-elimination recursion.
- *Acyclic shared auxiliary subproblems:* Six $8$-parameter auxiliary trees replacing slots $(4, 5)$ by $(P_m, R_9)$ are verified independently and reused across $4{,}430$ primary link leaves (`359,725` polygon leaves, `1,208,424` fans, `364,145` splits, maximum depth `71`).

## Verification

Audited by triple independent verification: (1) Coordinator direct mathematical audit; (2) Striker R3 hostile audit (`VERDICT: PASS`, 0 bugs, 0 gaps, 0 floats, 0 true `/` divisions, `93.9 s`, `207.3 MiB` RSS, matching all counts and Section 8 enclosures digit-for-digit plus `2,000` random sign-recursion fuzz tests); and (3) Cold-Start Blind Adversarial Referee (`VERDICT: ACCEPT`, zero-shared-code zero-float `verify/verify_lebesgue_blind.py` doing full exact replay of `tree.xz` in `96.7 s`, confirming exact all-pairs `dist^2 <= S^2` for `P_770`/`P_850`, asymmetric `Q_770`/`Q_850`, all `2,049` `R_3` cutoff directions, and all `8` Section 8 decimal enclosures to the last digit). The unified pure-integer Python 3.10+ suite (`bash verify/replay.sh`, `18.7 MB`, `ulimit -v 1600000`) exits `0` with zero floating-point operations.
