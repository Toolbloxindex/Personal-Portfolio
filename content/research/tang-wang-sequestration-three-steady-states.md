## Proof

Write $t$ for the first concentration and $y_i=a_i x_i x_{i+1}$ for
the loss from the adjacent removal at position $i$. The first four
equations give $y_i=b_i-d_i x_i-y_{i-1}$, starting from $y_0=0$,
and $x_{i+1}=y_i/(a_i x_i)$. At each step the derivative of $y_i$
has sign $(-1)^i$, opposite to the derivative of $x_i$. The positive
prefix is therefore restricted by one monotone inequality at a time,
leaving an interval.

On that interval the last equation is $G(t)=b_5+ct$, where $G(t)$
is the terminal pair loss plus the fifth species' outflow, and $c$
is the conversion gain. The paper expands the first four equations
to third order about an arbitrary positive chain point and proves
$(t^3G''(t))'>0$. Thus $G''$ has at most one zero. Four intersections
would force two zeros of $G''$ by Rolle's theorem. With three
intersections, a stationary one would also force two zeros of $G''$.
The first four Jacobian rows have an invertible block on columns two
through five, so transversality is equivalent to a nonsingular full
Jacobian. Tang and Wang's Theorem 4.4 supplies rates with three states.

The derivative inequality also implies that every anchored secant
slope of $G$ has connected strict lower sublevel sets. The paper gives
the coefficient calculation and the proof of this corollary.
