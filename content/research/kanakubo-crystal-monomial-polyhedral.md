## Proof

Write $x_{s,i}$ for the coordinate at the $s$-th occurrence of color $i$. For adjacent colors $i,j$, put $p_{j,i}=0$ if $i$ occurs first when read from $i_1$, and put $p_{j,i}=1$ otherwise. Adaptedness means that the two colors alternate in their subword. With $A=(a_{ij})$ the Cartan matrix, put
$$
\beta_{s,i}=x_{s,i}+x_{s+1,i}+\sum_{j:a_{ij}<0}a_{ij}x_{s+p_{j,i},j}.
$$
A positive unit action subtracts $\beta_{s,i}$ at a positive coefficient and a negative action adds $\beta_{s-1,i}$ at a negative coefficient. Kanakubo’s Theorem 4.2 gives the inequality description once the positive orbit of every seed $x_{s,k}$ is closed under the negative actions. [Kanakubo, (17), (21) and Theorem 4.2](https://doi.org/10.5802/alco.518)

### Transport between adapted sequences

On a Dynkin tree, two collections of edge offsets $p,q$ differ by color shifts $d_j-d_i=q_{j,i}-p_{j,i}$. Fix $d_k=s-1$ to send $x_{1,k}$ to $x_{s,k}$. The shifts conjugate both unit actions on the two-sided index set. Positive descendants of a seed at occurrence $u$ stay in layers at least $u$ and are nonnegative in layer $u$. Every negative action on a descendant therefore uses an existing predecessor. This transports the signed closure from a single reference order per seed to every adapted sequence.

### Finite reference checks

In $F_4,E_6,E_7$ and at seven $E_8$ nodes, the checks enumerate the positive orbits through exhaustion and test every negative successor. At the central $E_8$ node, orient the diagram away from the seed $k$. Put $N_i=17-\operatorname{dist}(k,i)$. The involution $x_{s,i}\mapsto -x_{N_i-s,i}$ exchanges positive and negative actions and maps the highest monomial to the lowest. The proof checks closure through the midpoint and checks that reflection preserves the middle layer. A unit action in color $i$ commutes with canonical raising and lowering in nonadjacent colors, which reduces the direct membership checks to earlier layers or sources where no such raising is possible. The central computation visits 3,499,005,406 forms through height 135. The paper gives the orbit sizes, reflection argument and replay commands.

Kanakubo’s Theorem 4.3 supplies the classical simple types and the rank-two case $G_2$. The exceptional computations complete the finite simple types. The broader conjecture for symmetrizable Kac–Moody algebras remains open. [Kanakubo, Conjecture 4.1 and Theorem 4.3](https://doi.org/10.5802/alco.518)
