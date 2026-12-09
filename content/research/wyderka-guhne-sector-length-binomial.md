Use the graph on weight-$k$ Pauli strings in which an edge joins anticommuting strings. The real part of the second-moment matrix of these operators vanishes on edges. Its difference from the outer product of the expectation vector is positive semidefinite by the variance inequality. This gives a trace-one primal matrix whose sum of entries is at least $A_k(\rho)$. A positive semidefinite dual matrix $\binom{n}{k}I+Y-J$, where $J$ is the all-ones matrix and $Y$ is supported on the edges, then gives the binomial upper bound. [Anschuetz et al., supplement §II.B, Eqs. (24)–(25) and Lemma II.2](https://journals.aps.org/prl/supplemental/10.1103/cbqf-d24r/supp.pdf#page=4).

Pairs of strings are indexed by $a$, the number of sites removed from the first support to obtain the second, and $d$, the number of differing labels in their common support. They anticommute exactly when $d$ is odd. The uniform certificate assigns each anticommuting pair the coefficient
$$
\frac{\binom{n}{k}}{2^{k-1}\binom{n-k}{a}}.
$$
Label contrasts and the ordinary Johnson distance operators diagonalize the certificate. The article proves positivity for $k\ge 3$ and $n\ge 4k-5$ using a matching Gram matrix and estimates on a coefficient generating function. The published two-body bound supplies $k=2$. [Nonbinary Johnson spectrum, Bannai et al., Eq. (3.8)](https://arxiv.org/html/2403.05169v1#S3.SS2) · [Wyderka and Gühne, Proposition 2](https://arxiv.org/pdf/1905.06928v3#page=4).

The same spectrum reduces the eight-qubit fourth-order and thirteen-qubit sixth-order tests to 15 and 28 rational eigenvalues, respectively. The article gives all edge coefficients and proves the finite upper bounds $70$ and $1716$. Counting each string across marginals extends a bound at a fixed size to every larger size.

A Bell pair with $2k-4$ pure qubits exceeds the binomial value on $2k-2$ qubits, which proves the general lower bound. At order four, a published six-qubit state with $A_4=45$ and $A_3=0$ gives $45>\binom{7}{4}=35$ after padding with one pure qubit. This proves sharpness at eight. [Serrano-Ensástiga et al., Eq. (135) and Table 3](https://arxiv.org/html/2507.12680v2#A5).
