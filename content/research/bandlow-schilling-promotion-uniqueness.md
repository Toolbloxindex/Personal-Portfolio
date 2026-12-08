Write $B^{[q]}(\lambda)$ for the semistandard tableau crystal of shape $\lambda$ on $q$ letters. For fixed shapes set $X_q=\bigotimes_i B^{[q]}(\lambda_i)$.

### Alphabet reduction

Suppose $q\ge m\ge3$, every shape has at most $m$ rows, and $X_q$ admits promotion $P$. The disjoint union of $m$ copies of $X_m$ admits a promotion that cycles the copies.

Identify each copy with the tableaux over an ordered $m$-element subset of the large alphabet. Take $S_0=\{1,\ldots,m\}$ and $S_j=\{1,\ldots,j\}\cup\{q-m+j+1,\ldots,q\}$ for $1\le j<m$. Use $P^{q-m+1}$ for the first transition and $P$ for each later transition. Each advances the positions in the ordered subset by one cyclic step. To transport a crystal operator across an alphabet gap, reverse the successive strings that move one endpoint across the missing letters, apply the operator, and reverse those string moves. The promotion axioms intertwine the operators and string reversals used here. The return map applies $P$ a total of $q$ times.

### The three-letter obstruction

Let $R=\sum_i s_i$, $A=a-1$ and $D=b+R$. With the two-row factor first, put $2^b$ in the bottom row, $1^{a-R-1}2^R3$ in the top row, and fill the single-row factors with $1$. The resulting tuple has content $(A,D,1)$ and raising-string lengths $(0,1)$.

Its two successive images under a promotion have contents $(1,A,D)$ and $(D,1,A)$. The promotion axioms force the length pairs to be $(t,0)$ and $(1,t)$ for a common $t$. At $(1,A,D)$, zero second length requires every $3$ to pair with a later $2$. At least $R$ letters $3$ lie outside the bottom row and can pair only with the $R$ single-row boxes. Equality forces all single-row entries to be $2$, the bottom row to be all $3$, and the sole $1$ to precede every $2$. Thus $t=A$.

At $(D,1,A)$, first length one means the sole $2$ has no later $1$. It cannot occupy the bottom row. If it is in the top row, the nonempty bottom row consists of $3$'s. If it is in a single-row factor, at least one $3$ belongs to the two-row factor because $A>R$. Either way a preceding $3$ pairs with the $2$, so $t=A-1$.

The contradiction applies to any disjoint multiplicity on three letters. Alphabet reduction transfers it to every $n\ge2$. The classical crystal commutor preserves content and transports the result to all orders of the factors. The paper gives the complete operator transport and counting arguments.
