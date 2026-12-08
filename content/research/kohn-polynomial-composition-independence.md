### Reduction to one variable

Restrict the inputs to a line whose direction avoids the zeros of the highest homogeneous parts of the inputs and their pairwise differences. This preserves degrees and distinctness. Normalize the outer polynomial to be monic and centered, then require that both coefficients immediately below its missing subleading term be nonzero. On that open, Proposition 2.1 of Kohn, Marchetti, Massarenti and Mella forces all three weights in any dependence to be nonzero.

### Quadratic centers and coefficient constraints

For a quadratic input $p_i(t)=a_i(t-h_i)^2+d_i$, set $G_i(t)=a_i^{-r}\sigma(a_i t^2+d_i)$. A relation $\sum_i w_i G_i(t-h_i)=0$ gives $\sum_i w_i=\sum_i w_i h_i=0$ from its two leading terms. If two centers agree, all three agree. The common-center case reduces to affine inputs by substitution of $(t-h_1)^2$.

For distinct centers, set $\ell_1=h_2-h_3$, $\ell_2=h_3-h_1$, $\ell_3=h_1-h_2$ and let $D=d/dt$. The weight vector is proportional to $(\ell_1,\ell_2,\ell_3)$. Reflecting the relation about one center removes its even summand. Taylor expansion then shows that the other two normalized summands come from the same even polynomial up to constants, using the commuting invertible operators
$$
T_i=\sum_{m\ge0}\frac{\ell_i^{2m}D^{2m}}{(2m+1)!}.
$$
Doing this for each center gives $G_i=T_iQ+\kappa_i$ with one monic even polynomial $Q$ and constants $\kappa_i$.

Pass to the square variable and translate to remove the subleading coefficient. The resulting equations are triangular in the coefficients of $Q$. When the squares $\ell_i^2$ are pairwise distinct, the first system is invertible by a Vandermonde argument. If two agree, symmetry fixes a ratio of leading input coefficients and leaves at most one extra parameter in that system. In either case, later systems can lose rank only at roots of unity of the slope ratios. Each loss of rank leaves at most one further coefficient and fixes the ratios that caused it. At outer degree six, the last coefficient is the constant term. Evaluation at zero determines it unless the weights sum to zero. When the constant term is free and the slope ratios are not confined to finitely many choices, the zero-sum equation or the coincident-square condition provides the needed reduction in the parameter count. In each case the first five outer coefficients lie in a locus of dimension at most four.

### Affine inputs and mixed degrees

For distinct affine inputs, the leading coefficients and weights give a sequence of moments. The outer coefficient equations have a triangular block with five of these moments on the diagonal. Every vanishing moment that costs one equation also reduces the dimension of the slope and weight space by at least one. This excludes a dense dependence locus. Substituting any common nonconstant right factor is injective, so the affine result covers triples of its distinct affine transforms.

For mixed degrees, the maximal degree must occur twice. The leading terms then force the two quadratics to be proportional. Comparing lower degrees rules out a relation except possibly with a sextic outer decomposing as a cubic after a quadratic. A polynomial with simple critical points and pairwise distinct critical values cannot have such a decomposition. Together these cases give the stated open. Translating an outer polynomial in that open by a root gives a member with zero constant term.

### Why six is sharp

In each of degrees four and five, the inputs $(t,2t+1,3t+3)$ give a rational example of dependence. The Jacobian of the coefficient equations in the varying input parameters and weights is invertible at each example. Formal power series then lift the dependence under free variation of the outer coefficients. The resulting incidence projects dominantly and contains a nonempty Zariski open in its image by Chevalley's theorem. The paper gives the exact examples, determinants and full dimension counts.

The bundled exact rational replay took 0.50 seconds with Python 3.14.4 on an Intel Core i5-10400.
