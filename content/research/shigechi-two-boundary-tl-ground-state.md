## Proof

Use Shigechi’s normalized ground-state tensor $(m+Qp)^{\otimes N}$ at bulk parameter $q=1$ and left parameter $Q_0=Q^{-1}$. Here $m$ and $p$ are the down and up spin vectors. The all-minus coefficient is one. For positive real $Q$, a positive right boundary coefficient and a nonnegative left coefficient give the unique normalized ground state. The local kernel relations are preserved by adjacent unequal swaps and rightmost spin flips, which connect all spin words. [Shigechi, §2.1, Definition 4.27 and Theorem 5.4](https://arxiv.org/pdf/1412.7617v1).

### Type A and BIII

In type A write $b=m$ and $t=Q$. In type BIII write $b=m-Q^{-1}p$ and $t=Q+Q^{-1}$. In either case the state is $(b+tp)^{\otimes N}$ and the ordinary arc on two slots is $b\otimes p-p\otimes b$. For adjacent active letters $bp$, split the tensor into the exchanged pair $pb$ and the ordinary arc. A partial matching with that edge belongs to the arc branch. For matchings omitting the edge, exchanging the two letters preserves every other admissible pair. Induction gives a count by matchings whose edges join a $b$ to a later $p$. This diagram argument realizes the classical normal-ordering formulas for the ground-state sum. [Shigechi, §3.1](https://arxiv.org/pdf/1412.7617v1#page=6) · [Błasiak and Flajolet, Propositions 1–2 and Eq. (27)](https://arxiv.org/pdf/1010.0354v3#page=15) · [Varvak, Theorems 3.2 and 5.1](https://arxiv.org/pdf/math/0402376v2#page=7).

Summing over spin words gives one factor of $t$ per edge and one factor of $1+t$ per unmatched position. Thus the two sums are $F_N(Q)$ and $F_N(Q+Q^{-1})$, where

$$
F_N(t)=\sum_{k=0}^{\lfloor N/2\rfloor}
\frac{N!}{2^k k!(N-2k)!}\,t^k(1+t)^{N-2k}.
$$

Each matching edge represents a symmetric pair of off-diagonal ones. Each unmatched position can carry a diagonal one or be empty. Flipping the choices at unmatched positions exchanges weight $i$ and $N-i$. Expanding the formula gives

$$
[t^i]F_N(t)=2^{-i}\binom Ni P_i(N),\qquad
P_i(x)=\sum_{k=0}^{i}2^{i-k}\binom ik(x-i)_{\underline{k}},
$$

where the falling factorial $(y)_{\underline{k}}$ is the product of $y,y-1,\ldots,y-k+1$, with empty product one. The term $k=i$ makes $P_i$ monic of degree $i$. At $t=1$ and $t=2$, the totals are A005425 and A083886 at argument $N$, respectively. At unit parameters the stabilized BI basis agrees with BIII, as Shigechi observed. [Shigechi, §6.3 and Eqs. (102)–(103)](https://arxiv.org/pdf/1412.7617v1#page=51) · [A005425, Formula](https://oeis.org/A005425) · [A083886, Formula](https://oeis.org/A083886).

### Equal-parameter type BI

After ordinary arcs are resolved, let $v$ be the number of residual minuses. The rightmost minus splits into the star $m-p$ and a plus. With the star fixed, split the two rightmost residual minuses into the dashed arc $m\otimes m-p\otimes p$ and two pluses. The new pluses either survive or pair with earlier minuses. If $f_v$ counts branches before the star is fixed and $g_v$ counts branches after, the two splits give

$$
f_v=g_{v-1}+f_{v-1}+(v-1)f_{v-2},
\qquad
g_v=2g_{v-2}+2(v-2)g_{v-3}+(v-2)(v-3)g_{v-4}.
$$

Start with $f_0=g_0=g_1=1$ and omit zero-coefficient terms. Splitting involutions according to the partners of their distinguished final letters gives the same recurrences for $f_v=I_{v+1}$ and $g_v=I_v$, with $I_v$ the number of involutions on $v$ letters. Summing over ordinary arcs, surviving pluses and surviving minuses now gives the exponential generating function $(1+z)e^{2z+z^2}$. Its coefficient of $z^N/N!$ is A000902 at argument $N+1$. The permutation interpretation uses boards of side $2(N+1)$, in agreement with the recurrence and Table 1. The PDF gives the derivation of the generating function, the even-board orbit count and the determinant forms. [Shigechi, Lemma 6.1, Theorem 6.2 and Conjecture 6.31](https://arxiv.org/pdf/1412.7285v1#page=32) · [A000902, Comments and Formula](https://oeis.org/A000902).
