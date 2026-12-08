## Proof

Choose the coefficient vectors $(1,t,t^2)$ of the linear forms on a conic, where $t$ runs over the roots of a monic polynomial $P$ of degree $d$. For the roots $r,s$ of $zu^2+yu+x$, the product of those forms is $z^dP(r)P(s)$.

With $P(u)=u^d+1$, this product consists of $x^d$, $z^d$ and terms of weight zero, where weight is the exponent of $x$ minus that of $z$. The weight-zero terms pair the degree-$\lfloor d/2\rfloor$ differential monomials with ones of the opposite weight. The resulting matrices are factorial Hankel blocks. Dividing by a factorial from each row reduces invertibility to polynomial interpolation at distinct points. This proves full middle rank in odd degree.

In even degree $d=2m$, the pure powers $x^d,z^d$ change only the block on $X^m,Z^m$. If that block is singular in the ground characteristic, vary the coefficients of $u^2$ and $u^{d-2}$ in $P$. The coefficient of their product in the middle determinant is nonzero, as the Schur-complement calculation in the paper shows. A full-rank specialization makes one middle minor a nonzero polynomial in the ordered coefficients of the linear forms. Its nonvanishing gives the dense open set on which the theorem holds. The other catalecticant ranks follow from symmetry and the ideal property of the annihilator.
