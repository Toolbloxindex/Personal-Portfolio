## Proof

Write $K_0(u)$ for the fundamental current operator and $\mathbf K(u)$ for the evaluation of the universal matrix. The evaluated twist axiom and the current intertwining identity give
$$
  \mathbf K(u)D_i(u^{-1})=D_i(u)\mathbf K(u),
  \qquad K_0(u)D_i(u^{-1})=D_i(u)K_0(u),
$$
where $D_i(w)$ is the evaluated coaction of the $i$-th generator, for $i=0,1$. The constant term of the current operator is
$$
 \frac{q+q^{-1}}{q-q^{-1}}\begin{pmatrix}0&k_+\\ k_-&0\end{pmatrix}.
$$
It is invertible for nonzero boundary parameters $k_+,k_-$ and non-root-of-unity $q$. Thus $K_0(u)^{-1}\mathbf K(u)$ commutes with both evaluated coactions. [Lemarthe, Baseilhac and Gainutdinov, Proposition 2.15, equation (4.51) and Proposition 5.14](https://sigma-journal.com/2026/026/sigma26-026.pdf), [Baseilhac, Gainutdinov and Lemarthe, equations (2.2)–(2.8)](https://arxiv.org/pdf/2511.15876v3#page=9).

In either orientation, the leading coefficients of the coactions are nonzero multiples of opposite matrix units. The leading coefficient of a commuting Laurent matrix must therefore be $aI_2$. The trace of the next coefficient of its commutator with $D_i$ is $(q+q^{-1})[a,W_i]$, where $W_i$ is the corresponding generator. The term from the scalar-entry matrix unit has trace zero. The two generators and the center generate the algebra, so $a$ is central. Subtract the leading term and repeat to obtain $\mathbf K(u)=f(u)K_0(u)$ for a central Laurent series $f$. [Terwilliger, Definition 2.4 and Theorems 10.2–10.4](https://doi.org/10.1007/s00220-021-04171-2).

Apply the coproduct identity to the trivial submodule of two spin-one-half modules with evaluation parameters $(uq)^{-1},u^{-1}$. The universal matrix has counit one, and the resulting singlet contraction is the current quantum determinant $\Gamma(u)$, by the reflection equation and a flip of the auxiliary legs. If $\mu_{1/2}$ denotes the evaluated scalar factor of the universal $R$-matrix, the contraction gives
$$
 \mu_{1/2}(qu^2)\Gamma(u) f(u)f(uq)=1.
$$
The determinant prefactor is an even power series with nonzero constant term. The lowest degree in the product forces $f$ to have valuation zero. The coefficient recursion then determines it from either of two choices of sign for the constant term. Substituting $-u$ preserves the equation and that constant, so the unique series for each sign is even. The PDF gives the coproduct leg order, the transport to arbitrary nonzero boundary parameters, and the deductions for higher spins. [Baseilhac, Gainutdinov and Lemarthe, equations (2.84) and (3.3)–(3.5), Corollary 3.2 and Theorem 3.3](https://arxiv.org/pdf/2511.15876v3#page=23), [Lemarthe, Baseilhac and Gainutdinov, Lemma 6.2 and equations (4.60)–(4.62)](https://sigma-journal.com/2026/026/sigma26-026.pdf).
