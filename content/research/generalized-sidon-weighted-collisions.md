## Proof

**Theorem 1 (Unconditional explicit bounds for $2 \le g \le 8$).** For every integer $N \ge 1$ and every $g \in \{2, 3, 4, 5, 6, 7, 8\}$,
$$F_2(g, N) \le \sqrt{q_g N} + b_g < a_g \sqrt{N} + b_g,$$
with exact rational constants:
- $g = 2$: $a_2 = 2.2053961$, $b_2 = 4.15$ (Costa 2026: $< 2.2848727$, $-3.48\%$)
- $g = 3$: $a_3 = 2.8328121$, $b_3 = 2.65$ (Costa 2026: $< 2.9497511$, $-3.96\%$)
- $g = 4$: $a_4 = 3.3303266 < 10/3$, $b_4 = 1.82$ (Costa 2026: $< 3.4901866$, $-4.58\%$)
- $g = 5$: $a_5 = 3.7372533$, $b_5 = 2.42$ (Costa 2026: $< 3.9201454$, $-4.67\%$)
- $g = 6$: $a_6 = 4.1236398$, $b_6 = 1.82$ (Costa 2026: $< 4.2898800$, $-3.88\%$)
- $g = 7$: $a_7 = 4.4733099$, $b_7 = 1.58$ (Costa 2026: $\le 4.64070$, $-3.61\%$)
- $g = 8$: $a_8 = 4.7945358$, $b_8 = 1.71$ (Costa 2026: $\le 4.96111$, $-3.36\%$)

For $g \in \{2, 3, 4\}$, these unconditional bounds beat even the peak transfer $\sqrt{4g/1.44}$ from the provisional $C_{1a} \ge 1.44$ claim (and for $g \in \{2, \dots, 5\}$ beat the registered $1.43$ transfer).

**Theorem 2 (Mixed autoconvolution constants and peak-energy tradeoff).** For nonnegative unit-mass $f$ supported on $[-1/4, 1/4]$,
$$C_2^{\mathrm{mix}} > 1.6123017, \quad C_3^{\mathrm{mix}} > 1.4891176, \quad C_4^{\mathrm{mix}} > 1.4411575, \quad C_5^{\mathrm{mix}} > 1.4251068,$$
$$C_6^{\mathrm{mix}} > 1.4086874, \quad C_7^{\mathrm{mix}} > 1.3990768, \quad C_8^{\mathrm{mix}} > 1.3910037,$$
and $\|f * f\|_\infty \le 1.502665 \implies \int_{\mathbb{R}} (f * f)^2 > 1.2350203$.

Key technical components (proved self-containedly in Sections 2 to 6):
- *Complementary rounding pair $(v(t), v(1 - t))$ and moment conditioning:* Certifies paired difference-and-sum kernels without mesh error on atomic measures and conditions on linear moment statistics across finite covers with exact rounding-variance debits (`Var(f^T X) <= E[(p^T X)^2]/16`).
- *Weighted difference-length collision inequality and 16-fold integer refinement:* Couples repeated differences $d_r(d_r - 1)$ to lengths $y \pm x$ via half-grid exact verification and retains integer multiplicities $d_r \in \mathbb{Z}_{\ge 0}$ on a $16\times$ refined interpolation mesh.
- *Exact all-$N$ hinge bounds and integer $LDL^\top$ positivity:* Handles $1 \le N < 500$ by exact rational interpolation and all $N \ge 500$ via exact hinge-sum trapezoidal identity; certifies dense matrices via floor-dominated Schur complements and $n = 3072$ Toeplitz matrices via Levinson integer vectors at scale $S_0 = 2^{132}$.

## Verification

Audited by triple independent verification: (1) Coordinator direct mathematical audit; (2) Striker R3 hostile audit (`VERDICT: PASS`, 0 bugs, 0 gaps, 0 floats, `48.93 s`); and (3) Cold-Start Blind Adversarial Referee (`VERDICT: ACCEPT`, clean-room zero-float `verify/verify_sidon_blind.py` in `159.7 s`, `27.4 MiB` VmHWM, matching all `10` rational `q` values, all `C_g^mix` for `g = 2..8`, `trade.json`, standalone non-circularity of `g2cap`/`g2short`, and `2,191` discrete `B_2[g]` sets with `0` violations). The unified standalone zero-float suite (`bash verify/replay.sh`, `4.3 MB`, `ulimit -v 1600000`) exits `0`.
