Write $G,H$ for the groups of derived lengths exactly two and four. An ordinary table match means equality of the complex entries after independent permutations of rows and columns. The proof uses the character values and class sizes.

### The orbit lift

Let $U$ be a finite $p$-group and take $D=U^{(r)}$, $r\ge 1$. For a constituent $\theta\in\operatorname{Irr}(D)$ of degree $d$ with $U$-orbit of size $t$, assemble its orbit into a direct sum of inequivalent unitary blocks. Over each $u\in U$, take the unitary block maps that intertwine conjugation by $u$. Constrain each block determinant to a fixed group of $p$-power roots of unity that contains the determinants of the embedded copy of $D$. Every $u$ admits such intertwiners by independent scalar rescaling of its blocks.

The resulting group $E$ maps onto $U$. Its kernel $K$ consists of block scalars of $p$-power order. The inverse image of $D$ is $D_0K=E^{(r)}K$, where $D_0$ is the canonical copy of $D$. This inverse image centralizes $K$, since $D$ fixes all blocks. Thus $E^{(r+1)}=D_0'$, and iteration preserves the higher derived subgroups. The representation on the blocks is irreducible of degree $td$. If $\theta$ detects $U^{(j)}$ with $j>r$, the representation detects $E^{(j)}$. The linear-degree threshold for finite $p$-groups forces $td\ge p^j$. [W. J. Wong, Theorem 1](https://doi.org/10.1017/S1446788700023375)

### Reading the obstruction from the table

The table determines the linear kernels and hence the classes in $D=U'$. For an irreducible character $\chi$ of $U$ lying over $\theta\in\operatorname{Irr}(D)$, Clifford restriction gives the table statistic

$$\frac{\chi(1)^2}{\langle \chi|_D,\chi|_D\rangle_D}=t\theta(1)^2.$$

On the metabelian side, $D$ is abelian and the statistic is an orbit size under the abelianization. It therefore divides $|G:G'|=|H:H'|$. If $H$ is a $p$-group, take a constituent of $H'$ that detects $H'''$. Its degree is at least $p^2$, and the orbit lift gives $t\theta(1)\ge p^3$. Their product is a power of $p$ at least $p^5$. Hall's and Blackburn's derived-order bounds give $|H'|\ge p^{10}$, so $|H|\ge p^{15}$. [Clifford's restriction theorem](https://doi.org/10.2307/1968599) · [Hall's inequality in Schneider, Lemma 2.1(a)](https://arxiv.org/pdf/math/0510223v2#page=2) · [Blackburn as stated in Schneider, §1](https://arxiv.org/pdf/math/0301078v1#page=2)

### Mixed orders

Pass to corresponding normal quotients while the lengths remain two and four. In a terminal mixed-order pair, the longer derived subgroup $D$ is a $p$-group and a prime-order element of a Hall complement acts fixed-point-freely on it. This follows by adapting Mattarei's argument to the longer side's unique minimal normal subgroup $H'''$. The resulting action on the lower central factors modulo $p$ forces the complement prime $q$ to be at least five and $|D|\ge p^{4f}$ for $f=\operatorname{ord}_q(p)$. A constituent detecting $D''$ yields the extra factor $p^4$ in the abelianization order. The article proves the arithmetic bound $qp^{4f+4}\ge458{,}752$ for this terminal mixed-order case. Either kind of terminal pair has order at least $32{,}768$, so the original pair does too. [Mattarei, thesis Lemma 3.2.1(i)–(iii), printed pp. 36–38](https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=39)

The article PDF gives the block construction, all derived-order estimates and the proof of the complement-prime restriction.
