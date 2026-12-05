Hughes's seed criterion asks for a canonical word of length at least two with digits from 1 to 5 and both ends from 2 to 4. For exponent 45 the numerator is $22416077890849759739015837091772759830$ and the denominator is $107006904423598033356356300384937784807 = 7^{45}$. The following word has 109 digits, with endpoints 4 and 3. Read one digit per character.

```text
4132211312112115311224222113511211213112231414414421215
511122151122122121111331432123511211154111315121311113
```

Multiplying the matrices $M(d)=\begin{pmatrix}d&1\\1&0\end{pmatrix}$ in digit order gives first column $(Q,A)^{\mathsf T}$ for the fraction $A/Q$. Exact multiplication and Euclidean division confirm the displayed seed.

**Doubling.** Write a current word as $(u,x)$, with $u$ nonempty, and its matrix product as $W=\begin{pmatrix} Q&R\\A&P\end{pmatrix}$. The classical unit fold gives the word $(u,x+1,x-1,u^{\mathrm{rev}})$. Indeed, with $C=\begin{pmatrix}1&-1\\1&0\end{pmatrix}$ we have $M(x+1)M(x-1)=M(x)CM(x)$. The digit matrices are symmetric, so the folded product is $WCW^{\mathsf T}$. Its first column is $(Q^2,AQ+QP-AR)^{\mathsf T}=(Q^2,AQ+(-1)^L)^{\mathsf T}$, where $L$ is the old length. It is primitive by unimodularity. The new endpoints both equal the old first digit, and $2\le x\le4$ keeps the inserted digits between 1 and 5. The final digit is at least two, so the fold remains canonical. Induction gives the stated denominator and digit bounds for every $j$.

**Finding the seed.** The search fixed a prefix at denominator $7^{18}$, built from Hughes's exponent-nine seed, and used his twisted-join relation to reduce the search for tails to a single integer parameter. Exact Euclidean division tested the tail digits. The article gives the scan bounds and the certificate archive gives the replay.
