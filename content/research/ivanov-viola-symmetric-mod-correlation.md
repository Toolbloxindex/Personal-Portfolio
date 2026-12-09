## Proof

The coefficient of the monomial containing all $n$ variables is the parity of the number of ones in the truth table. Degree at most $n-1$ therefore requires even parity. Project the complex sum of the signed fifth roots onto a generic line near the direction of a maximizing sum. The signs that maximize this projection place two adjacent roots and their complement on opposite sides. If the preferred table has odd parity, the best feasible table changes a single input.

The counts of inputs in the five weight classes have parities $0,1,1,1,1$ when $30\mid n$. The root-of-unity filter gives their exact counts. Comparing the resulting squared norms shows that, after choosing the representative with negative residues $\{0,1\}$, the unique best repair residue is $2\bmod 5$. Complementing every input bit yields the other representative, with repair residue $3\bmod 5$. Adding the constant one preserves the norm.

Changing a single entry in a weight layer of size greater than one breaks permutation symmetry. The change toggles the coefficient of a degree-$n-1$ monomial exactly when its omitted coordinate is zero at the repaired input. That input has both zeros and ones, so the resulting coefficients of degree $n-1$ cannot all vanish. The PDF gives the exact residue comparisons and the complete proof.
