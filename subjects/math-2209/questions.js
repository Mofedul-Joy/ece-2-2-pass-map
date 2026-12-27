// Main questions: 2025 (newest), 2024 and 2023. Solutions follow the GP Sir step order.
// sol is HTML with KaTeX: $...$ inline, $$...$$ display.
window.QUESTIONS = [
// ================ 2025 paper (newest, comes first) ================
{id:"2025-1a",topic:"C6",year:2025,q:"1(a)",marks:10,text:"Define singular points and discuss various types of singular point with examples.",sol:String.raw`
<p><b>Singular point.</b> $z=z_0$ is a singular point of $f(z)$ if $f(z)$ is not analytic at $z_0$. Example: $f(z)=\dfrac1{z-2}$ at $z=2$.</p>
<p><b>1. Isolated singular point.</b> No other singular point lies in some circle $0\lt |z-z_0|\lt \delta$. Example: $\dfrac{z^2}{(z-1)(z-3)}$ at $z=1$ and $z=3$.</p>
<p>An isolated singular point has three kinds. Look at the negative powers in the Laurent series about $z_0$:</p>
<table class="t"><tr><th>Kind</th><th>Negative powers</th><th>Example</th></tr>
<tr><td>(i) Removable</td><td>none, $\lim_{z\to z_0}f(z)$ exists</td><td>$\frac{\sin z}{z}$ at $z=0$</td></tr>
<tr><td>(ii) Pole of order $n$</td><td>a finite number, highest is $\frac1{(z-z_0)^n}$</td><td>$\frac{1}{(z-2)^3}$ at $z=2$, order 3</td></tr>
<tr><td>(iii) Essential</td><td>infinitely many</td><td>$e^{1/z}$ at $z=0$</td></tr></table>
<p>Test for a pole of order $n$: $\lim_{z\to z_0}(z-z_0)^nf(z)=A$, finite and $A\ne0$. Order 1 is a <b>simple pole</b>.</p>
<p><b>2. Non-isolated singular point.</b> Every circle around $z_0$ holds other singular points. Example: $\dfrac1{\sin(\pi/z)}$ has poles at $z=\pm1,\pm\frac12,\pm\frac13,\dots$, which crowd into $z=0$.</p>
<p><b>3. Branch point.</b> A many valued function changes its value when $z$ goes once around $z_0$. Example: $\sqrt{z-3}$ at $z=3$.</p>
<p><b>4. Singularity at infinity.</b> Put $z=\frac1w$. If $f\left(\frac1w\right)$ is singular at $w=0$, then $f(z)$ is singular at $z=\infty$. Example: $f(z)=z^3$ has a pole of order 3 at infinity.</p>`},
{id:"2025-1b",topic:"C2",year:2025,q:"1(b)",marks:10,text:"Does lim z->i (z^2+z+1-i)/(z^2-3iz-2) exists? If so, define f(z) such that f(z) is continuous at z=i.",sol:String.raw`
<p>At $z=i$: top $=-1+i+1-i=0$, bottom $=-1+3-2=0$. Form $0/0$, so factor.</p>
<p>$z^2+z+1-i=(z-i)(z+1+i)$ and $z^2-3iz-2=(z-i)(z-2i)$.</p>
$$\lim_{z\to i}\frac{(z-i)(z+1+i)}{(z-i)(z-2i)}=\lim_{z\to i}\frac{z+1+i}{z-2i}=\frac{1+2i}{-i}=(1+2i)\,i=\boxed{-2+i}$$
<p>So the limit <b>exists</b>. The function has no value at $z=i$, so give it the limit as its value:</p>
$$f(z)=\begin{cases}\dfrac{z^2+z+1-i}{z^2-3iz-2}, & z\ne i\\[2mm] -2+i, & z=i\end{cases}$$
<p>Now $\lim_{z\to i}f(z)=f(i)=-2+i$, so $f$ is continuous at $z=i$.</p>
<p>(2021 1(a) already gives $f(i)=-2+i$ and asks if $f$ is continuous. Same working, answer: yes.)</p>`},
{id:"2025-1c",topic:"C3",year:2025,q:"1(c)",marks:15,text:"Prove that u(x,y)=e^-x (x sin y - y cos y) is a harmonic function. Find v such that f(z)=u+iv is analytic.",sol:String.raw`
<p>$u=e^{-x}(x\sin y-y\cos y)$.</p>
<p>$u_x=e^{-x}(\sin y-x\sin y+y\cos y)$, $\quad u_{xx}=e^{-x}(-2\sin y+x\sin y-y\cos y)$.</p>
<p>$u_y=e^{-x}(x\cos y-\cos y+y\sin y)$, $\quad u_{yy}=e^{-x}(2\sin y-x\sin y+y\cos y)$.</p>
$$u_{xx}+u_{yy}=0.\quad\textbf{So }u\textbf{ is harmonic.}$$
<p><b>Milne-Thomson.</b> $f'(z)=u_x-iu_y$. Put $x=z,\;y=0$: $u_x(z,0)=0$, $\;u_y(z,0)=e^{-z}(z-1)$.</p>
$$f'(z)=-i\,e^{-z}(z-1)=i\,e^{-z}(1-z)\;\Rightarrow\;f(z)=i\,z\,e^{-z}+C$$
<p>(Check: $\frac{d}{dz}(ze^{-z})=e^{-z}(1-z)$.)</p>
<p><b>Split into parts.</b> $iz\,e^{-z}=(ix-y)\,e^{-x}(\cos y-i\sin y)$</p>
<p>Real part: $e^{-x}(x\sin y-y\cos y)=u$. Good. Imaginary part:</p>
$$\boxed{v=e^{-x}(y\sin y+x\cos y)+c}$$`},
{id:"2025-2a",topic:"C5",year:2025,q:"2(a)",marks:4,text:"State Cauchy's integral theorem.",sol:String.raw`
<p><b>Cauchy's integral theorem.</b> If $f(z)$ is analytic, with $f'(z)$ continuous, at every point inside and on a simple closed curve $C$, then</p>
$$\oint_Cf(z)\,dz=0.$$
<p>Do not mix it with Cauchy's integral <b>formula</b>, $\oint_C\frac{f(z)}{z-a}dz=2\pi i\,f(a)$. The paper asks for the theorem here and the formula in 2(b).</p>`},
{id:"2025-2b",topic:"C5",year:2025,q:"2(b)",marks:15,text:"Use Cauchy's integral formula to evaluate the closed integral of dz/((z^2+1)(z^2+9)), where c is the square whose sides lie along the lines x=+-2, y=+-2.",sol:String.raw`
<p><b>Singular points:</b> $z^2+1=0\Rightarrow z=\pm i$; $\;z^2+9=0\Rightarrow z=\pm3i$.</p>
<p>The square is $-2\le x\le2$, $-2\le y\le2$. So $z=\pm i$ are <b>inside</b> and $z=\pm3i$ are <b>outside</b>.</p>
<p>Draw small circles $C_1$ around $i$ and $C_2$ around $-i$. Then $\oint_c=\oint_{C_1}+\oint_{C_2}$. Use $\oint\frac{f(z)}{z-a}dz=2\pi i\,f(a)$ on each.</p>
<p><b>On $C_1$:</b> $f_1(z)=\dfrac{1}{(z+i)(z^2+9)}$, $\;f_1(i)=\dfrac1{(2i)(-1+9)}=\dfrac1{16i}$, so $\oint_{C_1}=2\pi i\cdot\dfrac1{16i}=\dfrac\pi8$.</p>
<p><b>On $C_2$:</b> $f_2(z)=\dfrac{1}{(z-i)(z^2+9)}$, $\;f_2(-i)=\dfrac1{(-2i)(-1+9)}=-\dfrac1{16i}$, so $\oint_{C_2}=-\dfrac\pi8$.</p>
$$\oint_c\frac{dz}{(z^2+1)(z^2+9)}=\frac\pi8-\frac\pi8=\boxed{0}$$`},
{id:"2025-2c",topic:"C7",year:2025,q:"2(c)",marks:16,text:"Find residue for the given function, f(z)=e^(2t)/(z^2(z^2+2z+2)), and hence evaluate the closed integral of f(z)dz, where c us the circle |z|=2.",sol:String.raw`
<p class="warn">The paper prints $e^{2t}$ on top. This is a print error: a 2 in place of a $z$. The textbook question (and 2017 2(c)) has $e^{zt}$. Solved with $e^{zt}$. The answers for the other two readings are at the end.</p>
<p><b>Poles of</b> $f(z)=\dfrac{e^{zt}}{z^2(z^2+2z+2)}$: $z=0$ (order 2) and $z^2+2z+2=0\Rightarrow z=-1\pm i$ (simple).</p>
<p>$|0|=0\lt 2$ and $|-1\pm i|=\sqrt2\lt 2$. So all three poles are <b>inside</b> $|z|=2$.</p>
<p><b>Residue at 0</b> (order 2):</p>
$$\frac{d}{dz}\left[\frac{e^{zt}}{z^2+2z+2}\right]_{z=0}=\left[\frac{te^{zt}(z^2+2z+2)-e^{zt}(2z+2)}{(z^2+2z+2)^2}\right]_{z=0}=\frac{2t-2}{4}=\frac{t-1}2$$
<p><b>Residue at $-1+i$:</b> $\left[\dfrac{e^{zt}}{z^2(z+1+i)}\right]_{z=-1+i}=\dfrac{e^{(-1+i)t}}{(-2i)(2i)}=\dfrac{e^{(-1+i)t}}4$.</p>
<p><b>Residue at $-1-i$:</b> $\left[\dfrac{e^{zt}}{z^2(z+1-i)}\right]_{z=-1-i}=\dfrac{e^{(-1-i)t}}{(2i)(-2i)}=\dfrac{e^{(-1-i)t}}4$.</p>
<p><b>Residue theorem</b>, with $e^{it}+e^{-it}=2\cos t$:</p>
$$\oint_cf(z)\,dz=2\pi i\left[\frac{t-1}2+\frac{e^{-t}}4\left(e^{it}+e^{-it}\right)\right]=\boxed{\pi i\left(t-1+e^{-t}\cos t\right)}$$
<p><b>If you read the top as $e^{2z}$:</b> put $t=2$. The integral is $\pi i\left(1+e^{-2}\cos2\right)$.</p>
<p><b>Exactly as printed, $e^{2t}$</b> has no $z$, so it is a constant. The residues are $-\frac{e^{2t}}2,\;\frac{e^{2t}}4,\;\frac{e^{2t}}4$. They add to 0, so the integral is $0$.</p>
<p>In the exam, write which reading you use.</p>`},
{id:"2025-3a",topic:"C1",year:2025,q:"3(a)",marks:10,text:"Represent graphically the set of values of z for which 1 < |z+i| <= 2.",sol:String.raw`
<p>$|z+i|=|z-(-i)|$ is the distance of $z$ from the point $-i$, that is $(0,-1)$.</p>
<p>Put $z=x+iy$: $|x+i(y+1)|=\sqrt{x^2+(y+1)^2}$, so</p>
$$1\lt |z+i|\le2\;\Rightarrow\;1\lt x^2+(y+1)^2\le4.$$
<p><b>Inner circle</b> $x^2+(y+1)^2=1$: centre $(0,-1)$, radius 1. Not included, so draw it <b>dashed</b>.</p>
<p><b>Outer circle</b> $x^2+(y+1)^2=4$: centre $(0,-1)$, radius 2. Included, so draw it <b>solid</b>.</p>
<p>The answer is the <b>ring</b> between the two circles. Shade it. It crosses the $y$ axis from $y=0$ to $y=1$ and from $y=-3$ to $y=-2$.</p>`},
{id:"2025-3b",topic:"C6",year:2025,q:"3(b)",marks:10,text:"Determine the Laurent series about the indicated singularity of (z-3) sin(1/(z+2)); z=-2. Also mention the name of the singularity and give the region of convergence.",sol:String.raw`
<p>Put $t=z+2$, so $z-3=t-5$. Use $\sin u=u-\frac{u^3}{3!}+\frac{u^5}{5!}-\cdots$ with $u=\frac1t$:</p>
$$(t-5)\left(\frac1t-\frac{1}{6t^3}+\frac{1}{120t^5}-\cdots\right)=1-\frac5t-\frac{1}{6t^2}+\frac{5}{6t^3}+\frac{1}{120t^4}-\frac{1}{24t^5}-\cdots$$
$$\boxed{(z-3)\sin\frac1{z+2}=1-\frac{5}{z+2}-\frac{1}{6(z+2)^2}+\frac{5}{6(z+2)^3}+\frac{1}{120(z+2)^4}-\cdots}$$
<p><b>Name:</b> there are infinitely many negative powers of $(z+2)$, so $z=-2$ is an <b>essential singularity</b>.</p>
<p><b>Region of convergence:</b> the sine series converges for every finite $u$, so this series converges for all $z\ne-2$, that is $|z+2|>0$.</p>`},
{id:"2025-3c",topic:"P1",year:2025,q:"3(c)",marks:15,text:"The temperature distribution in a bar of length pi, which is perfectly insulated at the ends x=0 and x=pi is governed by the heat equation u_t=u_xx. Assuming the initial temperature distribution as u(x,0)=cos 2x, determine the temperature distribution at any instant of time.",sol:String.raw`
<p><b>Set up.</b> $\dfrac{\partial u}{\partial t}=\dfrac{\partial^2u}{\partial x^2}$, $0\lt x\lt \pi$, $u(x,0)=\cos2x$. Insulated ends mean no heat flow, so $u_x(0,t)=0$ and $u_x(\pi,t)=0$.</p>
<p><b>Separate.</b> Let $u=X(x)T(t)$. Then $\dfrac{T'}{T}=\dfrac{X''}{X}=-\lambda^2$.</p>
<p>$X''+\lambda^2X=0\Rightarrow X=A\cos\lambda x+B\sin\lambda x$. $\quad T'+\lambda^2T=0\Rightarrow T=Ce^{-\lambda^2t}$.</p>
<p><b>End conditions.</b> $X'=-A\lambda\sin\lambda x+B\lambda\cos\lambda x$.</p>
<p>$X'(0)=0\Rightarrow B=0$. $\quad X'(\pi)=0\Rightarrow\sin\lambda\pi=0\Rightarrow\lambda=n,\;n=0,1,2,\dots$</p>
<p>(A positive constant $+\lambda^2$ gives only $X=0$. The constant 0 gives $X=$ constant, which is the $n=0$ term.)</p>
<p><b>Add all solutions:</b></p>
$$u(x,t)=\sum_{n=0}^\infty a_n\cos nx\;e^{-n^2t}$$
<p><b>Start condition.</b> $u(x,0)=\sum a_n\cos nx=\cos2x$. Match: $a_2=1$, all others 0.</p>
$$\boxed{u(x,t)=e^{-4t}\cos2x}$$
<p>Check: $u_t=-4e^{-4t}\cos2x=u_{xx}$. As $t\to\infty$, $u\to0$, the mean of the starting temperature.</p>`},
{id:"2025-4a",topic:"S1",year:2025,q:"4(a)",marks:9,text:"Define generating function for the Bessel function of order n and prove that, e^(x/2 (t-t^-1)) = sum n=-infinity to infinity of J_n(x) t^n.",sol:String.raw`
<p><b>Definition.</b> The function $e^{\frac x2\left(t-\frac1t\right)}$ is the generating function of $J_n(x)$: when it is expanded in powers of $t$, the coefficient of $t^n$ is $J_n(x)$.</p>
<p><b>Proof.</b> Split it into two series:</p>
$$e^{\frac{xt}2}=\sum_{r=0}^\infty\frac1{r!}\left(\frac x2\right)^rt^r,\qquad e^{-\frac x{2t}}=\sum_{s=0}^\infty\frac{(-1)^s}{s!}\left(\frac x2\right)^st^{-s}$$
$$e^{\frac x2\left(t-\frac1t\right)}=\sum_{r=0}^\infty\sum_{s=0}^\infty\frac{(-1)^s}{r!\,s!}\left(\frac x2\right)^{r+s}t^{\,r-s}$$
<p><b>Coefficient of $t^n$ ($n\ge0$):</b> put $r-s=n$, so $r=n+s$:</p>
$$\sum_{s=0}^\infty\frac{(-1)^s}{s!\,(n+s)!}\left(\frac x2\right)^{n+2s}=J_n(x)$$
<p><b>Coefficient of $t^{-n}$:</b> put $s=n+r$:</p>
$$\sum_{r=0}^\infty\frac{(-1)^{n+r}}{r!\,(n+r)!}\left(\frac x2\right)^{n+2r}=(-1)^nJ_n(x)=J_{-n}(x)$$
<p>So every power of $t$, positive, zero or negative, has the matching Bessel function as coefficient:</p>
$$e^{\frac x2\left(t-\frac1t\right)}=\sum_{n=-\infty}^\infty J_n(x)\,t^n.\quad\blacksquare$$`},
{id:"2025-4b",topic:"S1",year:2025,q:"4(b)",marks:12,text:"Show that J_(n+1)(x) = (2n/x) J_n(x) - J_(n-1)(x), hence find the values of J_5/2(x) and J_-5/2(x).",sol:String.raw`
<p><b>Two rules from the series</b> $J_n=\sum\frac{(-1)^r}{r!\,\Gamma(n+r+1)}\left(\frac x2\right)^{n+2r}$:</p>
$$\frac{d}{dx}[x^nJ_n]=\sum_r\frac{(-1)^r\,2(n+r)\,x^{2n+2r-1}}{r!\,\Gamma(n+r+1)\,2^{n+2r}}=x^n\sum_r\frac{(-1)^r}{r!\,\Gamma(n+r)}\left(\frac x2\right)^{n-1+2r}=x^nJ_{n-1}$$
<p>In the same way $\dfrac{d}{dx}[x^{-n}J_n]=-x^{-n}J_{n+1}$.</p>
<p>Expand both: $J_n'+\frac nxJ_n=J_{n-1}$ (1), $\;J_n'-\frac nxJ_n=-J_{n+1}$ (2). Take (1) minus (2):</p>
$$\frac{2n}xJ_n=J_{n-1}+J_{n+1}\;\Rightarrow\;J_{n+1}=\frac{2n}xJ_n-J_{n-1}.\quad\blacksquare$$
<p><b>Known:</b> $J_{1/2}=\sqrt{\dfrac2{\pi x}}\sin x$, $\;J_{-1/2}=\sqrt{\dfrac2{\pi x}}\cos x$.</p>
<p><b>Go up.</b> $n=\frac12$: $J_{3/2}=\frac1xJ_{1/2}-J_{-1/2}=\sqrt{\frac2{\pi x}}\left(\frac{\sin x}x-\cos x\right)$.</p>
<p>$n=\frac32$: $J_{5/2}=\frac3xJ_{3/2}-J_{1/2}$:</p>
$$\boxed{J_{5/2}(x)=\sqrt{\frac2{\pi x}}\left[\left(\frac3{x^2}-1\right)\sin x-\frac3x\cos x\right]}$$
<p><b>Go down.</b> Write the rule as $J_{n-1}=\frac{2n}xJ_n-J_{n+1}$.</p>
<p>$n=-\frac12$: $J_{-3/2}=-\frac1xJ_{-1/2}-J_{1/2}=-\sqrt{\frac2{\pi x}}\left(\frac{\cos x}x+\sin x\right)$.</p>
<p>$n=-\frac32$: $J_{-5/2}=-\frac3xJ_{-3/2}-J_{-1/2}$:</p>
$$\boxed{J_{-5/2}(x)=\sqrt{\frac2{\pi x}}\left[\left(\frac3{x^2}-1\right)\cos x+\frac3x\sin x\right]}$$`},
{id:"2025-4c",topic:"S1",year:2025,q:"4(c)",marks:14,text:"Derive Jacobi-Anger expansion for the Bessel function and hence prove that J_0(x) = (2/pi) integral 0 to 1 of cos(xt)/sqrt(1-t^2) dt.",sol:String.raw`
<p><b>Start:</b> $e^{\frac x2\left(t-\frac1t\right)}=\displaystyle\sum_{n=-\infty}^\infty J_n(x)t^n$. Put $t=ie^{i\theta}$: $\;t-\frac1t=ie^{i\theta}+ie^{-i\theta}=2i\cos\theta$.</p>
$$\boxed{e^{ix\cos\theta}=\sum_{n=-\infty}^\infty i^nJ_n(x)e^{in\theta}}\quad\text{(Jacobi-Anger expansion)}$$
<p>Pair $n$ with $-n$. Since $J_{-n}=(-1)^nJ_n$ and $i^{-n}(-1)^n=i^n$:</p>
$$e^{ix\cos\theta}=J_0+2\sum_{n=1}^\infty i^nJ_n\cos n\theta$$
<p>Real parts (even $n=2r$, $i^{2r}=(-1)^r$):</p>
$$\cos(x\cos\theta)=J_0(x)+2\sum_{r=1}^\infty(-1)^rJ_{2r}(x)\cos2r\theta$$
<p><b>Integrate from $0$ to $\frac\pi2$.</b> $\displaystyle\int_0^{\pi/2}\cos2r\theta\,d\theta=\frac{\sin r\pi}{2r}=0$ for $r\ge1$, so</p>
$$\int_0^{\pi/2}\cos(x\cos\theta)\,d\theta=\frac\pi2J_0(x)\;\Rightarrow\;J_0(x)=\frac2\pi\int_0^{\pi/2}\cos(x\cos\theta)\,d\theta$$
<p><b>Change the variable.</b> $t=\cos\theta$, $dt=-\sin\theta\,d\theta$, $d\theta=-\dfrac{dt}{\sqrt{1-t^2}}$. Limits: $\theta=0\to t=1$, $\theta=\frac\pi2\to t=0$. The minus sign turns the limits around:</p>
$$J_0(x)=\frac2\pi\int_0^1\frac{\cos(xt)}{\sqrt{1-t^2}}\,dt.\quad\blacksquare$$
<p>(2021 5(b) stops one step earlier, at the $\theta$ integral.)</p>`},
{id:"2025-5a",topic:"T1",year:2025,q:"5(a)",marks:6,text:"Discuss about histogram and frequency polygons.",sol:String.raw`
<p><b>Histogram.</b> A graph of a frequency distribution made of rectangles that touch each other.</p>
<p>(1) The base of each bar is the class interval, drawn on the class <b>boundaries</b>.</p>
<p>(2) The height is the class frequency when all classes have equal width. With unequal widths, height $=\frac{\text{frequency}}{\text{class width}}$, so the area shows the frequency.</p>
<p>(3) The tallest bar shows the modal class.</p>
<p><b>Frequency polygon.</b> A line graph of class frequency against class <b>mark</b>.</p>
<p>(1) Join the midpoints of the tops of the histogram bars with straight lines.</p>
<p>(2) Add one class with zero frequency at each end so the line comes down to the $x$ axis and closes.</p>
<p>(3) With equal widths, its area equals the area of the histogram.</p>
<p>(4) Two or more polygons can sit on one graph, so it is better for comparing distributions.</p>
<p>Draw one figure with both: bars first, then the polygon through the midpoints of the tops.</p>`},
{id:"2025-5b",topic:"T1",year:2025,q:"5(b)",marks:10,text:"The frequency distribution of times between arriving teleport messages at central processing unit of a time-sharing network: 0 to 35 ms, f 152, 84, 56, 31, 14, 6, 2. Plot a histogram. Construct a table showing the relative frequencies and hence find cumulative relative frequencies for each class interval.",sol:String.raw`
<p><b>(i) Histogram.</b> Classes are "under" type, so the limits are the boundaries already: 0, 5, ..., 35. Bar height = number of messages.</p>
<div class="hist" data-b="0,5,10,15,20,25,30,35" data-f="152,84,56,31,14,6,2" data-x="Time between messages (ms)"></div>
<p><b>(ii)</b> Relative frequency $=\frac{f}{N}$, $N=345$. Cumulative relative frequency = running total of the relative frequencies, or $\frac{\text{c.f.}}{N}$.</p>
<table class="t"><tr><th>Time (ms)</th><th>f</th><th>Relative freq.</th><th>c.f.</th><th>Cum. rel. freq.</th></tr><tr><td>0-5</td><td>152</td><td>152/345 = 0.4406</td><td>152</td><td>0.4406</td></tr><tr><td>5-10</td><td>84</td><td>84/345 = 0.2435</td><td>236</td><td>0.6841</td></tr><tr><td>10-15</td><td>56</td><td>56/345 = 0.1623</td><td>292</td><td>0.8464</td></tr><tr><td>15-20</td><td>31</td><td>31/345 = 0.0899</td><td>323</td><td>0.9362</td></tr><tr><td>20-25</td><td>14</td><td>14/345 = 0.0406</td><td>337</td><td>0.9768</td></tr><tr><td>25-30</td><td>6</td><td>6/345 = 0.0174</td><td>343</td><td>0.9942</td></tr><tr><td>30-35</td><td>2</td><td>2/345 = 0.0058</td><td>345</td><td>1.0000</td></tr><tr><th>Σ</th><td>345</td><td>1.0000</td><td></td><td></td></tr></table>
<p>So 84.64% of the messages come within 15 ms of the one before.</p>`},
{id:"2025-5c",topic:"T2",year:2025,q:"5(c)",marks:5,text:"List the different measures of central tendency and define the weighted mean.",sol:String.raw`
<p><b>Measures of central tendency:</b> (1) arithmetic mean, (2) geometric mean, (3) harmonic mean, (4) median, (5) mode. The root mean square (quadratic mean) and the weighted mean are used too.</p>
<p><b>Weighted mean.</b> When the values $x_1,x_2,\dots,x_n$ do not have equal importance, give each one a weight $w_1,w_2,\dots,w_n$. The weighted arithmetic mean is</p>
$$\bar x_w=\frac{w_1x_1+w_2x_2+\cdots+w_nx_n}{w_1+w_2+\cdots+w_n}=\frac{\sum wx}{\sum w}$$
<p>Example: a 3 credit course with grade 4.0 and a 1 credit course with grade 3.0: $\bar x_w=\frac{3(4.0)+1(3.0)}{3+1}=3.75$.</p>`},
{id:"2025-5d",topic:"T2",year:2025,q:"5(d)",marks:14,text:"A frequency distribution of the weekly wages of 65 employees: $250.00-$259.99 to $310.00-$319.99, f 8, 10, 16, 14, 10, 5, 2. Compute the weekly mean wage using the coding method.",sol:String.raw`
<p>Class mark $x=\frac{250.00+259.99}2=254.995$, and so on. Class width $h=10$. Assumed mean $A=284.995$. Code $u=\dfrac{x-A}{h}$.</p>
<table class="t"><tr><th>Wages (dollars)</th><th>x</th><th>f</th><th>u</th><th>fu</th></tr>
<tr><td>250.00-259.99</td><td>254.995</td><td>8</td><td>−3</td><td>−24</td></tr>
<tr><td>260.00-269.99</td><td>264.995</td><td>10</td><td>−2</td><td>−20</td></tr>
<tr><td>270.00-279.99</td><td>274.995</td><td>16</td><td>−1</td><td>−16</td></tr>
<tr><td>280.00-289.99</td><td>284.995</td><td>14</td><td>0</td><td>0</td></tr>
<tr><td>290.00-299.99</td><td>294.995</td><td>10</td><td>1</td><td>10</td></tr>
<tr><td>300.00-309.99</td><td>304.995</td><td>5</td><td>2</td><td>10</td></tr>
<tr><td>310.00-319.99</td><td>314.995</td><td>2</td><td>3</td><td>6</td></tr>
<tr><th>Σ</th><td></td><td>65</td><td></td><td>−34</td></tr></table>
$$\bar x=A+\frac{\sum fu}{N}\times h=284.995+\frac{-34}{65}\times10=284.995-5.231=\boxed{279.76\text{ dollars}}$$
<p>(If you round the class marks to 255, 265, ..., you get 279.77. Same answer.)</p>`},
{id:"2025-6a",topic:"T2",year:2025,q:"6(a)",marks:2,text:"Define root mean square (RMS).",sol:String.raw`
<p><b>Root mean square (quadratic mean):</b> the square root of the mean of the squares of the values.</p>
$$\text{RMS}=\sqrt{\frac{x_1^2+x_2^2+\cdots+x_n^2}{n}}=\sqrt{\frac{\sum x^2}{n}}$$
<p>Example: 1, 3, 5: $\sqrt{\frac{1+9+25}3}=3.42$. It is used for AC voltage and current.</p>`},
{id:"2025-6b",topic:"T3",year:2025,q:"6(b)",marks:10,text:"A receive measures noise voltages (mv) in 10 observations are 2.1, 2.3, 1.9, 2.4, 2.2, 2.0, 2.1, 2.5, 2.3, 2.2. Determine the quadratic mean, variance and standard deviation.",sol:String.raw`
<table class="t"><tr><th>x</th><td>2.1</td><td>2.3</td><td>1.9</td><td>2.4</td><td>2.2</td><td>2.0</td><td>2.1</td><td>2.5</td><td>2.3</td><td>2.2</td><th>Σ = 22.0</th></tr>
<tr><th>x²</th><td>4.41</td><td>5.29</td><td>3.61</td><td>5.76</td><td>4.84</td><td>4.00</td><td>4.41</td><td>6.25</td><td>5.29</td><td>4.84</td><th>Σ = 48.70</th></tr></table>
<p>$n=10$, $\;\bar x=\frac{22.0}{10}=2.2$ mV.</p>
<p><b>Quadratic mean (RMS)</b> $=\sqrt{\dfrac{\sum x^2}n}=\sqrt{\dfrac{48.70}{10}}=\sqrt{4.87}=\boxed{2.207\text{ mV}}$</p>
<p><b>Variance</b> $\sigma^2=\dfrac{\sum x^2}n-\bar x^2=4.87-4.84=\boxed{0.03\text{ mV}^2}$</p>
<p><b>Standard deviation</b> $\sigma=\sqrt{0.03}=\boxed{0.173\text{ mV}}$</p>
<p>Check: $\text{RMS}^2=\bar x^2+\sigma^2$, and $4.84+0.03=4.87$.</p>
<p>(If your teacher wants the sample variance, divide by $n-1=9$: $s^2=\frac{0.30}9=0.0333$, $s=0.183$ mV.)</p>`},
{id:"2025-6c",topic:"T5",year:2025,q:"6(c)",marks:3,text:"State the postulates of the probability.",sol:String.raw`
<p>Let $S$ be the sample space and $A$ any event in $S$.</p>
<p>(1) $P(A)\ge0$ for every event $A$.</p>
<p>(2) $P(S)=1$.</p>
<p>(3) If $A_1,A_2,\dots$ are mutually exclusive events, then $P(A_1\cup A_2\cup\cdots)=P(A_1)+P(A_2)+\cdots$</p>`},
{id:"2025-6d",topic:"T5",year:2025,q:"6(d)",marks:10,text:"A talk radio station has four telephone lines. The probability that 0, 1, 2, 3, or 4 people will get through is 0.18, 0.34, 0.23, 0.21, 0.04. Determine the variance and standard deviation for the distribution. Should the station have considered getting more phone lines installed?",sol:String.raw`
<table class="t"><tr><th>X</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><th>Σ</th></tr>
<tr><th>P(X)</th><td>0.18</td><td>0.34</td><td>0.23</td><td>0.21</td><td>0.04</td><th>1.00</th></tr>
<tr><th>X P(X)</th><td>0</td><td>0.34</td><td>0.46</td><td>0.63</td><td>0.16</td><th>1.59</th></tr>
<tr><th>X² P(X)</th><td>0</td><td>0.34</td><td>0.92</td><td>1.89</td><td>0.64</td><th>3.79</th></tr></table>
<p><b>Mean</b> $\mu=\sum X\,P(X)=1.59$.</p>
<p><b>Variance</b> $\sigma^2=\sum X^2P(X)-\mu^2=3.79-1.59^2=3.79-2.5281=\boxed{1.262}$</p>
<p><b>Standard deviation</b> $\sigma=\sqrt{1.2619}=\boxed{1.123}$</p>
<p><b>More phone lines? No.</b> On average only about 1.6 people get through at a time. $\mu+2\sigma=1.59+2(1.123)=3.84$, which is less than 4. All 4 lines are busy only $4\%$ of the time. So four lines are enough.</p>`},
{id:"2025-6e",topic:"T5",year:2025,q:"6(e)",marks:10,text:"Let the continuous random variable X denotes the current measured in a thin copper wire in milliamperes. The range of X is [0, 30mA], and the probability density function of X is f(x)=0.07 for 0<=x<=30. Evaluate: the probability that a current measurement is less then 10 milliamperes, expected value of X, variance of X.",sol:String.raw`
<p class="warn">The question has a mistake. A density must have total area 1, but $\int_0^{30}0.07\,dx=2.1$. So $f(x)=0.07$ on $[0,30]$ is <b>not</b> a density. For the range $[0,30]$ the constant must be $\frac1{30}=0.0333$. Write this line first, then solve with $f(x)=\frac1{30}$.</p>
<p><b>(i)</b> $P(X\lt 10)=\displaystyle\int_0^{10}\frac1{30}\,dx=\frac{10}{30}=\boxed{\frac13\approx0.333}$</p>
<p><b>(ii)</b> $E(X)=\displaystyle\int_0^{30}\frac x{30}\,dx=\frac1{30}\cdot\frac{30^2}2=\boxed{15\text{ mA}}$</p>
<p><b>(iii)</b> $E(X^2)=\displaystyle\int_0^{30}\frac{x^2}{30}\,dx=\frac1{30}\cdot\frac{30^3}3=300$. $\;V(X)=300-15^2=\boxed{75\text{ mA}^2}$</p>
<p><b>With the printed 0.07, the same steps give:</b></p>
<p>$P(X\lt 10)=0.07\times10=0.7$. $\;E(X)=0.07\cdot\frac{30^2}2=31.5$. $\;E(X^2)=0.07\cdot\frac{30^3}3=630$, so $V(X)=630-31.5^2=-362.25$.</p>
<p>A mean of 31.5 is outside $[0,30]$ and a variance cannot be negative. This proves that the printed data are wrong. Show these numbers too if you want to be safe, with the reason.</p>
<p>Same type with correct data: 2023 6(c), $f(x)=0.05$ on $[0,20]$.</p>`},
{id:"2025-7a",topic:"T5",year:2025,q:"7(a)",marks:10,text:"Define (i) conditional probability, (ii) sample space. If A and B are not mutually exclusive events, P(A)=1/4, P(B)=1/4, P(A U B)=1/2. Find the value of the probabilities (i) P(A n B); (ii) P(A' U B).",sol:String.raw`
<p><b>(i) Conditional probability:</b> the probability of $A$ when $B$ has already happened: $P(A|B)=\dfrac{P(A\cap B)}{P(B)}$, $P(B)>0$.</p>
<p><b>(ii) Sample space:</b> the set $S$ of all possible outcomes of a random experiment. Example: one coin, $S=\{H,T\}$.</p>
<p class="warn">The numbers do not fit the words "not mutually exclusive". They give $P(A\cap B)=0$, which is what mutually exclusive events have. The method is still the general addition rule. Solve with the printed numbers and add this remark.</p>
<p><b>(i)</b> $P(A\cap B)=P(A)+P(B)-P(A\cup B)=\frac14+\frac14-\frac12=\boxed{0}$</p>
<p><b>(ii)</b> $\bar A\cup B$ is the complement of $A\cap\bar B$. $\;P(A\cap\bar B)=P(A)-P(A\cap B)=\frac14-0=\frac14$.</p>
$$P(\bar A\cup B)=1-\frac14=\boxed{\frac34}$$
<p>Same type with numbers that fit: 2021 8(a), $P(B)=\frac25$, which gives $\frac3{20}$ and $\frac9{10}$.</p>`},
{id:"2025-7b",topic:"T6",year:2025,q:"7(b)",marks:6,text:"A digital communication system transmits 100 bits over a noisy channel. If the probability of correctly received is 0.98 bits. What is the probability that exactly 95 bits transmits?",sol:String.raw`
<p>Each bit is received correctly or not, and the bits are independent. So use the <b>binomial distribution</b>.</p>
<p>$n=100$, $\;p=0.98$ (correct), $\;q=1-p=0.02$, $\;r=95$.</p>
$$P(X=95)=\binom{100}{95}(0.98)^{95}(0.02)^5$$
<p>$\binom{100}{95}=\binom{100}5=75287520$, $\;(0.98)^{95}=0.14672$, $\;(0.02)^5=3.2\times10^{-9}$.</p>
$$P(X=95)=75287520\times0.14672\times3.2\times10^{-9}=\boxed{0.0353}$$
<p>So the chance is about 3.5%.</p>
<p>Quick check with Poisson on the 5 wrong bits: $\lambda=nq=2$, $\;\frac{e^{-2}2^5}{5!}=0.0361$. Close.</p>`},
{id:"2025-7c",topic:"T6",year:2025,q:"7(c)",marks:9,text:"In a network router, on average 4 packets are dropped due to congestion per second. What is the probability that exactly 2 packets will be dropped in the next second?",sol:String.raw`
<p>We know the average number of events in a fixed time and count the events. So use the <b>Poisson distribution</b>.</p>
$$P(X=r)=\frac{e^{-\lambda}\lambda^r}{r!},\qquad\lambda=4\text{ per second},\quad r=2$$
$$P(X=2)=\frac{e^{-4}\,4^2}{2!}=\frac{0.018316\times16}{2}=\boxed{0.1465}$$
<p>So the chance is about 14.7%.</p>`},
{id:"2025-7d",topic:"T6",year:2025,q:"7(d)",marks:10,text:"The mean weight of 600 male/female students at KUET is 151 lb and the standard deviation is 15 lb. Assuming that the weights ate normally distributed, find how many students weight: (i) between 120 lb and 155 lb and (ii) more than 185 lb.",sol:String.raw`
<p>$\mu=151$, $\sigma=15$, $N=600$. $z=\dfrac{x-\mu}\sigma$.</p>
<p><b>(i)</b> $x=120$: $z=\frac{-31}{15}=-2.07$. $\;x=155$: $z=\frac4{15}=0.27$. The limits are on opposite sides of 0, so add the areas:</p>
<p>Area $=A(2.07)+A(0.27)=0.4808+0.1064=0.5872$. Students $=600\times0.5872=352.3\approx\boxed{352}$.</p>
<p><b>(ii)</b> $x=185$: $z=\frac{34}{15}=2.27$. Area to the right $=0.5-0.4884=0.0116$. Students $=600\times0.0116=6.96\approx\boxed{7}$.</p>
<p><b>With the half unit correction</b> (weights noted to the nearest pound, as Yaad Bhai's notes do): use 119.5, 155.5 and 185.5. Then $z=-2.10,\;0.30,\;2.30$. Students: $600\times(0.4821+0.1179)=360$ and $600\times0.0107\approx6$.</p>
<p>Both ways are correct. Write which one you use. 2023 8(c) is the same question with 500 students.</p>`},
{id:"2025-8a",topic:"T5",year:2025,q:"8(a)",marks:10,text:"Let the random variable X represents the number of automobiles that are used for official business purposes on given workday. Company A: x 1, 2, 3, f(x) 0.3, 0.4, 0.3. Company B: x 0, 1, 2, 3, 4, f(x) 0.2, 0.1, 0.3, 0.3, 0.1. Show that the variance of the probability distribution for company B is greater than that of company A.",sol:String.raw`
<p>Use $\mu=\sum xf(x)$ and $\sigma^2=\sum x^2f(x)-\mu^2$.</p>
<p><b>Company A</b></p>
<table class="t"><tr><th>x</th><td>1</td><td>2</td><td>3</td><th>Σ</th></tr><tr><th>f(x)</th><td>0.3</td><td>0.4</td><td>0.3</td><th>1.0</th></tr><tr><th>x f(x)</th><td>0.3</td><td>0.8</td><td>0.9</td><th>2.0</th></tr><tr><th>x² f(x)</th><td>0.3</td><td>1.6</td><td>2.7</td><th>4.6</th></tr></table>
<p>$\mu_A=2.0$, $\;\sigma_A^2=4.6-2^2=\boxed{0.6}$</p>
<p><b>Company B</b></p>
<table class="t"><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><th>Σ</th></tr><tr><th>f(x)</th><td>0.2</td><td>0.1</td><td>0.3</td><td>0.3</td><td>0.1</td><th>1.0</th></tr><tr><th>x f(x)</th><td>0</td><td>0.1</td><td>0.6</td><td>0.9</td><td>0.4</td><th>2.0</th></tr><tr><th>x² f(x)</th><td>0</td><td>0.1</td><td>1.2</td><td>2.7</td><td>1.6</td><th>5.6</th></tr></table>
<p>$\mu_B=2.0$, $\;\sigma_B^2=5.6-2^2=\boxed{1.6}$</p>
<p>$1.6>0.6$, so $\sigma_B^2>\sigma_A^2$. $\blacksquare$ Both companies use 2 cars on average, but the number changes more from day to day in company B.</p>`},
{id:"2025-8b",topic:"S2",year:2025,q:"8(b)",marks:12,text:"Express f(x)=4x^3+6x^2+7x+2 on terms of Legendre polynomials.",sol:String.raw`
<p>Let $4x^3+6x^2+7x+2=aP_3+bP_2+cP_1+dP_0$, with $P_0=1$, $P_1=x$, $P_2=\frac12(3x^2-1)$, $P_3=\frac12(5x^3-3x)$.</p>
<p>Right side $=\frac{5a}2x^3+\frac{3b}2x^2+\left(c-\frac{3a}2\right)x+\left(d-\frac b2\right)$. Match the powers:</p>
<p>$x^3$: $\frac{5a}2=4\Rightarrow a=\frac85$. $\quad x^2$: $\frac{3b}2=6\Rightarrow b=4$.</p>
<p>$x$: $c-\frac{12}5=7\Rightarrow c=\frac{47}5$. $\quad$ constant: $d-2=2\Rightarrow d=4$.</p>
$$\boxed{4x^3+6x^2+7x+2=\tfrac85P_3(x)+4P_2(x)+\tfrac{47}5P_1(x)+4P_0(x)}$$
<p>Check at $x=1$, where every $P_n(1)=1$: $\frac85+4+\frac{47}5+4=19$ and $4+6+7+2=19$.</p>`},
{id:"2025-8c",topic:"S2",year:2025,q:"8(c)",marks:13,text:"Prove that (n+1)P_(n+1)(x) = (2n+1)x P_n(x) - n P_(n-1)(x).",sol:String.raw`
<p>Generating function: $(1-2xh+h^2)^{-1/2}=\displaystyle\sum_{n=0}^\infty P_n(x)h^n$. Differentiate with respect to $h$:</p>
$$(x-h)(1-2xh+h^2)^{-3/2}=\sum nP_nh^{n-1}$$
<p>Multiply both sides by $(1-2xh+h^2)$:</p>
$$(x-h)\sum P_nh^n=(1-2xh+h^2)\sum nP_nh^{n-1}$$
<p>Compare the coefficient of $h^n$. Left: $xP_n-P_{n-1}$. Right: $(n+1)P_{n+1}-2xnP_n+(n-1)P_{n-1}$.</p>
$$(n+1)P_{n+1}=xP_n+2nxP_n-P_{n-1}-(n-1)P_{n-1}$$
$$\boxed{(n+1)P_{n+1}(x)=(2n+1)xP_n(x)-nP_{n-1}(x)}\quad\blacksquare$$`},
// ---------------- C1 complex basics ----------------
{id:"2024-1a",topic:"C1",year:2024,q:"1(a)",marks:10,sol:String.raw`
<p><b>Idea:</b> put $w=\tan^{-1}z$, write $\tan w$ with exponentials, then take log.</p>
<p>Let $w=\tan^{-1}z \Rightarrow z=\tan w=\dfrac{\sin w}{\cos w}=\dfrac{e^{iw}-e^{-iw}}{i\,(e^{iw}+e^{-iw})}$.</p>
<p>So $iz=\dfrac{e^{2iw}-1}{e^{2iw}+1}$. Componendo-dividendo:</p>
$$\frac{1+iz}{1-iz}=e^{2iw}\;\Rightarrow\;2iw=\ln\frac{1+iz}{1-iz}\;\Rightarrow\;w=\frac{1}{2i}\ln\frac{1+iz}{1-iz}=-\frac{i}{2}\ln\frac{1+iz}{1-iz}.$$
<p>First form: multiply top and bottom of $\frac{i+z}{i-z}$ by $-i$: $\;(i+z)(-i)=1-iz,\;(i-z)(-i)=1+iz$.</p>
$$\frac{i}{2}\ln\frac{i+z}{i-z}=\frac{i}{2}\ln\frac{1-iz}{1+iz}=-\frac{i}{2}\ln\frac{1+iz}{1-iz}=\tan^{-1}z.\quad\blacksquare$$`},
{id:"2023-1a",topic:"C1",year:2023,q:"1(a)",marks:7,sol:String.raw`
<p>Put $z=x+iy$. Then $x+iy+\sqrt{x^2+y^2}=2+8i$.</p>
<p>Imaginary parts: $y=8$. Real parts: $x+\sqrt{x^2+64}=2\Rightarrow\sqrt{x^2+64}=2-x$.</p>
<p>Square: $x^2+64=4-4x+x^2\Rightarrow 4x=-60\Rightarrow x=-15$.</p>
<p>$|z|=\sqrt{225+64}=\sqrt{289}=17$. So $|z|-8=\boxed{9}$.</p>`},
{id:"2023-1b",topic:"C1",year:2023,q:"1(b)",marks:8,sol:String.raw`
<p>Write $8i$ in polar form: $8i=8\left[\cos\left(\tfrac{\pi}{2}+2k\pi\right)+i\sin\left(\tfrac{\pi}{2}+2k\pi\right)\right]$.</p>
<p>De Moivre: $z=8^{1/3}\left[\cos\dfrac{\pi/2+2k\pi}{3}+i\sin\dfrac{\pi/2+2k\pi}{3}\right],\;k=0,1,2$.</p>
<p>$k=0$: angle $\pi/6$ (1st quadrant). $k=1$: angle $5\pi/6$ (2nd quadrant). $k=2$: angle $3\pi/2$ ($z=-2i$).</p>
$$z=2\left(\cos\tfrac{5\pi}{6}+i\sin\tfrac{5\pi}{6}\right)=2\left(-\tfrac{\sqrt3}{2}+\tfrac{i}{2}\right)=\boxed{-\sqrt3+i}$$
<p>Check: $(-\sqrt3+i)^3=8i$.</p>`},
// ---------------- C2 limit / continuity / differentiability ----------------
{id:"2024-1b",topic:"C2",year:2024,q:"1(b)",marks:10,sol:String.raw`
<p><b>Rule:</b> continuous at $z_0$ means $f(z_0)=\lim_{z\to z_0}f(z)$.</p>
<p>At $z=1-i$: $z^2=(1-i)^2=-2i$. Top: $-2i-2(1-i)+2=0$. Bottom: $-2i+2i=0$. So $0/0$: factor.</p>
<p>$z^2-2z+2=(z-(1+i))(z-(1-i))$ and $z^2+2i=(z-(1-i))(z+(1-i))$ (because $(1-i)^2=-2i$).</p>
$$f(z)=\frac{z-1-i}{z+1-i}\;\Rightarrow\;f(1-i)=\lim_{z\to1-i}\frac{z-1-i}{z+1-i}=\frac{-2i}{2-2i}=\frac{-i}{1-i}=\frac{-i(1+i)}{2}=\boxed{\frac{1-i}{2}}$$`},
{id:"2023-1d",topic:"C2",year:2023,q:"1(d)",marks:10,sol:String.raw`
<p class="warn">The printed denominator "$x^4+x^2$" is a print error. The standard question is $f(z)=\dfrac{x^2y(y-ix)}{x^4+y^2}$. Solved with $x^4+y^2$.</p>
<p><b>Step 1, C-R at 0.</b> $u=\dfrac{x^2y^2}{x^4+y^2},\;v=\dfrac{-x^3y}{x^4+y^2}$, $u(0,0)=v(0,0)=0$.</p>
<p>$u_x=\lim_{h\to0}\frac{u(h,0)-0}{h}=0$, $u_y=\lim\frac{u(0,k)}{k}=0$, $v_x=0$, $v_y=0$. So $u_x=v_y$, $u_y=-v_x$: C-R equations hold at 0.</p>
<p><b>Step 2, the derivative.</b> $f'(0)=\lim_{z\to0}\frac{f(z)-0}{z}$. Note $y-ix=-i(x+iy)=-iz$, so</p>
$$\frac{f(z)}{z}=\frac{-i\,x^2y}{x^4+y^2}.$$
<p>Along $y=mx$: $\frac{-imx^3}{x^4+m^2x^2}\to0$. Along $y=mx^2$: $\frac{-imx^4}{x^4(1+m^2)}=\frac{-im}{1+m^2}$, which changes with $m$.</p>
<p>The limit depends on the path, so it does not exist. <b>$f$ is not differentiable at $z=0$, although C-R equations hold there.</b></p>`},
// ---------------- C3 analytic / CR / harmonic / Milne-Thomson ----------------
{id:"2024-1c",topic:"C3",year:2024,q:"1(c)",marks:15,sol:String.raw`
<p><b>Method: Milne-Thomson.</b> $f'(z)=\phi_x-i\phi_y$, then put $x=z,\,y=0$.</p>
<p>$\phi=\dfrac{x+y}{x^2+y^2}$.</p>
<p>$\phi_x=\dfrac{(x^2+y^2)-2x(x+y)}{(x^2+y^2)^2}=\dfrac{y^2-x^2-2xy}{(x^2+y^2)^2}$, $\;\phi_y=\dfrac{x^2-y^2-2xy}{(x^2+y^2)^2}$.</p>
<p>Put $x=z,y=0$: $\phi_x(z,0)=-\dfrac1{z^2}$, $\phi_y(z,0)=\dfrac1{z^2}$.</p>
$$f'(z)=-\frac1{z^2}-\frac{i}{z^2}=-\frac{1+i}{z^2}\;\Rightarrow\;f(z)=\frac{1+i}{z}+C.$$
<p>Split: $\dfrac{1+i}{z}=\dfrac{(1+i)(x-iy)}{x^2+y^2}=\dfrac{(x+y)+i(x-y)}{x^2+y^2}$. Real part is $\phi$. Good.</p>
<p><b>Stream function</b> $\psi=\dfrac{x-y}{x^2+y^2}+c$. <b>Complex potential</b> $w=\dfrac{1+i}{z}+C$.</p>`},
{id:"2024-2a",topic:"C3",year:2024,q:"2(a)",marks:10,sol:String.raw`
<p><b>Definition.</b> A real function $u(x,y)$ is harmonic if it has continuous 2nd partial derivatives and satisfies Laplace's equation $u_{xx}+u_{yy}=0$.</p>
<p><b>Proof.</b> $f=u+iv$ analytic, so C-R: $u_x=v_y\;(1)$, $u_y=-v_x\;(2)$.</p>
<p>Differentiate (1) w.r.t. $x$ and (2) w.r.t. $y$: $u_{xx}=v_{yx}$, $u_{yy}=-v_{xy}$. Add, use $v_{xy}=v_{yx}$:</p>
$$u_{xx}+u_{yy}=0.$$
<p>Differentiate (1) w.r.t. $y$ and (2) w.r.t. $x$: $u_{xy}=v_{yy}$, $u_{yx}=-v_{xx}$. Subtract:</p>
$$v_{xx}+v_{yy}=0.$$
<p>So both $u$ and $v$ are harmonic. $\blacksquare$</p>`},
{id:"2024-4a",topic:"C3",year:2024,q:"4(a)",marks:7,sol:String.raw`
<p>$e^z=e^{x}(\cos y+i\sin y)$, so $u=e^x\cos y$, $v=e^x\sin y$.</p>
<p>Slope of $u=c_1$: $m_1=-\dfrac{u_x}{u_y}=-\dfrac{e^x\cos y}{-e^x\sin y}=\cot y$.</p>
<p>Slope of $v=c_2$: $m_2=-\dfrac{v_x}{v_y}=-\dfrac{e^x\sin y}{e^x\cos y}=-\tan y$.</p>
<p>$m_1m_2=\cot y\cdot(-\tan y)=-1$. So the two families cut at right angles: an orthogonal system. $\blacksquare$</p>`},
{id:"2023-1c",topic:"C3",year:2023,q:"1(c)",marks:10,sol:String.raw`
<p>$u=x^2+axy+by^2$, $v=cx^2+dxy+y^2$.</p>
<p>$u_x=2x+ay,\;u_y=ax+2by,\;v_x=2cx+dy,\;v_y=dx+2y$.</p>
<p>C-R 1: $u_x=v_y\Rightarrow 2x+ay=dx+2y\Rightarrow d=2,\;a=2$.</p>
<p>C-R 2: $u_y=-v_x\Rightarrow ax+2by=-2cx-dy\Rightarrow a=-2c,\;2b=-d$.</p>
<p>So $\boxed{a=2,\;b=-1,\;c=-1,\;d=2}$.</p>`},
{id:"2023-2a",topic:"C3",year:2023,q:"2(a)",marks:14,sol:String.raw`
<p><b>Milne-Thomson.</b> $\phi=3x^2y-y^3-4y+3$.</p>
<p>$\phi_x=6xy$, $\phi_y=3x^2-3y^2-4$. Put $x=z,y=0$: $\phi_x=0$, $\phi_y=3z^2-4$.</p>
$$W'(z)=\phi_x-i\phi_y=-i(3z^2-4)\;\Rightarrow\;W=-i(z^3-4z)+C.$$
<p>Expand: $-iz^3=(3x^2y-y^3)-i(x^3-3xy^2)$, $4iz=-4y+4ix$. Real part $=3x^2y-y^3-4y$, so $C=3$ to match $\phi$.</p>
<p><b>Stream function</b> $\psi=3xy^2-x^3+4x+c$.</p>
<p><b>Complex potential</b> $W=-iz^3+4iz+3$ (plus a constant $ic$).</p>`},
// ---------------- C4 line integral ----------------
{id:"2024-2b",topic:"C4",year:2024,q:"2(b)",marks:10,sol:String.raw`
<p><b>Parametrise.</b> Lower half of $|z|=2$ from $-2$ to $2$: $z=2e^{i\theta}$, $\theta:\pi\to2\pi$ (passes $-2i$). $|z|=2$, $dz=2ie^{i\theta}d\theta$.</p>
$$\int_C(z+|z|)dz=\int_\pi^{2\pi}(2e^{i\theta}+2)\,2ie^{i\theta}d\theta=\int_\pi^{2\pi}\left(4ie^{2i\theta}+4ie^{i\theta}\right)d\theta$$
$$=\Big[2e^{2i\theta}+4e^{i\theta}\Big]_\pi^{2\pi}=(2+4)-(2-4)=\boxed{8}.$$`},
// ---------------- C5 Cauchy ----------------
{id:"2024-3a",topic:"C5",year:2024,q:"3(a)",marks:3,sol:String.raw`
<p><b>Cauchy integral formula.</b> If $f(z)$ is analytic inside and on a simple closed curve $C$, and $a$ is any point inside $C$, then</p>
$$f(a)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz,\qquad f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}dz.$$`},
{id:"2024-3b",topic:"C5",year:2024,q:"3(b)",marks:10,sol:String.raw`
<p>$\dfrac{3z^2+z}{z^2-1}=\dfrac{3z^2+z}{(z-1)(z+1)}$. Singular points $z=1,\,z=-1$.</p>
<p>$C:|z-1|=1$ (centre 1, radius 1). $z=1$ is inside. $z=-1$: $|-1-1|=2>1$, outside.</p>
<p>Take $f(z)=\dfrac{3z^2+z}{z+1}$, analytic inside $C$. By Cauchy integral formula:</p>
$$\oint_C\frac{f(z)}{z-1}dz=2\pi i\,f(1)=2\pi i\cdot\frac{3+1}{2}=\boxed{4\pi i}.$$`},
{id:"2024-2c",topic:"C5",year:2024,q:"2(c)",marks:15,sol:String.raw`
<p>$C:|z-1|=3$. Singular points $z=-1$ (order 2) and $z=2$. $|-1-1|=2<3$ and $|2-1|=1<3$: both inside.</p>
<p><b>Theorems used:</b> Cauchy's theorem for a multiply connected region (split $C$ into small circles $C_1$ around $-1$ and $C_2$ around $2$) and the Cauchy integral formula with its derivative form.</p>
<p><b>On $C_1$:</b> $f_1(z)=\dfrac{ze^z}{z-2}$. $\displaystyle\oint_{C_1}\frac{f_1(z)}{(z+1)^2}dz=2\pi i\,f_1'(-1)$.</p>
<p>$f_1'(z)=\dfrac{(e^z+ze^z)(z-2)-ze^z}{(z-2)^2}$, so $f_1'(-1)=\dfrac{0\cdot(-3)+e^{-1}}{9}=\dfrac{1}{9e}$.</p>
<p><b>On $C_2$:</b> $f_2(z)=\dfrac{ze^z}{(z+1)^2}$. $\displaystyle\oint_{C_2}\frac{f_2(z)}{z-2}dz=2\pi i\,f_2(2)=2\pi i\cdot\frac{2e^2}{9}$.</p>
$$\oint_C=2\pi i\left(\frac{1}{9e}+\frac{2e^2}{9}\right)=\boxed{\frac{2\pi i}{9}\left(2e^2+e^{-1}\right)}$$
<p>(Same answer by residue theorem: residues $\frac{1}{9e}$ at $-1$ and $\frac{2e^2}{9}$ at $2$.)</p>`},
{id:"2023-3a",topic:"C5",year:2023,q:"3(a)",marks:15,sol:String.raw`
<p><b>(i) $a$ outside $C$.</b> $\dfrac1{z-a}$ is analytic inside and on $C$. By <b>Cauchy's theorem</b>: $\displaystyle\oint_C\frac{dz}{z-a}=0$.</p>
<p><b>(ii) $a$ inside $C$.</b> Take $f(z)=1$ (analytic everywhere). By <b>Cauchy integral formula</b>: $\displaystyle\oint_C\frac{1}{z-a}dz=2\pi i\,f(a)=2\pi i$.</p>
<p>Check with a circle $|z-a|=r$: $z=a+re^{i\theta}$, $dz=ire^{i\theta}d\theta$, $\int_0^{2\pi}\frac{ire^{i\theta}}{re^{i\theta}}d\theta=2\pi i$.</p>`},
// ---------------- C6 Taylor / Laurent / singularities ----------------
{id:"2024-3c",topic:"C6",year:2024,q:"3(c)",marks:2,sol:String.raw`
<p><b>Taylor's theorem.</b> If $f(z)$ is analytic inside a circle $C$ with centre $a$, then for every $z$ inside $C$:</p>
$$f(z)=f(a)+f'(a)(z-a)+\frac{f''(a)}{2!}(z-a)^2+\cdots=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(z-a)^n.$$`},
{id:"2024-3d",topic:"C6",year:2024,q:"3(d)",marks:10,sol:String.raw`
<p>$f=\sin z$, $a=\pi/4$. Derivatives at $\pi/4$:</p>
<p>$f=\sin z\to\frac1{\sqrt2}$, $f'=\cos z\to\frac1{\sqrt2}$, $f''=-\sin z\to-\frac1{\sqrt2}$, $f'''=-\cos z\to-\frac1{\sqrt2}$, $f^{(4)}=\sin z\to\frac1{\sqrt2}$, ...</p>
$$\sin z=\frac{1}{\sqrt2}\left[1+\left(z-\tfrac\pi4\right)-\frac{(z-\frac\pi4)^2}{2!}-\frac{(z-\frac\pi4)^3}{3!}+\frac{(z-\frac\pi4)^4}{4!}+\cdots\right]$$
<p><b>Region:</b> $\sin z$ is analytic for all finite $z$ (no singular point), so the series converges for $|z-\frac\pi4|<\infty$, the whole plane.</p>`},
{id:"2024-3e",topic:"C6",year:2024,q:"3(e)",marks:10,sol:String.raw`
<p>Put $t=z+2$, so $z-3=t-5$. Use $\sin u=u-\frac{u^3}{3!}+\frac{u^5}{5!}-\cdots$ with $u=1/t$:</p>
$$(t-5)\left(\frac1t-\frac{1}{6t^3}+\frac{1}{120t^5}-\cdots\right)=1-\frac5t-\frac{1}{6t^2}+\frac{5}{6t^3}+\frac{1}{120t^4}-\frac{1}{24t^5}+\cdots$$
$$(z-3)\sin\frac1{z+2}=1-\frac{5}{z+2}-\frac{1}{6(z+2)^2}+\frac{5}{6(z+2)^3}+\frac{1}{120(z+2)^4}-\cdots,\quad |z+2|>0.$$
<p>The principal part (negative powers) has infinitely many terms, so $z=-2$ is an <b>essential singularity</b>.</p>`},
{id:"2023-2b",topic:"C6",year:2023,q:"2(b)",marks:12,sol:String.raw`
<p><b>Partial fractions:</b> $\dfrac{1}{(z+2)(z+3)^2}=\dfrac{1}{z+2}-\dfrac{1}{z+3}-\dfrac{1}{(z+3)^2}$.</p>
<p>Put $t=z-2$: $z+2=4+t$, $z+3=5+t$. Singular points are at distance 4 and 5 from $z=2$, so three regions.</p>
<p><b>Region 1: $|z-2|<4$ (Taylor).</b></p>
$$\frac{1}{4+t}=\sum_{n\ge0}\frac{(-1)^nt^n}{4^{n+1}},\quad\frac1{5+t}=\sum\frac{(-1)^nt^n}{5^{n+1}},\quad\frac1{(5+t)^2}=\sum\frac{(-1)^n(n+1)t^n}{5^{n+2}}$$
$$f(z)=\sum_{n=0}^\infty(-1)^n\left[\frac1{4^{n+1}}-\frac1{5^{n+1}}-\frac{n+1}{5^{n+2}}\right](z-2)^n$$
<p><b>Region 2: $4<|z-2|<5$ (Laurent).</b> Only the first term changes: $\dfrac1{4+t}=\displaystyle\sum_{n\ge0}\frac{(-1)^n4^n}{t^{n+1}}$.</p>
<p><b>Region 3: $|z-2|>5$.</b> $\dfrac1{4+t}=\sum\frac{(-1)^n4^n}{t^{n+1}}$, $\dfrac1{5+t}=\sum\frac{(-1)^n5^n}{t^{n+1}}$, $\dfrac1{(5+t)^2}=\sum\frac{(-1)^n(n+1)5^n}{t^{n+2}}$.</p>`},
{id:"2023-2c",topic:"C6",year:2023,q:"2(c)",marks:6,sol:String.raw`
<p><b>(i)</b> $\dfrac{e^z}{(z^2+2)^4}$: $z^2+2=0\Rightarrow z=\pm i\sqrt2$. Each is a <b>pole of order 4</b> ($e^z\ne0$ there).</p>
<p><b>(ii)</b> $\dfrac{e^{1/(z-4)}}{z^2+9}$: $z=\pm3i$ are <b>simple poles</b>. At $z=4$: $e^{1/(z-4)}=\sum\frac{1}{n!(z-4)^n}$ has infinitely many negative powers, so $z=4$ is an <b>essential singularity</b>.</p>`},
{id:"2023-2d",topic:"C6",year:2023,q:"2(d)",marks:3,sol:String.raw`
<p>A singular point $z_0$ is <b>non-isolated</b> if every neighbourhood of $z_0$ contains other singular points.</p>
<p>Example: $f(z)=\dfrac{1}{\sin(1/z)}$ has poles at $z=\frac{1}{n\pi}$, $n=\pm1,\pm2,\dots$. These crowd into $z=0$, so $z=0$ is a non-isolated singularity.</p>`},
// ---------------- C7 residues / contour ----------------
{id:"2023-4a",topic:"C7",year:2023,q:"4(a)",marks:15,sol:String.raw`
<p>Put $z=e^{i\theta}$: $\cos\theta=\dfrac{z^2+1}{2z}$, $d\theta=\dfrac{dz}{iz}$, $C:|z|=1$.</p>
<p>$5+4\cos\theta=\dfrac{2z^2+5z+2}{z}=\dfrac{(2z+1)(z+2)}{z}$.</p>
$$I=\oint_C\frac{z^2+1}{2z}\cdot\frac{z}{(2z+1)(z+2)}\cdot\frac{dz}{iz}=\oint_C\frac{z^2+1}{2iz(2z+1)(z+2)}dz$$
<p>Poles: $z=0$, $z=-\frac12$ (inside), $z=-2$ (outside).</p>
<p>Res at $0$: $\dfrac{1}{2i\cdot1\cdot2}=\dfrac1{4i}$.</p>
<p>Res at $-\frac12$: $\displaystyle\lim_{z\to-1/2}(z+\tfrac12)\frac{z^2+1}{4iz(z+\frac12)(z+2)}=\frac{5/4}{4i(-\frac12)(\frac32)}=-\frac{5}{12i}$.</p>
$$I=2\pi i\left(\frac1{4i}-\frac5{12i}\right)=2\pi i\cdot\frac{-2}{12i}=\boxed{-\frac{\pi}{3}}$$`},
{id:"2023-3b",topic:"C7",year:2023,q:"3(b)",marks:20,sol:String.raw`
<p>$\sin^22x=\dfrac{1-\cos4x}{2}$, so $I=\dfrac12\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^2}-\frac12\int_{-\infty}^\infty\frac{\cos4x}{1+x^2}dx=\frac\pi2-\frac12J$.</p>
<p><b>Find $J$.</b> $J=\text{Re}\displaystyle\oint_C\frac{e^{4iz}}{1+z^2}dz$, $C$ = real axis $[-R,R]$ + upper semicircle $\Gamma$.</p>
<p>Pole inside: $z=i$ only. Res $=\dfrac{e^{4i\cdot i}}{2i}=\dfrac{e^{-4}}{2i}$. So $\oint_C=2\pi i\cdot\dfrac{e^{-4}}{2i}=\pi e^{-4}$.</p>
<p>On $\Gamma$: $|e^{4iz}|\le1$, integrand $\le\frac{1}{R^2-1}$, so $\int_\Gamma\to0$ as $R\to\infty$ (Jordan's lemma).</p>
<p>So $J=\pi e^{-4}$ and</p>
$$I=\frac\pi2-\frac{\pi e^{-4}}{2}=\boxed{\frac\pi2\left(1-e^{-4}\right)}\approx1.542$$`},
// ---------------- S1 Bessel ----------------
{id:"2024-4b",topic:"S1",year:2024,q:"4(b)",marks:8,sol:String.raw`
<p>Show $y=J_n(\alpha x)$ satisfies $x^2y''+xy'+(\alpha^2x^2-n^2)y=0$.</p>
<p>Put $t=\alpha x$. $J_n(t)$ satisfies Bessel's equation: $t^2J_n''(t)+tJ_n'(t)+(t^2-n^2)J_n(t)=0$.</p>
<p>$y=J_n(t)$, $y'=\alpha J_n'(t)$, $y''=\alpha^2J_n''(t)$. So $x^2y''=t^2J_n''$, $xy'=tJ_n'$, $\alpha^2x^2=t^2$.</p>
$$x^2y''+xy'+(\alpha^2x^2-n^2)y=t^2J_n''+tJ_n'+(t^2-n^2)J_n=0.\;\blacksquare$$`},
{id:"2024-4c",topic:"S1",year:2024,q:"4(c)",marks:12,sol:String.raw`
<p>Use $J_n(x)=\displaystyle\sum_{r=0}^\infty\frac{(-1)^r}{r!\,\Gamma(n+r+1)}\left(\frac x2\right)^{n+2r}$.</p>
<p><b>(i)</b> $J_{-n}(x)=\sum_r\frac{(-1)^r}{r!\,\Gamma(r-n+1)}(\frac x2)^{2r-n}$. For $r=0,\dots,n-1$, $\Gamma(r-n+1)=\infty$, so those terms are 0. Put $r=n+s$:</p>
$$J_{-n}=\sum_{s=0}^\infty\frac{(-1)^{n+s}}{(n+s)!\,s!}\left(\frac x2\right)^{n+2s}=(-1)^n\sum_s\frac{(-1)^s}{s!\,\Gamma(n+s+1)}\left(\frac x2\right)^{n+2s}=(-1)^nJ_n(x).$$
<p><b>(ii)</b> $x^{-n}J_n=\displaystyle\sum_r\frac{(-1)^rx^{2r}}{2^{n+2r}r!\,\Gamma(n+r+1)}$. Differentiate (the $r=0$ term is constant):</p>
$$\frac{d}{dx}[x^{-n}J_n]=\sum_{r\ge1}\frac{(-1)^r\,x^{2r-1}}{2^{n+2r-1}(r-1)!\,\Gamma(n+r+1)}\overset{r=s+1}{=}-x^{-n}\sum_{s\ge0}\frac{(-1)^s}{s!\,\Gamma(n+s+2)}\left(\frac x2\right)^{n+1+2s}=-x^{-n}J_{n+1}.\;\blacksquare$$`},
{id:"2024-4d",topic:"S1",year:2024,q:"4(d)",marks:8,sol:String.raw`
<p><b>Generating function:</b> $e^{\frac x2(t-\frac1t)}=\sum_{n=-\infty}^{\infty}t^nJ_n(x)$.</p>
<p>Put $t=e^{i\theta}$: $t-\frac1t=2i\sin\theta$. Using $J_{-n}=(-1)^nJ_n$:</p>
$$e^{ix\sin\theta}=J_0+\sum_{n\ge1}J_n\left(e^{in\theta}+(-1)^ne^{-in\theta}\right)=J_0+2(J_2\cos2\theta+J_4\cos4\theta+\cdots)+2i(J_1\sin\theta+J_3\sin3\theta+\cdots)$$
<p>Left side $=\cos(x\sin\theta)+i\sin(x\sin\theta)$. Equate real parts:</p>
$$\cos(x\sin\theta)=J_0+2J_2\cos2\theta+2J_4\cos4\theta+\cdots\;\blacksquare$$`},
{id:"2023-8a",topic:"S1",year:2023,q:"8(a)",marks:12,sol:String.raw`
<p>Two standard results (from the series): $\frac{d}{dx}[x^nJ_n]=x^nJ_{n-1}$ and $\frac{d}{dx}[x^{-n}J_n]=-x^{-n}J_{n+1}$.</p>
<p>Expand them: $J_n'+\frac nxJ_n=J_{n-1}$ (1), $\;J_n'-\frac nxJ_n=-J_{n+1}$ (2).</p>
<p>(1) − (2): $\dfrac{2n}{x}J_n=J_{n-1}+J_{n+1}\Rightarrow J_{n+1}=\dfrac{2n}{x}J_n-J_{n-1}$. $\blacksquare$</p>
<p><b>Now build up:</b></p>
<p>$n=1$: $J_2=\frac2xJ_1-J_0$.</p>
<p>$n=2$: $J_3=\frac4xJ_2-J_1=\left(\frac8{x^2}-1\right)J_1-\frac4xJ_0$.</p>
<p>$n=3$: $J_4=\frac6xJ_3-J_2=\left(\frac{48}{x^3}-\frac8x\right)J_1+\left(1-\frac{24}{x^2}\right)J_0$.</p>
<p>$n=4$: $J_5=\frac8xJ_4-J_3$:</p>
$$J_5=\left(\frac{384}{x^4}-\frac{72}{x^2}+1\right)J_1+\left(\frac{12}{x}-\frac{192}{x^3}\right)J_0$$`},
{id:"2023-8b",topic:"S1",year:2023,q:"8(b)",marks:10,sol:String.raw`
<p>From the series with $\Gamma(\frac32)=\frac{\sqrt\pi}2$:</p>
$$J_{1/2}=\frac{(x/2)^{1/2}}{\Gamma(3/2)}\left[1-\frac{x^2}{2\cdot3}+\frac{x^4}{2\cdot4\cdot3\cdot5}-\cdots\right]=\sqrt{\frac{2}{\pi x}}\left[x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\right]=\sqrt{\frac{2}{\pi x}}\sin x$$
<p>The same way, $J_{-1/2}=\sqrt{\dfrac{2}{\pi x}}\cos x$.</p>
$$J_{-1/2}^2-J_{1/2}^2=\frac{2}{\pi x}(\cos^2x-\sin^2x)=\frac{2\cos2x}{\pi x}.\;\blacksquare$$`},
// ---------------- S2 Legendre ----------------
{id:"2024-8b",topic:"S2",year:2024,q:"8(b)",marks:9,sol:String.raw`
<p><b>Rodrigues:</b> $P_n(x)=\dfrac{1}{2^nn!}\dfrac{d^n}{dx^n}(x^2-1)^n$. For $n=4$: $2^4\cdot4!=384$.</p>
<p>$(x^2-1)^4=x^8-4x^6+6x^4-4x^2+1$.</p>
<p>4th derivative: $1680x^4-1440x^2+144$.</p>
$$P_4(x)=\frac{1680x^4-1440x^2+144}{384}=\boxed{\frac{35x^4-30x^2+3}{8}}$$`},
{id:"2024-8d",topic:"S2",year:2024,q:"8(d)",marks:4,sol:String.raw`
<p>$(1-2xt+t^2)^{-1/2}=\sum_{n\ge0}P_n(x)t^n$. Put $x=1$:</p>
$$(1-2t+t^2)^{-1/2}=(1-t)^{-1}=1+t+t^2+\cdots=\sum t^n.$$
<p>Compare coefficients of $t^n$: $P_n(1)=1$. $\blacksquare$</p>`},
{id:"2024-8c",topic:"S2",year:2024,q:"8(c)",marks:11,sol:String.raw`
<p>Need: $\displaystyle\int_{-1}^1P_mP_n\,dx=0\;(m\ne n)$ and $=\frac{2}{2n+1}\;(m=n)$. Then $\phi_n=\sqrt{\frac{2n+1}{2}}P_n$ gives $\int\phi_m\phi_n=0$ or $1$: an orthonormal (orthogonal) system.</p>
<p><b>Part 1 ($m\ne n$).</b> Legendre equation: $\frac{d}{dx}[(1-x^2)P_n']+n(n+1)P_n=0$, same for $m$. Multiply the $m$ equation by $P_n$, the $n$ equation by $P_m$, subtract, integrate over $[-1,1]$:</p>
$$\Big[(1-x^2)(P_nP_m'-P_mP_n')\Big]_{-1}^{1}+[m(m+1)-n(n+1)]\int_{-1}^1P_mP_n\,dx=0.$$
<p>The bracket is 0 at $x=\pm1$, and $m(m+1)\ne n(n+1)$, so $\int P_mP_n=0$.</p>
<p><b>Part 2 ($m=n$).</b> Square the generating function and integrate. Cross terms vanish by Part 1:</p>
$$\int_{-1}^1\frac{dx}{1-2xt+t^2}=\sum t^{2n}\int_{-1}^1P_n^2dx.$$
<p>Left side $=-\frac1{2t}\left[\ln(1-2xt+t^2)\right]_{-1}^1=\frac1t\left[\ln(1+t)-\ln(1-t)\right]=\sum\frac{2t^{2n}}{2n+1}$.</p>
<p>So $\int_{-1}^1P_n^2dx=\frac{2}{2n+1}$. $\blacksquare$</p>`},
{id:"2024-8a",topic:"S2",year:2024,q:"8(a)",marks:11,sol:String.raw`
<p class="warn">The series ends with $3P_1$ only when $n$ is <b>even</b> (because $P_2'=3x=3P_1$). For odd $n$ it ends with $P_0$. Write this note in the exam.</p>
<p><b>Key recurrence:</b> $(2n+1)P_n=P_{n+1}'-P_{n-1}'$.</p>
<p>Proof: differentiate $(2n+1)xP_n=(n+1)P_{n+1}+nP_{n-1}$:</p>
<p>$(2n+1)P_n+(2n+1)xP_n'=(n+1)P_{n+1}'+nP_{n-1}'$. Use $xP_n'=nP_n+P_{n-1}'$:</p>
<p>$(2n+1)(n+1)P_n=(n+1)P_{n+1}'-(n+1)P_{n-1}'$. Divide by $n+1$. Done.</p>
<p><b>Chain it</b> (replace $n$ by $n-1$, $n-3$, ...):</p>
$$P_n'-P_{n-2}'=(2n-1)P_{n-1},\quad P_{n-2}'-P_{n-4}'=(2n-5)P_{n-3},\;\dots,\;P_4'-P_2'=7P_3.$$
<p>Add all lines. For even $n$ the last is $P_2'=3P_1$:</p>
$$P_n'=(2n-1)P_{n-1}+(2n-5)P_{n-3}+(2n-9)P_{n-5}+\cdots+3P_1.$$`},
// ---------------- T1 stats basics ----------------
{id:"2024-5a",topic:"T1",year:2024,q:"5(a)",marks:10,sol:String.raw`
<p><b>(i) Raw data:</b> data as collected, not arranged. Example: marks of 6 students: 45, 72, 38, 60, 55, 81.</p>
<p><b>(ii) Class boundaries:</b> the midpoints between the upper limit of one class and the lower limit of the next. Example: class 100-104, next 105-109, so boundaries are 99.5 and 104.5.</p>
<p><b>(iii) Class width:</b> upper boundary − lower boundary. Example: $104.5-99.5=5$.</p>
<p><b>(iv) Class mark:</b> midpoint of the class, $\frac{\text{lower limit}+\text{upper limit}}{2}$. Example: $\frac{100+104}{2}=102$.</p>
<p><b>(v) Frequency distribution:</b> a table of classes with the number of items (frequency) in each. Example: the temperature table in 5(b).</p>`},
{id:"2024-5b",topic:"T1",year:2024,q:"5(b)",marks:15,sol:String.raw`
<p><b>Common graphs:</b> histogram, frequency polygon, frequency curve, ogive (cumulative frequency curve), bar diagram, pie chart.</p>
<p><b>Histogram steps:</b> change limits to boundaries, x-axis = boundaries, bar height = frequency, bars touch.</p>
<table class="t"><tr><th>Boundaries (°F)</th><td>99.5-104.5</td><td>104.5-109.5</td><td>109.5-114.5</td><td>114.5-119.5</td><td>119.5-124.5</td><td>124.5-129.5</td><td>129.5-134.5</td></tr><tr><th>f</th><td>2</td><td>8</td><td>18</td><td>13</td><td>7</td><td>1</td><td>1</td></tr></table>
<div class="hist" data-b="99.5,104.5,109.5,114.5,119.5,124.5,129.5,134.5" data-f="2,8,18,13,7,1,1" data-x="Temperature (°F)"></div>
<p>Total $=50$. Tallest bar at 109.5-114.5.</p>`},
{id:"2024-5c",topic:"T1",year:2024,q:"5(c)",marks:10,sol:String.raw`
<div class="curves"></div>
<p><b>(1) Symmetrical (bell-shaped):</b> both sides equal, mean = median = mode. Example: heights of adults.</p>
<p><b>(2) Positively skewed:</b> long tail to the right; mean &gt; median &gt; mode. Example: family incomes.</p>
<p><b>(3) Negatively skewed:</b> long tail to the left; mean &lt; median &lt; mode. Example: age at death.</p>
<p><b>(4) J-shaped:</b> frequency rises to the end. Example: price vs supply. <b>Reverse J:</b> frequency falls. Example: income of the very rich.</p>
<p><b>(5) U-shaped:</b> high at both ends, low in the middle. Example: deaths by age (infants and old age).</p>
<p><b>(6) Bimodal / multimodal:</b> two or more peaks. Example: mixed data from two groups.</p>`},
{id:"2023-5a",topic:"T1",year:2023,q:"5(a)",marks:10,sol:String.raw`<p>Same as 2024 5(c): draw the six shapes (symmetrical, positively skewed, negatively skewed, J and reverse J, U-shaped, bimodal/multimodal) and give one line + one example each.</p><div class="curves"></div>`},
// ---------------- T2 central tendency ----------------
{id:"2023-5b",topic:"T2",year:2023,q:"5(b)",marks:12,sol:String.raw`
<table class="t"><tr><th>Wages</th><td>200-300</td><td>300-400</td><td>400-500</td><td>500-600</td><td>600-700</td></tr><tr><th>f</th><td>3</td><td>5</td><td>20</td><td>10</td><td>5</td></tr><tr><th>c.f.</th><td>3</td><td>8</td><td>28</td><td>38</td><td>43</td></tr></table>
<p>$N=43$, $\frac N2=21.5$ → median class 400-500. $L=400$, $F=8$, $f=20$, $h=100$.</p>
$$\text{Median}=L+\frac{\frac N2-F}{f}\times h=400+\frac{21.5-8}{20}\times100=\boxed{467.5\text{ Tk}}$$`},
{id:"2023-6b",topic:"T2",year:2023,q:"6(b)",marks:10,sol:String.raw`
<p>Modal class 40-50 (highest $f=28$). $L=40$, $f_1=28$, $f_0=12$ (before), $f_2=20$ (after), $h=10$.</p>
$$\text{Mode}=L+\frac{f_1-f_0}{2f_1-f_0-f_2}\times h=40+\frac{16}{56-12-20}\times10=40+\frac{16}{24}\times10=\boxed{46.67}$$`},
{id:"2024-6b",topic:"T3",year:2024,q:"6(b)",marks:25,sol:String.raw`
<p class="warn">The handwriting on the paper changes (i) to <b>mean</b> and (iii) to <b>mode</b>. All seven parts are below.</p>
<p>Class marks $x$, step deviation $u=\frac{x-110}{5}$, boundaries 92.5, 97.5, ..., 132.5.</p>
<table class="t"><tr><th>Class</th><th>x</th><th>f</th><th>u</th><th>fu</th><th>fu²</th><th>c.f.</th><th>|x−x̄|</th><th>f|x−x̄|</th></tr>
<tr><td>93-97</td><td>95</td><td>2</td><td>−3</td><td>−6</td><td>18</td><td>2</td><td>15.917</td><td>31.833</td></tr>
<tr><td>98-102</td><td>100</td><td>5</td><td>−2</td><td>−10</td><td>20</td><td>7</td><td>10.917</td><td>54.583</td></tr>
<tr><td>103-107</td><td>105</td><td>12</td><td>−1</td><td>−12</td><td>12</td><td>19</td><td>5.917</td><td>71.000</td></tr>
<tr><td>108-112</td><td>110</td><td>17</td><td>0</td><td>0</td><td>0</td><td>36</td><td>0.917</td><td>15.583</td></tr>
<tr><td>113-117</td><td>115</td><td>14</td><td>1</td><td>14</td><td>14</td><td>50</td><td>4.083</td><td>57.167</td></tr>
<tr><td>118-122</td><td>120</td><td>6</td><td>2</td><td>12</td><td>24</td><td>56</td><td>9.083</td><td>54.500</td></tr>
<tr><td>123-127</td><td>125</td><td>3</td><td>3</td><td>9</td><td>27</td><td>59</td><td>14.083</td><td>42.250</td></tr>
<tr><td>128-132</td><td>130</td><td>1</td><td>4</td><td>4</td><td>16</td><td>60</td><td>19.083</td><td>19.083</td></tr>
<tr><th>Σ</th><td></td><td>60</td><td></td><td>11</td><td>131</td><td></td><td></td><td>346.0</td></tr></table>
<p><b>(i) Mean</b> $=A+\frac{\sum fu}{N}h=110+\frac{11}{60}\times5=\boxed{110.92\text{ kN}}$</p>
<p><b>(ii) Median:</b> $\frac N2=30$ → class 108-112, $L=107.5$, $F=19$, $f=17$: $107.5+\frac{30-19}{17}\times5=\boxed{110.74}$</p>
<p><b>(iii) Mode:</b> modal class 108-112, $f_1=17,f_0=12,f_2=14$: $107.5+\frac{5}{34-26}\times5=\boxed{110.63}$</p>
<p><b>(iv) Mean deviation</b> $=\frac{\sum f|x-\bar x|}{N}=\frac{346}{60}=\boxed{5.77\text{ kN}}$</p>
<p><b>(v) Quartile deviation:</b> $Q_1$ at 15th → class 103-107: $102.5+\frac{15-7}{12}\times5=105.83$. $Q_3$ at 45th → class 113-117: $112.5+\frac{45-36}{14}\times5=115.71$. $QD=\frac{Q_3-Q_1}{2}=\boxed{4.94}$</p>
<p><b>(vi) 10-90 percentile range:</b> $P_{10}$ at 6th → 98-102: $97.5+\frac{6-2}{5}\times5=101.5$. $P_{90}$ at 54th → 118-122: $117.5+\frac{54-50}{6}\times5=120.83$. Range $=\boxed{19.33}$</p>
<p><b>(vii) SD</b> $=h\sqrt{\frac{\sum fu^2}{N}-\left(\frac{\sum fu}{N}\right)^2}=5\sqrt{\frac{131}{60}-\left(\frac{11}{60}\right)^2}=5\sqrt{2.1497}=\boxed{7.33\text{ kN}}$</p>`},
// ---------------- T3 dispersion ----------------
{id:"2024-6a",topic:"T3",year:2024,q:"6(a)",marks:10,sol:String.raw`
<p>Example data for all parts: 2, 4, 6 (mean 4).</p>
<p><b>(i) Range</b> = largest − smallest $=6-2=4$.</p>
<p><b>(ii) Mean deviation</b> $=\frac{\sum|x-\bar x|}{n}=\frac{2+0+2}{3}=1.33$.</p>
<p><b>(iii) 10-90 percentile range</b> $=P_{90}-P_{10}$: the spread of the middle 80% of the data. It ignores extreme values.</p>
<p><b>(iv) Standard deviation</b> $\sigma=\sqrt{\frac{\sum(x-\bar x)^2}{n}}=\sqrt{\frac{4+0+4}{3}}=1.63$.</p>
<p><b>(v) Variance</b> $=\sigma^2=\frac{8}{3}=2.67$.</p>`},
{id:"2023-5c",topic:"T3",year:2023,q:"5(c)",marks:13,sol:String.raw`
<p>$x$ = class marks, $A=67$, $h=3$, $u=\frac{x-67}{3}$.</p>
<table class="t"><tr><th>Height</th><th>x</th><th>f</th><th>u</th><th>fu</th><th>fu²</th></tr>
<tr><td>60-62</td><td>61</td><td>5</td><td>−2</td><td>−10</td><td>20</td></tr>
<tr><td>63-65</td><td>64</td><td>18</td><td>−1</td><td>−18</td><td>18</td></tr>
<tr><td>66-68</td><td>67</td><td>42</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>69-71</td><td>70</td><td>27</td><td>1</td><td>27</td><td>27</td></tr>
<tr><td>72-74</td><td>73</td><td>8</td><td>2</td><td>16</td><td>32</td></tr>
<tr><th>Σ</th><td></td><td>100</td><td></td><td>15</td><td>97</td></tr></table>
$$\sigma=h\sqrt{\frac{\sum fu^2}{N}-\left(\frac{\sum fu}{N}\right)^2}=3\sqrt{0.97-0.0225}=3\times0.9734=\boxed{2.92\text{ in}}$$`},
{id:"2023-6a",topic:"T3",year:2023,q:"6(a)",marks:10,sol:String.raw`
<p>Mean (from the table in 5c): $\bar x=67+\frac{15}{100}\times3=67.45$.</p>
<table class="t"><tr><th>x</th><td>61</td><td>64</td><td>67</td><td>70</td><td>73</td></tr><tr><th>f</th><td>5</td><td>18</td><td>42</td><td>27</td><td>8</td></tr><tr><th>|x−67.45|</th><td>6.45</td><td>3.45</td><td>0.45</td><td>2.55</td><td>5.55</td></tr><tr><th>f|x−x̄|</th><td>32.25</td><td>62.10</td><td>18.90</td><td>68.85</td><td>44.40</td></tr></table>
$$\text{MD}=\frac{\sum f|x-\bar x|}{N}=\frac{226.5}{100}=\boxed{2.265\text{ in}}$$`},
// ---------------- T4 moments ----------------
{id:"2024-7a",topic:"T4",year:2024,q:"7(a)",marks:15,sol:String.raw`
<p>$A=50$, $h=20$, $u=\frac{x-50}{20}$, $N=40$.</p>
<table class="t"><tr><th>x</th><th>f</th><th>u</th><th>fu</th><th>fu²</th><th>fu³</th><th>fu⁴</th></tr>
<tr><td>10</td><td>4</td><td>−2</td><td>−8</td><td>16</td><td>−32</td><td>64</td></tr>
<tr><td>30</td><td>8</td><td>−1</td><td>−8</td><td>8</td><td>−8</td><td>8</td></tr>
<tr><td>50</td><td>16</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>70</td><td>10</td><td>1</td><td>10</td><td>10</td><td>10</td><td>10</td></tr>
<tr><td>90</td><td>2</td><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td></tr>
<tr><th>Σ</th><td>40</td><td></td><td>−2</td><td>42</td><td>−14</td><td>114</td></tr></table>
<p><b>Raw moments about A</b> ($\mu_r'=\frac{\sum fu^r}{N}h^r$):</p>
<p>$\mu_1'=-0.05\times20=-1$, $\mu_2'=1.05\times400=420$, $\mu_3'=-0.35\times8000=-2800$, $\mu_4'=2.85\times160000=456000$.</p>
<p><b>Moments about mean:</b></p>
<p>$\mu_2=\mu_2'-\mu_1'^2=420-1=419$</p>
<p>$\mu_3=\mu_3'-3\mu_2'\mu_1'+2\mu_1'^3=-2800+1260-2=-1542$</p>
<p>$\mu_4=\mu_4'-4\mu_3'\mu_1'+6\mu_2'\mu_1'^2-3\mu_1'^4=456000-11200+2520-3=447317$</p>
<p>$\beta_1=\frac{\mu_3^2}{\mu_2^3}=\frac{1542^2}{419^3}=\boxed{0.0323}$, $\;\beta_2=\frac{\mu_4}{\mu_2^2}=\frac{447317}{175561}=\boxed{2.548}$</p>
<p><b>Meaning:</b> $\beta_1$ is near 0, so the curve is almost symmetric ($\mu_3&lt;0$: slightly negatively skewed). $\beta_2&lt;3$, so the curve is <b>platykurtic</b> (flatter than normal).</p>`},
// ---------------- T5 probability ----------------
{id:"2024-7c",topic:"T5",year:2024,q:"7(c)",marks:10,sol:String.raw`
<p class="warn">With $\frac{3+2x}{10}$: $\int_2^4\frac{3+2x}{10}dx=\frac{[3x+x^2]_2^4}{10}=\frac{28-10}{10}=1.8\ne1$. So as printed it is NOT a density. The textbook version is $\frac{3+2x}{18}$. Write this in the exam, then solve with 18.</p>
<p><b>Density check:</b> $f\ge0$ on $(2,4)$ and $\int_2^4\frac{3+2x}{18}dx=\frac{18}{18}=1$. ✓</p>
<p><b>Mean:</b> $\mu=\int_2^4x\frac{3+2x}{18}dx=\frac1{18}\left[\frac{3x^2}2+\frac{2x^3}3\right]_2^4=\frac{1}{18}\cdot\frac{166}{3}=\frac{83}{27}=\boxed{3.074}$</p>
<p><b>Variance:</b> $E(X^2)=\frac1{18}\left[x^3+\frac{x^4}2\right]_2^4=\frac{176}{18}=\frac{88}9$. $\sigma^2=\frac{88}{9}-\left(\frac{83}{27}\right)^2=\frac{239}{729}=\boxed{0.328}$</p>
<p><b>SD:</b> $\sigma=\sqrt{0.328}=\boxed{0.573}$</p>
<p><b>Mean deviation:</b> $\int_2^4|x-\mu|f(x)dx=2\int_2^{\mu}(\mu-x)f(x)dx=\boxed{0.495}$</p>
<p>(Working: $\int_2^\mu(\mu-x)(3+2x)dx=\left[1.5\mu^2+\frac{\mu^3}{3}\right]-\left[10\mu-\frac{34}{3}\right]=4.4508$, then $\times\frac{2}{18}$.)</p>`},
{id:"2023-6c",topic:"T5",year:2023,q:"6(c)",marks:15,sol:String.raw`
<p>$f(x)=0.05$ on $[0,20]$ (uniform).</p>
<p><b>(i)</b> $P(X&lt;10)=\int_0^{10}0.05\,dx=\boxed{0.5}$</p>
<p><b>(ii)</b> $E(X)=\int_0^{20}0.05x\,dx=0.05\cdot\frac{400}{2}=\boxed{10\text{ mA}}$</p>
<p><b>(iii)</b> $E(X^2)=0.05\cdot\frac{20^3}{3}=133.33$. $V(X)=133.33-10^2=\boxed{33.33\text{ mA}^2}$</p>`},
{id:"2023-7a",topic:"T5",year:2023,q:"7(a)",marks:2,sol:String.raw`<p><b>Sample space</b> $S$: the set of all possible outcomes of a random experiment. Example: toss a coin, $S=\{H,T\}$.</p>`},
{id:"2023-7b",topic:"T5",year:2023,q:"7(b)",marks:8,sol:String.raw`
<p>Each message: on time ($o$) or late ($l$). Three messages give $2^3=8$ outcomes.</p>
<pre class="tree">            ┌─ o ── ooo
       ┌─ o ┤
       │    └─ l ── ool
  ┌─ o ┤
  │    │    ┌─ o ── olo
  │    └─ l ┤
  │         └─ l ── oll
──┤
  │         ┌─ o ── loo
  │    ┌─ o ┤
  │    │    └─ l ── lol
  └─ l ┤
       │    ┌─ o ── llo
       └─ l ┤
            └─ l ── lll
 msg1  msg2  msg3</pre>
<p>$S=\{ooo,ool,olo,oll,loo,lol,llo,lll\}$</p>`},
{id:"2023-7c",topic:"T5",year:2023,q:"7(c)",marks:15,sol:String.raw`
<p class="warn">The printed probabilities add to 0.80. The textbook question (Montgomery) also has $x=13$ with $f=0.20$. Solved with it, so the total is 1.</p>
<table class="t"><tr><th>x</th><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr><tr><th>f(x)</th><td>0.08</td><td>0.15</td><td>0.30</td><td>0.20</td><td>0.20</td><td>0.07</td></tr><tr><th>x f(x)</th><td>0.8</td><td>1.65</td><td>3.6</td><td>2.6</td><td>2.8</td><td>1.05</td></tr><tr><th>x² f(x)</th><td>8</td><td>18.15</td><td>43.2</td><td>33.8</td><td>39.2</td><td>15.75</td></tr></table>
<p>$\mu=\sum xf(x)=\boxed{12.5}$, $\;E(X^2)=158.1$, $\;\sigma^2=158.1-12.5^2=1.85$, $\;\sigma=\boxed{1.36}$</p>`},
{id:"2023-7d",topic:"T5",year:2023,q:"7(d)",marks:10,sol:String.raw`
<p>The pmf is the size of each jump in $F(x)$.</p>
<p>$f(-2)=0.2-0=\boxed{0.2}$, $\;f(0)=0.7-0.2=\boxed{0.5}$, $\;f(2)=1.0-0.7=\boxed{0.3}$. Check: total 1.</p>
<div class="step"></div>
<p>Graph: a staircase. Flat at 0 before −2, jumps to 0.2 at −2, to 0.7 at 0, to 1 at 2. Filled dot on the left end of each step.</p>`},
// ---------------- T6 normal ----------------
{id:"2023-8c",topic:"T6",year:2023,q:"8(c)",marks:13,sol:String.raw`
<p>$\mu=151$, $\sigma=15$, $N=500$. $z=\frac{x-\mu}{\sigma}$.</p>
<p><b>(i)</b> $x=120$: $z=\frac{-31}{15}=-2.07$. $x=155$: $z=\frac{4}{15}=0.27$.</p>
<p>Area $=A(0\to2.07)+A(0\to0.27)=0.4808+0.1064=0.5872$. Students $=500\times0.5872\approx\boxed{294}$.</p>
<p><b>(ii)</b> $x=185$: $z=\frac{34}{15}=2.27$. Area to the right $=0.5-0.4884=0.0116$. Students $=500\times0.0116\approx\boxed{6}$.</p>`},
// ---------------- T7 significance ----------------
{id:"2024-7b",topic:"T7",year:2024,q:"7(b)",marks:10,sol:String.raw`
<p>$H_0$: $P_1=P_2$ (no real difference). $H_1$: $P_1\ne P_2$. Level 5%, two-tailed, $z_{0.05}=1.96$.</p>
<p>$p_1=0.20,\;n_1=900$; $p_2=0.185,\;n_2=1600$.</p>
<p>Pooled $P=\frac{n_1p_1+n_2p_2}{n_1+n_2}=\frac{180+296}{2500}=0.1904$, $Q=0.8096$.</p>
$$SE=\sqrt{PQ\left(\frac1{n_1}+\frac1{n_2}\right)}=\sqrt{0.1904\times0.8096\times0.0017361}=0.01636$$
$$z=\frac{p_1-p_2}{SE}=\frac{0.015}{0.01636}=0.917$$
<p>$|z|=0.917&lt;1.96$, so accept $H_0$. <b>The difference is not significant.</b></p>`},
// ---------------- P1 wave ----------------
{id:"2023-4b",topic:"P1",year:2023,q:"4(b)",marks:20,sol:String.raw`
<p>Wave equation $y_{tt}=c^2y_{xx}$, $y(0,t)=y(2,t)=0$, $y(x,0)=6\sin\pi x-3\sin4\pi x$, $y_t(x,0)=0$.</p>
<p>Separation of variables with fixed ends at $x=0,\,L=2$ and zero initial velocity gives</p>
$$y(x,t)=\sum_{n=1}^\infty b_n\sin\frac{n\pi x}{2}\cos\frac{n\pi ct}{2}.$$
<p>At $t=0$: $\sum b_n\sin\frac{n\pi x}2=6\sin\pi x-3\sin4\pi x$. Match: $\sin\pi x$ is $n=2$, $\sin4\pi x$ is $n=8$. So $b_2=6$, $b_8=-3$, others 0.</p>
$$\boxed{y(x,t)=6\sin\pi x\cos\pi ct-3\sin4\pi x\cos4\pi ct}$$`},
];
