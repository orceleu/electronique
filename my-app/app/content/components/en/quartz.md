title: What is a Quartz Crystal? Precision Oscillators
description: Discover how quartz crystals use piezoelectricity to generate precise, stable clock signals for microcontrollers and electronic timing devices.
image: /component_all_quartz.png

# Quartz

A quartz (or quartz crystal) is an essential passive electronic component primarily used to generate precise and stable clock signals in a wide range of electronic devices. It exploits the physical property of piezoelectricity found in natural or synthetic quartz crystals.

### 1. What is Quartz (Material)?
- **Chemical Composition:** Quartz is a crystalline form of silicon dioxide (SiO₂), a chemical compound consisting of one silicon atom and two oxygen atoms. It's one of the most abundant minerals on Earth.
- **Crystal Structure:** Quartz has a trigonal crystalline structure responsible for its piezoelectric properties.
- **Piezoelectricity:** The key property of quartz for electronic applications is piezoelectricity. Discovered by the Curie brothers in 1880, piezoelectricity is the ability of certain materials to generate an electric voltage in response to mechanical stress (direct piezoelectric effect) and, conversely, to mechanically deform in response to an applied electric voltage (inverse piezoelectric effect).

### 2. Operation of a Quartz Resonator (Crystal Oscillator)
In electronics, a "quartz" typically refers to a quartz crystal resonator, the part that sets the frequency of an oscillator. This consists of a thin slice of quartz crystal precisely cut and polished to specific dimensions and orientation relative to its crystallographic axes. Metal electrodes (often gold or silver) are deposited on opposite faces of this slice.

## The operation combines mechanical resonance and piezoelectricity:
1. **Application of Alternating Voltage:** When an alternating voltage is applied to the quartz's electrodes, the crystal mechanically deforms due to the inverse piezoelectric effect.
2. **Mechanical Resonance:** The quartz slice has natural mechanical vibration frequencies that depend on its dimensions, shape, and how it was cut (called the crystal "cut"). If the applied voltage's frequency matches one of these mechanical resonance frequencies, the crystal vibrates with maximum amplitude.
3. **Generation of Alternating Voltage:** The crystal's mechanical vibration in turn generates an alternating voltage between the electrodes due to the direct piezoelectric effect. This voltage has the same frequency as the mechanical vibration.
4. **Electrical Resonance:** At the mechanical resonance frequency, the quartz exhibits very low electrical impedance (for series resonance) or very high impedance (for parallel resonance), behaving like an RLC circuit (resistance-inductance-capacitance) with a very high quality factor (Q). This high Q factor means the resonance is very sharp and the bandwidth is very narrow, allowing generation of very stable and precise frequencies.

### 3. Key Characteristics of a Quartz Resonator
- **Resonance Frequency (f₀):** The frequency at which the crystal vibrates most easily, determined by the crystal's dimensions and cut. Common frequencies range from a few kilohertz (kHz) to several hundred megahertz (MHz).
- **Frequency Tolerance:** How closely the crystal's resonance frequency matches its nominal value, typically expressed in parts per million (ppm) or percentage (%). Typical tolerances are ±10 ppm to ±100 ppm.
- **Temperature Stability:** The variation of resonance frequency with temperature changes, expressed in ppm/°C. Different quartz cuts (AT-cut, BT-cut, etc.) offer different temperature stabilities. The AT-cut is most commonly used for its good stability around room temperature.
- **Quality Factor (Q):** A measure of resonance sharpness. Quartz crystals have extremely high Q factors (10,000 to several hundred thousand), giving excellent frequency stability.
- **Equivalent Series Resistance (ESR):** The crystal's effective internal resistance at its resonance frequency. Low ESR is desirable as it minimizes energy losses in the oscillator circuit.
- **Load Capacitance (CL):** The external capacitance specified by the crystal manufacturer for which the resonance frequency is guaranteed. The oscillator circuit must present this capacitance to the crystal to obtain the nominal frequency.
- **Operation Mode (Series or Parallel):** A crystal can be used in series resonance mode (where impedance is minimum and frequency is slightly lower) or parallel resonance mode (where impedance is maximum and frequency is slightly higher). The oscillator circuit is designed to operate with the crystal in one of these modes, and the crystal's datasheet specifies the mode and corresponding load capacitance.
- **Aging:** A slow variation of resonance frequency over time, typically expressed in ppm per year.

### 4. Quartz Applications
Quartz resonators are ubiquitous in electronics due to their high frequency precision and stability. Their applications include:
- **Clock Oscillators:** Used as precise clock signal sources in microcontrollers, microprocessors, computers, watches, clocks, and other digital circuits. The clock controls the timing of all circuit operations.
- **Frequency References:** Provide stable frequency references for radio transmitters/receivers, communication systems, measurement instruments, and telecommunication equipment.
- **Quartz Filters:** Used in signal processing circuits to create highly selective filters with narrow bandwidths, particularly in radio frequency (RF) applications.
- **Sensors:** Quartz piezoelectricity is also exploited in certain types of sensors to measure pressure, force, acceleration, and other physical quantities. For example, quartz pressure sensors use the variation of the crystal's resonance frequency under mechanical stress.
- **Timers and Chronometers:** Quartz frequency stability enables very precise timers and chronometers.

### 5. Advantages of Quartz Resonators
- **High Frequency Precision and Stability:** Their high Q factor provides excellent stability compared to LC or RC circuits.
- **Low Sensitivity to Voltage and Temperature Variations (for certain cuts):** While temperature slightly affects frequency, some quartz cuts are designed to minimize this effect within a given temperature range.
- **Relatively Low Cost:** For many common applications, quartz crystals are economical.
- **Small Size:** Available in compact packages suitable for modern PCBs.
- **Reliability and Longevity:** They have long lifespans when used within specifications.

### 6. Disadvantages of Quartz Resonators
- **Sensitivity to Mechanical Shock and Vibration:** Severe shocks can damage the crystal or alter its resonance frequency.
- **Limited Frequency Range:** Manufacturing crystals for very low or very high frequencies can be more complex and costly.
- **Requirement for an Active Oscillator Circuit:** A quartz crystal alone doesn't generate oscillation.
 It must be integrated into an active oscillator circuit
  (typically with a CMOS inverter or transistor) to produce a clock signal.
  
  ### *See other components:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Opto-coupler.](/component/optoCoupler)
- [Regulator.](/component/regulator)
- [Diode.](/component/diode)
- [Transformer.](/component/transformer)
- [Ceramic resonator.](/component/ceramic-resonator)
- [Relay.](/component/relay)
- [Fuse.](/component/fuse)
- [Electret Microphone.](/component/electret-micro)
- [NE555(IC timer).](/component/NE555)
- [TL494(IC PWM).](/component/tl494)
- [TDA2822(IC audio).](/component/tda2822)
- [LM386(IC audio).](/component/lm386)
- [TDA3886(IC audio).](/component/tda3886)
- [74HCxx (IC Logic).](/component/serie74hcxx)
