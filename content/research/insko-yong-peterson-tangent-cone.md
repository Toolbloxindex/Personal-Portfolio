### Cyclic-vector coordinates

Write the regular nilpotent operator as multiplication by $t$ in $\mathbb C[t]/(t^n)$. A nearby flag is generated successively by the powers of one vector in each block. Let $v$ and $w$ be those vectors. The condition joining the lists is $P(t)v=z w$ for a monic polynomial $P$ of degree $a$. The vector $w$ is a unit. Near a point of the cell one can write the line of $w^{-1}v$ as the line of $p(t)V(t)$, where $p$ is monic of degree $b$ and $V$ is a unit with constant term one. The central value of $p$ is $t^b$. Writing $W$ for the representative of $V^{-1}$ modulo $t^n$ gives $Pp=t^n+zW(t)$.

In the algebra defined by $p$, the new generator $s=tW(t)^{-1/n}$ changes this relation to $s^n+z=0$. Replacing $p$ by the monic relation of $s$ gives the factor curve, and the coefficients of $V$ and $w$ give the smooth parameters. The incidence condition fixing the subspace at the block boundary cuts out each cell as a closed subset of their union. Each cell is also open in the union, which gives the relative upper semicontinuity from cellwise constancy.

### Multiplicity and initial equations

Over a nonzero scalar the factors correspond to subsets of roots. Rotation orbits of those subsets index the branches, and the order of a general linear form on each normalized branch gives its contribution to the multiplicity. For the degree-two factor, elimination gives one equation. Its lowest-degree term is $x_2^q$ in odd rank and $x_1x_2^{q-1}$ in even rank. The PDF gives the cyclic-vector construction over local Artinian rings, the branch computation and the polynomial recurrence for the degree-two equation.

Finite calculations with Singular and Python check 24 factor-curve Hilbert numerators, including 19 comparisons with a separate saturation calculation. Four flag-patch computations agree with the corresponding factor curves. Exact root enumeration checks all 24 multiplicities.
