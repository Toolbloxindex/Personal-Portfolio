### The leaf pair

Use the [rotating quotient reduction](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/ORDER275-ROTATING-QUOTIENT.md), with the preceding [cyclic quotient](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/ORDER275-ORBIT-CONSTRAINTS.md) and [normalizer argument](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/ORDER11-NORMALIZER.md). The 275 leaves form a free $G$-orbit. Its internal inverse pair has a positive step in the class of $(tz^h)^2$ for some $h\in\mathbf F_5$. Choose the base leaf to realize that element. In the chart $L_s=Ht^sy_0$, the positive internal step sends $(s,u,v)$ to $(s+2,u,v+2h)$.

The identity $A^2+A=56I+J$ counts a direct edge or a two-edge path exactly once for each endpoint in $L_1$ from $y_0$. Each of the 54 far $H$-rows contributes the difference of its phase-one and phase-zero leaf labels. The remaining endpoint comes from two internal steps of size $-2$, with central coordinate $-4h=h$. There is no contribution through the pentagon. A stabilized representative satisfies $tx_i=z^{-i}x_i$, so its leaf in phase $s$ has coordinates $(\mu^s k_i,c_i+is)$. The ten moving cycles contribute telescoping sums in the central coordinate, because their representatives are $t^r w_b$ for $r\in\mathbf F_5$ and conjugation by $t$ leaves that coordinate unchanged. Summing over the 55 endpoints gives $h+(1+2+3+4)=0$ in $\mathbf F_5$. Thus $h=0$ in both displacement profiles.

Shift each $x_i$ centrally to set $c_i=0$. From $x_i$ to $L_0$, the direct edge and the two paths through its own row end at $(k_i,0)$ and $(k_i,\pm i)$. The two paths through the leaves end at $(\mu^{\pm2} k_i,\pm2i)$. In particular these five endpoints use each central coordinate once.

### Affine charts and the anchor moment

Assume all central charts are affine. For $d=1,2$ compare the endpoints from $y_0$ to $L_d$. The leaf-only term and the four stabilized differences contribute one entry of each central coordinate. Thus there are two moving charts of each slope $a$. Set $k_0=0$. At slope $a$, subtract $\mu^s k_a$ from the two $K$ charts and normalize each at $s=0$. Their two difference sets

$$
E_d(b)=\{\mu^{-s}(b(s+d)-b(s)):s\in\mathbf F_5\},\qquad d=1,2,
$$

must be complementary five-subsets of $\mathbf F_{11}^*$. The [enumeration](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/code/stage11_charts.py) tests all $11^4$ charts for each order-five multiplier. It finds 280 charts with two five-subsets and 30 with a complement, exactly $B(\mu^{es}-1)$ for $e=2,3,4$ and $B\ne0$. Rephasing the orbit representative multiplies $B$ by a square, and shifting in $H$ removes constant terms. Write the resulting chart as $(\mu^s k_a+\epsilon\mu^{es},as)$ with $\epsilon=\pm1$. The compatible unordered types are $2^+/2^-$, $2^+/3^+$, $2^-/3^-$, $3^+/3^-$ and $4^+/4^-$.

Write $X$ for the matching of stabilized rows and $V$ for the mixed block in the rotating quotient. A mixed edge label $(u,v)$ from $x_i$ into a moving chart of slope $a$ gives five endpoints in $L_0$. With $q=\mu^r$ their coordinates are

$$
(k_a+qu+\epsilon q^{1-e},\ v+(i-a)r),\qquad r\in\mathbf F_5.
$$

A matched partner $j$ contributes one endpoint per central coordinate, with $K$-coordinates in $k_j+Q_i$, where $Q_i$ is the coset of squares of the direct block. Every moving label of slope $a\ne i$ also uses each central coordinate once. Therefore own-slope labels must occur equally often at all five central coordinates. At $0,i,-i$ the occupied $K$-coordinate is $k_i$. The six chart types and all eleven values of $u$ give only $u=0$ when the five relative endpoints must be distinct and avoid zero. Each own-slope column can use this residue once, since two labels of the same $K$-coordinate would give a moving vertex two neighbors in a stabilized pentagon. Two columns cannot supply three protected coordinates. Hence $V_{ib}=0$ at every column $b$ of slope $i$.

Let $W_{ba}=[a_b=a]$ for $a\ne0$. Sum the $K$-coordinates from $x_i$ to $L_0$. The five known paths give $(3+\mu^2+\mu^{-2})k_i$, a matched partner gives $5k_j$, and each moving label gives $5k_{a_b}$. Thus

$$
(\lambda I+X+VW)k=0,\qquad \lambda=(3+\mu^2+\mu^{-2})/5\quad\text{in }\mathbf F_{11}.
$$

If all $k_i=k\ne0$, the row sum $10-\deg_X(i)$ forces the total in the two slope-zero columns to be $9$ for $\mu=3,4$ or $1$ for $\mu=5,9$. The integer total is at most six by the entry bound $V_{ib}\le3$. For total one, the [boundary checker](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/code/redteam11_boundaries.py) tries every slope-zero pair in the 13, 35 and 6 canonical mixed blocks of matching sizes 0, 1 and 2. There are respectively 0, 6 and 13 candidate pairs. None leaves two disjoint zero columns per indexed row for its own slope. This excludes every common nonzero anchor.

### Zero anchors

If all anchors are zero, the five known endpoints fill the entire zero $K$ fiber. Each active moving label has $u\in\{0\}\cup\epsilon Q$ with $Q=(\mathbf F_{11}^*)^2$. The ten nonzero $K$-coordinates must each occur five times in each row's endpoint histogram, with a deficit of one on $Q_i$ for a matched row. Paths between two stabilized rows through the leaves fill the zero $K$ fiber there too. Their projected label sets must therefore be disjoint in each moving column. An unmatched pair needs five differences of each square class across all columns. A matched pair needs five differences of the class opposite to $Q_i$, since the direct block and paths through its endpoints already fill $Q_i\times\mathbf F_5$.

The [compressed search](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/ORDER275-ROTATING-QUOTIENT.md#finite-search-completeness-and-replay) exhausts all admissible $V$ keys. No later test depends on the retained witness $C$ for a key. Disjointness leaves 19 keys with column totals at most six. For each key, [single-row histogram tests](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/code/stage11_profiles.cpp) enumerate multisets of its allowed residues and test their assignment to column slots. Exponents 3 and 4 have equal single-row histogram multisets within each sign and are coalesced only in this test. The tests impose the two-per-slope pairing and own-slope zeros. They leave one key and 36 coalesced column-type and matching-sign assignments. Restoring both actual exponents before taking differences gives 522 assignments, or 78 after permuting identical mixed columns. The [coupled search](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/code/stage11_cross.py) generates all compatible residue sets for each row and checks disjointness and the pair difference counts. All 78 cases fail. A [separate recursion](https://github.com/Toolbloxindex/solved-problems/blob/main/research/moore-57-order-275-rotating-leaf-constraints/code/stage11_pair_replay.cpp) reproduces the failure already for the unmatched same-color pair $U_1,U_4$ in each case.

Tomás Correia's campaign stages 4, 5 and 10 (5 December 2026) supply the preceding quotient reductions. Correia's separately published [pointwise exclusion](https://doi.org/10.5281/zenodo.24866417) concerns the other pentagon branch. See the [replay guide](REPLAY.md) for the exact inputs and verification limits.

Machine-reviewed only. Lean 4.33.1 checks the conditional modular sum. The graph reduction and exhaustive finite tests were checked by written argument and exact computation, with independent AI review. Human expert review is pending. The compressed search yields 54 mixed blocks. Zero common anchors fail in all 78 reduced residue cases. Nonzero common anchors fail the corrected moment and slope tests.
