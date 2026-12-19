## Proof

Let $M(n)$ denote the minimum over all balanced partitions $A \sqcup B = \{1, \dots, 2n\}$ ($|A| = |B| = n$) of $\max_{k \in \mathbb{Z}} |\{(a, b) \in A \times B : a - b = k\}|$, and let $c = \lim_{n \to \infty} M(n)/n$ be the Erdős minimum overlap constant (1955, Problem 36; $C_{1b}$). In the continuous normalization, $c = \inf_f \sup_{t \in \mathbb{R}} \int_{\mathbb{R}} f(y)(1 - f(y + t))\,dy$ over measurable $0 \le f \le 1$ on $[-1, 1]$ with $\int_{-1}^1 f = 1$.

1. **Exact lower bound (and finite $M(n)/n$).** Combines six preliminary exclusions ($|m| \le 0.0045$, $|V_{3.14}| \le 0.0063$, $U_{3.14} \in [0.384, 0.395]$) with a new two-shift cubic-Bernstein subadditivity correction integrating $E(y + z) \le E(y) + E(z)$ against a nonnegative cubic Bernstein kernel across four cells simultaneously (`4,948` pair cuts across `112` guards, all with $Z = 0$), weighted Fourier identities $P_t + U_t^2 + V_t^2 = (\sin t / t)^2$, and weighted Frobenius-norm Gram bounds ($\max S < 0.760575 < 1$) across a `1,383`-leaf binary cover. Every leaf passes in exact integer arithmetic, proving $c > 1522739567/4000000000 = 0.38068489175$ (and $M(n)/n > 0.38068489175$ for every $n \ge 1$), beating PR 1244 (`0.38068352`) by $+5487/4000000000 = +1.37175 \times 10^{-6}$ (`~0.8%` of the open gap).
2. **Exact upper bound.** An explicit rational step function on $N = 3{,}506{,}176$ equal cells of $[-1, 1)$ with denominator $Q = 2^{53}$ ($0 \le h_i \le Q$, $2 \sum h_i = NQ$) achieves its exact supremum over all $t \in \mathbb{R}$ at the unique grid knot $k = -1{,}286{,}862$ with $K_{-1286862} = 54167998630051383848934264537427681368$, proving $c \le 6770999828756422981116783067178460171/17778424443623249800088419431249608704 < 0.380854886788634381$ (beating PR 1281 by $\approx 5.89874 \times 10^{-17}$).

## Audit Patch Disclosure and Verification

During hostile auditing, Striker R3 caught a missing scale factor `BASE = 2^80` at line 143 of the submitted primary verifier (`ceil(18*error)` corrected to `ceil(18*BASE*error)`). The released `verify/certificate/verify.py` carries this one-token fix; the certificate passes intact with minimum margin $10{,}558{,}217 \times 10^{-18} > 0$ (down $17 \times 10^{-18}$ from $10{,}558{,}234 \times 10^{-18}$).

Triple independent zero-float verification under `ulimit -v 1600000`:

1. **Patched primary exact verifier (`verify/certificate/replay.sh`):** Exited `0` in `43.14 s` (`656,240 KiB` peak RSS); `18/18` negative controls rejected.
2. **Standalone upper-bound cross-check:** Independent 5-prime 151-bit CRT C NTT checker verified all `7,012,351` overlap knots with zero GMP and zero Python.
3. **Independent clean-room blind referee (`verify/verify_overlap_blind.py`):** Zero shared code; confirmed minimum margin $10{,}558{,}217.11 \times 10^{-18}$ and all `7,012,351` knots in `107.95 s` (`707,440 KiB` peak RSS); `10/10` negative controls rejected.
