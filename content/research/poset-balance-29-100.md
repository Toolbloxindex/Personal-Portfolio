## Proof

We strengthen the universal lower bound on the poset balance constant $\delta(P)$ in the 1/3-2/3 conjecture strictly past $29/100$: ordering the elements of any finite nonchain poset $P$ by nondecreasing expected rank $h_x$ (with arbitrary tie breaking), we prove that at least one consecutive pair $(x, y)$ satisfies $\min(\Pr(x \prec y), \Pr(y \prec x)) > 29/100$.

The proof establishes a positive-distance inequality for consecutive expected-rank neighbors by combining marked insertions, log-concavity of linear-extension profiles, and an ideal-counting potential, reducing the global contradiction for any hypothetical counterexample to two fixed-size exact rational calculations: a displacement recurrence and a $160 \times 160$ rational prefix certificate. Both exact rational calculations and auxiliary finite poset tests are checked with zero floating-point arithmetic by `verify_poset_balance.py`.
