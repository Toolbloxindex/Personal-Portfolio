## Proof

Write $z=\pi(u_{10})$, where $u_{10}$ is the fixed point beginning in $0$ of $i\mapsto 0(i+1)$ for $0\le i<9$ and $9\mapsto 099$. In order from $0$ through $9$, the images under $\pi$ are

```text
01
011
0
02
022
022322
02234322
02234322343443432234322
0223432234344343343443432234322
022343223434434334344343234344343343443432234322
```

Each image starts with a unique zero and has a palindromic tail. This marker determines the complete source images inside a factor. A bispecial factor, which has at least two extensions on each side, therefore lifts from a source bispecial whenever it contains a marker. A source bispecial with two extensions on each side has a unique bispecial lift fixed by the common affixes. The tail palindromes give reversal closure, so the extension-graph criterion of Dvořáková and Pelantová applies. [Theorem 4(3)](https://arxiv.org/abs/2509.06104v1)

The computation verifies richness on 101 exceptional factors and on one full cycle of each of the 18 chains. On the chains, an inequality for the letter counts of factors and return words bounds every projected length-to-return ratio by $18/17$. The finite check establishes the inequality up to entry into a coordinatewise invariant that the incidence matrix then preserves. Together with the exceptional factors, this gives $E(z)\le 1+18/17$ by the shortest-return formula. [Dolce, Dvořáková and Pelantová, Theorem 3](https://arxiv.org/abs/2108.07503v2)

The factor `20101101001011010201011010010110102` has length 35 and least period 17. It attains the claimed exponent. The formula for $E^*(u_9)$ gives the strict inequality $35/17<E^*(u_9)$. The PDF gives the finite coverage argument, the matrix invariant and exact replay instructions. [Dvořáková, Klouda and Pelantová, equation (7) and Theorem 24](https://arxiv.org/abs/2409.06849v1)
