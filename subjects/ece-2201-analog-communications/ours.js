// ECE 2201 Pass Map. Our note: Pollob Sir's handwritten note (PN). defs = matching DEFS term.
window.OURS=[
{
"term": "Thermal noise",
"topic": "NSRC",
"kind": "definition",
"q": "Define thermal noise.",
"text": "It comes from the natural motion of particles caused by temperature. Inside a conductor or resistor, free electrons are always moving randomly due to heat. Even when no external voltage is applied, this random motion causes tiny, unpredictable fluctuation in voltage across the resistor. As temperature increases, the $e^-$ move more vigorously, so the noise increases. Thermal noise also increases with resistance and becomes zero only in an ideal, perfect conductor.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-thermal.png\" alt=\"Thermal noise, Pollob Sir note\">",
"src": "Pollob Sir note p1",
"defs": ""
},
{
"term": "Shot noise",
"topic": "NSRC",
"kind": "definition",
"q": "What is shot noise?",
"text": "It occurs when electric current flows across a junction, such as in diodes, transistors, or vacuum tubes. Current is carried by individual $e^-$ or holes, and these particles do not cross the junction at perfectly regular intervals. The randomness in their arrival times causes small fluctuations in current. Shot noise depends on the amount of current flowing and exists only when current is present.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-shot.png\" alt=\"Shot noise, Pollob Sir note\">",
"src": "Pollob Sir note p1",
"defs": "Shot noise"
},
{
"term": "Additive noise",
"topic": "NSRC",
"kind": "definition",
"q": "What is additive noise?",
"text": "It simply adds itself to the signal during transmission or amplification. It can come from thermal noise in resistors, shot noise in electronic devices, or external disturbances picked up by the communication channel. The received signal becomes the original signal plus this unwanted random noise, making it harder to recover the original information accurately.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-additive.png\" alt=\"Additive noise, Pollob Sir note\">",
"src": "Pollob Sir note p2",
"defs": ""
},
{
"term": "Fading",
"topic": "NSRC",
"kind": "definition",
"q": "What is fading?",
"text": "It is a type of noise where the signal strength itself varies randomly, rather than noise just being added to it. This commonly happens in wireless communication, where reflections, obstacles, and movement cause the signal to strengthen or weaken unpredictably. In this case, the noise multiplies the signal, leading to fluctuations in amplitude over time.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fading.png\" alt=\"Fading, Pollob Sir note\">",
"src": "Pollob Sir note p2",
"defs": ""
},
{
"term": "Non-Gaussian and impulsive noise",
"topic": "NSRC",
"kind": "definition",
"q": "What is impulsive noise?",
"text": "Not all noise follows a smooth, bell shaped (Gaussian) distribution. In some systems, especially telephone lines or industrial environments, noise may appear as sudden spikes or short pulses. These impulsive noises are irregular and can be much more disruptive than Gaussian noise. Also, when Gaussian noise passes through nonlinear circuits like rectifiers, the resulting noise is no longer Gaussian.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-impulsive.png\" alt=\"Non-Gaussian and impulsive noise, Pollob Sir note\">",
"src": "Pollob Sir note p2 to p3",
"defs": ""
},
{
"term": "Power spectral density (PSD)",
"topic": "TPSD",
"kind": "definition",
"q": "Define power spectral density.",
"text": "In communication systems, noise often passes through filters such as low-pass or band-pass and these filters are best described using frequency rather than time. To understand how a filter affects noise, it is therefore useful to describe noise in the frequency domain. PSD (Power Spectral Density) tells us how much power the noise contains at each frequency. In simple terms, it shows which frequency components of the noise are stronger and which are weaker. We now define the power spectral density at the frequency $k\\Delta f$ as the quantity $G_n(k\\Delta f)\\equiv G_n(-k\\Delta f)\\equiv\\frac{c_k^2}{4\\Delta f}=\\frac{a_k^2+b_k^2}{4\\Delta f}$. The total power, $P_k=2G_n(k\\Delta f)\\Delta f$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-psd.png\" alt=\"Power spectral density, Pollob Sir note\">",
"src": "Pollob Sir note p3 to p4",
"defs": "Power spectral density (PSD)"
},
{
"term": "Total noise power from PSD",
"topic": "NREP",
"kind": "theorem",
"q": "Show that the total power is $P_T=2\\int_0^\\infty G_n(f)df$.",
"text": "As $\\Delta f\\to0$, the discrete spectral lines get closer and closer, finally forming a continuous spectrum. We therefore replace $k\\Delta f$ by the continuous variable f. $G_n(f)=\\lim_{\\Delta f\\to0}\\frac{\\overline{a_k^2}+\\overline{b_k^2}}{4\\Delta f}$. The power (from $f_1$ to $f_2$): $P=\\int_{-f_2}^{-f_1}G_n(f)df+\\int_{f_1}^{f_2}G_n(f)df=2\\int_{f_1}^{f_2}G_n(f)df$. Total power, $P_T=\\int_{-\\infty}^{\\infty}G_n(f)df=2\\int_0^{\\infty}G_n(f)df$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-total.png\" alt=\"Total noise power from the PSD, Pollob Sir note\">",
"src": "Pollob Sir note p5",
"defs": "Total noise power from PSD"
},
{
"term": "Randomness",
"topic": "NREP",
"kind": "definition",
"q": "Explain randomness of noise.",
"text": "Deterministic signal: amplitude and phase of the sine wave are fixed numbers. They never change. But noise is not like that: Randomness: the amplitude and phase are random. If you freeze time and look at one sample, that waveform is perfectly clean.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-random.png\" alt=\"Randomness, Pollob Sir note\">",
"src": "Pollob Sir note p6",
"defs": "Randomness"
},
{
"term": "Ensemble",
"topic": "NREP",
"kind": "definition",
"q": "What is an ensemble?",
"text": "It is the set of all noise waveforms that may occur, where each waveform is one possible realization of the noise process.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ensemble.png\" alt=\"Ensemble, Pollob Sir note\">",
"src": "Pollob Sir note p6",
"defs": "Ensemble"
},
{
"term": "Stationarity",
"topic": "NREP",
"kind": "definition",
"q": "What is stationarity?",
"text": "If the averaged energy, mean value, or other properties do not change with time, it is called stationary. This assumption simplifies analysis and matches reality for most physical noise sources in engineering.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-stationary.png\" alt=\"Stationarity, Pollob Sir note\">",
"src": "Pollob Sir note p6",
"defs": "Stationarity"
},
{
"term": "Ergodic",
"topic": "NREP",
"kind": "definition",
"q": "Is noise ergodic?",
"text": "Noise is not ergodic. It means if you take one single sinusoid and average it over time, you don't get the same result as averaging over many different realizations. Different sample waveforms give different time averages.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ergodic.png\" alt=\"Ergodic, Pollob Sir note\">",
"src": "Pollob Sir note p6 to p7",
"defs": "Ergodic",
"slip": "UNSURE. Sir's note says noise is not ergodic, but the 2024 5(c) question says $n_k(t)$ is Gaussian and ergodic, and Yaad Bhai's note defines ergodic: one long time average gives the same result as the average over many waveforms. Write that definition first. Then add Sir's line as his point about this model."
},
{
"term": "Gaussian noise",
"topic": "NREP",
"kind": "theorem",
"q": "Show that $a_k$ and $b_k$ are zero-mean Gaussian.",
"text": "From linear systems theory: (i) Gaussian noise passed through a linear filter remains Gaussian. (ii) Therefore, the noise voltage at any fixed time is Gaussian. So, $n_k(t_1)=a_k$ is Gaussian, which tells us that $a_k$ and $b_k$ are Gaussian random variables. Since $n_k(t)$ comes from a narrowband filter centred at frequency $k\\Delta f$, it has no dc component. Its average value is zero: $\\overline{a_k}=0,\\ \\overline{b_k}=0$. So, both $a_k$ and $b_k$ are zero-mean Gaussian variables.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-gaussian.png\" alt=\"Gaussian noise components, Pollob Sir note\">",
"src": "Pollob Sir note p8",
"defs": "Gaussian noise"
},
{
"term": "Response of a narrowband filter to noise",
"topic": "NREP",
"kind": "definition",
"q": "Describe the output of a narrowband filter fed with noise.",
"text": "When noise passes through a narrowband filter, only the frequencies near the center frequency $f_c$ pass, so the O/P looks like a sinusoid. Its amplitude varies randomly, forming a slowly changing envelope with frequency range $-\\frac B2$ to $\\frac B2$, where $B\\ll f_c$. The zero crossings are nearly regular, averaging to $f_c$. As B decreases, the amplitude variation reduces and the waveform becomes closer to a pure sine wave.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-narrow.png\" alt=\"Response of a narrowband filter to noise, Pollob Sir note\">",
"src": "Pollob Sir note p9",
"defs": ""
},
{
"term": "Effect of a filter on PSD of noise",
"topic": "NREP",
"kind": "theorem",
"q": "Show that $G_{no}(f)=|H(f)|^2G_{ni}(f)$.",
"text": "A noise spectral component $n_{k1}(t)=a_k\\cos(2\\pi k\\Delta ft)+b_k\\sin(2\\pi k\\Delta ft)$. The filter has a transfer function $H(k\\Delta f)=|H(k\\Delta f)|e^{j\\phi_k}$. O/P: $n_{k0}(t)=|H(k\\Delta f)|a_k\\cos(2\\pi k\\Delta ft+\\phi_k)+|H(k\\Delta f)|b_k\\sin(2\\pi k\\Delta ft+\\phi_k)$. I/P power $P_{k1}=\\frac{\\overline{a_k^2}+\\overline{b_k^2}}{2}$, O/P power $P_{k0}=|H(k\\Delta f)|^2P_{k1}$. O/P PSD $G_{no}(k\\Delta f)=|H(k\\Delta f)|^2G_{ni}(k\\Delta f)$. In the continuous frequency limit ($\\Delta f\\to0$): $G_{no}(f)=|H(f)|^2G_{ni}(f)$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-filter.png\" alt=\"Effect of a filter on the PSD of noise, Pollob Sir note\">",
"src": "Pollob Sir note p10",
"defs": "Noise through a filter"
},
{
"term": "White noise",
"topic": "NREP",
"kind": "definition",
"q": "What is white noise?",
"text": "Thermal noise and shot noise have very wide frequency ranges. Thermal noise has a nearly flat power spectrum up to about $10^{13}$ Hz, while shot noise is flat up to a frequency determined by the transit time of charge carriers. Because of this, we often model noise in communication systems as white noise, which has a uniform PSD over the frequency range of interest: $G_n(f)=\\frac{\\eta}{2}$. To minimize noise at the receiver, a filter is placed before the demodulator. The filter bandwidth B is made as narrow as possible to pass only the signal frequencies while blocking unnecessary noise.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-white.png\" alt=\"White noise, Pollob Sir note\">",
"src": "Pollob Sir note p11",
"defs": "White noise"
},
{
"term": "RC low-pass filter output noise",
"topic": "NREP",
"kind": "theorem",
"q": "Find the output noise power of an RC low-pass filter fed with white noise.",
"text": "Transfer function $H(f)=\\frac{1}{1+jf/f_c}$. O/P PSD $G_{no}(f)=G_{ni}(f)\\times|H(f)|^2=\\frac{\\eta}{2}\\times\\frac{1}{1+(f/f_c)^2}$ [if the noise is white, $G_{ni}(f)=\\frac{\\eta}{2}$]. O/P noise power $N_o=\\int_{-\\infty}^{\\infty}G_{no}(f)df=\\frac{\\eta}{2}\\int_{-\\infty}^{\\infty}\\frac{df}{1+(f/f_c)^2}=\\frac{\\eta}{2}\\pi f_c$, using $\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^2}=\\pi$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-rc.png\" alt=\"RC low-pass filter with white noise, Pollob Sir note\">",
"src": "Pollob Sir note p11 to p12",
"defs": ""
},
{
"term": "Rectangular (ideal) low-pass filter output noise",
"topic": "NREP",
"kind": "theorem",
"q": "Find the output noise power of an ideal low-pass filter.",
"text": "Transfer function $H(f)=1$ for $|f|\\le B$, 0 elsewhere. Assuming that the I/P noise is white, O/P PSD $G_{no}(f)=\\frac{\\eta}{2}$ for $-B\\le f\\le B$, 0 elsewhere. $\\therefore N_o=\\int_{-B}^{B}\\frac{\\eta}{2}df=\\frac{\\eta}{2}\\cdot2B=\\eta B$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-rect.png\" alt=\"Rectangular low-pass filter, Pollob Sir note\">",
"src": "Pollob Sir note p12",
"defs": ""
},
{
"term": "Bandpass and differentiating filter output noise",
"topic": "NREP",
"kind": "theorem",
"q": "Find the output noise of a rectangular bandpass filter and of a differentiator.",
"text": "Rectangular bandpass filter: $N_o=\\frac{\\eta}{2}\\times2(f_1-f_2)=\\eta(f_1-f_2)$. Differentiating filter: $H(f)=j2\\pi\\tau f$, $G_{no}(f)=|H(f)|^2G_{ni}(f)=4\\pi^2\\tau^2f^2\\frac{\\eta}{2}$, $N_o=\\int_{-B}^{B}4\\pi^2\\tau^2f^2\\frac{\\eta}{2}df=4\\pi^2\\tau^2\\frac{\\eta}{2}\\times\\frac{2B^3}{3}=\\frac43\\pi^2\\tau^2\\eta B^3$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-bp-diff.png\" alt=\"Rectangular bandpass and differentiating filters, Pollob Sir note\">",
"src": "Pollob Sir note p13",
"defs": ""
},
{
"term": "Integrator output noise",
"topic": "NREP",
"kind": "theorem",
"q": "Show that the integrator output noise is $N_o=\\eta T/2\\tau^2$.",
"text": "$H(f)=\\frac{1}{j\\omega\\tau}-\\frac{e^{-j\\omega T}}{j\\omega\\tau}=\\frac{1-e^{-j\\omega T}}{j\\omega\\tau}$. $|1-e^{-j\\omega T}|^2=\\{1-\\cos(2\\pi fT)\\}^2+\\{\\sin(2\\pi fT)\\}^2=2\\{1-\\cos(2\\pi fT)\\}=4\\sin^2\\pi fT$. $\\therefore N_o=\\frac{\\eta}{2}\\frac{\\sin^2(\\pi fT)}{(\\pi f\\tau)^2}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-integrator.png\" alt=\"Integrator, Pollob Sir note\">",
"src": "Pollob Sir note p13",
"defs": "Integrator output noise",
"slip": "The note stops here, and its last line is the output PSD, not the power. Integrate over all f: $N_o=\\int_{-\\infty}^{\\infty}\\frac{\\eta}{2}\\frac{\\sin^2\\pi fT}{(\\pi f\\tau)^2}df=\\frac{\\eta T}{2\\tau^2}$ (Yaad Bhai YB7 p47)."
},
{
"term": "Noise bandwidth",
"topic": "NREP",
"kind": "definition",
"q": "Define noise bandwidth.",
"text": "When white noise passes through a real filter, the filter does not pass all frequencies equally. To simplify analysis, we compare it to an ideal rectangular filter that passes the same total noise power. The bandwidth of this equivalent filter is called the noise bandwidth $B_N$. For an RC low-pass filter with 3 dB cutoff $f_c$, the O/P noise power $N_o(RC)=\\frac{\\pi}{2}\\eta f_c$. For a rectangular filter with bandwidth $B_N$: $N_o(Rec)=\\eta B_N$. $\\therefore B_N=\\frac{\\pi}{2}f_c$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-noisebw.png\" alt=\"Noise bandwidth, Pollob Sir note\">",
"src": "Pollob Sir note p14",
"defs": "Noise bandwidth"
},
{
"term": "SSB-SC output signal power",
"topic": "NAM",
"kind": "theorem",
"q": "Show that $S_o/S_i=1/4$ for SSB-SC.",
"text": "Let's assume the baseband signal is a sinusoid of frequency $f_m$ ($f_m\\le f_M$) [$f_M$ = baseband BW], $f_c$ = carrier frequency. The received signal $s_i(t)=A\\cos[2\\pi(f_c+f_m)t]$. The multiplier O/P $=s_i(t)\\cos\\omega_ct=\\frac{A}{2}\\cos[2\\pi(2f_c+f_m)t]+\\frac{A}{2}\\cos2\\pi f_mt$. Only the difference frequency term will pass the baseband filter. So, the O/P is $s_o(t)=\\frac{A}{2}\\cos2\\pi f_mt$, which is the modulating signal amplified by $\\frac12$. The I/P signal power $S_i=\\frac{A^2}{2}$, the O/P $S_o=\\frac12\\left(\\frac{A}{2}\\right)^2=\\frac{S_i}{4}$. $\\therefore\\frac{S_o}{S_i}=\\frac14$. Even though the result was derived assuming a single sinusoidal baseband signal, it actually works for any baseband signal shape. This is because any arbitrary signal can be broken down into many sinusoidal frequency components using Fourier analysis.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ssb-sig.png\" alt=\"SSB-SC signal power, Pollob Sir note\">",
"src": "Pollob Sir note p15 to p16",
"defs": ""
},
{
"term": "SSB-SC output noise power",
"topic": "NAM",
"kind": "theorem",
"q": "Show that $N_o=\\eta f_M/4$ for SSB-SC.",
"text": "When a noise spectral component at a frequency f is multiplied by $\\cos(2\\pi f_ct)$, the original noise component is replaced by two components, one at $f_c+f$ and another at $f_c-f$, each new component having one-fourth the power of the original component. The I/P noise is white and of spectral density $\\eta/2$. We have then, $N_o=2\\times f_M\\times\\frac{\\eta}{2\\times4}=\\frac{\\eta f_M}{4}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ssb-noise.png\" alt=\"SSB-SC noise power, Pollob Sir note\">",
"src": "Pollob Sir note p16 to p17",
"defs": ""
},
{
"term": "Importance of S/N ratio",
"topic": "NAM",
"kind": "definition",
"q": "Why is $S_o/N_o$ important?",
"text": "In simple terms, $S_o/N_o$ tells us how good a communication system is. A higher $S_o/N_o$ means the useful signal is much stronger than the noise, so the receiver can detect and reproduce the message more accurately, with fewer errors. That is why $S_o/N_o$ is used as a figure of merit to judge system performance.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-snr-imp.png\" alt=\"Importance of S/N ratio, Pollob Sir note\">",
"src": "Pollob Sir note p18",
"defs": ""
},
{
"term": "SNR of SSB-SC",
"topic": "NAM",
"kind": "theorem",
"q": "Find the output SNR of SSB-SC.",
"text": "$\\frac{S_o}{N_o}=\\frac{S_i/4}{\\eta f_M/4}=\\frac{S_i}{\\eta f_M}$. So, to increase the O/P SNR, we can (i) Increase the transmitted signal power (ii) Reduce the baseband BW (iii) Use a quieter receiver that adds less noise.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ssb-snr.png\" alt=\"SNR of SSB-SC, Pollob Sir note\">",
"src": "Pollob Sir note p18",
"defs": ""
},
{
"term": "SNR of DSB-SC",
"topic": "NAM",
"kind": "theorem",
"q": "Show that the SNR of DSB-SC is $S_i/\\eta f_M$.",
"text": "Let's assume a sinusoidal baseband signal of frequency $f_m\\le f_M$. $s_i(t)=\\sqrt2A\\cos(2\\pi f_mt)\\cos(2\\pi f_ct)=\\frac{A}{\\sqrt2}\\cos[2\\pi(f_c+f_m)t]+\\frac{A}{\\sqrt2}\\cos[2\\pi(f_c-f_m)t]$. $\\therefore S_i=\\frac12\\left(\\frac{A}{\\sqrt2}\\right)^2+\\frac12\\left(\\frac{A}{\\sqrt2}\\right)^2=\\frac{A^2}{2}$. $s_o(t)=\\left[\\frac{A}{2\\sqrt2}\\cos(2\\pi f_mt)\\right]\\times2=\\frac{A}{\\sqrt2}\\cos(2\\pi f_mt)$. $\\therefore S_o=\\frac{A^2}{4}=\\frac{S_i}{2}$. SNR of DSB-SC: $\\frac{S_o}{N_o}=\\frac{S_i}{\\eta f_M}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-dsbsc.png\" alt=\"SNR of DSB-SC, Pollob Sir note\">",
"src": "Pollob Sir note p19",
"defs": "SNR of DSB-SC",
"slip": "The note skips the output noise. DSB-SC passes noise from both sidebands, so $N_o=\\frac{\\eta f_M}{2}$ (Taub eq. 8.13). Then $\\frac{S_o}{N_o}=\\frac{S_i/2}{\\eta f_M/2}=\\frac{S_i}{\\eta f_M}$."
},
{
"term": "SNR of DSB-C",
"topic": "NAM",
"kind": "theorem",
"q": "Find the output SNR of DSB with carrier.",
"text": "The received signal $s_i(t)=A[1+m(t)]\\cos(2\\pi f_ct)=A\\cos(2\\pi f_ct)+Am(t)\\cos(2\\pi f_ct)$. Total I/P power $S_i=\\frac{A^2}{2}+S_i^{(SB)}=\\frac{A^2}{2}[1+\\overline{m^2(t)}]$. $\\therefore S_i^{(SB)}=\\frac{\\overline{m^2(t)}}{1+\\overline{m^2(t)}}S_i$. SNR is $\\frac{S_o}{N_o}=\\frac{\\overline{m^2(t)}}{1+\\overline{m^2(t)}}\\frac{S_i}{\\eta f_M}=\\overline{m^2(t)}\\frac{P_c}{\\eta f_M}$ [$P_c=\\frac{A^2}{2}=\\frac{S_i}{1+\\overline{m^2}}$]. If the modulation is sinusoidal, $s_i(t)=A[1+m\\cos(2\\pi f_mt)]\\cos(2\\pi f_ct)$. In this case, $\\overline{m^2(t)}=\\frac{m^2}{2}$ and $\\frac{S_o}{N_o}=\\frac{m^2}{2+m^2}\\frac{S_i}{\\eta f_M}$. Case 1: $m\\gg1$, $P_c\\downarrow$, $\\frac{m^2}{m^2+2}\\approx1$, $\\therefore\\frac{S_o}{N_o}=\\frac{S_i}{\\eta f_M}$, as DSB-SC. Case 2: $m\\le1$, $\\frac{S_o}{N_o}=\\frac13\\cdot\\frac{S_i}{\\eta f_M}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-dsbc.png\" alt=\"SNR of DSB with carrier, Pollob Sir note\">",
"src": "Pollob Sir note p20 to p21",
"defs": "SNR of DSB-C",
"slip": "Case 2: the value $\\frac13$ is for $m=1$ (100% modulation). For $m<1$ the factor $\\frac{m^2}{2+m^2}$ is smaller than $\\frac13$."
},
{
"term": "Figure of merit",
"topic": "NAM",
"kind": "definition",
"q": "Define figure of merit.",
"text": "$\\gamma=\\frac{S_o/N_o}{S_i/N_i}$. It is used for comparing systems. $\\gamma=1$: SSB-SC, DSB-SC. $\\gamma=\\frac{\\overline{m^2(t)}}{1+\\overline{m^2(t)}}$: DSB. $\\gamma=\\frac{m^2}{m^2+2}$: DSB with sinusoidal modulation.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fom.png\" alt=\"Figure of merit, Pollob Sir note\">",
"src": "Pollob Sir note p21",
"defs": "Figure of merit",
"slip": "Write the denominator as $S_i/N_M$ with $N_M=\\eta f_M$, the input noise in the baseband bandwidth, as Taub p438 does."
},
{
"term": "Square law demodulator and its threshold",
"topic": "NAM",
"kind": "theorem",
"q": "Find the output signal and noise of a square law demodulator.",
"text": "It is a non-linear AM demodulator in which the O/P is proportional to the square of the I/P. The I/P-O/P relation is $y=\\lambda x^2$ ($\\lambda$ = constant). The received AM signal with noise is $x(t)=A[1+m(t)]\\cos\\omega_ct+n(t)$ (carrier, message signal, additive noise). $\\therefore y(t)=\\lambda[x(t)]^2=\\lambda[A(1+m(t))\\cos\\omega_ct+n(t)]^2$. Assuming $|m(t)|\\ll1$: $s_o(t)\\approx\\lambda A^2m(t)$, $n_o(t)=2\\lambda An(t)\\cos\\omega_ct+\\lambda n^2(t)$. $S_o=\\lambda^2A^4\\overline{m^2(t)}$, $N_o=2\\lambda^2A^2\\eta f_M+3\\lambda^2\\eta^2f_M^2$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-sqlaw.png\" alt=\"Square law demodulator, Pollob Sir note\">",
"src": "Pollob Sir note p22",
"defs": "Square law demodulator and its threshold"
},
{
"term": "Limiter",
"topic": "NFM",
"kind": "definition",
"q": "What is the function of a limiter?",
"text": "In an FM system, information is carried only by changes in frequency, not by amplitude. So any amplitude variation in the received FM signal is caused by noise. The limiter is used to remove this noise by restricting the signal amplitude to a fixed level. When the FM signal passes through the limiter, large amplitude variations are clipped, producing a waveform that is almost a square wave. A band-pass filter after the limiter selects only the fundamental component, converting the square wave back into a sinusoidal signal with constant amplitude but the same instantaneous frequency as the original FM signal.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-limiter.png\" alt=\"Limiter, Pollob Sir note\">",
"src": "Pollob Sir note p23",
"defs": "Limiter"
},
{
"term": "Discriminator",
"topic": "NFM",
"kind": "definition",
"q": "What does the discriminator do?",
"text": "After limiting, the signal goes to the discriminator. It first uses a frequency-selective network whose O/P amplitude varies linearly with frequency. As a result, the frequency variations of the FM signal are converted into amplitude variations. This amplitude-modulated signal is then applied to an envelope detector, which recovers the original baseband signal. The envelope detector responds only to amplitude changes and ignores the frequency modulation.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-discr.png\" alt=\"Discriminator, Pollob Sir note\">",
"src": "Pollob Sir note p23 to p24",
"defs": "Discriminator"
},
{
"term": "Limiter-discriminator operation",
"topic": "NFM",
"kind": "theorem",
"q": "Find the outputs $v_3(t)$ and $v_4(t)$ of the limiter-discriminator.",
"text": "We shall assume that $H(j\\omega)=j\\sigma\\omega$, where $\\sigma$ is a constant. The output of converter $v_3(t)=\\sigma\\frac{d}{dt}v_2(t)$, where $\\sigma\\frac{d}{dt}\\Leftrightarrow j\\sigma\\omega$. The I/P of the converter $v_2(t)=A_L\\cos[\\omega_ct+\\phi(t)]$. $\\therefore v_3(t)=\\sigma A_L\\frac{d}{dt}\\cos(\\omega_ct+\\phi(t))=-\\sigma A_L\\sin(\\omega_ct+\\phi(t))\\left(\\omega_c+\\frac{d}{dt}\\phi(t)\\right)$. The O/P of the envelope detector is, using $\\alpha\\equiv\\sigma A_L$: $v_4(t)=\\alpha\\left[\\omega_c+\\frac{d}{dt}\\phi(t)\\right]=\\alpha\\omega_c+\\alpha\\frac{d}{dt}\\phi(t)$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ld-math.png\" alt=\"Mathematical representation of the limiter-discriminator, Pollob Sir note\">",
"src": "Pollob Sir note p24",
"defs": ""
},
{
"term": "FM output signal power",
"topic": "NFM",
"kind": "theorem",
"q": "Find the output signal power of an FM receiver.",
"text": "The I/P signal to the IF carrier filter is $s_i(t)=A\\cos[\\omega_ct+k\\int_{-\\infty}^{t}m(\\lambda)d\\lambda]$. When the signal arrives at the O/P of the limiter, $s_2(t)=A_L\\cos[\\omega_ct+k\\int_{-\\infty}^{t}m(\\lambda)d\\lambda]$. We know $v_4(t)=\\alpha\\omega_c+\\alpha\\frac{d}{dt}\\phi(t)$. From eq. (i) and (ii), $\\phi(t)=k\\int_{-\\infty}^{t}m(\\lambda)d\\lambda$. The O/P of the discriminator $s_4(t)=\\alpha\\omega_c+\\alpha km(t)$. The baseband filter rejects the dc component and passes the signal component without distortion. $\\therefore$ O/P signal power $S_o=\\alpha^2k^2\\overline{m^2(t)}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fm-sig.png\" alt=\"FM output signal power, Pollob Sir note\">",
"src": "Pollob Sir note p25",
"defs": ""
},
{
"term": "Output noise of FM discriminator",
"topic": "NFM",
"kind": "theorem",
"q": "Show that $N_o=\\frac{8\\pi^2}{3}\\frac{\\alpha^2\\eta}{A^2}f_M^3$.",
"text": "To calculate the O/P noise power, the modulation is set to zero ($m(t)=0$) because FM o/p noise is almost independent of the message signal. The received signal consists of a carrier and additive white Gaussian noise limited by the IF filter. The noise can be resolved into 2 components: (i) $n_c(t)$ = noise in phase with the carrier (ii) $n_s(t)$ = noise in quadrature ($90^\\circ$ out of phase). After passing through the limiter, all amplitude variations are removed, so envelope noise is eliminated. At high I/P SNR, the phase deviation caused by noise is small, hence $\\theta(t)\\approx\\frac{n_s(t)}{A}$. Thus, only the quadrature noise component $n_s(t)$ affects the FM phase and contributes to O/P noise. The discriminator O/P is proportional to the time derivative of phase, so the noise at the discriminator O/P is $n_4(t)=\\frac{\\alpha}{A}\\frac{d}{dt}n_s(t)$. Differentiation in time corresponds to multiplication by $\\omega$ in frequency, so the noise power spectral density increases as $\\omega^2$. Therefore, the noise spectrum at the discriminator O/P is $G_{n4}(f)=\\frac{\\alpha^2\\omega^2}{A^2}\\eta$. The baseband filter passes frequencies only up to $f_M$. Hence the O/P noise power is obtained by integrating the noise spectrum over $-f_M$ to $+f_M$. The final expression for O/P noise power is $N_o=\\frac83\\frac{\\pi^2\\alpha^2\\eta}{A^2}f_M^3$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fm-noise.png\" alt=\"FM output noise power, Pollob Sir note\">",
"src": "Pollob Sir note p26 to p27",
"defs": "Output noise of FM discriminator"
},
{
"term": "FM output SNR",
"topic": "NFM",
"kind": "theorem",
"q": "Find the output SNR of FM.",
"text": "The O/P SNR of an FM system is obtained by dividing the O/P signal power ($S_o$) by the O/P noise power ($N_o$). $S_o=\\alpha^2k^2\\overline{m^2(t)}$, $N_o=\\frac{8\\pi^2}{3}\\frac{\\alpha^2\\eta}{A^2}f_M^3$, $\\therefore\\frac{S_o}{N_o}=\\frac{3}{4\\pi^2}\\frac{k^2\\overline{m^2(t)}}{f_M^2}\\frac{A^2/2}{\\eta f_M}$. For sinusoidal modulation, the FM signal is $s_i(t)=A\\cos\\left(\\omega_ct+\\frac{\\Delta f}{f_m}\\sin(2\\pi f_mt)\\right)$. We know $s_i(t)=A\\cos[\\omega_ct+k\\int_{-\\infty}^{t}m(\\lambda)d\\lambda]$, $\\therefore km(t)=2\\pi\\Delta f\\cos(2\\pi f_mt)$, $k^2\\overline{m^2(t)}=2\\pi^2(\\Delta f)^2$. Now, $\\frac{S_o}{N_o}=\\frac32\\left(\\frac{\\Delta f}{f_M}\\right)^2\\frac{A^2/2}{\\eta f_M}=\\frac32\\beta^2\\frac{S_i}{N_M}$, where $\\beta=\\frac{\\Delta f}{f_M}$, $S_i=\\frac{A^2}{2}$, $N_M=\\eta f_M$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fm-snr.png\" alt=\"FM output SNR, Pollob Sir note\">",
"src": "Pollob Sir note p27 to p28",
"defs": ""
},
{
"term": "Figure of merit of FM",
"topic": "NFM",
"kind": "theorem",
"q": "Find the figure of merit of FM.",
"text": "The figure of merit of FM is $\\gamma_{FM}=\\frac{S_o/N_o}{S_i/N_M}=\\frac32\\beta^2$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fm-fom.png\" alt=\"Figure of merit of FM, Pollob Sir note\">",
"src": "Pollob Sir note p28",
"defs": "Figure of merit of FM"
},
{
"term": "Comparison of FM and AM",
"topic": "NFM",
"kind": "theorem",
"q": "Compare the noise performance of FM and AM.",
"text": "A comparison between FM and conventional AM shows that FM provides better noise performance. For AM with 100% modulation, the figure of merit is $\\gamma_{AM}=\\frac13$ while for FM it is $\\gamma_{FM}=\\frac32\\beta^2$, where $\\beta$ = modulation index. Hence the performance ratio $\\frac{\\gamma_{FM}}{\\gamma_{AM}}=\\frac92\\beta^2$, showing that FM gives higher O/P SNR than AM. The improvement begins when $\\beta\\approx0.5$ to $0.6$, which marks the transition from narrowband to wideband FM. As $\\beta$ increases, FM performance improves further, but at the cost of increased bandwidth. According to Carson's rule, FM bandwidth is proportional to $\\beta$, and doubling the bandwidth improves SNR by about 6 dB. This advantage continues until noise becomes comparable to signal power, after which FM exhibits a threshold effect. Thus, FM allows a trade-off between bandwidth and noise performance, a feature not available in AM.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-fm-am.png\" alt=\"Comparison of FM and AM, Pollob Sir note\">",
"src": "Pollob Sir note p28 to p29",
"defs": ""
},
{
"term": "Pre-emphasis",
"topic": "NFM",
"kind": "definition",
"q": "Define pre-emphasis.",
"text": "It is the process of boosting the high-frequency components of the audio signal before applying it to the FM modulator. This is achieved using a preemphasis filter, which has a transfer function that rises with frequency. By increasing the power of the higher-frequency components, preemphasis compensates for the frequency-dependent increase in noise after demodulation. It allows the high-frequency components to be transmitted more effectively, improving their SNR without significantly increasing overall distortion of the signal.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-preemph.png\" alt=\"Pre-emphasis, Pollob Sir note\">",
"src": "Pollob Sir note p30",
"defs": "Pre-emphasis and de-emphasis"
},
{
"term": "De-emphasis",
"topic": "NFM",
"kind": "definition",
"q": "Define de-emphasis.",
"text": "It is applied at the receiver after the FM demodulator and involves a filter with a transfer characteristic that is the reciprocal of the preemphasis filter. The purpose of deemphasis is twofold: it restores the original spectral balance of the audio signal by undoing the preemphasis and simultaneously attenuates high-frequency noise introduced during transmission.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-deemph.png\" alt=\"De-emphasis, Pollob Sir note\">",
"src": "Pollob Sir note p30",
"defs": ""
},
{
"term": "SNR improvement using preemphasis",
"topic": "NFM",
"kind": "theorem",
"q": "Find the SNR improvement R due to pre-emphasis and de-emphasis.",
"text": "$R=\\frac{\\text{Noise O/P without deemphasis}}{\\text{Noise O/P with deemphasis}}=\\frac{(\\alpha/A)^2(4\\pi^2\\eta)\\int_{-f_M}^{f_M}f^2df}{(\\alpha/A)^2(4\\pi^2\\eta)\\int_{-f_M}^{f_M}f^2/|H_p(f)|^2df}=\\frac{f_M^3/3}{\\int_0^{f_M}f^2df/|H_p(f)|^2}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-snr-r.png\" alt=\"SNR improvement using pre-emphasis, Pollob Sir note\">",
"src": "Pollob Sir note p31",
"defs": "",
"slip": "The note stops before the final result. For the RC pre-emphasis filter $|H_p(f)|^2=1+(f/f_1)^2$, so $R=\\frac{(f_M/f_1)^3/3}{(f_M/f_1)-\\tan^{-1}(f_M/f_1)}$ (Yaad Bhai YB9). With $f_1=2.1$ kHz and $f_M=15$ kHz, R is about 4.7 (6.7 dB)."
},
{
"term": "Noise",
"topic": "NSRC",
"kind": "definition",
"q": "Define noise.",
"text": "Noise: Any unwanted introduction of energy tending to interfere with the proper reception and reproduction of transmitted signals.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-noise.png\" alt=\"Definition of noise, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p32",
"defs": "Noise"
},
{
"term": "External noise",
"topic": "NSRC",
"kind": "definition",
"q": "What is external noise?",
"text": "Noise is External or Internal. External noise: The various forms of noise created outside the receiver. (i) Atmospheric noise (ii) Extraterrestrial noise (iii) Industrial noise.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-external.png\" alt=\"External noise, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p32",
"defs": "External noise"
},
{
"term": "Internal noise",
"topic": "NSRC",
"kind": "definition",
"q": "What is internal noise?",
"text": "Internal noise: Noise created by any of the active or passive devices found in receivers. (i) Thermal agitation noise (ii) Shot noise (iii) Transit-time noise.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-internal.png\" alt=\"Internal noise, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p33",
"defs": "Internal noise"
},
{
"term": "Thermal agitation noise",
"topic": "TPSD",
"kind": "definition",
"q": "Define thermal agitation noise.",
"text": "The noise generated in a resistance component is random and is referred to as thermal agitation noise. It is due to the rapid and random motion of the molecules inside the component itself. It becomes apparent that the noise generated by a resistor is proportional to its absolute temperature, in addition to being proportional to the BW over which the noise is to be measured. Therefore, $P_n\\propto T\\delta f\\Rightarrow P_n=kT\\delta f$, where k = Boltzmann's constant = $1.38\\times10^{-23}$ J/K, T = absolute temperature (K = 273 + °C), $\\delta f$ = BW of interest, $P_n$ = maximum noise power O/P of a resistor.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-thermal-ag.png\" alt=\"Thermal agitation noise, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p33 to p34",
"defs": "Thermal agitation noise"
},
{
"term": "RMS noise voltage of a resistor",
"topic": "TPSD",
"kind": "theorem",
"q": "Show that $V_n=\\sqrt{4kT\\delta fR}$.",
"text": "Assume that $R_L$ is noiseless and is receiving the maximum noise power generated by R; under these conditions of maximum power transfer, $R_L$ must be equal to R. Then $P_n=\\frac{V^2}{R_L}=\\frac{V^2}{R}=\\frac{(V_n/2)^2}{R}=\\frac{V_n^2}{4R}$. $\\therefore V_n^2=4RP_n=4RkT\\delta f$, $\\therefore V_n=\\sqrt{4kT\\delta fR}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-vn.png\" alt=\"Resistance noise generator, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p34",
"defs": "RMS noise voltage of a resistor"
},
{
"term": "Addition of noise due to several sources",
"topic": "TPSD",
"kind": "theorem",
"q": "Find the noise voltage of resistors in series and in parallel.",
"text": "Let's assume there are 2 sources of thermal agitation noise generators in series: $V_{n1}=\\sqrt{4kT\\delta fR_1}$, $V_{n2}=\\sqrt{4kT\\delta fR_2}$. $\\therefore V_{eq}=\\sqrt{V_{n1}^2+V_{n2}^2}=\\sqrt{4kT\\delta f(R_1+R_2)}$, $V_{eq}=\\sqrt{4kT\\delta fR_{eq}}$, $\\therefore R_{eq}=R_1+R_2+\\dots$. To calculate the noise voltage due to several resistors in parallel, find the total resistance by standard methods, $R_{eq}=(R_1^{-1}+R_2^{-1}+\\dots)^{-1}$. This means that the total noise voltage is less than that due to any of the individual resistors, but the noise power remains constant.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-addition.png\" alt=\"Addition of noise due to several sources, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p35",
"defs": "",
"slip": "The boxed line $V_{eq}\\gg V_n$ at the bottom does not match the line above it. For resistors in parallel the total noise voltage is LESS than that of any single resistor (Kennedy p21); only the noise power stays constant."
},
{
"term": "Equivalent noise resistance of cascaded amplifiers",
"topic": "NF",
"kind": "theorem",
"q": "Find the equivalent noise resistance of a two-stage amplifier.",
"text": "It has a two-stage amplifier. $A_1$ = the gain of 1st stage, $A_2$ = gain of 2nd stage, $R_1$ = I/P noise resistance of 1st stage, $R_2$ = of 2nd stage, $R_3$ = O/P resistance. The rms noise voltage at the o/p due to $R_3$ is $V_{n3}=\\sqrt{4kT\\delta fR_3}$. The same noise voltage would be present at the O/P if there were no $R_3$ there. Instead $R_3'$ was present at the I/P stage 2, such that $V_{n3}'=\\frac{V_{n3}}{A_2}=\\frac{\\sqrt{4kT\\delta fR_3}}{A_2}=\\sqrt{4kT\\delta fR_3'}$, $\\therefore R_3'=\\frac{R_3}{A_2^2}$. So, when a noise resistance is 'transferred' from the O/P of a stage to its I/P, it must be divided by the square of the voltage gain of the stage. Now, the noise resistance actually present at the I/P of the second stage is $R_2$, so that the equivalent noise resistance at the I/P of the 2nd stage, due to the 2nd stage and the O/P resistance is $R_{eq}'=R_2+R_3'=R_2+\\frac{R_3}{A_2^2}$. Similarly, $R_2'=\\frac{R_{eq}'}{A_1^2}=\\frac{R_2}{A_1^2}+\\frac{R_3}{A_1^2A_2^2}$. $\\therefore R_{eq}=R_1+R_2'=R_1+\\frac{R_2}{A_1^2}+\\frac{R_3}{A_1^2A_2^2}+\\dots$",
"slides": "<img class=\"slide\" src=\"s/DF-pn-cascade.png\" alt=\"Noise of amplifying stages in cascade, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p36 to p37",
"defs": "Equivalent noise resistance of cascaded amplifiers",
"slip": "The note ends the series with $\\frac{R_n}{(n-1)!}$. The n-th term is $\\frac{R_n}{A_1^2A_2^2\\cdots A_{n-1}^2}$."
},
{
"term": "Calculation of noise figure",
"topic": "NF",
"kind": "theorem",
"q": "Derive the general expression for noise figure.",
"text": "Signal I/P voltage $V_{si}=V_s\\frac{R_t}{R_t+R_a}$. $\\therefore$ Signal I/P power $P_{si}=\\frac{V_{si}^2}{R_t}=\\frac{V_s^2R_t}{(R_a+R_t)^2}$. The noise I/P voltage $V_{ni}^2=4kT\\delta f\\frac{R_aR_t}{R_a+R_t}$. $\\therefore$ The noise I/P power $P_{ni}=\\frac{V_{ni}^2}{R_t}=\\frac{4kT\\delta fR_a}{R_a+R_t}$. The I/P signal-to-noise ratio will be $\\frac{S}{N_i}=\\frac{P_{si}}{P_{ni}}=\\frac{V_s^2R_t}{4kT\\delta fR_a(R_a+R_t)}$. O/P signal power $P_{so}=\\frac{V_{so}^2}{R_L}=\\frac{(AV_{si})^2}{R_L}=\\frac{A^2V_s^2R_t^2}{R_L(R_a+R_t)^2}$. $\\therefore$ The O/P signal-to-noise ratio will be $\\frac{S}{N_o}=\\frac{P_{so}}{P_{no}}=\\frac{A^2V_s^2R_t^2}{P_{no}R_L(R_a+R_t)^2}$. The general expression for the noise figure is $F=\\frac{S/N_i}{S/N_o}=\\frac{P_{no}R_L(R_a+R_t)}{4kT\\delta fR_aR_tA^2}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-nf-calc.png\" alt=\"Calculation of noise figure, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p39 to p41",
"defs": ""
},
{
"term": "Noise figure from equivalent noise resistance",
"topic": "NF",
"kind": "theorem",
"q": "Show that $F=1+R'_{eq}/R_a$.",
"text": "$R'_{eq}=R_{eq}-R_t$. $\\therefore R=R'_{eq}+\\frac{R_aR_t}{R_a+R_t}$. The equivalent noise voltage $V_{ni}=\\sqrt{4kT\\delta fR}$. $P_{no}=\\frac{V_{no}^2}{R_L}=\\frac{(AV_{ni})^2}{R_L}=\\frac{A^24kT\\delta fR}{R_L}$. $\\therefore F=\\frac{R_L(R_a+R_t)}{4kT\\delta fR_aR_tA^2}\\times\\frac{A^24kT\\delta fR}{R_L}=R\\frac{R_a+R_t}{R_aR_t}=\\left(R'_{eq}+\\frac{R_aR_t}{R_a+R_t}\\right)\\left(\\frac{R_a+R_t}{R_aR_t}\\right)=R'_{eq}\\left(\\frac{R_a+R_t}{R_aR_t}\\right)+1$. [when $R_t\\gg R_a$, noise is low, $\\frac{R_a+R_t}{R_t}\\approx\\frac{R_t}{R_t}\\approx1$] $\\therefore F=1+\\frac{R'_{eq}}{R_a}$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-nf-req.png\" alt=\"Noise figure from equivalent noise resistance, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p41",
"defs": "Noise figure from equivalent noise resistance"
},
{
"term": "Noise temperature",
"topic": "NF",
"kind": "theorem",
"q": "Show that $T_{eq}=T_0(F-1)$.",
"text": "$P_t=kT\\delta f\\Rightarrow P_1+P_2=kT_1\\delta f+kT_2\\delta f$, $\\therefore T_t=T_1+T_2$. We know, $F=1+\\frac{R'_{eq}}{R_a}=1+\\frac{kT_{eq}\\delta fR'_{eq}}{kT_0\\delta fR_a}$, $F=1+\\frac{T_{eq}}{T_0}$ [$R'_{eq}=R_a$]. $T_0$ = 17°C = 290 K, $T_{eq}$ = equivalent noise temperature of the amplifier or receiver whose noise figure is F. $\\Rightarrow T_0F=T_0+T_{eq}$, $\\therefore T_{eq}=T_0(F-1)$.",
"slides": "<img class=\"slide\" src=\"s/DF-pn-ntemp.png\" alt=\"Noise temperature, Pollob Sir note (Kennedy)\">",
"src": "Pollob Sir note p42",
"defs": "Equivalent noise temperature"
}
];
