### Sign constraints on a filling cone

A primitive slope $s=(p,q)$ kills $P(s)=\mu^p\lambda^q$ in the marked group. Let $r,f,z$ be the exponent vectors of the relator, the filling word and a proposed nonidentity witness. If either $\det(z,f)/\det(r,f)$ or $\det(r,z)/\det(r,f)$ is nonintegral, the witness survives in the integral abelianization. A nonzero parent torsion class survives when the filling class has nonzero free character.

For peripheral directions $r',t$, the identity

$$
\det(s,t)r'-\det(s,r')t=\det(r',t)s
$$

gives an equality between powers of their peripheral words after filling, also for simultaneous conjugates. The two determinant signs determine whether the words have matching or opposite signs in a left order. A primitive direction parallel to the slope is killed. Short peripheral directions give extra sign constraints. Checked group relations and a surviving nonidentity witness yield a finite Boolean contradiction to the existence of a left order.

### The two closed intervals

In SnapPy meridian–longitude coordinates, the intervals consist of primitive slopes admitting representatives with $p\ge0,\ q\le0$ for o9_20903 and $q\le0,\ p+2q\le0$ for t06728. Each ray pair is an integral basis. The positive interior filling characters are at least 6 and 3 respectively, so witness characters of magnitude at most 2 and 1 survive. The determinant signs persist in each open cone, and separate refutations cover both endpoints. All four endpoint proofs independently recheck known cases from [Dunfield’s 2019 archive](https://doi.org/10.7910/DVN/LCYXPO) and the [graph-manifold theorem, posted 24 August 2015](https://arxiv.org/abs/1508.05911v3). No endpoint adds to the census count.

### The census bounds

Exact marked-slope and gluing checks bind the 78 additions to distinct previously uncounted census rows. They are L-spaces with no left order or coorientable taut foliation. The original 110,940 rows and the three disjoint increments give $110{,}940+177+250+78=111{,}445$. Adding the 80,149 archive rows with all three positive conditions gives 191,594 three-way equivalences. The [5 December 2026 version 1.1](https://doi.org/10.5281/zenodo.24855766) has lower bounds of 111,367 and 191,516.

The PDF gives the full reduction, the worked 29-premise short-word certificate and replay instructions. Two RUP implementations checked 97 cores. The independent Boolean check also used MiniSat without the RUP trace.
