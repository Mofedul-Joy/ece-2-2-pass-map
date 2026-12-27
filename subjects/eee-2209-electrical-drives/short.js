// Short Definitions and Formulas at a Glance for EEE 2209.
// Definition terms (t) match DEFS terms (defs.js) or OURS terms (ours.js) so "Full note" can jump to the card.
// Formulas are checked against Robin Sir (R*) and Sajjad Sir (S*) slides; any line not on our slides says so in w.
(function(){const R=String.raw;
window.SHORT={
groups:[
 {name:"Ring 1 · Core",note:"4 full questions: Q1 and Q2 from Section A, Q5 and Q6 from Section B. Learn these first.",topics:["STA","DRV","CAP","PZ","MEA","ERR","SPM","TRD","GEN","MOT"]},
 {name:"Ring 2 · 3rd question",note:"Completes 3 questions per section.",topics:["ALT","QM","PHO","DSP","TRF"]},
 {name:"Ring 3 · 4th question",note:"Good marks, only after rings 1 and 2.",topics:["OPA","IM"]},
 {name:"Rare topics",note:"Only in older papers.",topics:["CRO","DAQ"],other:1}],
names:{STA:"DC motor starters",CAP:"Capacitive transducer",MEA:"Measurement system and characteristics",ERR:"Errors and loading effect",TRD:"Transducers: strain gauge, RTD, thermocouple",MOT:"DC motor",GEN:"DC generator",SPM:"Special machines: universal, stepper",DSP:"Recorders, displays, analyzers",PHO:"Photoelectric transducers and encoders",TRF:"Transformer",ALT:"Alternator",QM:"DMM, VTVM, Q-meter",OPA:"Op-amp and bio amplifiers",IM:"Induction motor",PZ:"Piezoelectric transducer",CRO:"Oscilloscope, CRO",DAQ:"PC based data acquisition",DRV:"Electrical drives"},
defs:{
STA:[
 {t:"Starter",s:R`At start the armature is not rotating, so back emf is zero and only the very small $R_a$ limits current. A resistance in series with the armature limits the current until back emf builds up.`}],
CAP:[
 {t:"Capacitive transducer",s:R`Works on change in capacitance $C=\epsilon A/d$ caused by change in overlapping area, distance between plates, or dielectric constant.`,core:1},
 {t:"Variation of dielectric constant",s:R`$\Delta C=\epsilon_0\frac{wx}{d}[\epsilon_r-1]$: change in capacitance is proportional to the displacement.`,core:1}],
MEA:[
 {t:"Measurement",s:R`An act or the result of a comparison between the quantity and a predefined standard.`},
 {t:"Instrumentation",s:R`Use of instruments as a physical means of determining quantities or variables.`},
 {t:"Accuracy",s:R`Closeness with which an instrument reading approaches the true value of the quantity being measured.`},
 {t:"Precision",s:R`Precise means clearly and sharply defined: successive readings do not differ.`},
 {t:"Sensitivity",s:R`Ratio of the magnitude of the output signal to the input signal, $\Delta q_0/\Delta q_i$.`},
 {t:"Reproducibility",s:R`Closeness with which a given input may be measured over and over again, over a period of time.`},
 {t:"Drift",s:R`Gradual change in the measurement output over time, even when the input remains constant.`},
 {t:"Static error",s:R`Difference between the measured value and the true value: $\delta A=A_m-A_t$.`},
 {t:"Dead zone",s:R`Largest change of input quantity for which there is no output of the instrument.`},
 {t:"Dead time",s:R`Time before the instrument begins to respond after the measurand has changed.`},
 {t:"Resolution",s:R`Smallest measurable input change. Threshold: smallest measurable input.`},
 {t:"True value",s:R`Average of an infinite number of measured values when the average deviation tends to zero.`},
 {t:"Static characteristics",s:R`Criteria for quantities that are constant or vary slowly with time: accuracy, sensitivity, reproducibility, drift, static error, dead zone.`}],
ERR:[
 {t:"Loading effect",s:R`Extraction of energy from the system by the measurement system distorts the original signal. This distortion is loading effect.`},
 {t:"Types of error",s:R`Gross (human mistakes), systematic (instrumental, environmental, observational), random (unknown causes).`},
 {t:"Limiting error",s:R`Deviation from the nominal value, specified by the manufacturer: $A_a=A_s\pm\delta A$.`,core:1},
 {t:"Random error",s:R`Unpredictable variations from unknown causes. They affect precision rather than accuracy.`,core:1}],
TRD:[
 {t:"Transducer",s:R`A device which converts energy from one form to another.`},
 {t:"Sensor and transducer",s:R`Sensor detects and responds to a physical change. Transducer converts one form of energy to another.`},
 {t:"Primary and secondary transducers",s:R`Primary: directly senses the quantity (thermocouple). Secondary: converts the primary output into a useful electrical signal.`},
 {t:"Active and passive transducers",s:R`Active: no external power source is required. Passive: needs an auxiliary source (potentiometer).`},
 {t:"Resistive transducer",s:R`Works by changing $L$, $A$ or $\rho$ in $R=\rho L/A$: potentiometer, strain gauge, RTD.`},
 {t:"Gauge factor",s:R`$G_f=\dfrac{\Delta R/R}{\Delta L/L}=1+2\nu$ when the resistivity change is neglected.`},
 {t:"Piezoresistive effect",s:R`Resistance of a stretched or compressed conductor changes because its length and diameter change.`},
 {t:"Thermoelectric transducer",s:R`Converts temperature changes into an electrical signal (thermocouple, Seebeck effect).`},
 {t:"Seebeck effect",s:R`Two different metals joined at two junctions at different temperatures generate an emf.`},
 {t:"Resistance thermometer (RTD)",s:R`Pure metal (platinum) resistor whose resistance rises nearly linearly with temperature.`},
 {t:"LVDT",s:R`The most widely used inductive transducer to translate linear motion into electric signal.`}],
MOT:[
 {t:"Back emf",s:R`Voltage induced in the rotating armature that opposes the applied voltage. It makes the motor self-regulating.`},
 {t:"Condition for maximum power",s:R`Gross mechanical power is maximum when $E_b=V/2$.`},
 {t:"Fleming's left-hand rule",s:R`Index finger = field, middle finger = current, thumb = force on the conductor.`,core:1}],
GEN:[
 {t:"Faraday's law",s:R`Whenever a conductor is placed in a varying magnetic field, an e.m.f. is induced.`},
 {t:"Armature reaction",s:R`The armature flux reduces the field flux: field distortion, neutral plane shift, voltage drop.`},
 {t:"EMF equation of dc generator",s:R`$E_g=\dfrac{\phi ZNP}{60a}$, $a=2$ wave, $a=P$ lap.`},
 {t:"Commutator and brushes",s:R`Commutator periodically changes the current direction between rotor and external circuit. Brushes collect the current from the commutator.`},
 {t:"Generator",s:R`An electrical machine which converts mechanical energy to electrical energy.`,core:1}],
SPM:[
 {t:"Universal motor",s:R`A series motor that runs at about the same speed and output on DC or single phase AC.`},
 {t:"Step angle",s:R`Angle the shaft rotates for each command pulse: $\beta=360^\circ/(mN_r)$.`},
 {t:"Stepper motor",s:R`A motor that rotates in a series of small angular steps, instead of continuously.`}],
DSP:[
 {t:"Spectrum analyzer",s:R`Measures amplitude of an input signal versus frequency over the full range of the instrument.`},
 {t:"Recorder",s:R`Instrument that gives a continuous, permanent record of measurements over time.`},
 {t:"Logic analyzer",s:R`Captures and displays multiple signals from a digital system or digital circuit.`,core:1}],
PHO:[
 {t:"Photoelectric transducer",s:R`Converts the light energy into electrical energy.`},
 {t:"Digital encoding transducer",s:R`Converts linear or rotary displacement directly into digital form without an A/D converter.`,core:1},
 {t:"Photovoltaic effect",s:R`Light makes the free electrons of the semiconductor move and a current flows. Photovoltaic cell is an active transducer.`,core:1}],
TRF:[
 {t:"Transformer",s:R`A static apparatus that transfers electric power from one circuit to another at the same frequency.`},
 {t:"EMF equation of transformer",s:R`$E_1=4.44fN_1\Phi_m$, $E_2=4.44fN_2\Phi_m$.`},
 {t:"Transformer parameters",s:R`$R_0$, $X_0$ from the OC test; $R_{01}$, $X_{01}$ from the SC test.`},
 {t:"Condition for maximum efficiency",s:R`Copper loss = iron loss.`},
 {t:"Equivalent resistance, reactance and impedance",s:R`$R_{01}=R_1+R_2/K^2$ referred to primary, $R_{02}=R_2+K^2R_1$ referred to secondary.`}],
ALT:[
 {t:"Alternator",s:R`A synchronous machine used to convert mechanical power to ac electric power.`},
 {t:"Synchronization of alternator",s:R`Connecting an alternator in parallel with another or with bus-bars: same voltage, frequency and phase.`}],
QM:[
 {t:"Q-meter",s:R`Measures the quality (storage) factor of a circuit at radio frequencies.`},
 {t:"DMM and VTVM",s:R`DMM works as a digital voltmeter. VTVM uses a vacuum tube to amplify the measured voltage.`},
 {t:"Q factor",s:R`$Q=\omega_0L/R=E_c/E$: the capacitor voltmeter reads Q directly.`}],
OPA:[
 {t:"Chopper amplifier",s:R`Converts DC input to AC, amplifies it, and converts it back to DC to reduce drift.`},
 {t:"Bio amplifier",s:R`Increases the amplitude of low-level bioelectric signals for analysis.`,core:1},
 {t:"Instrumentation amplifier",s:R`3 op-amp circuit with high gain, high CMRR and high input impedance.`,core:1}],
IM:[
 {t:"Rotating magnetic field",s:R`3-phase stator gives a flux of constant value $1.5\Phi_m$ rotating at $N_s=120f/P$.`},
 {t:"Slip",s:R`$s=\dfrac{N_s-N}{N_s}$: difference between synchronous and rotor speed, as a fraction of $N_s$.`},
 {t:"Starting torque",s:R`Torque developed by the motor at the instant of starting.`,core:1},
 {t:"Double field revolving theory",s:R`Alternating flux = two half-size fluxes rotating in opposite directions. At start $T_f=T_b$, so no starting torque.`,core:1}],
PZ:[
 {t:"Piezoelectric effect",s:R`Mechanical strain gives a voltage; an applied voltage changes the dimensions.`},
 {t:"Piezoelectric crystal",s:R`A material that exhibits the piezoelectric effect (quartz, Rochelle salt, barium titanate).`},
 {t:"Voltage sensitivity of a piezoelectric crystal",s:R`$g=\dfrac{E_0/t}{P}$: field in the crystal per unit pressure.`}],
CRO:[
 {t:"CRO",s:R`Instrument for measurement and analysis of waveforms; a very fast X-Y plotter.`}],
DAQ:[
 {t:"PC based data acquisition",s:R`A personal computer collects, processes and analyzes data from sensors.`}],
DRV:[
 {t:"Electrical drive",s:R`A system that controls the motion of a machine with an electric motor as the prime mover.`}]},
formulas:{
STA:[
 {n:"Starting current",f:R`I_{st}=\frac{V}{R_a}\ \text{(no starter)},\qquad I_{st}=\frac{V}{R_a+R}\ \text{(with starter)}`,w:R`At start $E_b=0$. $R$ = starter resistance. From $V=E_b+I_aR_a$ (R2 p9) with $E_b=0$.`}],
CAP:[
 {n:"Capacitance",f:R`C=\frac{\epsilon A}{d}=\frac{\epsilon_r\epsilon_0A}{d},\quad \epsilon_0=8.85\times10^{-12}\,\text{F/m}`,w:R`$A$ = overlapping area of plates, $d$ = distance between plates (S6 p2).`},
 {n:"Diaphragm moves (only $d$ changes)",f:R`\frac{C_2}{C_1}=\frac{d_1}{d_2},\qquad C_2=C_1\frac{d_1}{d_2},\quad d_2=d_1-\text{deflection}`,w:R`S6 p10: 370 pF, 3.5 mm to 2.9 mm gives 446.5 pF.`},
 {n:"Dielectric moves by $x$",f:R`C=\epsilon_0\frac{w}{d}[l_1+\epsilon_rl_2],\qquad \Delta C=\epsilon_0\frac{wx}{d}(\epsilon_r-1)`,w:R`$w$ = plate width, $l_2$ = length with dielectric. $\Delta C\propto x$ (S6 p7).`}],
MEA:[
 {n:"Static sensitivity",f:R`S=\frac{\Delta q_0}{\Delta q_i},\qquad \text{deflection factor}=\frac{\Delta q_i}{\Delta q_0}`,w:R`Output change over input change (S2 p5, Example 2.12: 3 mm / 7 Ω = 0.429 mm/Ω).`},
 {n:"Resolution",f:R`\text{1 division}=\frac{\text{full scale}}{\text{no. of divisions}},\quad \text{resolution}=\text{readable fraction}\times\text{1 division}`,w:R`S2 p18: 200 V, 100 div, 1/10 div readable gives 0.2 V.`}],
ERR:[
 {n:"Static error and correction",f:R`\delta A=A_m-A_t,\qquad \delta C=A_t-A_m=-\delta A`,w:R`$A_m$ = measured, $A_t$ = true value (S2 p12, p14).`},
 {n:"Relative error",f:R`\epsilon_r=\frac{\delta A}{A_t},\quad \%\epsilon_r=\epsilon_r\times100,\quad A_t=\frac{A_m}{1+\epsilon_r}`,w:R`Error as a fraction of f.s.d. $=\delta A/\text{full scale}$ (S2 p13, p15).`},
 {n:"Limiting error",f:R`A_a=A_s\pm\delta A,\qquad \epsilon_r=\frac{\delta A}{A_s}`,w:R`$A_s$ = nominal value. Limiting % error at reading $A$: $\delta A/A$, so it grows for small readings (S3 p2 to p3).`},
 {n:"Combined limiting error",f:R`X=x_1\pm x_2:\ \frac{\delta X}{X}=\pm\left[\frac{x_1}{X}\frac{\delta x_1}{x_1}+\frac{x_2}{X}\frac{\delta x_2}{x_2}\right]\qquad X=x_1x_2\ \text{or}\ \frac{x_1}{x_2}:\ \frac{\delta X}{X}=\pm\left[\frac{\delta x_1}{x_1}+\frac{\delta x_2}{x_2}\right]`,w:R`Power: $X=x^n$ gives $n\,\delta x/x$; $X=x_1^nx_2^m$ gives $n\frac{\delta x_1}{x_1}+m\frac{\delta x_2}{x_2}$ (S3 p4 to p12).`},
 {n:"Loading effect",f:R`E_L=\frac{E_0}{1+Z_0/Z_L},\qquad \text{loading error}=\frac{E_L-E_0}{E_0}\times100\%`,w:R`$E_0$ = open circuit (Thevenin) voltage, $Z_0$ = output impedance, $Z_L$ = meter resistance. Accuracy = 100 $-$ |% loading error| (S2 p23, p26).`},
 {n:"Voltmeter resistance",f:R`Z_L=\text{sensitivity }(\Omega/\text{V})\times\text{range (V)}`,w:R`S2 p24: 2000 Ω/V on the 10 V scale gives 20 kΩ.`}],
TRD:[
 {n:"Resistance",f:R`R=\frac{\rho L}{A}`,w:R`$\rho$ = resistivity, $L$ = length, $A$ = area (S4 p12).`},
 {n:"Gauge factor",f:R`G_f=\frac{\Delta R/R}{\Delta L/L}=1+2\nu+\frac{\Delta\rho/\rho}{\epsilon}\approx1+2\nu,\qquad \frac{\Delta R}{R}=G_f\,\epsilon`,w:R`$\epsilon=\Delta L/L$ = strain, $\nu$ = Poisson's ratio (S5 p6 to p7).`},
 {n:"Stress and force (strain gauge)",f:R`\epsilon=\frac{\Delta R/R}{G_f},\quad \sigma=E\,\epsilon,\quad F=\sigma A,\quad \Delta L=\epsilon L`,w:R`$E$ = Young's modulus. Hooke's law: textbook, not on the S5 slides.`},
 {n:"Potentiometer",f:R`e_0=\frac{x_i}{x_t}e_i,\qquad e_0=\frac{\theta_i}{\theta_{total}}e_i`,w:R`$x_t$ = total length, $\theta_{total}$ = total rotation (S4 p8, p13, p15).`},
 {n:"RTD",f:R`R_T=R_0[1+\alpha(T-T_0)],\qquad R_0=\frac{L}{\sigma_0S}`,w:R`$\alpha$ = temperature coefficient, $\sigma_0$ = conductivity at $T_0$, $S=\pi d^2/4$ = wire area (S5 p15). $\alpha$ must be the value at $T_0$. Platinum 0.003926 is at 0°C, so use $T_0=0$°C with it.`},
 {n:"Thermocouple",f:R`emf=(\alpha_a-\alpha_b)(T_2-T_1)=\alpha_{ab}(T_2-T_1)`,w:R`$\alpha_{ab}$ = Seebeck coefficient, $T_1$ reference, $T_2$ measuring end (S5 p11).`},
 {n:"LVDT output",f:R`e_0=\frac{x}{x_{max}}\,e_{max}`,w:R`Output is linear in core displacement $x$ over the range. Textbook (not on our slides).`}],
MOT:[
 {n:"Voltage equation",f:R`V=E_b+I_aR_a,\qquad I_a=\frac{V-E_b}{R_a}`,w:R`Shunt motor: line current $I=I_a+I_{sh}$, $I_{sh}=V/R_{sh}$ (R2 p8 to p9).`},
 {n:"Back emf",f:R`E_b=\frac{\phi ZNP}{60a}\propto\phi N`,w:R`Same form as the generator emf (R2 p12: $E_b=N\Phi/K$).`},
 {n:"Speed and torque",f:R`N=K\frac{V-I_aR_a}{\phi},\qquad T_a\propto\phi I_a`,w:R`So $\frac{N_2}{N_1}=\frac{E_{b2}}{E_{b1}}\cdot\frac{\phi_1}{\phi_2}$ (R2 p12).`},
 {n:"Speed from torque",f:R`\omega=\frac{V}{k\phi}-\frac{R_a}{(k\phi)^2}T_a`,w:R`More load torque gives less speed (2025 Q2(b)). Textbook form.`},
 {n:"Power",f:R`VI_a=E_bI_a+I_a^2R_a,\qquad P_m=E_bI_a\ \text{max when}\ E_b=\frac V2`,w:R`$E_bI_a$ = mechanical power developed (R2 p9 to p10).`},
 {n:"Back emf 98% of $V$, flux up 1%",f:R`I_{a1}R_a=0.02V,\quad E_{b2}=1.01E_{b1}\ \text{at the first instant}\Rightarrow I_{a2}R_a=V-0.9898V=0.0102V`,w:R`Speed cannot change at once, so $E_b$ rises with flux. $I_a$ falls to about 51% (Yaad Bhai Y2 p16).`}],
GEN:[
 {n:"EMF equation",f:R`E_g=\frac{Z}{a}\times\frac{\phi PN}{60}`,w:R`$Z$ = slots x conductors per slot, $a=2$ wave, $a=P$ lap, $N$ in rpm (R1 p21).`},
 {n:"Shunt generator",f:R`I_a=I_L+I_{sh},\quad I_{sh}=\frac{V}{R_{sh}},\quad E_g=V+I_aR_a+\text{brush drop}`,w:R`Terminal voltage $V=E-I_aR_a$ (R1 p22).`},
 {n:"Long shunt compound",f:R`I_{sh}=\frac{V}{R_{sh}},\quad I_a=I_L+I_{sh},\quad E_g=V+I_a(R_a+R_{se})+\text{brush drop}`,w:R`R1 p26 (iv) checks: 50 A, 500 V gives 506.16 V.`},
 {n:"Short shunt compound",f:R`V_{sh}=V+I_LR_{se},\quad I_{sh}=\frac{V_{sh}}{R_{sh}},\quad I_a=I_L+I_{sh},\quad E_g=V_{sh}+I_aR_a+\text{brush drop}`,w:R`R1 p26 (iii) checks: 30 A, 220 V gives 232.56 V. Brush drop = 2 x (V per brush).`},
 {n:"Number of conductors",f:R`Z=\frac{60\,a\,E_g}{\phi NP}`,w:R`From the emf equation. 2025 Q1(d): 505.58 V, wave, 1200 rpm, 0.02 Wb, 4 poles gives 632.`},
 {n:"Maximum efficiency",f:R`I_L^2R_a=W_c,\qquad I_L=\sqrt{W_c/R_a}`,w:R`Variable loss = constant loss (Senior note N8 p17 to 18).`},
 {n:"Same field, new speed or voltage",f:R`\frac{E_{g2}}{E_{g1}}=\frac{N_2}{N_1}\ (\text{same }\phi)`,w:R`For 2024 1(c): change speed or field current to get the new open circuit voltage.`}],
SPM:[
 {n:"Step angle",f:R`\beta=\frac{N_s-N_r}{N_s\,N_r}\times360^\circ=\frac{360^\circ}{m\,N_r}`,w:R`$N_s$ = stator poles, $N_r$ = rotor teeth, $m$ = stator phases (R7 p4).`},
 {n:"Resolution",f:R`\text{steps per revolution}=\frac{360^\circ}{\beta}`,w:R`R7 p4. For $\beta=20^\circ$: 18 steps per revolution.`}],
DSP:[],
PHO:[
 {n:"Absolute encoder",f:R`\text{positions}=2^n,\qquad \text{resolution}=\frac{360^\circ}{2^n}\ \text{(rotary)}`,w:R`$n$ = number of tracks (bits). S8 p20: 3 bits give 8 positions 000 to 111. 4 bits give 16 positions, 22.5° each.`}],
TRF:[
 {n:"EMF equation",f:R`E_1=4.44fN_1\Phi_m=4.44fN_1B_mA,\qquad E_2=4.44fN_2\Phi_m`,w:R`$\Phi_m=B_mA$, $f$ = supply frequency (R4 p12).`},
 {n:"Transformation ratio",f:R`K=\frac{E_2}{E_1}=\frac{N_2}{N_1},\qquad V_1I_1=V_2I_2,\ \frac{I_2}{I_1}=\frac1K`,w:R`$K>1$ step-up, $K<1$ step-down (R4 p13). Full load current $=\text{kVA}\times1000/V$.`},
 {n:"Referred values",f:R`R_{01}=R_1+\frac{R_2}{K^2},\qquad R_{02}=R_2+K^2R_1`,w:R`Same rule for $X$ and $Z$ (R4 p17).`},
 {n:"Maximum efficiency",f:R`I_1^2R_{01}=W_i,\qquad I_2=\sqrt{\frac{W_i}{R_{02}}}`,w:R`Copper loss = iron loss (class note O1 p15).`},
 {n:"Secondary voltage on load",f:R`V_2=E_2-I_2(R_{02}\cos\phi_2+X_{02}\sin\phi_2)`,w:R`Lagging p.f. Use minus $X_{02}\sin\phi_2$ for leading. 2025 Q4(c) gives 377.8 V. Textbook.`},
 {n:"Open circuit test",f:R`\cos\phi_0=\frac{W_0}{V_1I_0},\ I_w=I_0\cos\phi_0,\ I_\mu=I_0\sin\phi_0,\ R_0=\frac{V_1}{I_w},\ X_0=\frac{V_1}{I_\mu}`,w:R`Done on the LV side; gives core loss and $R_0$, $X_0$ (R4 p19 to p20). Refer to HV by multiplying by $K^2$.`},
 {n:"Short circuit test",f:R`R_{01}=\frac{W_{sc}}{I_1^2},\quad Z_{01}=\frac{V_{sc}}{I_1},\quad X_{01}=\sqrt{Z_{01}^2-R_{01}^2}`,w:R`Done on the HV side; gives full load Cu loss (R4 p20).`}],
ALT:[
 {n:"Frequency and speed",f:R`f=\frac{PN}{120},\qquad N_s=\frac{120f}{P}`,w:R`Synchronizing: same voltage, same frequency $PN/120$, same phase as the bus-bars (R6 p4).`}],
QM:[
 {n:"Q factor",f:R`Q=\frac{E_c}{E}=\frac{\omega_0L}{R}=\frac{1}{\omega_0CR}`,w:R`At resonance $X_L=X_C$, $\omega_0=1/\sqrt{LC}$. The meter across C reads Q (S11 p19 to p21).`}],
OPA:[
 {n:"Difference amplifier",f:R`v_o=\frac{R_2}{R_1}(v_2-v_1)\quad\text{when}\ \frac{R_1}{R_2}=\frac{R_3}{R_4}`,w:R`S9 p5, Eq 5.20.`},
 {n:"Instrumentation amplifier",f:R`v_o=\frac{R_2}{R_1}\left(1+\frac{2R_3}{R_4}\right)(v_2-v_1)`,w:R`$R_4$ = gain resistor between the two input op-amps (S9 p9). Gain 16: pick $R_2/R_1$ and $R_3/R_4$ to make the product 16.`},
 {n:"Log amplifier",f:R`V_0=-nV_T\ln\left(\frac{V_i}{R_1I_s}\right)`,w:R`Diode in feedback, $R_1$ at input; $n$, $V_T$, $I_s$ are diode constants (S9 p14 to p15).`},
 {n:"Antilog amplifier",f:R`V_0=-I_sR_1\,e^{V_i/(nV_T)}`,w:R`Diode at input, $R_1$ in feedback (Yaad Bhai Z9 p14).`}],
IM:[
 {n:"Synchronous speed and slip",f:R`N_s=\frac{120f}{P},\quad s=\frac{N_s-N}{N_s},\quad N=N_s(1-s)`,w:R`R5 p7, p18.`},
 {n:"Rotor frequency, emf, reactance",f:R`f_r=sf,\qquad E_r=sE_2,\qquad X_r=sX_2`,w:R`$E_2$, $X_2$ at standstill ($s=1$) (R5 p22).`},
 {n:"Rotor current",f:R`I_r=\frac{sE_2}{\sqrt{R_2^2+(sX_2)^2}}`,w:R`R5 p23.`},
 {n:"Torque",f:R`T=\frac{k\Phi sE_2R_2}{R_2^2+(sX_2)^2},\qquad T_{st}=\frac{k_1E_2^2R_2}{R_2^2+X_2^2}`,w:R`R5 p19, p23.`},
 {n:"Maximum torque",f:R`R_2=sX_2,\qquad s_b=\frac{R_2}{X_2}`,w:R`Max torque does not depend on $R_2$; adding rotor resistance raises starting torque (R5 p24).`}],
PZ:[
 {n:"Charge and voltage sensitivity",f:R`Q=dF,\quad g=\frac{\mathcal E}{p},\quad d=\epsilon_0\epsilon_rg,\quad E_0=g\,t\,p,\quad C_p=\frac{\epsilon_0\epsilon_rA}{t}`,w:R`$p$ = pressure, $t$ = crystal thickness, $\mathcal E$ = field. Textbook (Sawhney), not on our S7 slides.`}],
CRO:[
 {n:"Lissajous pattern",f:R`\frac{f_y}{f_x}=\frac{\text{no. of horizontal tangencies}}{\text{no. of vertical tangencies}}`,w:R`Textbook, not on our S14 slides.`}],
DAQ:[
 {n:"Moving average filter",f:R`y[i]=\frac1M\sum_{j=0}^{M-1}x[i+j]`,w:R`$M$ = number of points averaged (S13 p11).`}],
DRV:[]}
};})();
