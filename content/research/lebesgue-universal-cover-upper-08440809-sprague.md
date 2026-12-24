## Proof

Let $a_E$ and $a_S$ denote the infimum areas of compact convex planar universal covers for all sets of diameter at most $1$ under full Euclidean isometries $E(2)$ and under proper motions $SE(2)$ alone (rotations and translations, without reflections), respectively. Edition v2.0 (superseding v1.0, Zenodo `25422842`) establishes:

$$a_S < \frac{844137708434651418369097}{10^{24}}, \qquad a_E < \frac{844080985437035556235718}{10^{24}}.$$

1. **Proper motions $SE(2)$ (`49.5376x` larger break below Sprague 1936, strictly $\det = +1$ everywhere).** Intersecting Sprague's 1936 cover with two disjoint 121-line convex corner envelopes (`242` cuts total in `proper.xz`) excises exact rational area $\Delta_S \in (5.46152524970104 \times 10^{-13}, 5.46152524970105 \times 10^{-13})$ from Sprague's unrounded area (`49.53764x` larger than v1.0's `11025/10^18`). For any missed cut $i \in \{1, \dots, 121\}$, two exact LP duals (`484` total, min margin `5.82e-16`) certify $m g_{K_1}(-m\delta_i) > 0$ and $m g_{K_1}(m\delta_*) > 0$ at a cut-dependent test angle $\delta_i = 2\arctan t_i$ ($t_i \in [0.008, 0.061]$) and a common angle $\delta_* = 2\arctan(49/1000)$. Combined with $g_{K_1}(-\delta_*) g_{K_1}(\delta_*) \le 0$, the intermediate value theorem forces a zero between $-m\delta_i$ and $-m\delta_*$ without assuming simple or isolated zeros, producing a second failed $SE(2)$ placement ruled out across all `1,152` angular cells (`4` side pairs x `6` cyclic choices x `48` cells) by `7` integer triples (min excess `3.857e-4 > 1e-4`).
2. **Full Euclidean isometries $E(2)$.** Retaining two independently selected alignment angles and refining all `6` parameters (at $10^{-29}$ precision) plus both signed affine LP-dual certificates reduces v1.0's unrounded cover area by a further `3.310068e-14` (`-1.339020e-7` below PR 1219), certified across `256` order-9 Taylor-jet curve cells and `512` rotation cells.

## Verification

Triple independent zero-float verification under `ulimit -v 1600000`:

1. **Primary exact verifier (`verify/certificate/replay.sh`, `SCALE = 10^48`):** Exited `0` in `4.56 s` (`14,768 KiB` peak RSS); `24/24` breaking adversarial mutations rejected in Striker R3 hostile audit.
2. **Independent clean-room blind referee (`verify/verify_leb_step3_blind.py`, $S = 2^{320}$):** Zero shared code, zero `math`/`numpy`/`scipy`/`decimal`/`fractions`, zero floats, zero `/` AST nodes; checked `13,148` strict inequalities (`14.42 s` main check + `23.20 s` negative controls, `48,904 KiB` peak RSS), explicit $M^\top M = I$ and $\det = +1$ checks on every $SE(2)$ motion, and `13/13` negative controls (including illegal reflection $\det = -1$) rejected.
