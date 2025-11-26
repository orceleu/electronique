const common_emitter_amplifier = {
  img: "/schematics/common-emitter-amp.jpg",
  text: `Understanding the Common Emitter Amplifier: The Complete Guide
Analog electronics relies on fundamental configurations, and the Common Emitter Amplifier is undoubtedly the most essential one to master. Whether you are a student or a hobbyist, understanding this circuit is the key to designing high-performance audio systems and signal processing circuits.

What you'll learn
What is a Common Emitter Amplifier?
The Transistor Amplifier and Biasing
Circuit Analysis: Components and Formulas
Gain and Phase Inversion
Voltage Gain Formula
Practical Exercises
What is a Common Emitter Amplifier?
common emitter amplifier
The most common amplifier configuration for an NPN transistor is the Common Emitter amplifier circuit. Why this name? Simply because the emitter of the transistor is the common point (usually connected to ground or a reference) for both the input signal and the output signal.

This configuration is famous for offering high voltage gain and current gain, making it a preferred choice for small signal amplification.

The Transistor Amplifier and Biasing
Transistor amplifiers amplify an alternating (AC) input signal that oscillates between a maximum positive value and an opposite negative value. It is therefore necessary to "pre-set" the configuration of a common emitter amplifier circuit so that a Bipolar Junction Transistor (BJT) can operate between these two maximum values. This pre-setting is achieved through a process called biasing.

Biasing is very important in amplifier design because it establishes the correct operating conditions for the transistor amplifier, making it ready to receive signals and thereby reducing any distortion of the output signal.

The Role of the Load Line
Furthermore, the use of a static load line (or DC load line) plotted on the output characteristics curves of an amplifier allows us to visualize all possible operating points of the transistor, from the fully "ON" state (saturation) to the fully "OFF" state (cutoff).

This allows us to determine the quiescent operating point, called the Q-point.. Ideally, this point should be located in the middle of the load line to allow for maximum signal excursion without clipping.

The goal of any small signal amplifier is to amplify the entire input signal with the minimum possible distortion on the output signal; in other words, the output signal must be an exact reproduction of the input signal, but larger (amplified).

Circuit Analysis: Components and Formulas
To stabilize the circuit and ensure proper operation, we typically use voltage divider biasing . Here are the key elements:

1. The Voltage Divider (R1 and R2 )
These two resistors set the voltage at the base of the transistor (VB ). They ensure that the transistor remains conductive (turned on).

VB =VCC×(R2 / (R1 + R2))

2. The Emitter (RE ) (R4) and Collector (RC ) (R3) Resistors
The resistance RC controls the gain and the output voltage. The resistance RE is crucial for the thermal stability of the circuit, preventing the Q-point from drifting if the transistor heats up.

To calculate the emitter current (IE), we use the voltage at the emitter (VE = VB - 0.7V for a silicon transistor):

IE = VE/RE

3. Coupling and Bypass Capacitors
Cin (C2) and Cout (connected to Vout) (Coupling Capacitors): These capacitors block direct current (DC) but allow the alternating signal (AC) to pass. They isolate the amplifier from previous and subsequent stages.

CE (Bypass Capacitor): Placed in parallel with RE, it allows the AC signal to bypass the emitter resistor. This significantly increases the voltage gainfor AC signals while maintaining the DC stability provided by RE.

Gain and Phase Inversion
A unique characteristic of the Common Emitter amplifier is phase inversion. When the input voltage increases, the output voltage decreases, and vice versa. There is a 180-degree (180° or π radians) phase shift between the input and the output.

Voltage Gain Formula (AV)
Voltage gain is the ratio between the output voltage (Vout) and the input voltage (Vin).
If the bypass capacitor CE is present, the gain is approximately the ratio between the collector resistance and the internal emitter resistance (r'e):

AV= - (RC/r'e)

(The minus sign indicates the phase inversion).

Practical Exercises
To validate your knowledge of the Common Emitter amplifier, try solving these two exercises.

Exercise 1: DC Analysis
Data:

VCC = 12V
R1 = 10 kΩ, R2 = 2.2 kΩ
RE = 1 kΩ
VBE = 0.7V (Silicon Transistor)
Question:

Calculate the base voltage (VB) and the emitter current (IE).

Answer:
Calculate VB (Voltage Divider):

VB = 12V × (2.2kΩ / (10kΩ + 2.2kΩ)) = 12V × 0.18 = 2.16V

Calculate VE:

VE = VB − 0.7V = 2.16V − 0.7V = 1.46V

Calculate IE:

IE = VE / RE = 1.46V / 1000Ω = 1.46 mA

Exercise 2: AC Gain Calculation
Data:

Using the values from the previous exercise, IE ≈ 1.46 mA.
Collector resistance RC = 3.3 kΩ.
Internal dynamic emitter resistance estimated by r′e = 25mV / IE.
Question:

Calculate the voltage gain (Av) of the circuit (with the bypass capacitor present).

Answer:
Calculate r′e:

r′e = 25mV / 1.46mA ≈ 17.1 Ω

Calculate Gain Av:

Av = −RC / r′e = −3300Ω / 17.1Ω ≈ −192.9

The circuit therefore amplifies the input signal approximately 193 times, with a phase inversion.

Summary
The Common Emitter Amplifier is a pillar of analog electronics. Here is what you need to remember for your projects:

Configuration: The emitter is common to both input and output.
Biasing: Essential for fixing the Q-Point and avoiding distortion (clipping).
Gain: It offers high voltage and current gain.
Phase Shift: The output signal is inverted by 180° relative to the input.
Key Components: The voltage divider for biasing and the emitter bypass capacitor to maximize gain.
`,
};
const common_collector_amplifier = {
  img: "/schematics/common-collector-amplifier.jpg",
  text: `Understanding the Common Collector Amplifier: The Complete Guide
Among the three major BJT amplifier configurations, the Common Collector Amplifier, also known as the Emitter Follower, is widely used thanks to its high input impedance, low output impedance, and excellent buffering capability. Whether you are designing audio stages, sensors, or interface circuits, mastering this configuration is essential.

What you'll learn
What is a Common Collector Amplifier?
The Emitter Follower and Biasing
Circuit Analysis: Components and Formulas
Voltage Gain and Impedance
Voltage Gain Formula
Practical Exercises
What is a Common Collector Amplifier?
common collector amplifier
The Common Collector amplifier gets its name because the collector terminal is the point shared between the input and the output. The output is taken from the emitter, which “follows” the input voltage, hence the name Emitter Follower.

This configuration provides unity voltage gain (close to 1) but delivers high current gain and excellent impedance matching. It is ideal whenever a circuit requires driving a low-impedance load from a high-impedance source.

The Emitter Follower and Biasing
Like any transistor amplifier, the emitter follower requires correct biasing to operate in its linear region. The goal is to set the transistor so that the output can reproduce the entire AC signal without distortion.

The biasing ensures the transistor stays in the active region, avoiding cutoff and saturation. This stability is crucial to prevent signal clipping and to guarantee a faithful reproduction of the input waveform.

The Role of the Load Line
The DC load line helps us visualize how the transistor behaves between its ON and OFF states. By selecting a proper Q-point, usually centered on the load line, we ensure maximum output swing without distortion.

Because the emitter follower amplifies current rather than voltage, the Q-point selection is essential for ensuring linearity and thermal stability.

Circuit Analysis: Components and Formulas
A typical Common Collector amplifier uses voltage divider biasing to set the base voltage. Here are the essential elements:

1. The Voltage Divider (R1 and R2)
These resistors create the base voltage (VB). This ensures the transistor remains in active mode during the whole signal cycle.

VB =VCC×(R2 / (R1 + R2))

2. The Emitter Resistor (RE)
The resistor RE stabilizes the current and defines the output voltage. The emitter voltage is:

VE = VB − 0.7V

The emitter current is then calculated using Ohm’s law:

IE = VE/ RE

3. Coupling and Bypass Capacitors
Cin (C2) and Cout (Coupling Capacitors): They allow AC signals to pass while blocking DC components, preventing shifts in bias from previous or next stages.

CE (Bypass Capacitor): Placed in parallel with RE. It increases AC gain by reducing the AC emitter resistance, enhancing current amplification.

Voltage Gain and Impedance
Unlike the Common Emitter amplifier, the Common Collector does not invert the signal. The output is almost in phase with the input.

While the voltage gain is slightly less than 1, the configuration provides:

Very high input impedance
Very low output impedance
Excellent current amplification
Voltage Gain Formula (AV)
The voltage gain is the ratio between output voltage (Vout) and input voltage (Vin).
With the bypass capacitor present, the gain is approximately:

AV ≈ r'e / (r'e + RE)

(Since RE dominates, the gain is slightly below 1.)

Practical Exercises
Test your understanding with these exercises.

Exercise 1: DC Analysis
Data:

VCC = 12V
R1 = 47 kΩ, R2 = 10 kΩ
RE = 1 kΩ
VBE = 0.7V (Silicon Transistor)
Question:

Calculate the base voltage (VB) and the emitter current (IE).

Answer:
Calculate VB (Voltage Divider):

VB = 12V × (10kΩ / (47kΩ + 10kΩ)) = 12V × 0.175 =2.1V

Calculate VE:

VE = VB − 0.7V = 2.1V − 0.7V = 1.4V

Calculate IE:

IE = VE / RE = 1.4V / 1000Ω = 1.4 mA

Exercise 2: Voltage Gain Calculation
Data:

Using the previous result: IE ≈ 1.4 mA.
Internal dynamic emitter resistance r′e = 25mV / IE.
RE = 1 kΩ.
Question:

Calculate the voltage gain Av.

Answer:
Calculate r′e:

r′e = 25mV / 1.4mA ≈ 17.8 Ω

Calculate Gain Av:

Av ≈ r′e / (r′e + RE) = 17.8Ω / (17.8Ω + 1000Ω) ≈ 0.017

The amplifier provides a voltage gain slightly below 1 but a very high current gain, which is its key advantage.

Summary
The Common Collector Amplifier (Emitter Follower) plays a crucial role in analog design. Here is what you should remember:

Configuration: The collector is common to input and output.
Impedance: High input impedance, low output impedance.
Gain: Voltage gain close to 1, strong current gain.
Phase: Output signal is in phase with input.
Applications: Buffering, impedance matching, and driving low-resistance loads.`,
};

const passive_low_pass_filter = {
  img: "/schematics/rc_low_pass_filter.png",
  text: `Passive Low Pass Filter (RC & RL) — Cutoff Frequency, Formulas, and Complete Guide
A passive low pass filter is one of the simplest and most important circuits in analog electronics. It allows low-frequency signals to pass while attenuating higher frequencies, making it essential for audio processing, signal conditioning, noise filtering, sensors, and smooth DC outputs. In this guide, you’ll learn exactly how RC and RL low pass filters work, how to calculate the cutoff frequency, their frequency response, phase shift, and how to design them correctly for electronics projects.

What you'll learn
What is a Passive Low Pass Filter?
RC Low Pass Filter
RL Low Pass Filter
Frequency Response & Bode Plot
Applications of Low Pass Filters
How to Design a Low Pass Filter
Advantages of Passive Low Pass Filters
Limitations
1. What is a Passive Low Pass Filter?
A passive low pass filter is built only with passive components (resistor, capacitor, or inductor). Its role is to reduce the amplitude of frequencies above a specific threshold known as the cutoff frequency. These filters exist in two common forms:

RC Low Pass Filter (Resistor–Capacitor)
RC low pass filter schematics
RL Low Pass Filter (Resistor–Inductor)
RL low pass filter schematics
2. RC Low Pass Filter
This is the most common type. The input signal passes through a resistor, and a capacitor is connected to ground. At low frequencies, the capacitor behaves like an open circuit, allowing the signal to pass. At high frequencies, it becomes a short circuit, diverting the signal to ground and attenuating it.

Cutoff Frequency Formula (RC):
The cutoff frequency is where the output drops to 70.7% of the input (–3 dB point).
Fc = 1 / (2πRC)

Voltage Gain Formula (RC):
|H(f)| = 1 / √(1 + (2πfRC)²)

Phase Shift Formula (RC):
φ(f) = -arctan(2πfRC)

3. RL Low Pass Filter
In an RL low pass filter, the input passes through an inductor, and the resistor is connected to ground. Inductors resist high-frequency changes, which naturally produces attenuation at higher frequencies.

Cutoff Frequency Formula (RL):
Fc = R / (2πL)

Voltage Gain Formula (RL):
|H(f)| = R / √(R² + (2πfL)²)

Phase Shift Formula (RL):
φ(f) = -arctan(2πfL / R)

4. Frequency Response & Bode Plot
Both RC and RL low pass filters share the same behavior:
0 dB gain in the passband (low frequencies)
–20 dB/decade attenuation after the cutoff frequency
Phase shifts from 0° to –90° depending on frequency
5. Applications of Low Pass Filters
Audio smoothing and tone control
Noise reduction in sensor signals
Anti-aliasing filters for ADCs
Power supply ripple reduction
Signal conditioning in embedded systems
6. How to Design a Low Pass Filter
The key is choosing the right cutoff frequency for your application.
Step-by-step design:
Choose your desired cutoff frequency (f_c).
Select two component values that satisfy the formula.
Verify the output amplitude at your operating frequencies.
Simulate or test the circuit with a function generator.
Example for RC Filter:
If you want fc = 1 kHz and choose R = 1 kΩ:

C = 1 / (2π × 1,000 × 1,000) ≈ 159 nF

7. Advantages of Passive Low Pass Filters
Simple and low cost
No power supply required
Reliable and easy to build

8. Limitations
Cannot provide gain
Sensitive to load impedance
Limited performance at very low or very high frequencies
Understanding low pass filters is fundamental to electronics design. Whether you're smoothing signals, cleaning noise, or preparing signals for conversion, mastering RC and RL low pass filters gives you essential control over frequency behavior in your circuits.`,
};

const notFoundData = {
  // Retour par défaut si le chemin ne correspond à rien

  img: "/images/placeholder.jpg",
  text: "Aucun contenu disponible pour cette page.",
};
export {
  common_emitter_amplifier,
  common_collector_amplifier,
  passive_low_pass_filter,
  notFoundData,
};
