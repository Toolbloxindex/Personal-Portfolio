## Proof

The comparison also works for sets of binary words. For $0\le r\le m$, let $A$ be a translation-invariant set of functions from $\mathbb F_2^m$ to $\mathbb F_2$ containing the order-$r$ Reed–Muller code $\operatorname{RM}(r,m)$. Its weight enumerator $W_A(x)=\sum_{f\in A}x^{|\{v:f(v)\ne0\}|}$ satisfies

$$
W_A(x)\equiv (1+x^{2^{m-r}})^{2^r}\pmod{2^{r+1}}.
$$

It follows that $W_A$ has an integral $2^r$-th formal root.
### Formal power series
Put $R=1+x\mathbb Z[[x]]$ and $P_N=\{g^N:g\in R\}$ for a positive integer $N$. Put $\mu_N=N\prod_{p\mid N}p$, with the product over primes. If $f,g\in R$ and $f\equiv g^N\pmod{\mu_N}$ coefficientwise, then $f\in P_N$. This is the lifting direction of Heninger, Rains, and Sloane's Theorem 1. The converse follows by reducing a root.

Indeed, $f/g^N=1+\mu_N h$ with $h\in x\mathbb Z[[x]]$, since series with constant term one have inverses with integral coefficients. For $j\ge1$ put
$$
 b_j=\mu_N^j\binom{1/N}{j}
 =\frac{(\mu_N/N)^j}{j!}\prod_{i=0}^{j-1}(1-iN).
$$
For each $p\mid N$, the numerator has valuation at least $j$, while $v_p(j!)=\sum_{a\ge1}\lfloor j/p^a\rfloor\le j$. For $p\nmid N$, the congruence $iN\equiv1\pmod{p^a}$ selects one residue class for every $a\ge1$. At least $\lfloor j/p^a\rfloor$ of the integers $0\le i<j$ lie in that class. Thus the product in the numerator supplies $v_p(j!)$ for each such prime as well. If a factor is zero, integrality is immediate. Therefore $b_j$ is an integer. The formal binomial identity over $\mathbb Q$ gives $f=(g(1+\sum_{j\ge1} b_j h^j))^N$. All substitutions are defined coefficientwise because $h$ has zero constant term. The root with constant term one is unique over $\mathbb Q$ because the first differing coefficient in two candidate roots remains different after raising to $N$.

For $N=2^r$ with $r\ge1$ the modulus is $2^{r+1}$. For $r=0$ every element of $R$ lies in $P_1$, and the modulus $2$ in both results then asserts an additional congruence.

### Translation orbits and Reed–Muller codes

The code $\operatorname{RM}(r,m)$ consists of evaluations of polynomials of total degree at most $r$ in $m$ binary variables. The squarefree monomials form a basis for all binary functions on $m$ coordinates. To see independence, evaluate a linear combination on the vectors with support $S$, in increasing order of $|S|$. Among monomials of support contained in $S$, all coefficients except the one for $S$ have already been determined. There are $2^m$ monomials, the dimension of the space of functions. Affine substitutions preserve the degree bound because products of affine linear polynomials have at most the original degree, and reduction using $u_i^2=u_i$ can only lower degree.

We recall the proof of the Reed–Muller congruence (Heninger, Rains, and Sloane, Theorems 11–12). For $m>r$ abbreviate $B(x)=W_{\operatorname{RM}(r,m-1)}(x^2)$. The functions in $\operatorname{RM}(r,m)$ fixed by any nonzero translation are exactly the pullbacks of the degree-$\le r$ functions on an $(m-1)$-dimensional quotient. In coordinates starting with the translation direction, fixed functions are independent of the first variable. Restriction to its zero hyperplane gives the degree bound on the quotient and pullback preserves that bound. The two-point fibers double the weight, so every nonidentity translation has fixed-word enumerator $B(x)$.

For each weight, count pairs of a word and a translation fixing it. Each orbit contributes exactly $2^m$ pairs by orbit–stabilizer. Hence
$$
 W_{\operatorname{RM}(r,m)}(x)+(2^m-1)B(x)\equiv0\pmod{2^m}.
$$
For $m=r$ the code contains all functions and its enumerator is $(1+x)^{2^r}$. Iterating the congruence up from this base, observing $2^{r+1}\mid 2^m$ at each step, gives
$$
 W_{\operatorname{RM}(r,m)}(x)\equiv (1+x^{2^{m-r}})^{2^r}
 \pmod{2^{r+1}}.
$$

Now let $f$ be a function on $V=\mathbb F_2^m$, and put $S_f=\{a\in V:f(v+a)=f(v)\text{ for all }v\}$. This is a linear subspace over $\mathbb F_2$. If $\dim S_f\ge m-r$, then $f$ comes from a function on $V/S_f$, a space with at most $r$ binary coordinates. Expanding it in squarefree monomials and pulling back the linear coordinates shows $f\in\operatorname{RM}(r,m)$. In the complement $A\setminus\operatorname{RM}(r,m)$ every orbit therefore has size $2^{m-\dim S_f}$ divisible by $2^{r+1}$. The Hamming weight is constant on each orbit, so the two weight enumerators are congruent modulo $2^{r+1}$. For $r=m$ the complement is empty. The Reed–Muller congruence and the power-series criterion prove the comparison for $A$.

### The BCH moment checks

Let $F=\mathbb F_{2^m}$ and let $\alpha$ generate $F^\times$. Index the punctured coordinates by $z=\alpha^i$, $0\le i<2^m-1$, and the parity coordinate by $0$. The defining zeros $\alpha,\dots,\alpha^{2t-2}$ are equivalent to the equations
$$
 \sum_{z\in F}c(z)z^j=0 \qquad(0\le j\le 2t-2),
$$
with $z^0=1$ everywhere. For positive $j$ the zero coordinate contributes nothing, and the sum is the evaluation of the cyclic word polynomial at $\alpha^j$. The zero-th equation imposes the overall parity. The design bound can also be seen from these equations. For a nonzero word of weight $w\le 2t-1$, restrict to its support and take $j=0,\ldots,w-1$. The resulting square Vandermonde matrix on distinct support elements is invertible, so the support coefficients would all be zero.

Translation by $a\in F$ preserves these equations because, after relabeling, each new moment is the sum with $(z+a)^j$ in place of $z^j$. The binomial expansion uses only the original moments of order at most $j$. For any $0\le j\le 2t-2\le 2^k-2$, the binary expansion of $j$ has at most $k-1$ ones. Under any $\mathbb F_2$-linear identification of $F$ with $\mathbb F_2^m$, the coordinates of $z^j$ have degree at most $k-1$: $z^j$ is the product of the Frobenius powers $z^{2^i}$ indexed by the ones, each an $\mathbb F_2$-linear function. Multiplication in $F$ is bilinear. The constant $j=0$ gives the parity row.

The binary checks obtained by expanding in a field basis span $C^\perp$, since $C$ is their common kernel under the binary dot product. Their degree bound places them in $\operatorname{RM}(k-1,m)$. A product of any such check with an $\operatorname{RM}(m-k,m)$ word has degree at most $m-1$. Its sum over $\mathbb F_2^m$ is zero in $\mathbb F_2$, since each squarefree monomial of degree less than $m$ is one on an even number of inputs. This gives
$$
 C^\perp\subseteq\operatorname{RM}(k-1,m),\qquad
 \operatorname{RM}(m-k,m)\subseteq C.
$$
Apply the comparison with $r=m-k$ to finish the proof.

When $t=1$ the punctured code has no defining-zero checks and the extension has just the parity check. When $2^{m-1}<2t\le 2^m$, one has $k=m$ and the root order is one, with the displayed congruence still valid. This covers $m=t=1$, and at $2t=2^m$ the zero word and the all-ones word are the only codewords. The all-ones function satisfies the moments by the cyclic geometric sum for $1\le j\le 2^m-2$ and parity at $j=0$. If $2t>2^m$, the prescribed designed distance exceeds the punctured length and the proposed root order is outside the domain of $P_N$. If the moment equations are extended to these parameters, the first $2^m$ rows of their Vandermonde matrix already force $c=0$. The series $W_C(x)^{d'/2^m}$ is then the constant one under this extension.
