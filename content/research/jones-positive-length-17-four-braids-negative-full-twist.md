Write $1,2,3$ for the Artin generators and $D=123121=\Delta$. The permutation of $D$ reverses the strands, so $D^2$ is pure. A knot closure has a single permutation cycle. Its positive word $b$ therefore uses all three generators, since omitting one preserves the two strand blocks on either side of it.

The Artin relations $13=31$, $121=212$ and $232=323$ give the following expressions for $D$, one starting with each pair of distinct letters.
$$
123121,\quad132312,\quad212321,\quad231231,\quad312312,\quad321232.
$$
They also give $Di=\tau(i)D$, where $\tau$ exchanges 1 and 3 and fixes 2, so $D^2$ is central. Cyclically rotate $b$ to $xyzq$ where $y\ne z$. This preserves the closure of $bD^{-2}$ because the corresponding rotation is a conjugation using centrality. For positive words $u,v$ with $D=xu=yzv$, we have $D^2=xuD=xD\tau(u)=xyzv\tau(u)$. Thus $bD^{-2}$, after rotation, closes to the same knot as $(v\tau(u))^{-1}q$. This diagram has 9 negative and 14 positive crossings, giving a crossing-number upper bound of 23.

The original four-strand presentation has writhe $17-12=5$. An unknot presented on four strands has absolute writhe at most 3 by Morton's Corollaries 1 and 4. Every knot under consideration is therefore nontrivial. Tuzun and Sikora's Theorem 1 applies to the shortened diagram and gives $V_K(t)\ne1$.

The independent computational proof traverses all $3^{17}$ positive words and tests the closures with a four-cycle. A unit Jones polynomial would give the normalized bracket value 1 at every invertible specialization of the bracket parameter $A$. One evaluator stacks Temperley–Lieb diagram matchings over $\mathbb F_{1000000007}$ at $A=2$. The other multiplies spin tensors and takes a weighted trace over $\mathbb F_{2147483647}$ at $A=3$. Each counted 129,140,163 words, of which 62,962,560 closed to knots, and found zero hits. The counts are counts of words. Each evaluation separately excludes a unit Jones polynomial.
