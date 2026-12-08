## Proof

Fix a smooth genus-two curve $C$ and vary the positions of the labeled poles in the ordered configuration space $B\subset C^k$. For each configuration, form the vector space of sections of $K_C^{\otimes\ell}(\sum_i r_i x_i)$. These spaces form a vector bundle because the degrees are at least five. Its projective bundle $X$ contains an open set $U$ where every pole has the prescribed order and every zero is simple. Evaluation on divisors of length two is surjective by Serre duality, so the excluded pole and multiple-zero conditions are divisors and $U$ is nonempty.

Write $u=c_1(\mathcal O_X(-1))$ and let $\psi_i$ be the cotangent class at the $i$th pole. The $\psi_i$ are independent on $B$. Each diagonal removed from $C^k$ has its own nonzero mixed Künneth component, so diagonal classes cannot impose a relation among the single-factor classes. The projective bundle formula makes $u$ independent of the $\psi_i$.

The $i$th pole-drop divisor has class $(\ell-r_i)\psi_i-u$. In the quotient by these divisors we can set $\psi_i=u/(\ell-r_i)$, leaving $u$ nonzero. A first-jet calculation gives the following class of the multiple-zero divisor up to a nonzero rational factor.

$$
\sum_i r_i(2\ell+1-r_i)\psi_i-2\Bigl(2\ell+1+\sum_i r_i\Bigr)u.
$$

In the quotient its coefficient of $u$ is $\sum_i r_i(r_i+1)/(\ell-r_i)-2(2\ell+1)$. At equality this divisor imposes no further relation. Localization then gives $u|_U\ne0$ in rational cohomology. The finite cover labeling all zeros preserves it by transfer. The cover pulls back the tautological class of the stratum to this class, so the rational Chow class survives too. In the converse direction, Ionel's vanishing of the unpointed $\kappa_1$ and the cotangent formula of Chen and Larson give $\eta=0$ away from equality.

For every $\ell\ge2$, take $(2\ell+1)(\ell-1)$ simple poles and $(2\ell-1)(\ell+1)$ simple zeros. The poles contribute $2/(\ell-1)$ each, giving equality. At order two, take $5+6j$ simple poles, $j$ poles of order three and $9+9j$ simple zeros for any integer $j\ge0$. The pole contributions are $2$ and $-12$, so their sum is $10$. In particular, nine simple zeros and five simple poles give a quadratic counterexample. Korotkin and Zograf's published divisor formula also gives this example by restriction to the fixed-curve family. The PDF gives the divisor calculations and the separate quadratic deduction.
