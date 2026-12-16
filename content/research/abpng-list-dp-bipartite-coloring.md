## Proof

We settle Conjecture 8.1 of Allagan, Bobga Jr., Pereyra, Ngwane, and Gao by proving that for every integer $n \ge 6$, the least $m$ for which the complete bipartite graph $K_{n+2, m}$ fails to be $n$-choosable is exactly
$$m(n+2, n) = n^n - 2(n-1)^n + (n-2)^n + n(n-2)^{n-2},$$
yielding $21{,}170$ at $n = 6$ and $115{,}241$ at $n = 7$. Up to isomorphism, exactly three left-side list families attain this threshold (addressing Problem 8.4), and we construct explicit optimal right-side completions for all three. The proof combines weighted minimal hitting-set inequalities, sharper charging for nearly uniform families, and exact integer residual certificates.

For DP-coloring (correspondence coloring) on the same complete bipartite family, iterated rounding together with a parity obstruction yields improved lower bounds, while an explicit $43$-row construction over $\mathbb{F}_5$ gives an upper bound separating DP-chromatic number from choice number: in particular, $K_{5, m}$ has $\chi_{\mathrm{DP}}(K_{5,m}) = 6$ and $\mathrm{ch}(K_{5,m}) = 4$ throughout $43 \le m \le 174$. All integer residual certificates, hitting-set enumerations, and finite-field obstructions are verified independently by `verify_coloring.py`.
