## Proof

### The multiplier

Let $B(t,x)=-\partial_t A(t,x)$. The Mellin representation of the kernel gives the multiplier

$$
 M_d(\theta)=\pi^{-d/2}\int_0^\infty t^{d/2}
 \big(B(t,\theta_1)A(t,\theta_2)-A(t,\theta_1)B(t,\theta_2)\big)
 \prod_{i=3}^d A(t,\theta_i)\,dt. \tag{1}
$$

To justify (1), first integrate on $[a,b]\subset(0,\infty)$, where the Gaussian series can be integrated termwise. For the small-time integral, put $P(v)=v_1^2-v_2^2$. Differentiating the Poisson formula for a Gaussian gives

$$
 \sum_{n\in\mathbb Z^d}P(n)e^{-t|n|^2}e^{in\cdot\theta}
 =-\left(\frac\pi t\right)^{d/2}\frac1{4t^2}
 \sum_{k\in\mathbb Z^d} P(\theta+2\pi k)e^{-|\theta+2\pi k|^2/(4t)}.
$$

The trace terms in the two Gaussian derivatives cancel. The integral of each dual term in (1) from $0$ to $1$ is $-P(v)|v|^{-2} e^{-|v|^2/4}$ for $v=\theta+2\pi k\ne0$, with zero used at $v=0$. Since $|P(v)|\le |v|^2$, the integrals of the termwise absolute values are bounded by a Gaussian sum which converges uniformly on $[-\pi,\pi]^d$. At large times the Gaussian series and its derivatives converge exponentially to their constant terms, and the bracket in (1) is $O(e^{-t})$ uniformly in $\theta$. These bounds hold for every truncated integral. On compact frequency sets away from the origin, the small-time integral tends uniformly to zero as its upper endpoint tends to zero, since there $|\theta+2\pi k|$ is bounded below for every $k$ and the Gaussian tails are summable. Thus (1) is bounded and continuous off the origin. Dominated convergence for the truncated integrals identifies its Fourier coefficients with the sampled kernel, because $\int_0^\infty t^{d/2}e^{-t|n|^2}dt=\Gamma(d/2+1)/|n|^{d+2}$ for $n\ne0$. For finitely supported inputs, convolution with the sampled kernel has multiplier $M_d$ because it has these Fourier coefficients. Boundedness of $M_d$ therefore gives a unique bounded extension by density. Plancherel gives $\|T_d\|_{\ell^2\to\ell^2}=\operatorname{ess\,sup}|M_d|$.

### Reduction to a coordinate axis

For fixed $t>0$, Jacobi's product is

$$
 A(t,x)=\prod_{m=1}^\infty(1-e^{-2mt})
 \big(1+2e^{-(2m-1)t}\cos x+e^{-2(2m-1)t}\big).
$$

This is positive and strictly decreasing on $[0,\pi]$. The same monotonicity in $x$ holds for $b(t,x)=B(t,x)/A(t,x)=-\partial_t\log A(t,x)$. Indeed, each $x$-dependent term of this logarithmic derivative is

$$
 (2m-1)\frac{2u(c+u)}{1+2uc+u^2},\qquad u=e^{-(2m-1)t},\quad c=\cos x,
$$

whose derivative with respect to $c$ is $(2m-1)2u(1-u^2)/(1+2uc+u^2)^2>0$. All differentiated products and sums converge locally uniformly for $t>0$. [Walker, equation (4)](https://doi.org/10.6028/jres.117.017)

By evenness in each coordinate and by interchanging coordinates 1 and 2, the absolute value reduces to $M_d(\theta)$ with $0\le\theta_1\le\theta_2\le\pi$ and with the other coordinates in $[0,\pi]$. The integrand in (1) is nonnegative in this chamber. If $\theta_1=\theta_2$, the multiplier is zero. Otherwise replacing $\theta_1$ and all passive coordinates by zero increases the integrand, strictly if any of the replaced coordinates is nonzero. This follows by writing the bracket as $A(t,\theta_1)A(t,\theta_2)\big(b(t,\theta_1)-b(t,\theta_2)\big)$. It remains to maximize $M_d(0,y,0,\ldots,0)$ for $0<y\le\pi$.

### The axis maximum

Write $r_y(t)=A(t,y)/q(t)$. Formula (1) on the axis becomes

$$
 M_d(0,y,0,\ldots,0)=\int_0^\infty h(t)^d r_y'(t)\,dt.
$$

The Gaussian Poisson formula gives $h(t)=\sum_{k\in\mathbb Z}e^{-\pi^2k^2/t}$. Thus $h(t)\to1$ as $t\downarrow0$ and $h'(t)>0$ at every $t>0$. The same Poisson formula gives $r_y(t)\to0$ as $t\downarrow0$ for each fixed $y\in(0,\pi]$. From the direct theta series, $r_y(t)-1=O(e^{-t})$ and $h(t)=O(\sqrt{t})$ at infinity. Integrate by parts with $r_y-1$ on a compact interval and then take both endpoint limits. This gives

$$
 M_d(0,y,0,\ldots,0)=1+\int_0^\infty (h(t)^d)'(1-r_y(t))\,dt.
$$

For convergence near zero, use $(h^d)'=O(t^{-2}e^{-\pi^2/t})$ and $0\le1-r_y\le1$. At infinity, differentiating $h(t)=\sqrt{t/\pi}\,q(t)$ and using $q(t)=1+O(e^{-t})$ and $q'(t)=O(e^{-t})$ gives $(h^d)'(t)=O(t^{d/2-1})$. The Jacobi product shows $1-r_y(t)$ is positive and strictly increasing in $y\in(0,\pi]$. This proves the claimed maximizers, and continuity at them identifies the maximum with the essential supremum. The integral is positive there, and $d h(t)^{d-1}h'(t)$ strictly increases with $d$ since $h(t)>1$. This proves the norm and dimension claims.
