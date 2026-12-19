## Proof

Let $X = (S, Y)$ have independent standard Gaussian coordinates ($n \ge 2$) and let $\Pi_m$ be orthogonal projection onto degree-$m$ probabilists' Hermite products. Consider the degree-$25$ odd operator $T = \sum_{j=0}^{12} q_j \Pi_{2j+1}$ ($q_0 = 1$, $|q_j| \le 1$, $\|T\|_{2 \to 2} = 1$). Proving $\langle f, Tg \rangle \le b_* = 563539/1000000 = 0.563539$ for all odd sign functions $f, g : \mathbb{R}^n \to \{\pm 1\}$ implies $K_G^{\mathbb{R}} \ge 1/b_* = 1000000/563539 > 1.774500078965253$ (surpassing v1.0, `62500/35231 > 1.774005847`, by `+0.000494232`, and Kawane Dec 2026 by `+0.001242565`, closing `> 19.38%` of `[1.773258, 1.779666]`).

1. **Rotation, scalar, and odd-sign constraints.** Set $h = (f+g)/2$, $k = (f-g)/2$, $\Pi_1 h = \sigma x S$ ($x \in [0, 1]$, $\sigma = \sqrt{2/\pi}$), $W_0(s) = (3+s^2)/4$, $u(Y) = \mathbb{E}_S W_0(S) k$, and $b(Y) = \operatorname{sgn} u(Y)$. Ornstein-Uhlenbeck rotation bounds apply to $(h, k)$ at $N = 7, 9$ ($B_7 = 4/7, B_9 = 1$) and to $b(Y)$ in $Y$ alone at $N = 7$.
2. **Combined degree-1 and degree-2 weighted Gaussian projection.** Introduce $\theta = (\sqrt{2}/\sigma)\|\Pi_2^Y A\|_2 \in [0, 2]$ ($A = \mathbb{E}_S Sh$). On any rectangle $(x, \theta) \in [x_-, x_+] \times [\theta_-, \theta_+]$, each row's slab weight $0 \le d_i(|u|) \le 1 - A/\sigma$ satisfies $\mathbb{E} Z^2 d_i \le P = \min(D_1(x_-, z), 1 - x_- + \theta_+)$ for every unit projection $Z = v^\top Y$ under arbitrary dependence (using the exact orthogonality of $(Z^2 - 1)/\sqrt{2}$ to degrees $\ne 2$). Simultaneously, large $\theta_-$ credits exact degree-$2$ energy $\|\Pi_2^Y A\|_2^2 \ge \sigma^2 \theta_-^2/2$.
3. **Forty-four fibre forms and 625-rectangle continuum assembly.** Combining $44$ certified line inequalities ($2{,}590$ intervals, $1{,}960$ unique degree-$25$ Gaussian panels, matching all $44$ caps verbatim) across $625$ gap-free non-overlapping continuum rectangles covering $[0, 1] \times [0, 2]$ with `440,933` strictly positive rational Schur-complement pivots proves $\langle f, Tg \rangle \le 563539/1000000$.
4. **Complex phase obstruction.** Testing the same $q_0, \dots, q_{12}$ on circular complex Gaussian space with identical strategies $f = g = S/|S|$ (zero disagreement) exceeds `71313546549/10^11`, explaining why direct transfer cannot improve $K_G^{\mathbb{C}}$.

## Verification

Triple independent zero-float verification under `ulimit -v 1600000`:

1. **Primary exact dyadic-interval verifier (`verify/certificate/replay.sh`, $H = 2^{288}$):** Exited `0` in `139.46 s` (`478,560 KiB` peak RSS); `440,933` positive pivots (min lower endpoint $\approx 2.00 \times 10^{-10} > 0$); `21/21` adversarial mutations rejected.
2. **Independent 100% exhaustive clean-room blind referee (`verify/verify_kg17745_blind.py`, $S = 2^{320}$):** Zero shared code; replayed all `1,960` panels, `44` forms, `2,590` intervals, `625` rectangles, and `440,933` pivots in `292.29 s` (`57,760 KiB` peak RSS); `8/8` negative controls rejected.
