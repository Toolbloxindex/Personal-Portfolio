For $c=43$, take $A_{43,0}=686910449675497095171700293519969190$. The denominator is $2183814375991796599109312252753832343=7^{43}$. The length is 100 and the endpoints are $(3,3)$. Each character is one quotient; line breaks are for display only.

```text
35112112442111111521131131311212515111452512451114
24311141121114152241121112412222114251133341111343
```

For $c=45$, take $A_{45,0}=22416077890849759739015837091772759830$. The denominator is $107006904423598033356356300384937784807=7^{45}$. The length is 109 and the endpoints are $(4,3)$. This is the version-1 seed, reproduced here unchanged.

```text
4132211312112115311224222113511211213112231414414421215
511122151122122121111331432123511211154111315121311113
```

The displayed numerators and denominators are obtained by bottom-up rational evaluation of the digits and independently yield exactly the displayed words by quotient–remainder Euclid. A positive word ending in at least 2 is canonical. The product of its matrices $M(d)=\begin{pmatrix}d&1\\1&0\end{pmatrix}$ has first column $(Q,A)^\mathsf{T}$ by the continued-fraction recursion. Its determinant is $\pm1$, so the column is primitive.

**Folding.**

Write the current word as $(u,x)$, where $u$ is nonempty, and let $W=M(u_1)\cdots M(u_{L-1})M(x)=\begin{pmatrix}Q&R\\A&P\end{pmatrix}$. The one-fold word is $(u,x+1,x-1,u^{\mathrm{rev}})$. Because $2\le x\le4$ and the first digit is in $[2,4]$, the new word is positive with all digits in $[1,5]$, length $2L$, and both ends equal to the original first digit. In particular the word is canonical, with no end normalization.

By multiplication,

$$M(x+1)M(x-1)=M(x)\begin{pmatrix}1&-1\\1&0\end{pmatrix}M(x).$$

The digit matrices are symmetric. The folded product is therefore $W\begin{pmatrix}1&-1\\1&0\end{pmatrix}W^\mathsf{T}$, with first column

$$(Q^2,AQ+QP-RA)^\mathsf{T}=(Q^2,AQ+(-1)^L)^\mathsf{T}.$$

It is unimodular, so the denominator is exactly $Q^2$. The first digit is at least 2, so the value is in $(0,1)$. Induction gives the stated exponent and S1 shape for all $j$. All new numerators on the 43 ray obey $A_{43,j+1}=A_{43,j}7^{43\cdot2^j}+1$ since the seed and all later words have even length; on the 45 ray the first sign is minus and subsequent signs are plus. This is the classical one-fold with Dubno's endpoint condition, not a new fold: see Elias Dubno, [§3, Theorem 8 and after Definition 10](https://doi.org/10.1080/00029890.2024.2323902) and Tyler B. Hughes, [Lemma 3(1) and Proposition 4(1)](https://mathdiscoveries.org/results/zaremba-powers-of-7).

**Finding the seeds.** Hughes's twisted join reduces the denominator constraint to an integer scan with a fixed prefix. At exponents 43 and 45, the successful prefixes have denominators $7^{17}$ and $7^{18}$ respectively. The PDF gives the scan bounds and the certificate archive gives the standalone Lean proof and exact replay.
