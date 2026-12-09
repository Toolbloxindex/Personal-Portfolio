## Proof

Write $n=d-1$. Conditioning on the constant Gaussian coefficient and changing variables on each monotone piece of the remaining polynomial gives the density of its expected positive-root count. Gaussian regression then expresses the square of this density as the variance of an index with weights $\binom{n}{j}^2t^{2j}$, after normalization and division by $\pi^2t^2$.

For $0<t<1$, set $x=(1+t^2)/(1-t^2)>1$. Two shifted binomial moments give Duong and Han's Legendre density formula. The normalized first difference of the squared densities is controlled by the quartic

$$
(2n+1)P_n(x)^4-P_{n-1}(x)^2
 \big((2n-1)P_{n+1}(x)^2+2P_n(x)^2\big),
$$

where $P_n$ is the Legendre polynomial of degree $n$. The proof bounds $P_n/P_{n-1}$ below by an explicit root of a quadratic. After substitution, the cleared quartic and its first two derivatives at that lower bound have positive integer coefficient expansions. Taylor expansion gives strict quartic positivity. A binomial identity gives the density at $t=1$. Reversing the binomial weights transfers the comparison to $t>1$.

The PDF gives the ratio induction, all denominator clearings and the exact certificate procedure.
