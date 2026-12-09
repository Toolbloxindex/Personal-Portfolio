Write
$$
V_p(K)=\inf_{\mu\in\mathcal P(K)}\iint |x-y|^{-p}\,d\mu(x)\,d\mu(y),
\qquad C_p(K)=V_p(K)^{-1/p},
$$
where $\mathcal P(K)$ is the space of Borel probability measures on $K$ and infinite energy gives capacity zero. The sum $K+L$ consists of all sums of one point from each set.

Let $D$ be the closed unit disk, and translate both ellipses to the origin. Write them as $AD$ and $BD$ for symmetric positive semidefinite matrices. This representation also covers segments and points by allowing zero eigenvalues.

**Projection energies.** For a unit vector $\theta$, let $P_\theta(x)=x\cdot\theta$ and let $\sigma$ be normalized arc length on the circle. Rotation invariance gives
$$
\int |P_\theta(x-y)|^{-p}\,d\sigma(\theta)=c_p|x-y|^{-p},
\qquad c_p=\int |\theta_1|^{-p}\,d\sigma(\theta).
$$
The constant is finite for $0<p<1$. Tonelli's theorem expresses the planar energy as the average of the projected energies divided by $c_p$. On the interval $J=[-1,1]$, the equilibrium density is proportional to $(1-u^2)^{(p-1)/2}$. The probability measure on $D$ with density proportional to $(1-|x|^2)^{(p-2)/2}$ has this marginal in every direction. This disk density is classical. [Riesz, Section 16, equation (1)](https://acta.bibl.u-szeged.hu/13487/1/math_009_001-042.pdf#page=16). Pushing it forward by $A$ minimizes every energy on the projected intervals $|A\theta|J$ simultaneously. Thus for $A\ne0$,
$$
V_p(AD)=\frac{V_p(J)}{c_p}\int |A\theta|^{-p}\,d\sigma(\theta).
$$
The exceptional perpendicular directions for a rank-one matrix have zero angular measure, and the displayed integral is finite.

**Superadditivity.** Put $T=\operatorname{tr}(A)/2$, $v=((A_{11}-A_{22})/2,A_{12})$, $r=|v|/T$, and $a=p/2$. Expanding the angular average by the binomial series gives the beta integral
$$
\int |A\theta|^{-p}\,d\sigma(\theta)
=\int_0^1 (T^2-s|v|^2)^{-p/2}\,d\beta_a(s),
$$
where $\beta_a$ has beta parameters $a,1-a$. This identity extends to $r=1$ by dominated convergence on the circle and monotone convergence in the beta integral. For fixed $0<s<1$, the function $w\mapsto\sqrt{1-s|w|^2}$ is strictly concave on the unit disk. Therefore $G_s(A)=T\sqrt{1-s|v/T|^2}$ is superadditive in $A$, with strict inequality for nonproportional nonzero matrices. The negative power mean $f\mapsto(\int f^{-p}\,d\beta_a)^{-1/p}$ is increasing and superadditive by convexity of $z^{-p}$. Combining the two inequalities gives
$$
C_p((A+B)D)\ge C_p(AD)+C_p(BD).
$$
Because $(A+B)D\subset AD+BD$, monotonicity finishes the proof. Strictness of $G_s$ forces proportional shape matrices at equality when both capacities are positive. Translation invariance and homogeneity give equality for positively homothetic ellipses and for point summands.

The paper proves the interval equilibrium formula and the beta identity, including their singular endpoints. It also proves a superadditive projection upper bound for general compact planar sets, with equality between that bound and capacity on ellipses.
