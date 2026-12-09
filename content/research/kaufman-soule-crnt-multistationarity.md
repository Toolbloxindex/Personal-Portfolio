## Proof

Let $X,Y,Z$ have positive concentrations $x,y,z$. For $a>h>0$ and $b>a^2$, put $t_+=\max(t,0)$ and choose the following rates, in reaction-label order.

| Label | Reaction | Rate |
| --- | --- | --- |
| $r_1$ | $Z\to X$ | $b+(x-a)_+^2+(y-1)^2$ |
| $r_2$ | $X\to Z$ | $b+h^2-(a-x)_+^2$ |
| $r_3$ | $Y\to Z$ | $y$ |
| $r_4$ | $Z\to Y$ | $1$ |

The squared positive part is continuously differentiable. Since $(a-x)_+<a$, all rates are positive. The independent stoichiometric columns $(1,0,-1)$ and $(0,-1,1)$ span the plane perpendicular to $(1,1,1)$, so $x+y+z$ generates the conservation laws.

The formation map is $(f,1-y,-f+y-1)$, where $f=(x-a)^2+(y-1)^2-h^2$. Every signed product of its Jacobian entries is polynomial. When one product is positive somewhere, it is positive on an open ball. Any other product that is nonzero as a function is nonzero somewhere in that ball. This proves [condition (C) in §3.4](https://arxiv.org/pdf/1903.06499v1#page=6).

For a total $T>a+h+1$, eliminate $z$ to obtain the reduced field $(f,1-y)$. Its two zeros have $y=1$ and $x=a-h$ or $a+h$. The corresponding $z$ coordinates are $T-a+h-1$ and $T-a-h-1$. Both steady states are positive. The reduced determinant $-2(x-a)$ equals $2h$ and $-2h$ at the two zeros.

A hooping is a collection of vertex-disjoint directed cycles. No rate depends on $z$, so $Z$ is on no directed cycle. There is no $X$-to-$Y$ edge. Every two-vertex hooping must therefore use the loops on $X$ and $Y$. The $Y$ loop is negative with label $r_3$ at every point. The $X$ loop is negative with label $r_2$ for $x<a$, absent at $x=a$, and positive with label $r_1$ for $x>a$. The two pairs of loops have stoichiometric minors $+1$ and $-1$, so both are admissible. Their hooping signs are opposite, and their occurrence regions are disjoint. Each labelled edge has a fixed sign wherever its hooping occurs. The aggregate-derivative description in [§3.1](https://arxiv.org/pdf/1903.06499v1#page=5) selects the same two pairs. Thus both alternatives in the conjecture fail.
