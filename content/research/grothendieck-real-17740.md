## Proof

Let $X = (S, Y)$ have independent standard Gaussian coordinates and let $\Pi_m$ be the orthogonal projection onto degree-$m$ probabilists' Hermite products. Consider the degree-$21$ odd operator $T = \sum_{j=0}^{10} q_j \Pi_{2j+1}$ ($q_0 = 1$, $|q_j| \le 1$, $\|T\|_{2 \to 2} = 1$). Proving $|\langle f, Tg \rangle| \le b_* = 35231/62500 = 0.563696$ for all odd sign functions $f, g : \mathbb{R}^n \to \{\pm 1\}$ ($n \ge 1$) implies $K_G^{\mathbb{R}} \ge 1/b_* = 62500/35231 > 1.774005847123272$ via $V(X) = X/\|X\|$.

1. **Rotation and scalar constraints.** Setting $h = (f+g)/2$, $k = (f-g)/2$, and rotating so $\Pi_1 h = \sigma x S$ ($x \in [0, 1]$, $\sigma = \sqrt{2/\pi}$), Ornstein-Uhlenbeck rotation inequalities at $(N, w) = (7, (1, 0, -1))$ ($B_7 = 4/7$) and $(9, (2, -1))$ ($B_9 = 1$) bound degree sums of $h$ and $k$. Conditioning on $Y$ yields $\mathbb{E} U^2 + \frac{1}{3}\mathbb{E}(A - \sigma x)^2 \le p(x)^2$.
2. **Weighted degree-1 Gaussian projection inequality.** Define $W_0(s) = (3+s^2)/4$, $u = \mathbb{E}_S W_0(S) k$, and a $12$-level step function $d(|u|) \le 1 - A/\sigma$. For any bounded vector $a(Y)$, PSD matrix $N$, and cutoff $z \ge 0$, exact linear-Gaussian tail bounds give $\mathbb{E} Z^2 d \le D_1(x_-, z)$ for every unit projection $Z = \theta^\top Y$ regardless of dependence, yielding
$$\mathbb{E}_Y \frac{a(Y)^\top N a(Y)}{1 + d(|u|)/2} \ge \frac{1}{1 + D_1(x_-, z)/2} \sum_j (\mathbb{E}_Y Y_j a)^\top N (\mathbb{E}_Y Y_j a).$$
3. **Eighteen fibre forms and continuum assembly.** Fourteen new fibre forms exploit this weighted degree-$1$ matrix term alongside four low-range forms. Two-observable conditioning in $(u, v)$ across $880$ exact cube-relaxation plans ($575$ unique degree-$7$ Bernstein panels on $[-9, 9]$, rigorous $L^2$ error bounds, tail bounds, and McCormick-type linearizations) certifies every fibre cap $C_i$. Assembling across $197$ gap-free continuum segments covering $x \in [0, 1]$ with $106{,}932$ strictly positive rational $LDL^\top$ Schur-complement pivot tests certifies $\langle f, Tg \rangle \le 35231/62500$ unconditionally.

## Verification

Triple independent zero-float verification under `ulimit -v 1600000`:

1. **Primary exact dyadic-interval verifier (`verify/certificate/replay.sh`, $H = 2^{288}$):** Exited `0` in `98.68 s` (`419,448 KiB` peak RSS); `0` floats, `0` external solvers; `106,932` positive pivots (min lower endpoint $> 5.8 \times 10^{-14}$); `18/18` adversarial controls rejected.
2. **Independent clean-room blind referee (`verify/verify_kg_blind.py`, $H = 2^{384}$):** Zero shared code; full single-process replay verified all `946` input pivots + `105,986` segment pivots (`106,932` total) in `1,282.74 s` (`141,180 KiB` RSS); `10/10` adversarial controls rejected in `8.99 s`.
