**Reduction to a finite cover.** Write $`\delta(n)=\lVert n\rVert-3\log_3 n`$ and $`\alpha=2-3\log_3 2=\delta(2)`$. A leader is the smallest positive integer of its defect. Let $`B_r`$ consist of leaders of defect strictly less than $`r`$. Products of $`a`$ copies of $`1+1`$ and $`b`$ copies of $`1+1+1`$ give the upper bound. For $`49\leq a\leq52`$ put $`j=a-9`$. The integer inequalities $`3^{17}<8^9`$ and $`3^{19}>8^{10}`$ give $`9\alpha<1<10\alpha`$, so $`j`$ is the least integer with $`j\alpha>a\alpha-1`$. This is the final threshold in the finite-upper-bound branch of Altman’s stability algorithm with input $`n=2^a`$ and bound $`L=2a\geq\lVert n\rVert`$.

If a saving of at least one exists for $`2^a3^b`$, its defect is at most $`a\alpha-1<j\alpha`$. The leader decomposition for positive integers of defect below $`j\alpha`$ gives $`2^a3^b=3^u m`$ with $`m\in B_{j\alpha}`$ and $`\lVert 2^a3^b\rVert=\lVert m\rVert+3u`$. Hence $`m=2^a3^t`$ for $`t=b-u\geq0`$. The good-cover theorem applies at the nonnegative cutoff $`j\alpha`$. Every such $`m`$ has an efficient representation by a low-defect pair $`(f,C)`$ and nonnegative exponents $`e_1,\ldots,e_d`$,. Thus for $`s=\sum_i e_i`$ the saving implies
``` math
f(3^{e_1},\ldots,3^{e_d})=2^a3^t,\qquad C+3s\leq 2a+3t-1.
```
Conversely, those conditions imply a saving at $`b=t`$, since evaluation of a low-defect pair at powers of three gives an expression of complexity at most $`C+3s`$. The explicit test suffices to decide existence of a saving for arbitrary $`b`$.

**Conclusion.** The computation below exhausts both searches and finds no saving. For $`1\leq a<49`$, multiplying any shorter expression by $`2^{52-a}`$ would contradict the verified case $`a=52`$, as in Altman’s descent. For $`a=0,b>0`$, Selfridge’s bound is sharp for $`3^b`$. This proves the result above.

# Computation and replay

Both pipelines agree on all 43 cover layers, including the solid-addend lists, product attempts, pre-truncation candidate counts, and full sorted cover digests. They agree on all 3,672,706 frontier records and every candidate shift, with zero savings. The control suite made 1,130 comparisons per matcher, 38 at a known attainable cost.
