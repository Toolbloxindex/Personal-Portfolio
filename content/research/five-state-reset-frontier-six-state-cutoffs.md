### The five-state frontier and the earlier six-state bounds

A basic alphabet has distinct letter maps and omits the identity. The reset threshold of a synchronizing automaton is the length of its shortest word sending the full state set to a singleton. For each possible one-letter collapse family, version 1 uses the fibers and first images of maps to count or filter candidate letters. A short resetting path in the subset graph specifies supports of letters. An avoiding alphabet misses at least one of those supports, and branching on which support is absent keeps every possible avoiding alphabet. The original upper runs and independent checks establish the four five-state ranges and the six-state cutoffs at three and four. Keeping the support of a witnessing word and varying the remaining letters gives the claimed ranges. See the article for the five-state frontier table and the carried-forward proofs.

### Attaining threshold five on six states

A map of rank five merges exactly one pair of states. There are 15 choices for the pair, six choices for the five-element image, and 120 bijections from the kernel blocks onto the image. Together with 719 nonidentity permutations this gives 11519 letters. Any of these maps removes at most one element when applied to a subset, so a reset takes at least five steps. The unary decrement map, which fixes 0 and sends each positive state to its predecessor, resets in five steps. Keeping it and varying the other letters gives every size from 1 to 11519.

### The two Version 2 upper cutoffs

Fix a target threshold T of 5 or 6. The nonempty subsets that collapse in at most one step form a downset D. Every letter's fibers belong to D. Iterating any single letter up to T−2 times on the full state set must keep the image outside D, since otherwise one more letter would give a shorter reset. Every maximal nonsingleton in D must have a supporting letter. The search uses representative downsets up to relabeling and keeps the full pool of candidate letters.

For every nonempty subset, keep an interval for its shortest distance to a singleton, truncating distances and infinity at T+1. Distances are nondecreasing under inclusion, and the distance of a subset is at most one plus the distance of its image under any actual letter. A path of length j from the full state set whose endpoint has upper bound less than T−j cannot be fully present. At the first drop of the lower bound below T minus depth, the live incoming edge ensures that the interval straddles the pivot. Split on the two complementary integer ranges, propagate by inclusion, and discard maps whose inequalities now fail. Branches with too few candidate maps or missing compulsory support are impossible. The article gives the proof of completeness and the inclusion rules used to accelerate deletion.

The independent checker constructs the collapse families from minimal excluded sets, then searches backwards for possible suffixes and scans the affected inequalities directly. It exhausts all 16142 profile orbits at cutoff 10800 with a required rank-at-most-four letter, and at cutoff 9500 for T=6 with any ranks. The first exclusion forces the stated unique optimizer. The second forces a reset within five steps starting at 9500 letters. Padding the version 1 threshold-four witness gives the threshold-four fixed-alphabet band. See the article for the full statements, proof and replay instructions.

### The distinguished-state construction and the rank-five/six maximum

Fix a distinguished state $z$ and include every nonidentity permutation. A map of rank $n-1$ has a unique double fiber $E$. Include precisely the rank-$n-1$ maps with $z\notin E$ for which either $f(z)=z$ or $f(E)=\{z\}$. Counting the omitted image state, the double fiber, the fiber assigned to $z$, and the remaining bijection gives
$$
L(n)=((n-1)^2+1)(n-1)!-1.
$$
Every step of a reset in $n-1$ letters would have to decrease the current set by one. Such a step retains $z$, so the final pair contains $z$ and cannot be merged. Let $a$ fix $z$ and decrement the other states towards zero. Let $b$ swap $z$ and $1$. The word $a^{n-2}ba$ resets in $n$ steps. Keeping those two letters gives every claimed intermediate size.

For the upper computation, fix the graph of actual double fibers up to relabeling, and fix the collection of full rank-five images up to the stabilizer of that graph. A short reset is a descending path. Singletons and merging pairs can reach a singleton by such a path, while the full state set and full rank-five images of an avoiding alphabet cannot. Delete every candidate map with an edge from a fixed negative subset to a fixed positive subset. A remaining conflicting path has an undecided internal vertex. Branch on its status, keeping all compatible maps in each child, and discard pools below the cutoff or with missing support. The search covers 5096 joint roots. At 3120 all roots fail. At 3119 the only terminal family up to relabeling is the distinguished-state construction with 2400 rank-five maps and 719 nonidentity permutations. Since it resets in six steps, an alphabet in this rank class avoiding resets through six steps has at most 3118 letters.

### The 5000-letter cutoff for all ranks

In an alphabet avoiding resets through five letters, its rank-five/six subalphabet must also avoid these resets. The rank bound applies to that subalphabet even if it is nonsynchronizing. Thus a live pool with $a$ high-rank and $b$ lower-rank maps retains at most $\min(a,3119)+b$ actual letters.

At 5000 letters there must be a letter of rank between two and four. Fix the smallest minimum-rank image $S$ in the orbit under the stabilizer of the collapse downset. An actual letter sends the full set to $S$, so at least five more letters are required from $S$ and every superset. If a candidate map $f$ sends $S$ into the one-letter collapse downset after any of its first three powers, it is excluded. Applying these rules to the subset-distance interval search exhausts all 16142 downset representatives. The independent computation repeats the two exclusions with separate implementations. The full rank-five/six threshold-five alphabet gives attainment at every size from 5000 to 11519 by keeping its unary decrement.

### The six-state pair extrema

An alphabet synchronizes exactly when every pair merges. To reset the
full set, repeatedly merge two states in the current image. For a pair
$P$ with distance at least four, let $D$ be the graph of one-letter
collapses and $X$ the set of images of $P$ under the letters. Every map
in the alphabet merges only pairs in $D$, sends $P$ into $X$, and sends
each member of $X$ to an unmerged pair outside $D$. Conversely the full
pool of maps obeying those conditions preserves distance at least
four. Thus enumeration of the graph and pair orbits and the admissible
image sets reduces the upper bound to finite pool counts and pair
reachability. The largest synchronizing pool has 2519 letters.

For a concrete witness, keep the 2499 nonidentity maps fixing state 5,
sending state 0 into $B=\{0,1,2,3\}$ and sending the other leaves
arbitrarily into $\{0,1,2,3,4\}$. Add the 20 maps sending 5 into $B$,
all of $B$ to 5, and state 4 to any point other than the image of 5.
The pair $\{0,5\}$ remains a star edge through two letters, and each
letter separates the endpoints of every star edge. For a four-step
reset, apply a map taking all leaves to 1 and fixing 5, then one fixing
5 and 0 and sending 1 to 4, then the second-type map sending 5 to 0
and 4 to 1, then repeat the first map.

For a nonsynchronizing alphabet the nonempty graph of unmergeable
pairs is preserved by every letter. The independent computation counts
the nonidentity endomorphisms of all 155 nonempty graph orbits. A star
attains the maximum: maps fixing the center send leaves freely into
leaves, and maps taking the center to a leaf send all leaves to the
center. Excluding identity gives 3129. The star count is due to
Fernandes, Koppitz and Musunthia.

### The 3500-letter cutoff

Every basic alphabet with at least 3130 letters has pair distances at
most three by the two extrema. An avoiding alphabet therefore cannot
contain a map of rank one or two. The earlier rank-five/six bound
rules out minimum rank at least five. In fact there are at most 2400
rank-five maps in any avoiding alphabet. Add all 719 nonidentity
permutations to its rank-five subalphabet. A reset of length at most
five with these ranks would have to decrease size at each step, so it
could not use any of the added permutations. Apply the 3119 cap to
the augmented rank-five/six alphabet.

Fix the graph of one-letter pair collapses up to relabeling and a
minimum-rank image under its stabilizer. Each such image needs at
least five further letters to reset. For rank four enumerate the exact
collection of these images. Track the supports for each image and
each edge of the collapse graph. With $U$ an upper distance bound, a
map whose $j$th power sends a required image $I$ to a subset with
$j+U(f^j(I))<5$ cannot remain. Propagate bounds under inclusion and
repeat the subset-distance interval split with the 2400 rank-five
cap. The completed checks exclude minimum rank three at 3130 and
minimum rank four at 3500. The independent implementation uses
forward deadline propagation, a separately ordered suffix pass and
its own graph orbit ordering. The unary decrement in the old
threshold-five alphabet gives attainment at every size from 3500
through 11519.
