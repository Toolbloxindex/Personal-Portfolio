## Theorem 1. Genus-one cobordism to the oriented mirror {#mirror}

For an oriented knot $K$, write $K^{\mathrm{rev}}$ for reversal of its orientation and $mK$ for the mirror with its transported orientation. Then $-K=m(K^{\mathrm{rev}})$ is the inverse in the smooth oriented concordance group. We use the sign convention in Belousov–Stepaniuk. A real-valued slice–torus invariant $\nu$ is additive, satisfies $|\nu(K)|\le g_4(K)$, and takes the value $g_4(T)$ on every positive torus knot $T$. [Belousov–Stepaniuk, Definition 1](https://arxiv.org/html/2610.24083v1#S1)

Let $r$ be odd and $B=(b_1,\ldots,b_{2k})$ a nonempty even-length word of odd integers. Assume $-B=(-b_1,\ldots,-b_{2k})$ is a cyclic rotation of $B$. Put $K=P(r,B)$ and $\epsilon=\operatorname{sign}(r)$. There is a connected, oriented genus-one cobordism from $K$ to $mK$. In particular, $g_4(K\mathbin{\#}K^{\mathrm{rev}})\le1$. Every real-valued slice–torus invariant satisfies

$$
0\le -\epsilon\,\frac{\nu(K)+\nu(K^{\mathrm{rev}})}{2}\le \frac12.
$$

If $\nu(K)=\nu(K^{\mathrm{rev}})$, the same bound holds for $-\epsilon\nu(K)$. If in addition either value is an integer, both are zero. Without reversal invariance, if both values are integers then at least one is zero.

### Proof

Draw the usual pretzel surface with two disks connected by bands, in cyclic order. Each band has the signed number of half twists specified by its parameter. Since every band has odd half-twist parity, a choice of compatible orientations on the disks extends across every band. On the boundary diagram, the top-left end of each twist box points into the box and the top-right end points out. Each box sends its top-left end to its bottom-right end, and the bottom arc then goes into the bottom-left end of the next box. The next top-left end met lies two boxes later, modulo the number of boxes. This gives one boundary component for odd length and two for even length. It also tracks the orientations on the link obtained by deleting a band. The two-disk surface convention is the canonical pretzel surface. [Feller–Lewark–Lobb, *Squeezed knots*, Example 2.13](https://maths.dur.ac.uk/users/andrew.lobb/sqz.pdf#page=9)

Let $j$ be such that $-B=(b_{j+1},\ldots,b_{2k},b_1,\ldots,b_j)$. First use the inverse of attaching the band with $r$ half twists, a saddle that splits $K$ into the coherently oriented two-component link $P(B)$. Within the gap after $b_j$, attach a new band with $-r$ half twists between the same pair of disks. For $j=0$ take the gap before $b_1$. This band has the same parity as the band removed, so it extends the very same disk orientations along the intermediate link. The new saddle merges the two components. Its boundary is

$$
P(b_1,\ldots,b_j,-r,b_{j+1},\ldots,b_{2k})
\cong P(-r,-B)=mK.
$$

The rotation in this equality preserves the indicated orientations, as it carries top-left to top-left and bottom-left to bottom-left. Reflecting across the projection plane changes every twist sign while keeping the direction of every strand. Both saddles are supported in the corresponding band neighbourhoods, at distinct movie levels. Their traces are orientable and connected. The total Euler characteristic is $-2$, with two boundary circles, so the genus is one. The standard cobordism distance identity gives $g_4(K\#(-mK))\le1$, and $-mK=K^{\mathrm{rev}}$. [Feller–Lewark–Lobb, *On the values taken by slice torus invariants*, §2, proof of Proposition 10](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/on-the-values-taken-by-slice-torus-invariants/73CE379156C812770C264B0814BB07F5)

The signs in $B$ sum to zero since it is a cyclic permutation of $-B$. Thus the sign sum for $K$ is $\epsilon$, and the same is true for $K^{\mathrm{rev}}$, whose tuple is the reverse of the original tuple. Lemma 4 of Belousov–Stepaniuk therefore gives $0\le -\epsilon\nu(J)\le 1$ for $J=K,K^{\mathrm{rev}}$. Additivity and the slice-genus bound give $|\nu(K)+\nu(K^{\mathrm{rev}})|\le 1$ by the displayed cobordism. Combining the inequalities proves the assertion and the integer corollaries. [Herald–Kirk–Livingston, §11, before Theorem 11.1](https://arxiv.org/pdf/0804.1355#page=20), [Belousov–Stepaniuk, Lemma 4](https://arxiv.org/html/2610.24083v1#S2)

### Examples {#mirror-examples}

For $B=(a_1,\ldots,a_k,-a_1,\ldots,-a_k)$ the rotation is by $k$. For the preprint's example the movie is

$$
P(7,3,5,-3,-5)\longrightarrow P(3,5,-3,-5)
\longrightarrow P(3,5,-7,-3,-5)\cong P(-7,-3,-5,3,5).
$$

The two knots in the movie have opposite twist signs in the same cyclic order. The concordance inverse of the first knot has the reversed order with negated signs. For $K=P(r,a,b,-a,-b)$ with positive odd $3\le a<b<r$, the opposite minimum twists are separated. Neither opposite pair can be cancelled by an adjacent-band move on this diagram, and both minimum signs occur, outside the hypothesis of Theorem 2(b). The conjectured value is zero because the surviving parameter after multiset cancellation is $r$. For fixed $a=3$, odd $b\ge5$, and $r=b+2$, the determinants $9b^2$ are distinct. [Belousov–Stepaniuk, Theorem 2 and §3.2](https://arxiv.org/html/2610.24083v1), [Belousov, determinant formula, Corollary 1](https://arxiv.org/html/2502.10370v4#S2.SS1)

Di Prisa exhibited the first saddle of the five-strand example in reverse, joining the two components of the four-strand link. Reflecting that saddle and rotating the middle link also recovers the benchmark cobordism. The construction above locates the second band at a cyclically prescribed gap for every admissible word. [Di Prisa, §3.1 and Figure 5](https://arxiv.org/pdf/2207.04985v2#page=4)

## Theorem 2. Squeezing by relocating positive twists {#squeezing}

Let \(w=(a_1,\ldots,a_n)\) be a cyclic word of nonzero odd integers, with \(n>0\) odd. Delete a set of positive letters, then successively cancel adjacent opposite pairs in the remaining cyclic word. Suppose the resulting word is nonempty and all its letters of least absolute value are positive. Then \(P(w)\) is squeezed in the sense of Feller, Lewark and Lobb, and for every real-valued slice–torus invariant \(\nu\),
\[
  2\nu(P(w))=1-\sum_i\operatorname{sign}(a_i).
\]
Under these hypotheses the least absolute value remaining after multiset cancellation in \(w\) also has positive sign, so this is the value in Conjecture 1. Taking the concordance inverse gives the sign-dual assertion. Both knot orientations are covered. [Belousov and Stepaniuk, Definition 1, Theorem 2 and Conjecture 1](https://arxiv.org/html/2610.24083v1#Thmconjecture1) · [Feller, Lewark and Lobb, *Squeezed knots*, Definition 1.1 and Proposition 2.2](https://arxiv.org/html/2202.12289#S2)

In particular, for all positive odd \(r,a,b,c\) with \(r<c\),
\[
  \nu(P(r,a,b,-a,-c))=0.
\]
The subfamily \(a=3, r=5, c=b\ge7\), \(b\) odd, has two separated opposite pairs and includes infinitely many distinct knots. The subfamily \(a=3, r=5, c=b+2\), \(b\ge7\) odd, has only one opposite pair and consists of pairwise distinct nonslice knots. Both have opposite signs at the original minimum, outside Theorem 2(b). The proof applies to invariants without a mutation, orientation-reversal, or integrality hypothesis.

### Proof of the slice–torus formula

Write \(S(v)=\sum_i\operatorname{sign}(v_i)\) and \(Z_\nu(v)=\nu(P(v))+(1+S(v))/2\) for any odd-length word \(v\). Lemma 4 of Belousov and Stepaniuk gives \(0\le Z_\nu(v)\le1\). Their Theorem 2(b) gives \(Z_\nu(v)=1\) when the least-absolute-value letters are all positive, including the one-band unknot. [Belousov and Stepaniuk, Lemma 4 and proof of Theorem 2(b)](https://arxiv.org/html/2610.24083v1#S2)

Use the canonical surface with two disks connected by the cyclically ordered twisted bands. Choose the compatible disk orientations, which extend over every odd-twist band. Whenever a designated positive band is to be deleted, undo its attachment by one oriented saddle. The remaining even-length word has a two-component boundary. In the rectangular drawing, an odd band switches the upper and lower rows of the two boundary arcs while the connecting arcs preserve the row. This gives two circuits at even length and one at odd length. Now attach a band with \(-M\) half twists, for a positive odd \(M\), in any chosen gap between the remaining bands. A small sector between the old bands supports this attachment. Its odd parity extends the same two disk orientations, and its saddle merges the two components. Removing and replacing the band thus gives a connected genus-one cobordism, with two saddles and two boundary knots. Reversing the disk orientations reverses the orientations of all boundaries in the movie. [Feller, Lewark and Lobb, *Squeezed knots*, Example 2.13](https://arxiv.org/html/2202.12289#S2) · [Correia, 6 December 2026, two-disk saddle construction and orientation check](https://doi.org/10.5281/zenodo.24899991)

At each replacement \(v\to v'\), we have \(S(v')=S(v)-2\), and \(\nu(P(v'))-\nu(P(v))\le1\) by the genus bound and additivity. Consequently \(Z_\nu(v')\le Z_\nu(v)\). Replacing a band gives this one-sided inequality even when its new gap is far from the old gap. [Feller, Lewark and Lobb, *On the values taken by slice torus invariants*, §2, proof of Proposition 10, cobordism-distance identity](https://arxiv.org/html/2202.13818#S2)

Fix a surviving least-absolute-value letter of the short word in the hypothesis, of value \(m>0\). Put all replacement bands of magnitude \(M>m\) immediately after this survivor. None of the prescribed adjacent cancellations uses that gap because the survivor is never cancelled. Each prescribed cancellation is now an adjacent ribbon cancellation in the enlarged word. It gives a concordance and leaves the sign sum unchanged, so it leaves \(Z_\nu\) unchanged. At the endpoint the original survivors have minimum \(m\), all positive at magnitude \(m\), and the inserted negative letters have larger magnitude. Thus the endpoint has \(Z_\nu=1\). The inequalities along the movie and the initial upper bound force \(Z_\nu(w)=1\). This includes deletion of the empty set, or reaching a one-letter word. [Belousov and Stepaniuk, §2, proof of Theorem 2(a) and Figure 7](https://arxiv.org/html/2610.24083v1#S2) · [Ana G. Lecuona, *On the slice-ribbon conjecture for pretzel knots*, Figure 1](https://msp.org/agt/2015/15-4/agt-v15-n4-p07-p.pdf#page=7)

To check the right-hand side of Conjecture 1, let \(v_0\) be the short word after the prescribed cancellations and before putting the replacements back. The tallies \(C_t(v_0)=\sum_{|(v_0)_i|\le t}\operatorname{sign}((v_0)_i)\) vanish for \(t<m\), and \(C_m(v_0)>0\). The original multiset is recovered from \(v_0\) by restoring positive deleted letters and opposite pairs. Every tally through \(m-1\) is therefore nonnegative in \(w\), and \(C_m(w)>0\). Its first nonzero tally is positive. Its threshold is precisely the least absolute value remaining after multiset cancellation.

### The squeezing cobordism

At the endpoint of the preceding construction keep the positive minimum \(m\) and replace every other positive letter by a negative letter of absolute value greater than \(m\). The resulting word for \(J^+\) has only one positive letter and all negative magnitudes exceed it. Its canonical surface is quasipositive by Rudolph's Theorem 4.5, since every pair sum is strictly negative. The one-band surface is a disk. Every replacement in the full path from \(K=P(w)\) to \(J^+\) lowers the sign sum by two and contributes one genus. The adjacent cancellations contribute zero genus and preserve the sign sum. Both endpoints have \(Z_\nu=1\), so the total genus equals \(\nu(J^+)-\nu(K)\). [Lee Rudolph, *Quasipositive pretzels*, Theorem 4.5](https://arxiv.org/html/math/9908028)

For the other side, let \(p\) and \(q\) count the positive and negative letters of \(w\). If \(q\) is even, remove the negative bands in pairs, using two oriented saddles per pair. If \(q\) is odd, replace one negative band by a positive band first, then remove the remaining negative bands in pairs. In either case the same disk orientations give one, two, then one boundary component in each pair of saddles. This produces a genus-\(\lceil q/2\rceil\) cobordism from \(K\) to an all-positive-parameter pretzel \(J^-\) with \(p+(q\bmod 2)\) bands. Its mirror satisfies Rudolph's negative-pair-sum condition, so \(J^-\) is strongly quasinegative. Theorem 2(b) gives \(\nu(J^-)=(1-p-(q\bmod 2))/2\), and the proved value \(\nu(K)=(1-p+q)/2\) gives \(\nu(K)-\nu(J^-)=\lceil q/2\rceil\). [Lee Rudolph, *Quasipositive pretzels*, Theorem 4.5](https://arxiv.org/html/math/9908028) · [Belousov and Stepaniuk, Theorem 2(b)](https://arxiv.org/html/2610.24083v1#Thmtheorem2)

Gluing along \(K\) gives a connected cobordism from \(J^+\) to \(J^-\) with genus \(\nu(J^+)-\nu(J^-)\). Every connected oriented cobordism between those endpoints has at least that genus by the slice–torus genus inequality. Proposition 2.2 of Feller, Lewark and Lobb gives squeezedness. Mirroring and reversing the orientations in the movie exchanges the two quasipositivity signs and preserves genus minimality, proving the sign-dual case. [Feller, Lewark and Lobb, *Squeezed knots*, Proposition 2.2](https://arxiv.org/html/2202.12289#S2)

### Five-strand examples {#squeezing-examples}

For \((r,a,b,-a,-c)\), replace \(b\) by \(-M\) after \(-c\) with \(M>r\). The two saddles have intermediate word \((r,a,-a,-c)\). Cancel the now-adjacent \(a,-a\), reaching \(P(r,-c,-M)\), which has \(\nu=1\) by Theorem 2(b). Lemma 4 gives \(\nu\le0\) at the start, and the genus-one comparison gives \(\nu\ge1-1=0\). The negative endpoint of the squeeze is \(P(r,a,b)\). This direct movie applies even when all original twist magnitudes exceed one and the opposite twists are separated. [Belousov and Stepaniuk, Theorem 2(b) and Lemma 4](https://arxiv.org/html/2610.24083v1#S2)

For the stated subfamilies the odd-pretzel determinant formula gives \(a^2|bc+r(c-b)|\), obtained by multiplying the product of the five twists by the sum of their reciprocals and taking absolute values. This is \(9b^2\) if \(c=b\), or \(9(b(b+2)+10)\) if \(c=b+2\). Both increase strictly in \(b\ge7\). The second case has exactly one canceling pair and no unit twists, so Bryant's Theorem 2.4 rules out sliceness. [Yury Belousov, *Explicit Formulas for the Alexander Polynomial of Pretzel Knots*, Corollary 1](https://arxiv.org/html/2502.10370v4#S2.SS1) · [Kathryn A. Bryant, *Slice implies mutant ribbon for odd 5-stranded pretzel knots*, Theorem 2.4](https://msp.org/agt/2017/17-6/agt-v17-n6-p11-p.pdf#page=7)

## Theorem 3. Five-strand orientation-average bound {#five-strand}

Let $K=P(a_1,\ldots,a_5)$ be an oriented pretzel knot with all $a_i$ odd. Put $S=\sum_i\operatorname{sign}(a_i)$. Cancel opposite parameters as a multiset and let $\epsilon$ be the sign of the least absolute value left. If $S=\epsilon$, then every real-valued slice–torus invariant satisfies

$$
0\le -\epsilon\,\frac{\nu(K)+\nu(K^{\mathrm{rev}})}{2}\le \frac{1}{2}.
$$

Here $K^{\mathrm{rev}}$ is the knot with reversed orientation. In particular $\nu(K)=0$ for every integer-valued slice–torus invariant unchanged by orientation reversal. For these invariants this is exactly Conjecture 1 on the stated domain. The full conjecture quantifies over real-valued invariants and all odd pretzel knots. [Yury Belousov and Vadim Stepaniuk, Definition 1, Theorem 2 and Conjecture 1, equation (2)](https://arxiv.org/html/2610.24083v1#Thmconjecture1)

### Proof

It suffices to prove the assertion for $S=\epsilon=1$. Passing to the concordance inverse of a knot negates its invariant value, negates every twist and reverses the order of the twists. It takes the case $S=\epsilon=-1$ to $S=\epsilon=1$, and commutes with orientation reversal. In the positive case there are three positive and two negative entries. Lemma 4 gives $-1\le\nu\le0$ on each orientation. If there are no opposite pairs, all the unsigned minima have positive sign, so Theorem 2(b) gives zero for both orientations. [Belousov and Stepaniuk, Lemmas 2 and 4 and proof of Theorem 2](https://arxiv.org/html/2610.24083v1#S2) · [Chris Herald, Paul Kirk and Charles Livingston, §11, before Theorem 11.1](https://arxiv.org/pdf/0804.1355#page=20)

First consider a five-strand word with two opposite pairs and one positive surplus $r$. If any opposite pair is adjacent in the cyclic word, cancel it by the oriented ribbon move. The resulting three-strand word has another opposite pair and is slice. Each concordance therefore gives value zero. If there is no adjacent pair, cut the cyclic word just after the selected surplus $r$. In the resulting linearly ordered four positions, the pairing of the first with the second or fourth would force an adjacent opposite pair, at positions $(1,2)$ or $(2,3)$ respectively. So the word is $J=P(r,x,y,-x,-y)$ with $r>0$. This argument uses a pairing of occurrences and allows repeated parameters. [Belousov and Stepaniuk, §2, proof of Theorem 2(a), Figure 7](https://arxiv.org/html/2610.24083v1#S2)

For clarity, the mirror movie on $J$ uses the canonical two-disk surface. Remove the $r$-band by an oriented saddle, giving the coherently oriented two-component boundary of the four remaining odd bands. Attach a band with $-r$ half twists in the gap after $y$. A narrow free sector between successive bands supports this attachment. Odd parity extends the same two disk orientations and the band merges the two components. One can count the components by tracing the two boundary rows. Each odd band exchanges the rows, so an odd number of bands gives one circuit and an even number gives two. The endpoint word is $(x,y,-r,-x,-y)$, a cyclic rotation of the oriented mirror word $(-r,-x,-y,x,y)$. Both saddles together have Euler characteristic $-2$ and two boundary circles, giving an oriented, connected genus-one cobordism. Thus $g_4(J\mathbin{\#}J^{\mathrm{rev}})\le1$, using the cobordism distance identity and the fact that the inverse of the oriented mirror is $J^{\mathrm{rev}}$. Additivity, the genus bound and the nonpositive signs from Lemma 4 give $-\nu(J)-\nu(J^{\mathrm{rev}})\le1$. [Tomás Correia, 6 December 2026, mirror cobordism, theorem and proof](https://doi.org/10.5281/zenodo.24899991) · [Peter Feller, Lukas Lewark and Andrew Lobb, *On the values taken by slice torus invariants*, §2, proof of Proposition 10](https://arxiv.org/html/2202.13818#S2)

If $K$ has exactly one opposite pair, denote its entries by $a,-a$ with $a>0$. The three unmatched entries are $u,v,-c$ with $u,v,c>0$ and, after naming the smaller positive entry $u$, $u<c$. In the slot occupied by $-c$, shorten the negative twist to $-u$ and call the resulting knot $J$. This increases the parameter by $c-u>0$, an even number. Both strands in the twist box are oriented oppositely. The antiparallel full-twist inequality gives $\nu(J)\le\nu(K)$ and reversing the orientations of both knots preserves the antiparallel condition, so $\nu(J^{\mathrm{rev}})\le\nu(K^{\mathrm{rev}})$. The new word has the pairs $(a,-a)$ and $(u,-u)$ and positive surplus $v$, in the inherited cyclic order. Its orientation-average is at least $-1/2$ by the preceding case. This gives the asserted bound on $K$. For a reversal-invariant integer-valued $\nu$, the interval for the individual value is $[-1/2,0]$ in the positive case, which contains only zero. [Belousov and Stepaniuk, Lemma 2 and proof of Theorem 2(b)](https://arxiv.org/html/2610.24083v1#S2)

### An infinite one-pair family {#one-pair}

For odd $b\ge5$, take $K_b=P(b+4,3,b,-3,-(b+2))$. It has a separated opposite minimum pair $3,-3$ and its unmatched parameters are $b+4,b,-(b+2)$. The comparison shortens $-(b+2)$ to $-b$ so the second opposite pair forms without permuting the boxes. The determinant formula gives

$$
\det(K_b)=9\bigl(b(b+2)+2(b+4)\bigr)=9\bigl((b+2)^2+4\bigr).
$$

These integers increase strictly and are nonsquares, since $(b+2)^2 < (b+2)^2+4 < (b+3)^2$ at $b\ge5$. The knots are pairwise distinct and nonslice. Nonsliceness also follows from Bryant's theorem for one opposite pair and no unit twists. The earlier criterion by deleting positive twists cannot certify this family. To cancel $3,-3$ it would have to delete $b$, since the other gap contains the undeletable negative twist $-(b+2)$. The remaining negative minimum is smaller than $b+4$. Keeping the opposite pair leaves both signs at the minimum, and deleting the positive $3$ leaves the negative minimum. [Belousov, *Explicit Formulas for the Alexander Polynomial of Pretzel Knots*, Corollary 1](https://arxiv.org/html/2502.10370v4#S2.SS1) · [Kathryn A. Bryant, Theorem 2.4](https://msp.org/agt/2017/17-6/agt-v17-n6-p11-p.pdf#page=7) · [Earlier written squeezing criterion, 6 December 2026](#squeezing)

## Proposition 4. Reduction for subsequent comparisons {#reduction}

For any odd-length word, after taking the concordance inverse if necessary, let $m>0$ be the least unmatched magnitude and assume the unmatched sign there is positive. Write

$$
Z_\nu(w)=\nu(P(w))+\frac{1+\sum_{a\in w}\operatorname{sign}(a)}2 .
$$

Then $Z_\nu\in[0,1]$, and the conjecture predicts $Z_\nu(w)=1$. At each magnitude below $m$ the positive and negative counts balance. Keep all those entries and all occurrences of $-m$. Keep exactly one more $+m$ than the number of occurrences of $-m$. Replace all the other positive entries at least $m$ by $-(m+2)$, and shorten each negative entry below $-(m+2)$ to $-(m+2)$.

A sign-changing replacement is an oriented genus-one move: remove the chosen odd band by a saddle and reattach an odd band of the new parameter to the same gap by a second saddle, with the disk orientations as in the mirror construction above. The invariant increases by at most one while the sign sum drops by two. A shortening has fixed sign and is nonincreasing by Lemma 2. Hence $Z_\nu$ is nonincreasing throughout. The final word still has positive first imbalance, consists of paired entries of magnitudes at most $m$, one surplus $+m$, and an even number of copies of $-(m+2)$. The even count follows from the original odd length. Proving $Z_\nu=1$ for all these words proves it on the full original domain, and any violation propagates to a word of this form. This reduction applies to the same real-valued quantifier. [Belousov and Stepaniuk, Lemmas 2 and 4 and Conjecture 1](https://arxiv.org/html/2610.24083v1#S2)

In length five, the tail has size four, two or zero. Size four has a positive common minimum. Adjacent opposite pairs reduce to length three and preserve the conjectured value by concordance and the sign-sum formula. If the tail has size two and no opposite pair is adjacent, put $-a$ first, with $a\le m$ the magnitude of the single pair, and let $M=m+2$. Up to reversing the cyclic order, $+a$ is in the third position. The possible patterns are

$$
(-a,m,a,-M,-M),\qquad (-a,-M,a,m,-M),\qquad (-a,-M,a,-M,m).
$$

Only the middle pattern avoids adjacency when $a=m$. A unit opposite pair can be brought together by flypes. Size zero has two opposite pairs and the positive surplus, hence either cancels or is the separated pattern $(m,x,y,-x,-y)$ above. All permutations used in this classification are rotations or order reversals. In applying it to invariants with no reversal hypothesis, each listed pattern represents both its indicated orientation and its reverse. For integer-valued reversal-invariant invariants the size-zero case is already settled, so a five-strand counterexample for this class requires one of the three size-two patterns, with $a\ge3$. [Feller, Lewark and Lobb, *Squeezed knots*, Example 2.13](https://arxiv.org/html/2202.12289#S2) · [Bryant, paragraph following Theorem 2.4 and Figure 3](https://msp.org/agt/2017/17-6/agt-v17-n6-p11-p.pdf#page=7)

## Proposition 5. Directed pretzel comparator obstruction {#obstruction}

Let \(w=(a_1,\ldots,a_n)\) be a cyclic word of nonzero odd integers, with \(n>0\) odd. For a real-valued slice–torus invariant let
\[
Z_\nu(w)=\nu(P(w))+\frac{1+\sum_i\operatorname{sign}(a_i)}2.
\]
We have \(0\le Z_\nu(w)\le1\). When the parameters of smallest absolute value all have the same sign, \(Z_\nu=1\) for positive minima and \(Z_\nu=0\) for negative minima. The one-band words represent the unknot and obey the same rule. Call these two types of words the upper and lower anchors. [Belousov and Stepaniuk, Definition 1, Theorem 2(b) and Lemma 4](https://arxiv.org/html/2610.24083v1)

The directed moves below encode \(Z_\nu(v)\le Z_\nu(w)\) on an edge from \(w\) to \(v\).

1. Increase one parameter by a positive even amount, keeping its sign.
2. Replace any positive parameter by any negative parameter, possibly at a different gap.
3. Delete two positive parameters, or insert two negative parameters, at arbitrary positions.
4. Insert or delete adjacent opposite parameters, cyclically rotate, or flype a unit parameter past a neighbor.

The first move uses the antiparallel full-twist inequality. The next two use genus-one cobordisms formed by two oriented saddles removing or inserting bands on the two-disk pretzel surface. The sign sum drops by two, absorbing the genus-one cost in the normalized inequality. The fourth move uses ribbon cancellation, orientation-preserving rotation and the unit flype. [Belousov and Stepaniuk, Lemma 2 and §2, Figure 7](https://arxiv.org/html/2610.24083v1#S2) · [Bryant, proof of Theorem 2.4, discussion preceding Figure 3](https://msp.org/agt/2017/17-6/agt-v17-n6-p11-p.pdf#page=7) · [Correia, 6 December 2026, two-disk saddle construction](https://doi.org/10.5281/zenodo.24899991)

### Obstruction

For positive odd \(t\), define the tally
\[
C_t(w)=\sum_{|a_i|\le t}\operatorname{sign}(a_i).
\]
Let \(F_t\) be the free group with one generator \(x_j\) for each odd \(3\le j\le t\). Delete the unit letters and the letters of magnitude greater than \(t\), and read the remaining word as a conjugacy class \(W_t(w)\) in \(F_t\), using \(x_{|a_i|}^{\operatorname{sign}(a_i)}\) for each retained letter. Conjugacy makes the test independent of the start of the cyclic word.

**Lemma.** On each move, every tally \(C_t\) is nonincreasing. If all the tallies through \(t\) are unchanged, then \(W_t\) is unchanged.

**Proof.** Raising a positive parameter moves its positive contribution to later thresholds. Raising a negative parameter moves its negative contribution to earlier thresholds. In either case, preserving all the tallies through \(t\) forces both the old and new magnitudes to exceed \(t\). The sign-changing replacement and the two-band moves only remove positive terms or add negative terms. Preserving \(C_t\) for these moves forces every affected magnitude to exceed \(t\). Opposite-pair cancellation and its inverse preserve each tally and act on the projected word by free cancellation or insertion, including across its cyclic cut. A unit flype preserves each tally and has no effect after units are discarded. Rotation conjugates the product in \(F_t\). ∎

**Proposition.** Suppose \(C_j(w)=0\) for every positive odd \(j\le t\), while \(W_t(w)\) is nontrivial. There is no directed path from \(w\) to any upper anchor or from any lower anchor to \(w\), at any word length or parameter size.

**Proof.** If the least magnitude \(m\) at a putative upper endpoint is at most \(t\), its tally \(C_m\) is strictly positive, contradicting monotonicity. Otherwise all tallies through \(t\) are zero at both endpoints. Monotonicity then keeps each of them zero along the entire path, so the lemma preserves \(W_t\), which is trivial at the endpoint. The concordance inverse \(w^*=(-a_n,\ldots,-a_1)\) negates each tally and inverts the free-group word, preserving the obstruction. The involution reverses the directed moves and exchanges the two anchor types, giving the assertion about paths from lower anchors. ∎

For \(w=(r,a,b,-a,-b)\) with odd \(3\le a<b<|r|\), at \(t=b\) the projected word is the nontrivial cyclically reduced commutator \(x_ax_bx_a^{-1}x_b^{-1}\). All tallies through \(b\) vanish. This includes \(P(7,3,5,-3,-5)\) and excludes a path to the common-sign minimum comparator \(P(1,-3,-5)\). Changing the order to \((r,a,-a,b,-b)\) makes the projected word trivial, in agreement with the two adjacent cancellations.

### A model of the restricted inequalities

For each word take the first positive odd \(t\) such that \(C_t\ne0\) or \(W_t\ne1\). This exists because the final sign sum is odd. Define \(Z_*(w)\) to be \(1\) if \(C_t>0\), \(0\) if \(C_t<0\), and \(1/2\) if \(C_t=0\).

This assignment has the anchor values, satisfies \(Z_*(w^*)=1-Z_*(w)\), and is nonincreasing on every directed edge. For the last assertion, compare the two lists of tallies through the earlier of the two first thresholds. If they agree there, the lemma preserves the projected word there and at all earlier thresholds, so the two first thresholds and outputs agree. If a tally first changes before the earlier threshold, the output on the terminal word is \(0\) because its tally becomes negative from zero. If the first change is at that threshold, the initial tally is positive or the terminal tally is negative, by monotonicity. In either case the terminal output is at most the initial one.

Reversing the word preserves the tallies and whether each projected word is trivial, so it preserves \(Z_*\). For the family \(w=(r,B)\) with \(-B\) a cyclic rotation of \(B\), the tallies below \(|r|\) all vanish, and the tally at \(|r|\) is \(\operatorname{sign}(r)\). Thus \(Z_*(w)\) is \(1/2\) if a projected word becomes nontrivial before \(|r|\), or has the anchor value for \(\operatorname{sign}(r)\) otherwise. Once \((1+\sum_i\operatorname{sign}(a_i))/2\) is subtracted, these values satisfy the preceding stage's bound on the signed orientation-average across that entire family. In particular the restricted model assigns \(-1/2\) to the benchmark and its reverse.

The model is a function on cyclic words satisfying the stated subset of inequalities and identifications. It supplies no slice–torus invariant on the concordance group. Relationships arising from other diagrams, other cobordisms or global concordance additivity can impose more conditions. This calculation gives an obstruction to a specific proof method for Conjecture 1. [Belousov and Stepaniuk, Conjecture 1 and §3.2](https://arxiv.org/html/2610.24083v1#S3.SS2)

## Disk cuts and connected sums

For an odd-length word $v$ of odd integers, let $P(v)$ be the oriented pretzel knot with the sign convention of Belousov and Stepaniuk, and let

$$
S(v)=\sum_{a\in v}\operatorname{sign}(a),\qquad
Z_\nu(v)=\nu(P(v))+\frac{1+S(v)}{2}.
$$

Here $\nu$ is any real-valued slice–torus invariant. Lemma 4 of Belousov and Stepaniuk gives $0\le Z_\nu(v)\le1$. Their Conjecture 1 predicts $2\nu(P(v))=\epsilon-S(v)$, where $\epsilon$ is the sign of the least magnitude with unequal positive and negative multiplicities in $v$. [Yury Belousov and Vadim Stepaniuk, *Explicit formula for the Rasmussen invariant of odd pretzel knots*, Definition 1, Lemma 4 and Conjecture 1, equation (2)](https://arxiv.org/html/2610.24083v1)

### Theorem 6 {#partition}

Partition the cyclic word $w$ into $k\ge1$ nonempty consecutive blocks $I_1,\ldots,I_k$. For each even-length block, insert a negative odd parameter between two successive entries inside the block. Leave each odd-length block as it is. Write $w_j$ for the resulting odd-length words and $e$ for the number of even blocks. There is a connected, smooth, oriented cobordism

$$
P(w)\longrightarrow P(w_1)\mathbin{\#}\cdots\mathbin{\#}P(w_k)
$$

of genus $(k-1+e)/2$. For both orientations of the input knot, with the corresponding summand orientations, it gives

$$
1-Z_\nu(w)\le \sum_{j=1}^k(1-Z_\nu(w_j)).
$$

In particular, $Z_\nu(w)=1$ whenever every $Z_\nu(w_j)=1$. If this holds for all real-valued slice–torus invariants, then $2\nu(P(w))=1-S(w)$ for all of them. When each completed word also has positive first imbalance, so does $w$, and the equality is the formula of Conjecture 1. Concordance inversion gives the lower-endpoint version with positive odd insertions and negative first imbalance.

### Corollary 7 {#seven-strand}

Suppose $a,r,s,b,c,d$ are positive odd, $r<\min(b,c)$, and $s<d$. Let $B=(s,-d)$ or $B=(-d,s)$. Then $P(a,r,-b,-c,-a,B)$ is squeezed and every real-valued slice–torus invariant equals $1$ on either orientation. In particular, each of the following families consists of pairwise distinct knots with separated opposite minimum twists outside the common-sign minimum hypothesis of Belousov and Stepaniuk's Theorem 2(b):

- $P(3,5,-M,-M,-3,5,-M)$ for odd $M\ge9$.
- $P(3,3,-M,-M,-3,-M,3)$ for odd $M\ge5$.

### Proof of Theorem 6 {#proof-partition}

Place the two disks at the ends of a solid cylinder, with the twisted bands in disjoint narrow neighborhoods of vertical generators through their attachment intervals. All twists are odd, so compatible orientations on the two disks extend across each ribbon. This is the canonical pretzel surface. In its usual boundary diagram, crossing a twist box from one end exits at the opposite end and opposite side. Following the untwisted connector to the next box preserves the row. The cyclic boundary traversal alternates rows as it passes successive boxes, giving a knot in odd length. [Peter Feller, Lukas Lewark and Andrew Lobb, *Squeezed knots*, Example 2.13, the canonical two-disk surface](https://arxiv.org/html/2202.12289#S2)

Choose the angular positions so that the bands of $I_1,\ldots,I_{k-1}$ occupy pairwise disjoint short arcs of the cylinder, each separated from neighboring blocks by a free gap. In the upper disk, for each such arc choose a chord whose endpoints lie in the two free gaps and whose cap contains the attachments of exactly that block. The chords and caps have disjoint interiors. The angular positions and widths of the bands can be adjusted along the cylinder without changing their cyclic order or twists. Remove a narrow strip along each chord in the upper disk. The ends of the strip lie on the two untwisted boundary arcs in the corresponding gaps. Its inverse is an oriented band attachment in the disk, so removing each strip is one oriented saddle. There are now $k$ pieces of the upper disk, all joined through their old bands to the uncut lower disk.

For every even block, attach the chosen odd-twist ribbon between its piece of the upper disk and the lower disk. Its two attachment intervals lie at the specified internal gap of that block. A narrow corridor at that gap supports the ribbon entirely on the block side of the separating chords. Parity lets the ribbon extend the same disk orientations, so it contributes one more oriented saddle. Reversing the orientation of the initial surface reverses every boundary orientation in the movie.

To identify the final knot, extend each chord vertically to a separating sphere in $S^3$. Concretely, the sphere can be made from the boundary of a bounded prism about the corresponding cap sector, rounded outside the cylinder. Its vertical face cuts the lower disk along that chord and runs through the strip removed from the upper disk. All of the old and new bands miss the sphere. The spheres can be chosen disjoint by keeping each prism in its cap sector near the cylinder and rounding it separately. The completed surface meets each sphere in one properly embedded arc of the lower disk. Cutting along those arcs exhibits the completed surface as the boundary connected sum of the $k$ two-disk surfaces with words $w_j$. The cut pieces of the lower disk are disks, and the band attachments in each piece retain their original cyclic order with the specified insertion. Each $w_j$ has odd length, so each piece has one boundary, and gluing across the lower-disk arcs gives the indicated oriented connected sum. In diagram terms, cutting the upper disk closes the top connectors within each block and leaves the lower connectors running between successive blocks. Cutting the lower disk closes the lower connectors within the same blocks.

All saddles occur at distinct levels. The trace is connected since it starts at a knot and every saddle attaches to the existing trace. The trace has Euler characteristic $-(k-1+e)$ and two boundary components. Its genus is $(k-1+e)/2$, an integer since the number of odd blocks is odd. Using additivity and the slice-genus bound across this cobordism gives

$$
\begin{aligned}
Z_\nu(w)
&\ge \sum_j\nu(P(w_j))-\frac{k-1+e}{2}+\frac{1+S(w)}2 \\
&= \sum_j Z_\nu(w_j)-(k-1),
\end{aligned}
$$

because $\sum_j S(w_j)=S(w)-e$. This proves the claimed inequality and upper-endpoint criterion. The genus inequality follows from the usual identification of cobordism distance with the slice genus of the connected sum with the concordance inverse. [Feller, Lewark and Lobb, *On the values taken by slice torus invariants*, §2, proof of Proposition 10](https://arxiv.org/html/2202.13818#S2)

For the sign assertion, assign to a word its sequence of differences between the counts of $+m$ and $-m$ in increasing positive odd magnitude $m$. A word has positive first imbalance precisely when the sequence is lexicographically positive relative to the zero sequence. The sum of finitely many such sequences has positive first imbalance. The sequence of $w$ is the sum of those of the completed blocks plus one positive unit at the magnitude of each inserted band. Its first imbalance is therefore positive. Concordance inversion reverses the word and negates its entries, and sends $Z_\nu$ to $1-Z_\nu$. Applying the theorem to this inverse proves the lower-endpoint version.

### Proof of Corollary 7 {#proof-seven-strand}

Use odd block $(a,r,-b,-c,-a)$ and even block $B$. Insert $-N$ between the entries of $B$ for any positive odd $N>s$. The first block, closed as a cyclic word, has adjacent twists $-a,a$. Cancel them by an oriented concordance. The second closed block is an odd three-strand knot with parameters $s,-N,-d$ in the inherited order. For $B=(s,-d)$ the genus-one cobordism of Theorem 6 followed by the cancellation reaches

$$
J^+=P(r,-b,-c)\mathbin{\#}P(s,-N,-d).
$$

For $B=(-d,s)$ the second summand is $P(-d,-N,s)$. In both cases each summand has positive least magnitude, and its parameter sign sum is $-1$. Theorem 2(b) gives value $1$ on each, hence $\nu(J^+)=2$. The genus-one comparison gives $\nu(P(w))\ge1$, and Lemma 4 gives $\nu(P(w))\le1$ because $S(w)=-1$. The least magnitude after multiset cancellation has positive sign. Cancel $a,-a$ first, and then $\min(r,s)<\min(b,c,d)$ ensures that a positive minimum survives. Thus this is the conjectured value for all real-valued invariants. [Belousov and Stepaniuk, Lemma 4, Theorem 2(b) and Figure 7](https://arxiv.org/html/2610.24083v1#S2) · [Ana G. Lecuona, *On the slice-ribbon conjecture for pretzel knots*, Figure 1](https://msp.org/agt/2015/15-4/agt-v15-n4-p07-p.pdf#page=7)

Both summands of $J^+$ are strongly quasipositive by Rudolph's negative-pair-sum criterion. Their connected sum is strongly quasipositive: place strongly quasipositive braids for the two summands on consecutive strand intervals sharing their last and first strands respectively, so the product closes to their connected sum and retains the positive embedded band generators. In the original surface, remove the four negative bands in pairs by undoing their attachments. The remaining five, then three, bands have odd parity of their count after each pair of saddles and thus a knot boundary. This gives a genus-two cobordism to $J^-=P(a,r,s)$. Its mirror satisfies Rudolph's criterion, so $J^-$ is strongly quasinegative, and its invariant value is $-1$ by Theorem 2(b). Joining the genus-one and genus-two cobordisms along $P(w)$ gives genus three, which is minimal since $\nu(J^+)-\nu(J^-)=3$. Hence $P(w)$ is squeezed. [Lee Rudolph, *Quasipositive pretzels*, Theorem 4.5](https://arxiv.org/html/math/9908028) · [Feller, Lewark and Lobb, *Squeezed knots*, Proposition 2.2](https://arxiv.org/html/2202.12289#S2)

For the first diagonal subfamily take $a=3$, $r=s=5$, $b=c=d=M$, and, for example, $N=M$. The determinant for odd $M\ge9$ is

$$
\left|9\cdot25\cdot M^3\left(\frac25-\frac3M\right)\right|
=9M^2(10M-75).
$$

For the second, take $a=r=s=3$ and $b=c=d=M$, with $B=(-M,3)$. The determinant is $27M^2(2M-9)$ for odd $M\ge5$. Both formulae increase strictly on their stated domains since their positive factors increase strictly. The knots are nonslice since their invariant value is $1$. In each family the only possible cancellation has magnitude $3$, and both arcs from the negative $-3$ to any positive $3$ contain a negative parameter of magnitude $M$. Those intervening negative bands survive every positive deletion, so the first opposite pair cannot become adjacent. If all positive $3$ entries are deleted, the negative $-3$ is the sole minimum. If any stays, both signs remain at the minimum. In the proof the cyclic closure of the odd block enables the cancellation. [Yury Belousov, *Explicit Formulas for the Alexander Polynomial of Pretzel Knots*, Corollary 1](https://arxiv.org/html/2502.10370v4#S2.SS1)

### Scope and obstruction

Belousov and Stepaniuk's October 2026 preprint gives the formula for mutation-invariant slice–torus invariants and for a common sign at the original minimum. Their Lemma 4 gives $[0,1]$ for every real-valued invariant on the seven-strand family above, and the connected-sum comparison raises the lower endpoint to $1$. Their Figure 7 supplies the adjacent cancellation used once a block has been separated. Feller, Lewark and Lobb establish squeezedness of the odd three-strand knots used as comparators. Correia's first mirror-cobordism edition of 6 December 2026 uses saddles that remove and add a band between the two disks. The contribution here is the oriented disk cut and negative-band completion with a genus that allows the exact values on the smaller knots to determine the value on the original separated presentation. It also gives an inequality for partitions whose comparators have only interval bounds. [Belousov and Stepaniuk, Lemma 4, Theorem 2 and Figure 7](https://arxiv.org/html/2610.24083v1#S2) · [Feller, Lewark and Lobb, *Squeezed knots*, Example 2.13](https://arxiv.org/html/2202.12289#S2) · [Correia, first mirror-cobordism edition](https://doi.org/10.5281/zenodo.24899991)

Feller, Lewark and Lobb's strong quasipositivity classification puts the seven-strand knots of Corollary 7 outside both strong quasipositivity classes. A pair of positive parameters violates the criterion on the original word, and a pair of negative parameters violates it on the mirror. The squeezing proof uses the comparison knots.

The full conjecture and the source's benchmark $P(7,3,5,-3,-5)$ remain open here. The exact-value criterion cannot by itself handle the single-surplus words in Proposition 4. Indeed, suppose the first imbalance of $w$ is $+1$ at $m$ and all entries of magnitude above $m$ are negative. If every completed block has positive first imbalance, each raw block does too, since an insertion of a negative entry only decreases its sequence in lexicographic order. The least first-imbalance threshold among the raw blocks must be $m$, since contributions at their earliest threshold cannot cancel. Every block must have its first imbalance there because none can have a positive first imbalance above $m$. The coefficient of $w$ at $m$ is then at least $k$, forcing $k=1$. The same obstruction applies to the five-strand benchmark and the single-pair tail-two normal forms. [Belousov and Stepaniuk, Conjecture 1 and §3.2](https://arxiv.org/html/2610.24083v1#S3.SS2)

### Proposition 8 {#partition-obstruction}

The earlier cyclic-word assignment that takes the value $1/2$ on the benchmark satisfies the partition inequalities of Theorem 6, including the sign-dual inequalities.

For clarity, that assignment $Z_*$ uses two tests at each positive odd threshold $t$. The first is the sign tally $C_t(v)$ on all entries of magnitude at most $t$. The second is the projected word obtained by deleting units and entries of magnitude greater than $t$ and reading each remaining parameter as the corresponding free generator or its inverse. Whether this word represents the identity is unchanged by cyclic rotation. At the first threshold where either test is nontrivial, $Z_*$ equals $1$ for positive tally, $0$ for negative tally, and $1/2$ for tally zero and a nontrivial word. For the benchmark the first such threshold is $5$: the tally is zero and the reduced word is the commutator of the generators of magnitudes $3$ and $5$. The earlier argument proves that $Z_*$ satisfies the directed word comparisons and the mirror bound. This assignment concerns cyclic words and gives no invariant on the concordance group. [Earlier directed comparison and model, 6 December 2026](#obstruction)

To prove the new inequality for $Z_*$, if any completed block has value $0$ or two have value $1/2$, the total deficit is at least $1$, so the inequality follows. Otherwise all completed blocks have value $1$, or exactly one has value $1/2$. Let $t$ be the earliest of their first thresholds and the magnitudes of the inserted bands. Before $t$ all projected block words are trivial, and no insertions have appeared, so the projected word of $w$ is their trivial product with tally zero. At $t$ each completed block's tally is nonnegative, and undoing any insertion of magnitude $t$ adds $1$ to the sum of those tallies. Thus if at least one block with value $1$ first contributes at $t$, or if an insertion occurs at $t$, the tally of $w$ is positive and $Z_*(w)=1$. This covers the case when every block has value $1$. In the remaining case only the block with value $1/2$ first contributes at $t$, and no insertion appears at $t$. The projected word of $w$ is the product of that single nontrivial word with identities. Its tally is zero, so $Z_*(w)=1/2$. This gives the claimed inequality. Since $Z_*(v^{-1})=1-Z_*(v)$ for the concordance-inverse word, it gives the sign-dual inequality as well.


The paper includes the complete proofs and replay instructions for the determinant square-class test and the remaining computer-assisted comparison obstructions. [Read the paper](https://www.tomdco.com/research/odd-pretzel-slice-torus.pdf).
