An ordinary table match means equality of the complex irreducible character values after independent permutations of rows and columns.

Write $H^{(0)}=H$, $H^{(i+1)}=[H^{(i)},H^{(i)}]$, and $\gamma_1=H$, $\gamma_{i+1}=[\gamma_i,H]$. Put $D=H'$, $E=H''$, $M=H'''$. We use the following inputs from [Correia, §3](https://doi.org/10.5281/zenodo.24877472). For $N=U^{(r)}$ in a finite $p$-group $U$ and $j>r\ge1$, an irreducible $\theta$ of $N$ detecting $U^{(j)}$ has $t\theta(1)\ge p^j$, where $t$ is its $U$-orbit size [Correia, Lemma 2](https://doi.org/10.5281/zenodo.24877472). For a row $\chi$ of $H$ over $\theta\in\operatorname{Irr}(D)$, the ordinary table gives the restriction ratio $\chi(1)^2/\langle\chi|_D,\chi|_D\rangle_D=t\theta(1)^2$. The ratio divides $|H:D|$ in a pair, because on the metabelian side it is a linear-character orbit size under $G/G'$ [Correia, §3.2](https://doi.org/10.5281/zenodo.24877472). For detecting $M$, $\theta(1)\ge p^2$ by the degree bound for $D$, which has $D''=M$ [Correia, §3.1](https://doi.org/10.5281/zenodo.24877472). The orbit-degree inequality and the restriction ratio yield $|H:D|\ge p^5$. Hall's and Blackburn's bounds as applied in [Correia, §3.2](https://doi.org/10.5281/zenodo.24877472) give $|D:E|\ge p^4$, $|E:M|\ge p^5$, and of course $|M|\ge p$. The new step concerns only simultaneous equality in these estimates.

### Equality and the two filtrations

Suppose $|H|=p^{15}$. The four factor orders $|H:D|,|D:E|,|E:M|,|M|$ are $p^5,p^4,p^5,p$. In particular $E$ has order $p^6$ and commutator subgroup $M$ of order $p$, which is central in $H$. For every $\theta\in\operatorname{Irr}(D)$ detecting $M$, the inequalities $d=\theta(1)\ge p^2$, $td\ge p^3$, and $td^2\le p^5$ force $d=p^2$ and $t=p$. Every such $\theta$ is covered by an ambient row by induction and reciprocity.

Set $E_0=E$ and $E_{i+1}=[E_i,H]$. The commutator inclusions $[E_i,\gamma_j]\le E_{i+j}$ and $E_i\le\gamma_{i+4}$ follow from the standard normal-subgroup commutator identity [Schneider, §2, equation 1](https://doi.org/10.5486/PMD.2006.3591) and $E\le\gamma_4$. The relative series decreases strictly while nontrivial, because $H$ is nilpotent. Since $E'\le E_4$, and $E'=[E,E_1]\le E_5$ when $E/E_1$ is cyclic [Schneider, Lemma 2.1(b)](https://doi.org/10.5486/PMD.2006.3591), the order $p^6$ yields two cases as in [Schneider, §2, chains 4 and 5](https://doi.org/10.5486/PMD.2006.3591).

1. If $E/E_1$ is noncyclic, the successive nontrivial factors have orders $(p^2,p,p,p,p)$, $E_4=M$ and $E_5=1$. The first factor is elementary abelian. Also $E_1=Z(E)$, since $[E,E_1]\le E_5$ and $E$ is nonabelian.
2. If $E/E_1$ is cyclic, the factors have orders $(p,p,p,p,p,p)$, $E_5=M$ and $E_6=1$. Here $E_2=Z(E)$, since $[E,E_2]\le E_6$ and the center of a nonabelian group has index at least $p^2$.

For both cases let $B=Z(E)$, of index $p^2$ in $E$. Each linear character $\lambda$ of $B$ detecting $M$ has a unique irreducible $\psi$ of $E$ over it. Indeed, an irreducible over $\lambda$ exists by induction. It vanishes on $E\setminus B$: for each $x\in E\setminus B$, some conjugate of $x$ is $xz$ for $1\ne z\in M$, and $\lambda(z)\ne 1$. Its values on $B$ equal its degree times $\lambda$, and row orthogonality gives degree $p$. These values and the vanishing determine the irreducible uniquely.

Choose $\theta$ of $D$ over $\psi$. By Clifford restriction [Clifford, Theorem 1](https://doi.org/10.2307/1968599), $\theta|_E$ has $u$ distinct constituents each of degree $p$, with a common multiplicity $f$. Thus $fu=p$. The $H$-orbit of $\psi$ has size $s\le pu$, since every conjugate occurs under one of the $p$ conjugates of $\theta$. The orbit-degree bound [Correia, Lemma 2](https://doi.org/10.5281/zenodo.24877472) applied to $E=H^{(2)}$ with $j=3$ gives $sp\ge p^3$. Consequently $u=p$, $f=1$, and $s=p^2$. The correspondence $\lambda\leftrightarrow\psi$ is equivariant, so **each $H$-orbit of linear characters of $B$ detecting $M$ has size $p^2$**.

### Graded conjugation maps

Let $V_i=E_i/E_{i+1}$ and $L_j=(\gamma_j/\gamma_{j+1})/p(\gamma_j/\gamma_{j+1})$, written additively. These are vector spaces over $\mathbb F_p$. Use the right action $v\cdot a$ of $a\in L_j$ on $v\in V_i$ with values in $V_{i+j}$, induced by $[e,g]=e^{-1}g^{-1}eg$. The inclusions above and the commutator product identities give a well-defined bilinear map, which factors through the quotient by $p$ as $V_{i+j}$ is elementary abelian. The Hall–Witt identity gives

$$v\cdot[a,b]=(v\cdot a)\cdot b-(v\cdot b)\cdot a. \tag{1}$$

In this identity each triple commutator is read modulo $E_{i+j+k+1}$ for $a\in L_j$, $b\in L_k$. The conjugations in Hall–Witt disappear in that factor because $[E_{i+j+k},H]=E_{i+j+k+1}$. The bracket on the $L_j$ is the usual graded bracket of the lower central series reduced modulo $p$.

Choose bases of the one-dimensional $V_i$. Write $a_i(h)$, $b_i(d)$ and $c_i(q)$ for the maps out of $V_i$ induced by $h\in L_1$, $d\in L_2$ and $q\in L_3$, respectively. These maps raise the index by 1, 2 and 3. When $V_i$ is one-dimensional we identify the map with its scalar. The forms $a_i$ on a one-dimensional source are nonzero whenever the target is nontrivial, since $E_{i+1}=[E_i,H]$. Equation (1) gives

$$\begin{aligned}
b_i([g,h])&=a_i(g)a_{i+1}(h)-a_i(h)a_{i+1}(g),\\
c_i([d,h])&=b_i(d)a_{i+2}(h)-a_i(h)b_{i+1}(d).
\end{aligned} \tag{2}$$

If $V_0$ is two-dimensional, the same formulas apply at $i=0$ with $a_0(h),b_0(d),c_0(q)\in V_0^*$. We will use the dimension budget

$$\dim L_2+\dim L_3\le4, \tag{3}$$

because $E\le\gamma_4$ and $|D:E|=p^4$.

### Noncyclic first factor

In this case $V_0=E/Z(E)$ has dimension two, and commutation in $E$ induces a nondegenerate alternating pairing $V_0\times V_0\to V_4=M$. For two degree-two elements $d,e\in L_2$, the action of their bracket on $V_0$ is

$$b_0(d)b_2(e)-b_0(e)b_2(d)\in V_0^*.$$

These forms span $V_0^*$ because $E=[D,D]$ and the action of $E/Z(E)$ on $V_0$ by commutation pairs it nondegenerately with $V_0$. Thus $b_2\ne0$ and $b_0(\ker b_2)=V_0^*$. For the latter equality, choose $e$ with $b_2(e)=1$ and replace any $d$ by $d-b_2(d)e$. This gives $\dim L_2\ge3$. The first formula of (2) and generation of $L_2$ by brackets give independence of $a_2,a_3$ from $b_2\ne0$.

Choose $h$ with both $a_2(h)$ and $a_3(h)$ nonzero. On $K=\ker b_2$ the pair of degree-three maps is

$$\big(c_0([d,h]),c_1([d,h])\big)=\big(a_2(h)b_0(d)-b_1(d)a_0(h),\ a_3(h)b_1(d)\big).$$

If $b_1|_K=0$, the first coordinate alone has two-dimensional image. Otherwise, some $d$ in $K\cap\ker b_1$ has $b_0(d)\ne0$, since $b_0(K)$ has dimension two. Its image has nonzero first coordinate and zero second coordinate. An element of $K$ with $b_1(d)\ne0$ supplies a second independent image. Either way $\dim L_3\ge2$, contradicting (3).

### Cyclic first factor

#### The character orbit forces a relation

Here $B=E_2$. The action of $E=[D,D]$ on $V_1$ has nonzero coefficient in $V_5$: $[E_1,E]=E'=M$ and $[E_2,E]=1$. By (1) this action is given by the alternating form $b_1(d)b_3(e)-b_1(e)b_3(d)$, so $b_1,b_3$ are independent. In particular $b_3\ne0$, and $a_3,a_4$ are independent by (2).

Fix a nontrivial character $\mu$ of $M=E_5$. All $p^2$ linear characters of $E_3$ extending $\mu$ lie in one $H$-orbit. In fact, a conjugator with $a_4\ne0$ moves their restrictions transitively through the $p$ extensions to $E_4$, and an element of $D$ with $b_3\ne0$ fixes $E_4$ and moves transitively through the $p$ extensions to $E_3$ of each such restriction. These statements follow by evaluating the character on the corresponding commutator in $M$. By the preceding orbit-size argument, every orbit on $\operatorname{Irr}(B)$ over $\mu$ also has size $p^2$. Its restriction to $E_3$ is therefore a bijection. In particular a conjugator fixing the $E_3$ restriction of a linear character of $B$ over $\mu$ fixes the character itself.

The abelian group $E_4$ is elementary abelian. To see this, multiplication by $p$ on the abelian subgroup $E_3\le B$ induces maps $P_i:V_i\to V_{i+1}$ for $i=3,4$. Commuting multiplication by $p$ with conjugation gives $P_4 a_3(h)=a_4(h)P_3$. Independence of $a_3,a_4$ forces $P_4=P_3=0$. Since $pE_5=0$, the relation $P_4=0$ gives $pE_4=0$.

Take any $h\in L_1$ with $a_4(h)=0$ and $a_3(h)\ne0$, and choose a representative $g\in H$. Then $g$ fixes $E_4$ and $[E_3,g]$ is a line of $E_4$ disjoint from $M$: the commutator map factors through $E_3/E_4$ and has nonzero image in $E_4/M$. Choose a character of $E_4$ that extends $\mu$ and kills this line. All its extensions to $E_3$ are fixed by $g$. If $a_2(h)\ne0$, there is $x\in B$ with $[x,g]$ having nonzero image in $E_3/E_4$. Among the extensions to $E_3$ is one that detects $[x,g]$, by twisting with a character of $E_3/E_4$. Extending it to $B$ gives a character moved by $g$ whose restriction is fixed, a contradiction. Thus $a_2(h)=0$ on $\ker a_4\setminus\ker a_3$. This set spans $\ker a_4$, so $a_2$ is a nonzero multiple of $a_4$.

#### The relation contradicts the graded commutators

Now $b_2$ is a nonzero multiple of $b_3$. The degree-four action of $[D,D]=E$ from $V_0$ to $V_4$ is zero, since $[E,E]=M=E_5$. Thus $b_0(d)b_2(e)-b_0(e)b_2(d)=0$ for all $d,e$, so $b_0$ is proportional to $b_3$. Independence of $b_1,b_3$ implies that $a_1$ lies outside the span of $a_3,a_4$: the latter span contains $a_2$, and their exterior products are read on brackets by (2). The form $b_0$ reads as $a_0\wedge a_1$ on brackets, while $b_3$ reads as $a_3\wedge a_4$. Hence proportionality forces $b_0=0$ and $a_0$ is proportional to $a_1$.

Rescaling the consecutive bases, write $(a_0,a_1,a_2,a_3,a_4)=(y,y,z,x,z)$ for independent forms $x,y,z$. Choose $X,Y,Z\in L_1$ dual to these three forms in that order. Put $u=[Y,Z]$ and $v=[X,Z]$. Then $b_0=0$, $b_2=-b_3$, and $(b_1,b_3)$ takes values $(1,0)$ and $(0,1)$ at $u$ and $v$. Formula (2) gives

$$ (c_0,c_1)([u,Y])=(-1,0),\qquad (c_0,c_1)([u,X])=(0,1).$$

Thus $\dim L_3\ge2$, while $\dim L_2\ge2$ by independence of $b_1,b_3$. The full budget in (3) is used, so $E=\gamma_4$. In particular $L_4$ acts trivially from $V_0$ to $V_4$, since $[E,E]=E_5$. But for $r=[u,Y]$, equation (1) gives the coefficient of $[r,X]$ on that action as $c_0(r)a_3(X)-a_0(X)c_1(r)=-1$. This contradiction holds at every prime and excludes the cyclic case.

### The general order bound

The prime-power lower bound now follows from [Correia, Theorem 1](https://doi.org/10.5281/zenodo.24877472) and the exclusion of equality. For any finite soluble pair, pass to proper corresponding normal quotients while the lengths remain two and four. The terminal pair is either a pair of finite $p$-groups or a nonnilpotent pair of order at least 458,752 by [Correia, §3.3](https://doi.org/10.5281/zenodo.24877472), using Mattarei's mixed-order reduction [Mattarei, Lemma 3.2.1(i)–(iii)](https://wrap.warwick.ac.uk/id/eprint/109415/1/WRAP_Theses_Mattarei_1992.pdf#page=39). The prime-power bound is at least $2^{16}$ for the first case. The order of the original pair is at least that of its terminal pair. This proves Theorem 1.

The accompanying GAP and Python controls replay graded commutator signs, character orbit calculations and detecting-row ratios in specific examples. The PDF gives the software versions, runtime and archive checksum.
