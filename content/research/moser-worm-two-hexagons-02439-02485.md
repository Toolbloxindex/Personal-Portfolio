## Proof

Fix either explicit rational convex hexagon $K \in \{K_E, K_S\}$ and its motion group $G \in \{E(2), SE(2)\}$:

- **$K_E$ ($E(2)$, full isometries):** Six exact integer half-planes $u_i x + v_i y \le h_i$ yielding area enclosure $0.243899799534 < \operatorname{Area}(K_E) < 0.243899799535 < 2439/10000 = 0.243900$ (removing $> 33\%$ of the open gap $[0.239, 0.246332237201]$).
- **$K_S$ ($SE(2)$, proper motions only, zero reflections):** Six exact integer half-planes yielding area enclosure $0.248489999504 < \operatorname{Area}(K_S) < 0.248489999505 < 24849/100000 = 0.24849$ (removing $> 53\%$ of the open gap $[0.2414, 0.256700468785]$).

Both hexagons contain a vertex pair at squared distance at least $1$, so by convexity each covers every segment of length at most $1$ under $SE(2)$.

1. **Reduction to a shortest visiting path.** By dyadic sampling and compactness of $E(2)$ (and $SE(2)$), if some rectifiable curve of length at most $1$ fails to fit in $K$, some finite subset has a noncollinear convex hull $Q$ failing to fit. A shortest visiting polygonal path $W_1, \dots, W_N$ ($\ell \le 1$) has no crossing edges, so every prefix and suffix is a cyclic boundary interval. Rotating opposite parallel supporting lines through a half-turn produces a horizontal bottom edge $P_- P_+$ and top vertex $P_0$ with $\tau(P_-) < \tau(P_0) < \tau(P_+)$ using only proper motions (no reflection required).
2. **Six-way signed support-obstruction test.** For each hexagon, the verifier exhaustively finds the six positive triples $T$ of facet normals with $\sum_{i \in T} \lambda_i n_i = 0$ and $h_T = \sum_{i \in T} \lambda_i h_i > 0$. If no translation fits $M^\top Q + t \subseteq K$, minimizing $F(t) = \max_i (n_i \cdot t + H(Mn_i) - h_i)$ yields a maximizing triple $T$ with $\rho_T(M) = \sum_{i \in T} H(\lambda_i M n_i)/h_T > 1$ and $\rho_T(M) \ge \rho_J(M)$ for every competing triple $J$. Hence for any $a, b \ge 0$ with $a - b > 0$, $a\rho_T(M) - b\rho_J(M) > a - b$, allowing negative weights on competing obstructions at the same orientation while preserving their original contact rays.
3. **Visit-order splits and adjusted cumulative force leaves.** Consistent slope-ordered contacts along the right and left chains satisfy the cyclic order $P_-, P_+, R, P_0, L$, and the outer predicates $\tau(A) \ge \tau(P_+)$ (on $R$) and $\tau(A) \le \tau(P_-)$ (on $L$) form initial blocks. At each leaf, integer adjustments $x_{s,j}, y_{s,j}, d_{s,j}$ satisfying $|G'_s(j)|^2 \le B^2$ ($j \in I$), $|G'_s(j) - G'_s(i)|^2 \le B^2$ ($i, j \in O$), and $b_R + b_L \ge 0$ force $\Phi(G) \le \Phi(G') \le B\ell \le B$ via an ordinate shift $\lambda = -b_R$ that telescopes to zero, contradicting $\Phi(G) > B$.
4. **Exhaustion.** Preorder streaming over exact integer/Fraction/XZ trees verifies $L = 1 + 5A + S$, restored root bounds, and strict EOF across `E.xz` (`132,423` placements, `74,544` reflected, `61,212` splits, `723,328` leaves, `627,088` signed, `53,414` distinct matrices) and `S.xz` (`25,973` placements, `0` reflected, `12,919` splits, `142,785` leaves, `113,233` signed, `12,020` distinct rotations).

## Verification

Triple independent zero-float verification under `ulimit -v 1600000`:

1. **Primary four-process checker (`verify/certificate/check.py`):** Exited `0` in `61.85 s` (`32,120 KiB` peak RSS); `0` float literals, `0` float conversions, `19/19` negative tests rejected.
2. **Independent clean-room blind referee (`verify/verify_moser_blind.py`):** Zero shared code or imports with `check.py`; exited `0` in `125.85 s` (`50,204 KiB` self RSS); checked both full trees, `129/129` exact zero-float adversarial unit-length worms, and rejected `8/8` negative tests.
