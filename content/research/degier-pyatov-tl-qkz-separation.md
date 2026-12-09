### The signed-coordinate formula

Let $N$ be the segment size, let $1\le k\le n=\lfloor(N+1)/2\rfloor$, and set $r=n-k+1$ and $m=N-r+1$. Write the base function of de Gier and Pyatov's Eq. (3.20) as $D(x)f(x)$, where $D(x)=\prod_{a<b}[1+x_a-x_b]$, the brackets are the source's quantum numbers, and $f$ is symmetric. The Type B truncation of Eq. (4.6) has $r$ rows. Row $s$, starting with $s=0$, has prefix length $l=m-s$ and boundary content $C=N-2s$.

For $t=C-l+1$, define

$$
V_l(a;x)=\prod_{b\le l,\,b\ne a}\frac{[x_b-x_a-1]}{[x_b-x_a]},\qquad
W_{l,C}(a;x)=V_l(a;x)-\frac{[t-1]}{[t]}V_{l-1}(a;x),
$$

with $V_j(a;x)=0$ for $a>j$. Let $\rho_a$ reverse the sign of coordinate $a$. After conjugation by $D$, each row acts on a function $g$ symmetric in its first $l$ variables by

$$
 L_{l,C}g(x)=\sum_{a=1}^l W_{l,C}(a;x)
 \left((\theta(x_a)-c(C))g(x)-\theta(x_a)B_a(x)g(\rho_ax)\right).
$$

Here

$$
\theta(z)=\frac{[z+(\omega+\delta)/2][z+(\omega-\delta)/2]}{[2z][\omega+1]},\quad
c(C)=\frac{[\lfloor C/2\rfloor][\omega+\lceil C/2\rceil]}{[C][\omega+1]},\quad
B_a(x)=\prod_{b\ne a}\frac{[1-x_a-x_b]}{[1+x_a-x_b]}.
$$

### Why the row formula works

The half-tile acts first and leaves the input symmetric in positions $2,\ldots,l$. A conjugated bulk tile at adjacent difference $d$ and content $u$ has diagonal weight $[d+u]/([d][u])$ and swap weight $[d-1]/[d]$. The Yang–Baxter relation moves the factor that tests symmetry in positions $i,i+1$ through a pair of successive tiles to a factor that tests symmetry in positions $i+1,i+2$ on the half-tile output. The resulting row output is symmetric in its first $l-1$ coordinates. Hence the row coefficients depend only on the coordinate moved into the first position. To place the last coordinate first, all tiles must swap. To place the penultimate coordinate first, the last-position tile must act diagonally and the rest must swap. The bracket addition formula then gives the difference of products in $W_{l,C}$, and symmetry supplies the other positions.

### Why the sign bound is sharp

Compose the rows in order of decreasing prefix length and collect equal sign choices. Each row introduces at most one flip. A term with $r$ flips uses a distinct coordinate in every row. In the order of evaluating the composition at a point, the prefix lengths increase from $m-r+1$ to $m$. For a chosen $r$-element subset, its indices in increasing order fit those prefixes. At real parameters and widely separated positive coordinates, the sign of the factor for a fresh flip depends only on its coordinate, so all terms producing a given maximal subset have the same sign. The coefficient therefore cannot vanish identically. Interpolation in the shifted sum of squares separates all sign choices on the original symmetric, even ansatz, proving that every maximal flip evaluation is necessary.

The paper gives the coefficient recurrence, the equivalent signed-permutation form and the proof of the terminal scalar in Conjecture 4.2.
