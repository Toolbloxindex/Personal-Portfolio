### Peripheral words
Let $G=\pi_1(M_n)$ for the link exterior $M_n$. The generators $a,b$ and peripheral pairs are those in Clay–Lu §4.1 after the longitude framing correction. Set $x=m=b^{-1}a$, $y=bxb^{-1}=ab^{-1}$, $z=b^{-1}xb=b^{-2}ab$, and $t=byb^{-1}$. The peripheral word formulas there and the expansion in the proof of Lemma 4.4 give
$$
m^{4n+2}l=(yx)^n y(zx)^n z,\qquad
m^{4n+3}l=a(\mu^2\lambda)^{-1}b.
$$
For the second displayed identity, invert their formula
$\mu^2\lambda=ba^{-2}(b^2a^{-2})^n b^3(a^{-2}b^2)^n$
and multiply by $a$ and $b$. This gives their displayed word for $m^{4n+3}l$. [CL, §4.1 and Lemma 4.4](https://arxiv.org/html/2505.01564v1#S4.SS1)

**Word lemma.** For $v=m^{2n+1}l$, a product of two conjugates of $v$ is a product of $4n+2$ conjugates of $m$.

**Proof.** By the first identity above, $v=x^{-(2n+1)}(yx)^n y(zx)^n z$, and $bvb^{-1}=y^{-(2n+1)}(ty)^n t(xy)^n x$. Form
$$
W=(x^nvx^{-n})(bvb^{-1})
=x^{-(n+1)}(yx)^n y(zx)^n z\,x^{-n}y^{-(2n+1)}(ty)^n t(xy)^n x .
$$
Delete the $y$'s in $(yx)^n$, the $z$'s in $(zx)^n z$, the $t$'s in $(ty)^n t$, and the $x$'s in $(xy)^n$. The retained word is
$$
x^{-(n+1)}x^n y x^n x^{-n}y^{-(2n+1)}y^n y^n x=1.
$$
At each deletion, writing the current word as $A d B$ with the deleted letter $d$ factors it as $(A d A^{-1})(A B)$. Iterating yields exactly $n+(n+1)+(n+1)+n=4n+2$ conjugates of $x,y,z,t$, each of which is a conjugate of $m$. $\square$

### The two second-slope cases

Write $r_i=p_i/q_i$ in lowest terms with $q_i>0$. Let $Q$ be the filled group and use the same letters for images in $Q$ where the group is clear. The link has linking number zero. Consequently $H_1(Q;\mathbb Z)$ has independent meridional generators of orders $p_1$ and $p_2$. Here $p_1,p_2>1$, so both meridians survive in $Q$. If $Q$ had a left-ordering it would be torsion-free. The peripheral images would then be infinite cyclic, since each is a nontrivial image of $\mathbb Z^2$ modulo the corresponding primitive filling slope. In particular, $m^{p_1}l^{q_1}=1$ in $Q$.

**Case $r_2>2$.** Lift a hypothetical left-ordering of $Q$ to $G$ by the lexicographic construction in the first case of Clay–Lu’s Theorem 3.4. The construction applies because the link is hyperbolic, both peripheral images in $Q$ are nontrivial, and each meridian also survives its individual filling, since its image in $Q$ survives. The resulting order detects both slopes under every conjugation. Corollary 4.3(2) makes the first peripheral subgroup cofinal in this order on $G$. Its image is therefore cofinal in $Q$. Since the peripheral image is infinite cyclic and $m$ represents a nonzero power of its generator, $m$ is cofinal in $Q$. [CL, Theorem 3.4](https://arxiv.org/html/2505.01564v1#S3) · [CL, Corollary 4.3(2)](https://arxiv.org/html/2505.01564v1#S4.SS1)

**Case $r_2=2$.** Here $\mu^2\lambda=1$. By the second identity above, $m^{4n+3}l=ab$ in $Q$. As $bm=a$, this gives $c=m^{4n+4}l=a^2$. The element $c$ commutes with $m$ and with $a$, and these generate $Q$. Thus $c$ is central. Put $k=(4n+4)q_1-p_1$, so $c^{q_1}=m^k$. If $k=0$, torsion-freeness would force $c=a=1$. Then $Q$ would be cyclic with nonzero finite abelianization, contradicting torsion-freeness.

If $k\ne0$, then $c\ne1$ because $m\ne1$. Reverse the hypothetical order if needed to make $c$ positive. Both $a$ and $m$ are bounded above and below by powers of $c$, by the identities $a^2=c$ and $m^k=c^{q_1}$ and the monotonicity of powers in a left order. The elements bounded by central powers form a subgroup. For example, if $c^{-i}\le g\le c^i$ and $c^{-j}\le h\le c^j$, left invariance and centrality give $c^{-i-j}\le gh\le c^{i+j}$, and the same bounds as for $g$ follow for $g^{-1}$ by left multiplying the bounds for $g$ by $g^{-1}$ and commuting powers of $c$. Since $a,m$ generate $Q$, the powers of $c$ are cofinal. The identity $m^k=c^{q_1}$ then makes $m$ cofinal.

In either case where a left order still exists, reverse it if needed to make $m>1$. Positive cofinal elements are closed under products and conjugation, and a positive power is cofinal exactly when its base is cofinal. In the first peripheral subgroup of $Q$, commutation gives
$$
v^{q_1}=m^{(2n+1)q_1-p_1}.
$$
If $r_1=2n+1$, torsion-freeness gives $v=1$. If $r_1>2n+1$, then $v^{-1}$ is positive and cofinal, by the displayed power relation. By the word lemma, the image of $W$ in $Q$ is positive, as a nonempty product of conjugates of $m$. Its expression as a product of two conjugates of $v$ gives $W=1$ in the equality case and $W<1$ in the strict case. This contradiction proves the theorem. $\square$ [CL, cofinality facts in Lemma 4.4 and Theorem 4.7](https://arxiv.org/html/2505.01564v1#S4)
