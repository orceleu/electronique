import { WEBSITE_URL } from "@/app/constKey/constKey";

const resistor = `# Concept of Resistance
Resistance is the opposition of a circuit to the flow of electric current. It limits the current flow: the higher the resistance, the more difficult it is for the current (measured in amperes, A) to circulate. This principle is perfectly illustrated by Ohm's Law (V = R × I). The concept can be understood as follows: the greater the resistance (R), the higher the voltage (V) required to allow a given current (I) to flow.
  ![Image simple](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
In simple terms, a resistor is an electronic component that limits the flow of electric current.
In the circuit below, it can be observed that the higher the resistance, the harder it is for the current to pass through, resulting in lower brightness. Without the resistor, the LED would simply burn out.

 ![Resistance is the opposition of a circuit to the flow of electric current.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Note: Resistors do not have polarity.**
There are various types of resistors, which differ in their shape and functionality. Observe the different types along with their corresponding symbols:
 ![various types of resistors](/componentOpen/resistance_type_img.png) 
## Fixed Resistor.
A fixed resistor is a passive electronic component whose electrical resistance value is constant and cannot be modified. It is designed to provide a precise opposition to the flow of electric current in a circuit, thereby limiting the flow of electrons according to Ohm's Law (V = R × I). Fixed resistors are commonly used to control current, divide voltages, or protect other electronic components.
Main Characteristics:
- *1. Fixed Value:* The resistance is determined during its manufacturing and does not change.  
- *2. Precision:* It is often marked by a color code or a numerical value indicating its resistance in ohms (Ω).  

- *3. Applications:* Used in almost all electronic circuits, from household appliances to industrial systems.  
Fixed resistors come in several types, each with specific characteristics suited to particular applications. 
**Here are the main types:**  
- *3, 4, 5, 6 bands*  
- *Ceramic*  
- *SMD (Surface Mount Device), etc.*  

The E6, E12, E24, E48, E96, and E192 resistor series are part of the standardized value series defined by the IEC 60063 standard. These series correspond to standardized resistance values, distributed logarithmically to cover a range of values with a given precision. Here is a detailed explanation of each series:  
### E6 Series.  
- *Precision:* ±20%  
- *Number of values per decade:*^ 6  
- *Values:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Use:* General applications where high precision is not required.  

### E12 Series.  
- *Precision:* ±10%  
- *Number of values per decade:* 12  
- *Values:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Use:* Common circuits where moderate precision is sufficient.  

### E24 Series.  
- *Precision:* ±5%.  
- *Number of values per decade:* 24  
### E48 Series.  
- *Precision:* ±2%.  
### E96 Series  
- *Precision:* ±1%.  
### E192 Series  
- *Precision:* ±0.5%, ±0.25%, or better  

 **4. Resistor Color Code Table:**  
*you can compute values easily with our calculator.*

 [Go to color code calculator(find color code).](https://${WEBSITE_URL}/calc/resistance-to-color)

 or

 [Go to color code calculator(find value).](https://${WEBSITE_URL}/calc/resistor-code)
  ![Resistor Color Code Table](/Resistor_4_band_Table.png)

 ![Resistor Color Code Table](/resistor_4_5_6_bands.png)
 
### Ceramic and Wirewound Resistors: 
Ceramic and wirewound resistors are capable of dissipating more heat. For decoding their value, the resistance is usually printed directly on them.



### SMD Resistors:
An SMD (Surface Mount Device) resistor is an electronic component designed to be mounted directly onto the surface of a printed circuit board (PCB), without requiring through-holes. SMD resistors are widely used in modern electronics due to their small size, ease of automated assembly, and performance.  



### *Formulas for Series and Parallel Connections:*
- **Series Connection:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Parallel Connection:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...
 




## Variable Resistors:

These include:  

**Potentiometers:**
A potentiometer is an electronic component used to adjust electrical resistance variably. It is often used to control parameters such as audio volume, screen brightness, or motor speed.  

**Thermistors:**
Thermistors are electronic components whose resistance varies with temperature. They are used to measure, control, or compensate for temperature variations in various systems.  

**Photoresistors (LDRs):** 
Photoresistors, also called LDRs (Light Dependent Resistors) or photoconductive cells, are electronic components whose resistance varies with light intensity. They are commonly used to detect light and are often integrated into automatic lighting control systems.  


**MOV (Metal Oxide Varistors):**
MOVs (Metal Oxide Varistors) are electronic components used to protect circuits against transient voltage surges. They act as "lightning rods" for electronic equipment, absorbing voltage spikes and preventing damage to sensitive components. Below is a detailed explanation of their operation, characteristics, and applications.  

*Operation:*
An MOV is a nonlinear component whose resistance varies depending on the applied voltage:  
- *Under normal conditions:* The MOV has a very high resistance and allows only negligible current to pass.  
- *During a voltage surge:* When the voltage exceeds a certain threshold (called the breakdown voltage), the resistance of the MOV drops sharply, allowing current to pass and dissipate the surge energy.  

Once the surge is dissipated, the MOV returns to its initial state, provided the surge did not exceed its capacity limits.

### *See other component:*
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;
const transistor = `
# Transistor  

A transistor is a fundamental electronic component that plays a key role in amplifying and switching electrical signals. It is widely used in numerous electronic devices such as computers, televisions, mobile phones, radios, etc. (a processor can contain billions of them at nanometer-scale dimensions). The transistor is composed of three layers of semiconductor materials: N-type (negative), P-type (positive), and again N-type (negative) or vice versa, thus forming two PN junctions. Transistors can be divided into two main types: the **bipolar junction transistor (BJT)** and the **field-effect transistor (FET)**.  

Refer to the corresponding images and symbols below:  

---
   ![Image Symbol Type of transistors.](/componentOpen/transistors_types.png)

## **Bipolar (BJT - Bipolar Junction Transistor)**  
A bipolar transistor is an electronic component with three terminals (emitter, base, collector) consisting of three doped semiconductor layers (NPN or PNP). It functions as a switch or current amplifier, where a small current applied to the **base** controls a larger current between the **emitter** and **collector**. There are two main types: **NPN** and **PNP**, which differ in voltage polarity and current direction.  

### **The Concept of Gain**  
Refers to its ability to amplify an electrical signal, whether in current, voltage, or power. It is a fundamental parameter that quantifies the transistor's efficiency in increasing the amplitude (height/voltage) of a signal.  

There are primarily two types of gain for a bipolar transistor, commonly used in the **common-emitter configuration**, which is the most typical setup for amplification:  

1. **Current Gain (β or hFE)**  
   - This is the ratio between the **collector current (Ic)**, the output current, and the **base current (Ib)**, the input current.  
   - It indicates how many times the transistor amplifies the current injected into its base to produce a larger current in the collector.  
   - A typical β value ranges between **50 and 300** for small-signal transistors but may differ for power transistors or specific configurations like Darlington pairs.  
   - **Formula:** β = Ic / Ib  

2. **Voltage Gain (Av)**  
   - In an amplifier circuit using a bipolar transistor, the voltage gain is the ratio between the **output voltage (at the collector)** and the **input voltage (at the base)**.  
   - The value of this gain depends on the circuit configuration (resistors used, etc.) and the transistor's characteristics.  

In summary, the **gain** of a bipolar transistor is a factor that indicates how many times the input signal is multiplied to obtain the output signal. A high gain means greater amplification. This parameter is crucial for determining the performance of an amplifier circuit based on a bipolar transistor. It is important to note that a transistor's gain is not constant and can vary depending on the collector current, collector-emitter voltage, temperature, and signal frequency.  

---  
![Image FET vs BJT transistors](/componentOpen/fet_vs_bjt.png)

## **Field-Effect (FET - Field-Effect Transistor)**  
A field-effect transistor is an electronic component with three terminals (**source, drain, gate**) where the current between the source and drain is controlled by an **electric field** applied to the gate. Unlike bipolar transistors, which are current-controlled, FETs are **voltage-controlled**, giving them a very high input impedance. There are two main types: **JFET (Junction FET)** and **MOSFET (Metal-Oxide-Semiconductor FET)**, each with subcategories (N-channel or P-channel, enhancement or depletion mode for MOSFETs). In short, it is a switch or amplifier controlled by voltage.  

### **1. JFET (Junction Field-Effect Transistor)**  
A JFET is a type of field-effect transistor where conduction between the source and drain is controlled by a voltage applied to the gate.  

**Key Points:**  
- **Operation by electric field:** Unlike current-controlled bipolar transistors, the JFET uses an electric field to modulate the width of a conductive channel between the source and drain.  
- **PN junction:** The gate is formed by a PN junction with the conductive channel. Applying a reverse voltage to this junction creates a depletion region that narrows the channel, reducing current flow between the source and drain.  
- **Voltage control:** A small variation in gate voltage can cause a large variation in drain-source current.  
- **High input impedance:** Due to the reverse-biased PN junction, the JFET exhibits very high input impedance at the gate, meaning it draws minimal current from the control circuit.  
- **Two types:** N-channel and P-channel JFETs, depending on the semiconductor type used for the conductive channel.  
- **Applications:** Used in amplifiers, switches, and high-input-impedance circuits.  

### **2. MOSFET (Metal-Oxide-Semiconductor FET)**  
A MOSFET is another type of field-effect transistor, but it differs from the JFET in how the gate controls current.  

**Key Points:**  
- **Insulated gate:** The defining feature of a MOSFET is that its gate is insulated from the conductive channel by a thin oxide layer (typically silicon dioxide, SiO₂). This insulation gives it the name "Metal-Oxide-Semiconductor."  
- **Electric field control (no gate current):** Applying a voltage to the gate creates an electric field across the oxide. This field induces (or repels) charge carriers (electrons or holes) in the underlying channel, modulating its conductivity and thus the current between the source and drain. Thanks to the gate insulation, the gate current is practically zero.  
- **Two operating modes:**  
  - **Enhancement Mode:** No channel exists at zero gate voltage. Applying an appropriate gate voltage creates a conductive channel. This is the most common type used as a switch.  
  - **Depletion Mode:** A channel already exists at zero gate voltage. Applying an appropriate gate voltage (of opposite polarity) reduces the channel's conductivity by repelling charge carriers.  
- **Two channel types:** Like JFETs, MOSFETs come in **N-channel (NMOS)** and **P-channel (PMOS)** varieties, depending on the majority charge carriers in the channel.  
- **Extremely high input impedance:** The gate's oxide insulation gives MOSFETs even higher input impedance than JFETs, typically in the range of several gigaohms.  
- **Applications:** MOSFETs are ubiquitous in digital electronics (microprocessors, memory), power supplies, amplification, and power switching.  

### **RF Power FET (LDMOS - Laterally Diffused MOSFET)**  
An LDMOS is a specialized **high-power RF MOSFET** with a **lateral structure** for better voltage handling.  

**Key Points:**  
- **Lateral structure:** Unlike conventional power MOSFETs with vertical structures, LDMOS transistors have a planar (lateral) design. This configuration optimizes electric field distribution and improves voltage tolerance.  
- **Double diffusion:** The channel is formed through two impurity diffusion steps, allowing precise control of its length and doping, optimizing RF performance and breakdown voltage.  
- **Primary applications:** RF power amplifiers for cellular base stations, radar, radio/TV broadcasting, industrial RF/microwave heating, and some high-power audio applications.  

## **Hybrid (IGBT - Insulated Gate Bipolar Transistor)**  
The IGBT is a hybrid transistor combining a **MOSFET (input)** and a **bipolar transistor (output)**. It is controlled by the gate-emitter voltage (like a MOSFET) but has the conduction characteristics (between collector and emitter) of a bipolar transistor.  

**Advantages:**  
- Low gate drive power (MOSFET-like).  
- Lower conduction losses (for a given chip size) than bipolar transistors.  
- Can handle much higher voltages than MOSFETs.  

**Applications:**  
- Power electronics (inverters, motor drives, electric vehicles).  

---  

### **Summary Table**  

| **Type**       | **Control Method** | **Key Features**                     | **Applications**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Current (Base)   | High current gain, fast switching    | Amplifiers, analog circuits          |  
| **JFET**       | Voltage (Gate)    | High input impedance, simple design  | Low-noise amps, analog switches      |  
| **MOSFET**     | Voltage (Gate)    | Ultra-high input impedance, scalable | Digital logic, power electronics     |  
| **LDMOS**      | Voltage (Gate)    | Optimized for RF/high power          | Cellular base stations, radar        |  
| **IGBT**       | Voltage (Gate)    | High power efficiency                | Motor drives, inverters, EVs         |  

### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)


`;
const capacitor = `
# Capacitor

A capacitor is a passive electronic component used to store electrical energy in an electric field. It acts as an electricity reservoir and consists of two conductive plates (called electrodes) separated by an insulating material (called a dielectric). When a voltage is applied across the two plates, opposite electric charges accumulate on each, creating an electric field.  

There are various types of capacitors, differing in composition and operation. Observe the different types along with their corresponding symbols.  
![Image various types of capacitors, differing in composition and operation.](/componentOpen/types_of_capacitors.png)

**Operation:**  
*Charging:* When a voltage is applied, electrons accumulate on one plate, creating a negative charge, while the other plate loses electrons, creating a positive charge.  
*Discharging:* When the voltage is removed, the capacitor can release the stored energy.  

## Key Characteristics: 
*Capacitance (C):* Measured in farads (F), it indicates the amount of charge the capacitor can store for a given voltage. Capacitance depends on the surface area of the plates, the distance between them, and the nature of the dielectric.  
*Rated Voltage:* The maximum voltage the capacitor can withstand without risk of breakdown (dielectric failure).  

**Applications:**  
- **Filtering:** In power supplies to smooth voltage.  
- **Energy Storage:** In electronic circuits to provide instant power.  
- **Coupling & Decoupling:** To block direct current (DC) while allowing alternating current (AC) to pass.  
- **Timing:** In timing circuits (such as oscillators).  

# Types:  

## Polarized:

### **Electrolytic Capacitor**
![electrolytic capacitor is a type of polarized capacitor that uses an electrolyte ](/componentOpen/electrolytic_cap.png)

An electrolytic capacitor is a type of polarized capacitor that uses an electrolyte (liquid or solid) as one of its electrodes to achieve high capacitance in a compact size. It is one of the most commonly used capacitors in electronics, especially in circuits requiring large capacitance values. They offer high capacitance (ranging from microfarads (µF) to farads (F)) but have a limited rated voltage.  

*Applications:*  
 *Power supply filtering:* To smooth DC voltage after rectification (e.g., C1).
 ![schematic Power supply filtering:To smooth DC voltage after rectification](/componentOpen/diodebridge.png)
 *DC coupling:* In audio circuits to block DC while allowing AC signals to pass.  
 *Energy storage:* In circuits requiring high capacitance.  

**Caution:**  
*Polarity reversal:* Reversing polarity can severely damage the capacitor, cause electrolyte leakage, or even lead to an explosion.  
*Lifespan:* Electrolytic capacitors have a limited lifespan, especially when exposed to high temperatures.  

---  

## Non-Polarized:  

### **1.Ceramic Capacitor**

 
  - The dielectric is made of ceramic, a non-conductive material.  
  - They are typically small and inexpensive.
  
**Characteristics:**

  - *Non-polarized:* Can be connected in any direction.  
  - *Low capacitance:* Typically in the picofarad (pF) to microfarad (µF) range.  
  - *High-frequency performance:* Excellent for high frequencies due to low inductance.  
  - *Thermal stability:* Relatively stable performance across temperature ranges.
    
 **Applications:**  
  - Decoupling in digital circuits.  
  - High-frequency filtering.  
  - RF (radio frequency) circuits.  
*Drawbacks:*
  - Low capacitance compared to electrolytic capacitors.  
  - Sensitive to voltage variations (piezoelectric effect).  

---  

### **2. Film Capacitor**

*Description:* 
   The dielectric is a plastic film (polyester, polypropylene, polycarbonate, etc.).  
   The electrodes are often metal deposited on the film.  
*Characteristics:*  
  - Non-polarized: Can be used in AC or DC circuits.  
  - Moderate capacitance: Ranging from nanofarads (nF) to microfarads (µF).  
  - Low losses: Excellent stability and low energy dissipation.  
  - Long lifespan: Highly reliable and durable.  
 **Applications:**  
  - Audio filtering (high sound quality).  
  - Coupling and decoupling in analog circuits.  
  - Power circuits (polypropylene for high voltage).  
 **Drawbacks:**  
  - Bulkier than ceramic capacitors for similar capacitance values.  
  - More expensive than ceramic capacitors.  

---  

### **3. Variable Capacitor**  
- **Description:**  
  - These capacitors have adjustable capacitance, either manually or electronically.  
  - They often consist of movable metal plates (rotor) and fixed plates (stator) separated by a dielectric (air, ceramic, etc.).  
- **Characteristics:**  
  - Adjustable capacitance: Varies based on plate positioning.  
  - Capacitance range: Typically from a few picofarads (pF) to a few hundred pF.  
  - Non-polarized: Can be used in AC or DC circuits.  
- **Applications:**  
  - Frequency tuning in radios (old crystal or transistor radios).  
  - RF tuning circuits in electronics.  
- **Drawbacks:**  
  - Mechanically fragile (for manual models).  
  - Limited capacitance compared to other types.  

---  

### **Value Decoding**

**Ceramic Capacitors:**
 ![Ceramic Capacitors Value decoding](/componentOpen/capacitor_decodage.png)
Value decoding → use a **calculator**.
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const diode = `
# Diode

A diode is an electronic component that allows current
 to flow in only one direction. It acts like a valve:
 it lets electricity pass in one direction but blocks
 it in the other. It consists of two terminals: the **anode** (positive side)
  and the **cathode** (negative side).

![A diode is an electronic component that allows currentto flow in only one direction.](/componentOpen/diode_junctionpn.png)

That said, there are several types of diodes. Observe the different types along with their corresponding symbols:  

![Image several types of diodes. Observe the different types along with their corresponding symbols](/componentOpen/types_of_diodes.png)

## *Types of Diodes:*

### **1)- Standard (Silicon) Diode.**  
   - Used for **rectifying current** (e.g., in power supplies).
   ![Diode bridge circuit to converts AC to DC](/componentOpen/diodebridge.png)
 
   - Example: **Diode bridge circuit** (converts AC to DC).  

 ### **2)- Zener Diode.**  
   - Allows current to flow in reverse once a certain voltage is exceeded → used for **voltage regulation**.  
    **Example:** *Simple Zener-based voltage regulator circuit*.  
  ![Simple Zener-based voltage regulator circuit](/componentOpen/zener_reg_schema.png)
 ### **3)- LED (Light Emitting Diode).**  
   - Emits light when current passes through it.  

 ### **4)- Schottky Diode.**  
   - Very low forward voltage drop (~0.15V to 0.4V).  
   - Extremely fast switching → ideal for high-speed circuits.  

 ### **5)- Varicap (Varactor Diode).**  
   - A diode whose capacitance changes based on the applied reverse voltage.  
   - **Operation:**  
     - Acts like a **variable capacitor**.  
     - The reverse voltage adjusts the depletion region width, altering capacitance.  
    *Main Uses:*  
     - Tuning circuits in radios & TVs.  
     - Voltage-controlled oscillators (VCOs).  
     - Has largely replaced mechanical variable capacitors.  

 ### **6)- Photodiode.**  
   - A semiconductor component that converts **light into electric current**.  

 ### **7)- Tunnel Diode (Esaki Diode)**  
   - A unique semiconductor device that uses **quantum tunneling** to exhibit **negative resistance**.  
    *Key Features:*

     - **Negative resistance** → Useful in oscillators & amplifiers.  
     - **Extremely fast switching** → Suitable for high-frequency applications.  
     - **Low power consumption**.
     
  ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const thyristor = `
# Thyristor  
![thyristor Image](/component_thyristor.png)
A special electrical switch that needs a small "push" (a brief current) to turn on and allow a large current to flow. Once turned on, it continues to conduct current even if the initial "push" disappears, and it only turns off when the current passing through it is interrupted (forced to zero).  

## **Definition:**  
A thyristor is a unidirectional semiconductor component with three terminals (anode, cathode, gate) that acts as an electronically controlled switch triggered by a brief current applied to its gate. Once triggered by this current, it conducts a large current from the anode to the cathode and remains conductive even after the gate current is removed—until the main current is interrupted or reversed.  

### **Let’s break it down further:**  

### **Structure:**  
It consists of four layers of alternately doped P- and N-type semiconductor materials (PNPN), forming three junctions.  

 ### **Terminals:**  
*It has three main terminals:*  
- **Anode (A):** The positive current input.  
- **Cathode (K):** The negative current output.  
- **Gate (G):** The control electrode that initiates conduction.  

 ## **Operation:**  
- **Blocking state (OFF):** As long as no current is applied to the gate (or if the anode-cathode voltage is too low), the thyristor does not conduct current. It behaves like an open switch.  
- **Triggering (turn-on):** By applying a brief positive current to the gate relative to the cathode, the thyristor is "triggered." The internal junctions polarize in a way that allows a large current to flow from the anode to the cathode.  
- **Conducting state (ON):** Once triggered, the thyristor remains conductive even if the gate current is removed. It behaves like a closed switch. Current continues to flow as long as a positive voltage is maintained between the anode and cathode and the current is not interrupted.  
- **Turn-off (extinction):** To turn off the thyristor and return it to the blocking state, the anode-cathode current must be reduced below a certain value (called the holding current) or the anode-cathode voltage must be reversed.  

### **Key Points to Remember:**  
- **Unidirectional:** Current can only flow in one direction, from the anode to the cathode.  
- **Current-controlled:** Turn-on is initiated by a gate current.  
- **Self-sustaining:** Once turned on, it stays on as long as the main current is not interrupted.  

**In summary,** imagine a gate that stays closed until it receives a small impulse to open. Once open, it remains open even if the impulse disappears, and it only closes if the flow of people passing through it stops completely.  

*Thyristors are widely used in power control applications such as:*  
- Light dimmers  
- Motor controls  
- Power supplies  
- AC rectification systems  

---
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const inductor = `

# Coil  

A coil, or inductor (measured in Henrys), is a passive electrical component made of a conductive wire wound in a spiral around a core (which can be air, iron, ferrite, etc.). In short, it opposes variations in the electric current passing through it by storing energy in the form of a magnetic field.  

## Different types: 
![Image inductor Type](/componentOpen/inductor_types.png)

*There is a wide variety of coils, classified according to:*  

### **Core material:**  
  - **Air core:** Used for high frequencies and low inductances.  
  - **Ferromagnetic core (iron, ferrite):** Allows for higher inductances with fewer turns, used in power supplies and low-frequency filters.  
  - **Toroidal core:** Provides better magnetic field confinement and reduces interference.  

### **Winding shape:**  
  - **Solenoid:** Classic cylindrical shape.  
  - **Toroid:** Winding around a ring.  
  - **SMD (Surface Mount Device) coils:** Small coils for compact printed circuits.  

 **Winding type:**  
  - Single-layer.  
  - Multi-layer.  
  - Honeycomb.  

 **Specific function:**  
  - Power inductors.  
  - Signal inductors.  
  - Chokes (blocking coils).  

Coils are essential components in many electronic circuits:  

## **Applications:**  

- **Filtering:** Coils are used in filtering circuits (low-pass, high-pass, band-pass, band-stop) to select or block certain signal frequencies. Since their impedance varies with frequency, they help attenuate specific spectral components.  
- **RF (Radio Frequency) circuits:** In RF circuits, coils are crucial for tuning resonant circuits (with capacitors) in transmitters, receivers, oscillators, and RF filters. They contribute to frequency selection and impedance matching.  
- **Converters (power):** In switching power supplies (DC-DC, AC-DC), coils (often called storage inductors or smoothing chokes) play a fundamental role in energy storage and transfer. They help smooth the current and maintain a stable output voltage despite the rapid switching of transistors.  

---  
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const optocoupler = `# Optocoupler

An optocoupler, also called an opto-isolator or optical coupler, is an electronic component that allows an electrical signal to be transferred between two completely electrically isolated circuits by using light as the transmission medium.  
![Image optocoupler type](/componentOpen/types_of_opto.png)
It combines a light source (typically an infrared LED) and a light detector (such as a phototransistor or photodiode) in a single package.  

## **How It Works:**  

- **Input side (control circuit):** An electric current applied to the LED causes it to emit infrared light.  
- **Isolation:** There is no direct electrical connection between the LED and the detector. The isolation is ensured by a physical gap (often filled with a transparent insulating material).  
- **Output side (controlled circuit):** The light emitted by the LED reaches the light detector. This light activates the detector, which in turn modifies the current or voltage in the output circuit.  

### **Key Advantages of Optocouplers:**  
The main advantage of an optocoupler is the **galvanic isolation** it provides. This means there is no direct conductive path between the two circuits, allowing it to:  

- Protect sensitive circuits from voltage spikes or high currents coming from the control circuit.  
- Eliminate ground loops that can cause noise and interference.  
- Adapt different voltage levels between the two circuits.  

### **In Summary:**  
An optocoupler is a **"light bridge"** that transmits an electrical signal using light, ensuring complete electrical isolation between the input and output.  

## **Applications:**  
**Optocouplers are widely used in various applications, including:**  
- Power control isolation  
- Digital-to-analog system interfacing  
- Sensor isolation  
- Switching power supplies  
- Motor control

### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;
const regulator = `# Linear Regulator  

A linear regulator is an electronic circuit that maintains a constant output voltage despite variations in input voltage, load current, or temperature. It operates by dissipating excess voltage as heat, hence the term "linear."  

In short, it is a component that takes a variable input voltage and produces a stable, predetermined output voltage.  
![Image linear regulator type](/componentOpen/types_of_regulators.png)

## **Schematic of an Adjustable Voltage Regulator Using LM317:**  

![schematic linear regulator ](/componentOpen/schematics_regulator.png)
![schema 7805 regulator](/componentOpen/7805_schematic.png)

### **Key Points:**  

- **Constant output voltage:** This is its primary function. It ensures that the powered device receives the stable voltage required for proper operation.  
- **Heat dissipation:** The excess voltage (the difference between the input and output voltage) multiplied by the load current is dissipated as heat. This is the main limitation of linear regulators, as it reduces their efficiency and often requires heat sinks.  
- **Simplicity and low noise:** Linear regulators are generally simple to implement and produce an output voltage with very little electronic noise.  

### **Examples of Common Linear Regulators:**  

1. **LDO (Low Dropout Regulator):**  
   - A type of linear regulator optimized to operate with a small voltage difference between input and output (the "dropout voltage").  
   - More efficient than standard linear regulators when the input voltage is only slightly higher than the desired output voltage.  
   - Widely used in battery-powered applications.  

2. **LM317:**  
   - An adjustable linear voltage regulator.  
   - Its output voltage can be set using two external resistors.  
   - Capable of providing a wide range of output voltages and a reasonable current output.  

3. **78xx Series:**  
   - Fixed positive linear voltage regulators.  
   - The "xx" indicates the fixed output voltage (e.g., the 7805 provides +5V, the 7812 provides +12V).  
   - Simple to use and widely available for obtaining regulated positive voltages.  
   - The complementary **79xx series** provides regulated negative voltages (e.g., the 7905 for -5V).  

---
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Hall effect sensor.](${WEBSITE_URL}/component/hallSensor)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const halleffectsensor = `### **Hall Effect Sensor**  

A Hall effect sensor is a device that detects the presence and intensity of a magnetic field by utilizing the physical phenomenon known as the Hall effect.  

Here are the key points to understand what a Hall effect sensor is:  

#### **Operating Principle (The Hall Effect):**  
- When an electric current flows through a conductor (a thin plate of conductive or semiconductive material) placed in a magnetic field perpendicular to the current direction, a force (called the Lorentz force) acts on the charge carriers (electrons or holes).  
- This force deflects the charge carriers sideways, accumulating them on one side of the conductor.  
- This accumulation of opposite charges on the sides creates a potential difference (a voltage) across the conductor, perpendicular to both the current and the magnetic field. This voltage is called the Hall voltage.  
- The magnitude of this Hall voltage is directly proportional to the strength of the magnetic field, the electric current, and certain properties of the conductive material.  

#### **How a Hall Effect Sensor Works:**  
- A Hall effect sensor integrates a thin plate of conductive or semiconductive material through which a constant current is applied.  
- When a magnetic field is present nearby and passes perpendicularly through the sensor, a Hall voltage is generated.  
- This Hall voltage is then measured and amplified by an integrated electronic circuit within the sensor.  
- The sensor's output voltage is thus proportional to the intensity of the magnetic field.  

#### **Key Characteristics of Hall Effect Sensors:**  
- **Sensitivity:** Ability to detect weak magnetic fields.  
- **Linearity:** The output voltage is proportional to the magnetic field intensity over a certain range.  
- **Fast Response:** Ability to quickly react to changes in the magnetic field.  
- **Contactless Detection:** Sensing occurs without physical contact with the magnetic field source.  
- **Robustness:** Can operate in harsh environments (vibrations, dust, humidity in some cases).  
- **Compact Size:** Easy to integrate into miniaturized systems.  
- **Low Power Consumption (for some types).**  

#### **Types of Hall Effect Sensors:**  
1. **Linear (Analog) Sensors:** The output voltage varies continuously with the magnetic field intensity. Used to measure magnetic field strength.  
2. **Threshold (Digital or Switch) Sensors:** Have a binary (ON/OFF) output that changes state when the magnetic field exceeds a certain threshold. Used to detect the presence/absence of a magnetic field or a polarity change.  
3. **Bipolar Sensors:** Sensitive to both North and South poles of a magnet.  
4. **Unipolar Sensors:** Sensitive to only one pole (North or South).  
5. **Omnipolar Sensors:** Activate in the presence of a sufficiently strong magnetic field, regardless of polarity.  

#### **Common Applications of Hall Effect Sensors:**  
Hall effect sensors are used in a wide range of applications, including:  

**Automotive:**  
- Position detection (crankshaft, camshaft, pedals).  
- Speed measurement (wheels, motor).  
- Anti-lock braking systems (ABS).  
- Electronic power steering.  
- Seatbelt presence detection.  
- Fuel level sensing.  

**Industrial:**  
- Position and proximity detection.  
- Rotational speed measurement.  
- Counting.  
- Automation.  
- Contactless current measurement.  
- Fluid flow detection.  

**Consumer Electronics:**  
- Smartphone/tablet cover detection (open/close sensing).  
- Printers (paper detection, open covers).  
- Keyboards (key press detection).  
- Joysticks.  

**Magnetic Measurement:**  
- Magnetometers (measuring magnetic field strength and direction).  
- Teslameters.  

**Brushless DC (BLDC) Motors:**  
- Rotor position detection for electronic commutation.  

### **In Summary:**  
A Hall effect sensor is a versatile and reliable tool for detecting and measuring magnetic fields. Thanks to its contactless operation, robustness, and ability to provide information about the presence and intensity of magnetic fields, it finds applications in numerous fields.

### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Diac-Triac.](${WEBSITE_URL}/component/diac)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;
const diac = ` # DIAC/TRIAC

A **DIAC** (Diode for Alternating Current) and a **TRIAC** (Triode for Alternating Current) are two types of bidirectional thyristors used in alternating current (AC) circuits to control power in electrical devices. Here’s an explanation of each:  

---

## **DIAC**  
### **Definition:**  
A DIAC is a **two-terminal bidirectional diode** that conducts electric current only after its **breakover voltage (VBO)** is momentarily reached. It belongs to the thyristor family but has **no gate terminal**.  

### **Operation:**  
- The DIAC remains in a **non-conducting state** as long as the voltage across its terminals is below its breakover voltage.  
- When the voltage exceeds this value in **either direction**, the DIAC suddenly starts conducting.  
- It continues to conduct until the current flowing through it drops below a certain value called the **holding current (IH)**, at which point it returns to its non-conducting state.  

### **Key Characteristics:**  
✔ **Bidirectional** – Conducts current in both directions.  
✔ **No gate terminal** – Activation depends solely on the voltage across its terminals.  
✔ **Symmetrical breakover voltage** – The triggering voltage is typically the same in both directions.  
✔ **Primarily used as a triggering device** for other thyristors, especially TRIACs.  

### **Main Applications:**  
- **Triggering circuits for TRIACs** (e.g., in light dimmers, motor speed controls).  
- **Overvoltage protection circuits.**  
- **Neon lamp triggering.**  

---

## **TRIAC**  
### **Definition:**  
A TRIAC is a **three-terminal bidirectional thyristor** (two main terminals and a gate) used for **AC power control**. It can be thought of as **two SCRs (unidirectional thyristors) connected in inverse parallel with their gates tied together.**  

### **Operation:**  
- The TRIAC can conduct current in **both directions** between its two main terminals when an appropriate **gate current** is applied.  
- Once triggered, it **remains conducting** even if the gate signal is removed, as long as the main current does not drop below the **holding current**.  
- It turns off when the main current approaches zero at the end of each half-cycle of the AC voltage.  

### **Key Characteristics:**  
✔ **Bidirectional** – Can control current in both AC voltage directions.  
✔ **Gate terminal** – Activation is controlled by a signal applied to the gate.  
✔ **Can be triggered by positive or negative gate signals**, regardless of the polarity of the main terminal voltage.  
✔ **Handles higher power levels** than DIACs.  

### **Main Applications:**  
- **Light dimmers.**  
- **AC motor speed control** (fans, small motors).  
- **Heating controls.**  
- **AC solid-state relays.**  
- **AC switching circuits.**  

---

### **Comparison Summary**  
| Feature       | DIAC | TRIAC |
|--------------|------|-------|
| **Terminals** | 2 (A1, A2) | 3 (MT1, MT2, Gate) |
| **Triggering** | Voltage-based (VBO) | Gate current-controlled |
| **Conduction** | Bidirectional | Bidirectional |
| **Gate Terminal?** | No | Yes |
| **Typical Use** | Triggering TRIACs | Power control in AC circuits |

### **In Short:**  
- **DIAC** = **Triggering device** (no gate, voltage-controlled switching).  
- **TRIAC** = **Power control device** (gate-controlled, used in dimmers & motor controls).  

Both are essential for **AC power regulation**, with the DIAC often acting as the **starter** for the TRIAC in many circuits.
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;

const transformer = ` # Transformer  

A transformer is a passive electrical device that transfers electrical energy from one alternating current (AC) circuit to one or more other circuits, either increasing (**step-up**) or decreasing (**step-down**) the voltage. It operates on the principle of **electromagnetic induction**.  

---

## **Key Points About Transformers**  

### **Basic Operation:**  
1. **Primary Coil:** When an alternating current flows through the primary coil (the winding connected to the power source), it creates an alternating magnetic field around the transformer's core.  
2. **Core:** The core, typically made of laminated soft iron, concentrates and guides this magnetic field.  
3. **Secondary Coil:** The alternating magnetic field passing through the core induces an alternating voltage in the secondary coil (the winding connected to the load).  
4. **Voltage Transformation:** The ratio between the number of turns in the primary coil (**N₁**) and the secondary coil (**N₂**) determines the voltage change:  
   - **Step-up transformer:** If the secondary coil has **more turns** than the primary, the output voltage is **higher** than the input voltage.  
   - **Step-down transformer:** If the secondary coil has **fewer turns** than the primary, the output voltage is **lower** than the input voltage.  

### **Key Characteristics:**  
✔ **Works only with AC:** A **varying magnetic field** is required for induction. Direct current (DC) produces a constant magnetic field and thus **cannot induce voltage** in the secondary coil.  
✔ **Passive device:** It does **not generate** electrical energy but **transfers and transforms** it.  
✔ **No direct electrical contact:** Energy is transferred via the magnetic field, providing **galvanic isolation** between primary and secondary circuits.  
✔ **Power conservation (ideally):** Input power (voltage × current) equals output power (neglecting losses). Thus, if voltage increases, current decreases, and vice versa.  

### **Common Applications:**  
- **Electric power distribution:** Essential for transmitting electricity over long distances at **high voltages** (to minimize losses) and stepping it down to safe levels for household and industrial use.  
- **Powering electronic devices:** Many electronics use transformers to reduce mains voltage (e.g., 230V or 120V) to the required internal circuit voltage (e.g., 12V, 5V).  
- **Galvanic isolation:** Used to electrically separate two circuits, preventing electric shocks or ground loops.  
- **Impedance matching:** In audio and communication circuits, transformers match impedance between stages to **maximize signal transfer**.  

---

### **Transformer Types**  
| Type | Function | Example Use |  
|------|----------|------------|  
| **Step-up** | Increases voltage | Power plants → High-voltage transmission |  
| **Step-down** | Decreases voltage | Substations → Household (230V/120V) |  
| **Isolation** | Provides electrical separation | Medical equipment, lab instruments |  
| **Autotransformer** | Single winding with taps | Voltage adjustment in industrial equipment |  

### **Efficiency & Losses**  
Transformers are highly efficient (typically **95–99%**), but losses occur due to:  
- **Copper losses** (I²R heating in windings)  
- **Iron losses** (eddy currents & hysteresis in the core)  
- **Leakage flux** (magnetic field not linking both coils)  

### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;
const ceramicresonator = `# Ceramic Resonator  

A ceramic resonator is a passive electronic component that uses the **piezoelectric properties** of certain ceramic materials to create **mechanical resonance** at a specific frequency. This mechanical resonance is then converted into **electrical resonance** at the same frequency.  

In simpler terms, it is a small component made from special ceramic that **vibrates mechanically** at a precise frequency when an electrical signal of that frequency is applied. This mechanical vibration, in turn, generates an electrical signal at the same frequency.  

---

## **Key Points About Ceramic Resonators**  

### **Working Principle:**  
✔ **Piezoelectric Effect:**  
   - Certain ceramic materials, such as **lead zirconate titanate (PZT)**, exhibit the piezoelectric effect.  
   - This means they **deform mechanically** when an electrical voltage is applied and, conversely, **generate an electrical voltage** when subjected to mechanical stress.  

✔ **Mechanical Resonance:**  
   - The shape and dimensions of the ceramic resonator are designed to achieve **mechanical resonance** at a specific frequency.  
   - At this frequency, a small electrical excitation produces **strong mechanical vibrations**.  

✔ **Electromechanical Coupling:**  
   - The piezoelectric effect ensures **energy conversion** between electrical and mechanical forms.  
   - An electrical signal at the resonant frequency induces **strong mechanical vibrations**, which then generate a **significant electrical signal** at the same frequency.  

#### **Key Characteristics:**  
✔ **Fixed Frequency:**  
   - Each ceramic resonator is designed to resonate at a **specific frequency**, determined by its dimensions and ceramic material properties.  

✔ **Good Frequency Stability:**  
   - More stable than discrete LC circuits but generally **less precise than quartz crystals**.  

✔ **Compact & Low-Cost:**  
   - Smaller and **cheaper to manufacture** than quartz crystals.  

✔ **Reasonable Quality Factor (Q):**  
   - Has a **relatively narrow bandwidth** around its resonant frequency.  

✔ **Different Types:**  
   - **SAW (Surface Acoustic Wave) Resonators**  
   - **BAW (Bulk Acoustic Wave) Resonators**  
   - Each type has specific characteristics and applications.  

---

### **Common Applications**  
- **Oscillators:**  
  - Used in clock-generating circuits for stable timing in electronic devices.  
- **Filters:**  
  - Employed in filtering circuits to **select or reject** specific frequencies.  
- **Remote Controls:**  
  - Generates the carrier frequency for **infrared (IR) or RF signals**.  
- **Microcontrollers & Microprocessors:**  
  - Provides the **main clock signal** for integrated circuits.  
- **Wireless Communication Systems:**  
  - Used in **transmitters and receivers** for frequency selection.  

---

### **Comparison with Quartz Crystals**  
| Feature            | Ceramic Resonator | Quartz Crystal |  
|--------------------|------------------|---------------|  
| **Cost**           | Lower            | Higher         |  
| **Precision**      | Moderate         | Very High      |  
| **Size**           | Smaller          | Larger         |  
| **Frequency Stability** | Good          | Excellent      |  
| **Q Factor**       | Moderate         | Very High      |  

### **Advantages & Limitations**  
✔ **Pros:**  
   - Low cost, small size, and sufficient stability for many applications.  
✖ **Cons:**  
   - Less precise than quartz crystals, sensitive to temperature variations.  

---


### **In Summary**  
A ceramic resonator is a **cost-effective, compact solution** for generating stable frequencies in electronic circuits, making it ideal for applications where **high precision is not critical** but **size and cost matter**.  
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

 `;
const relay = `

# Relay  
A relay is an electromechanical or electronic switch that allows control of a high-power (or high-voltage) circuit using a low-power (or low-voltage) control circuit. In other words, it acts as an intermediary, enabling a small current to control a much larger one.  

To understand a relay in detail, let’s explore its fundamental aspects, types, operation, key characteristics, and applications:  

## 1. **Basic Operating Principle (Electromechanical Relay)**  
Most relays are electromechanical and operate on the principle of electromagnetism. They consist of the following parts:  
- **Coil (or electromagnet):** A winding of conductive wire around a ferromagnetic core. When an electric current flows through the coil, it generates a magnetic field.  
- **Armature (or moving contact):** A movable piece (usually made of ferromagnetic metal) that is attracted by the magnetic field generated by the coil.  
- **Return spring:** A spring that keeps the armature in its resting position when the coil is not energized.  
- **Electrical contacts:** These are the points where the controlled circuit is connected. There are generally two types of contacts:  
  - **Normally Open (NO):** These contacts are open (the circuit is interrupted) when the coil is not energized and close (the circuit is completed) when the coil is energized and attracts the armature.  
  - **Normally Closed (NC):** These contacts are closed (the circuit is completed) when the coil is not energized and open (the circuit is interrupted) when the coil is energized and attracts the armature.  
  - **Common Contact (COM):** A terminal that connects either to the NO or NC contact, depending on the coil’s state.  

**Sequential Operation:**  
1. **Control Circuit (Low Power):** A low-intensity electric current is applied to the relay coil.  
2. **Magnetic Field Generation:** The current flowing through the coil creates a magnetic field around the core.  
3. **Armature Attraction:** The magnetic field attracts the armature, overcoming the return spring’s force.  
4. **Contact State Change:** The armature’s movement causes the electrical contacts to change state:  
   - Normally Open (NO) contacts close, allowing current to flow in the controlled circuit.  
   - Normally Closed (NC) contacts open, interrupting current in the controlled circuit.  
5. **Return to Initial State:** When the coil current is cut off, the magnetic field disappears. The return spring’s force brings the armature back to its original position, and the contacts return to their resting state (NO open, NC closed).  

## 2. **Types of Relays**  
There is a wide variety of relays, suited to different applications:  
- **Electromechanical Relays (EMR):** The type described above, using an electromagnet to actuate mechanical contacts. They are robust and can switch high currents.  
- **Reed Relays:** Use hermetically sealed contacts in a glass tube under vacuum or filled with inert gas. Actuation is done by an external electromagnet. They are fast, have a long lifespan, and low contact resistance but are more sensitive to shocks and vibrations.  
- **Solid-State Relays (SSR):** Have no moving parts. They use semiconductor components (such as thyristors, TRIACs, or MOSFETs) to switch current. They are faster, silent, have a longer lifespan, and do not generate electrical arcing, but may have a higher voltage drop and generate heat.  
- **Time Delay Relays:** Incorporate a mechanism (electronic, pneumatic, or thermal) to introduce a delay before contacts change state after the control current is applied or removed.  
- **Power Relays:** Designed to switch high currents and voltages. Used in industrial, automotive, and appliance applications.  
- **Miniature Relays:** Small and lightweight, used on PCBs to switch low to medium-power signals.  
- **Protection Relays:** Used in power systems to detect faults (overcurrent, undervoltage, etc.) and trigger circuit breakers to protect equipment.  
- **Automotive Relays:** Specifically designed for harsh automotive environments (vibrations, extreme temperatures, etc.).  

### 3. **Key Relay Characteristics**  
- **Coil Voltage:** The voltage required to power the coil and activate the relay. Common voltages include 5V, 12V, 24V DC and 24V, 110V, 230V AC.  
- **Coil Current:** The current consumed by the coil at the specified control voltage.  
- **Coil Resistance:** The electrical resistance of the coil winding.  
- **Contact Rating (Voltage):** The maximum voltage the contacts can safely switch.  
- **Contact Rating (Current):** The maximum current the contacts can safely switch. Note that switching capacity may vary depending on load type (resistive, inductive, capacitive).  
- **Contact Configuration:** Indicates the number and type of contacts (NO, NC, COM). Common notations include:  
  - **SPST (Single Pole Single Throw):** A single set of contacts, either normally open (SPST-NO) or normally closed (SPST-NC).  
  - **SPDT (Single Pole Double Throw):** A common contact that can connect to one of two other contacts (one NO and one NC).  
  - **DPST (Double Pole Single Throw):** Two sets of contacts operating simultaneously, each either NO or NC.  
  - **DPDT (Double Pole Double Throw):** Two SPDT contact sets operating simultaneously.  
- **Operate Time:** The time required for contacts to change state after the coil is energized.  
- **Release Time:** The time required for contacts to return to their resting state after the coil current is removed.  
- **Lifespan (Mechanical & Electrical):** The number of switching cycles the relay can perform mechanically (no load) and electrically (under specified load) before failure.  
- **Dielectric Strength:** The maximum voltage the relay can withstand between its different circuits (coil and contacts) without electrical breakdown.  
- **Contact Resistance:** The electrical resistance between closed contacts, which should be as low as possible to minimize power loss.  

### 4. **Relay Applications**  
Relays are used in a wide range of applications, including:  
- **Industrial Automation:** Controlling motors, valves, conveyors, and other industrial equipment.  
- **Automotive:** Switching headlights, starters, horns, etc.  
- **Appliances:** Controlling heating elements, motors in refrigerators, washing machines, etc.  
- **Telecommunications:** Signal routing, circuit switching.  
- **Security Systems:** Triggering alarms, door locking.  
- **Power Supplies:** Circuit switching, overload protection.  
- **Power Interfaces:** Allowing low-power logic circuits (microcontrollers, etc.) to control high-power devices.  
- **Electrical Protection:** Detecting and isolating faults in power grids.  

### **Advantages of Relays**  
- **Galvanic Isolation:** Electrical separation between control and controlled circuits, protecting against voltage spikes and ground issues.  
- **High Switching Capacity:** Electromechanical relays can switch large currents and voltages.  
- **Ease of Use:** Relatively simple to understand and integrate into circuits.  
- **Contact Configuration Flexibility:** Available in different contact configurations to suit various needs.  
- **Relatively Low Cost (for basic electromechanical relays).**  

### **Disadvantages of Relays**  
- **Limited Switching Speed (for electromechanical relays):** Moving parts have mechanical inertia.  
- **Mechanical Wear (for electromechanical relays):** Contacts can wear out over time, limiting lifespan.  
- **Audible Noise (for electromechanical relays):** Armature movement produces a clicking sound.  
- **Electrical Arcing (for electromechanical relays switching inductive loads):** Requires arc suppression circuits.  
- **Coil Power Consumption:** The coil requires constant current to keep the relay activated.  

### **Conclusion**  
A relay is an essential component in many electrical and electronic systems, providing a reliable and versatile way to control high-power circuits using low-power control signals. The choice of relay type depends on the specific application requirements in terms of current, voltage, speed, lifespan, and operating environment.  

---  
### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;
const fuse = ` 
# Fuse

A fuse is a single-use electrical safety device designed to protect an electrical circuit against overcurrents (excessive current). Its primary role is to interrupt the circuit by melting a conductive element when an abnormally high current flows through it, thereby preventing damage to equipment, fires, or injuries to people.

Here is a detailed explanation of fuses:

## 1. **Operating Principle**
The fuse operates on the principle of the Joule effect (or thermal effect). When an electric current flows through a conductor, it generates heat proportional to the square of the current intensity and the conductor's resistance (P = I²R).

A fuse contains a conductive element (typically a wire, strip, or metal filament) calibrated to melt at a specific current intensity and for a determined duration. Under normal operation, the current flowing through the circuit is below the fuse's rated capacity, and the conductive element remains intact, allowing current to flow.

However, in case of overcurrent (due to a short circuit, overload, or device fault), the current flowing through the fuse exceeds its rated capacity. The conductive element rapidly heats up due to the Joule effect. When the conductive element's temperature reaches its melting point, it melts and breaks, interrupting the circuit and stopping the current flow.

## 2. **Components of a Typical Fuse**
- **Fuse Element (or Fusible Link):** This is the essential part of the fuse. It is a metallic conductor (often made of tin, lead, silver, copper, or other metal alloys) whose dimensions and composition are precisely determined to melt at a specified current and time. The fuse element's shape may vary (thin wire, flat strip, etc.) depending on the desired characteristics.
- **Fuse Body (or Envelope):** This is the insulating casing that houses the fuse element. It is typically made of glass, ceramic, or thermosetting plastic. The fuse body serves several functions:
  - **Electrical insulation:** It isolates the fuse element from the rest of the circuit and protects against accidental contact.
  - **Arc containment:** When the fuse element melts, an electric arc may form. The fuse body helps contain and extinguish this arc, especially for high-voltage or high-current fuses. Some fuses contain a filler material (such as quartz sand) to help quench the arc and absorb the released energy.
  - **Status indication:** For some fuse types, the body may be transparent to allow visual inspection of the melted fuse element. Others may have an external indicator (such as a small ejected button) to signal that it has blown.
- **Contact Terminals (or End Caps):** These are the conductive parts of the fuse that allow it to be connected to the circuit. They are typically made of metal (such as brass or copper) and may have different shapes (cylindrical, flat, blade-type, etc.) depending on the fuse holder used.

## 3. **Key Fuse Characteristics**
- **Rated Current (or Amperage):** This is the maximum current intensity the fuse can continuously withstand without melting under normal operating conditions (at a specified ambient temperature). It is usually indicated in amperes (A). Choosing a fuse with the correct rated current is crucial for circuit protection.
- **Rated Voltage:** This is the maximum circuit voltage in which the fuse can be safely used. The fuse's rated voltage must be equal to or higher than the protected circuit's voltage.
- **Breaking Capacity (or Interrupting Rating):** This is the maximum fault current the fuse can safely interrupt without exploding or causing a persistent electric arc. It is generally expressed in amperes (kA for high currents). The fuse's breaking capacity must be higher than the maximum possible short-circuit current in the protected circuit.
- **Response Time (or Time-Current Characteristic):** Indicates how long a fuse can withstand a certain level of overcurrent before melting. This characteristic is crucial for protection coordination (e.g., allowing temporary overloads to pass without blowing the fuse while reacting quickly to significant short circuits). Fuses are often classified by their response speed:
  - **Fast-acting fuses (F):** Melt quickly in case of overcurrent. They are used to protect sensitive components that cannot tolerate short overloads.
  - **Slow-blow fuses (Time-delay or T):** Can withstand temporary short overloads (such as a motor's inrush current) without melting but react quickly to sustained overcurrents or short circuits. They are used to protect circuits with inductive loads.
- **Size and Shape (Housing):** Fuses come in various sizes and shapes (cartridge, cylindrical, blade-type, etc.) to fit different types of fuse holders and applications.
- **Standards and Certifications:** Fuses are manufactured according to specific industry standards (e.g., IEC, UL, CSA) that define their performance and safety characteristics. It is important to choose certified fuses compliant with applicable standards.
- **Blown Indicator:** Some fuses are designed to provide a visual or mechanical indication when they have blown (e.g., a broken indicator wire, a colored disk that appears, a small ejected button).

## 4. **Common Fuse Types**
- **Cartridge Fuses:** A fuse element enclosed in a cylindrical glass or ceramic body with metal end caps. Very common in many applications.
- **Blade Fuses (Automotive Fuses):** Have a colored plastic body and two flat terminals (blades). Primarily used in automotive vehicles. The body color often indicates the rated current.
- **Miniature Fuses:** Small cartridge or blade fuses used in low-current electronic applications.
- **Resettable Fuses (Polyswitches or PTC Fuses):** Unlike traditional fuses, they do not melt but significantly increase their resistance during overcurrent, thereby limiting the current. Once the fault is corrected and power is removed, they cool down, and their resistance returns to a low value, allowing current to flow again. They are not suitable for all situations as they do not provide complete circuit interruption.
- **High-Voltage Fuses:** Designed to protect circuits operating at high voltages. They often have special constructions to handle large electric arcs.
- **SMD Fuses (Surface Mount Device Fuses):** Small fuses designed for surface mounting on printed circuit boards.
- **Thermal Fuses:** React to excessive temperature rather than excessive current. They are used to protect devices against overheating.

## 5. **Importance and Applications of Fuses**
Fuses are essential safety components in nearly all electrical and electronic circuits. Their main applications include:
- **Protection of electrical and electronic equipment:** Prevent costly damage caused by overcurrents.
- **Fire prevention:** By interrupting the circuit in case of a fault, they reduce the risk of overheating and fires.
- **Personal protection:** They enhance safety by preventing electric shocks and burns due to electrical faults.
- **Automotive:** Protection of vehicle electrical systems (lighting, starting, accessories, etc.).
- **Appliances:** Protection of motors, heating elements, and control circuits.
- **Power distribution:** Protection of transformers, transmission lines, and subscriber equipment.
- **Printed circuit boards (PCBs):** Protection of sensitive components against overcurrents.

### **Summary**
A fuse is a sacrificial safety component that protects
 an electrical circuit by melting its conductive element when
  excessive current flows through it. Proper selection, based
   on rated current, rated voltage, breaking capacity, and time-current
    characteristics, is crucial to ensure effective protection and the
     safety of equipment and people. It is important to always replace
      a blown fuse with one of the same type and specifications.
      Replacing a fuse with a higher-capacity model may compromise
       circuit and equipment safety.
       
       ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Electret micro.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

       `;
const microelectret = `

# Electret Microphone

An electret microphone is a type of condenser (or capacitive) microphone that uses an electret material with a permanent electrostatic charge. Unlike traditional condenser microphones that require an external bias voltage, electret microphones have this charge built-in, making them simpler, smaller, and often less expensive. They are extremely widespread in a vast range of applications, from mobile phones to professional recording systems.

*Here is a detailed explanation of electret microphones:*

## 1. **Operating Principle**
The electret microphone operates on the principle of capacitance variation in a capacitor caused by sound waves. It consists of two main parts forming a capacitor:

- **Diaphragm:** A thin membrane (typically made of Mylar or Teflon plastic) coated with a conductive material (often a thin layer of gold or aluminum). This diaphragm is one plate of the capacitor and vibrates in response to incoming sound waves.
- **Backplate:** A fixed metal plate that constitutes the other plate of the capacitor. One of these two plates (usually the backplate or sometimes the diaphragm) is made of electret material.

## **What is an electret?**  
An electret is a dielectric (electrically insulating) material that has undergone permanent electrical polarization. This polarization is analogous to the permanent magnetization of a magnet. Once charged, an electret retains an internal electrical charge for a very long time (decades or even centuries) without requiring an external power source. Common electret materials include certain polymers like Teflon FEP, polycarbonate, and polypropylene, which are charged by applying an intense electric field during manufacturing or by electron bombardment.

**How sound is converted into an electrical signal:**
1. **Sound Waves:** Air pressure variations caused by sound waves make the microphone's diaphragm vibrate.
2. **Capacitance Variation:** The distance between the vibrating diaphragm and the fixed backplate (the electret) changes with these vibrations. Since a capacitor's capacitance is inversely proportional to the distance between its plates (C = εA/d, where C is capacitance, ε is the permittivity of the material between the plates, A is the plate area, and d is the distance between them), the capacitance of the capacitor formed by the diaphragm and backplate varies with sound waves.
3. **Charge (or Potential) Variation:** The electret, having a permanent electrical charge, maintains a constant charge on the capacitor. When the capacitance changes due to diaphragm movement, the voltage (or potential) between the capacitor plates must vary (Q = CV, where Q is charge, C is capacitance, and V is voltage). Since Q is constant (thanks to the electret), a change in C causes a change in V.
4. **Amplification by an Integrated FET:** The voltage variation produced by the electret capacitor is very small and has a very high output impedance. To make this signal usable, most electret microphones integrate a field-effect transistor (FET) directly into the microphone housing. This FET acts as an impedance converter (or buffer), transforming the capacitor's high impedance into a much lower output impedance, allowing the signal to be transmitted over longer distances without significant loss. The FET requires a small external power supply (typically between 1.5 V and 10 V) to operate. This power is often called "bias voltage" even though it is not used to bias the electret itself.
5. **Output Signal:** The FET's output is an alternating voltage signal representing the sound pressure variations captured by the diaphragm.

## 2. **Key Components of an Electret Microphone**
- **Electret Capsule:** This is the heart of the microphone and contains the diaphragm, backplate (with the electret), and often the impedance-matching FET. It is typically small (a few millimeters in diameter).
- **Diaphragm:** Vibrating membrane coated with a conductive material.
- **Backplate (Electret):** Fixed plate made of electret material or a metal plate with electret material attached to it.
- **FET (Field-Effect Transistor):** Impedance amplifier integrated into the capsule or very close to it. It requires an external power supply to operate.
- **Housing:** Protects the internal components and provides a mechanical interface for mounting.
- **Output Connector:** Allows the microphone to be connected to a preamplifier or other recording device. Common connectors include TRS (jack), XLR, and proprietary connectors for certain devices.

## 3. **Types of Electret Microphones**
Electret microphones can be classified based on several criteria:

### **Diaphragm Type:**
  - *Foil Electret Microphones:* The electret is a thin foil separate from the backplate.
  - *Back Electret Microphones:* The electret is integrated into the backplate. This is the most common type.
  - *Front Electret Microphones:* The electret is integrated into the diaphragm itself.

### **Directivity (Polar Pattern):** Like all microphones, electrets are available with different directivities, determining their sensitivity to sounds from different directions:
  - *Omnidirectional:* Sensitive to sound from all directions.
  - *Cardioid:* More sensitive to sound from the front and rejects sound from the rear.
  - *Supercardioid and Hypercardioid:* Narrower directivity than cardioid, with some rear sensitivity.
  - *Bidirectional (Figure-8):* Sensitive to sound from the front and rear, and rejects sound from the sides.

### **Output Type:**
  - *Two-wire microphones:* Have two connection wires: one for the output signal and FET power, and the other for ground.
  - *Three-wire microphones:* Have three wires: one for the output signal, one for FET power, and a separate ground.

## **Applications:**
  - *Mobile phone and portable device microphones:* Small, lightweight, and low-power.
  - *Headset and earphone microphones:* Often miniaturized with cardioid directivity to isolate voice from ambient noise.
  - *Lavalier (lapel) microphones:* Small omnidirectional or cardioid microphones used for interviews and presentations.
  - *Recording microphones (amateur and professional):* Available with various directivities and audio qualities.
  - *Surveillance and security system microphones.*

### 4. **Advantages of Electret Microphones**
- **Simplicity and Compact Size:** The lack of need for complex external bias voltage allows for very compact designs.
- **Lower Cost:* They are generally cheaper to manufacture than externally biased condenser microphones.
- **Low Power Consumption:* The integrated FET amplifier consumes very little current, making them ideal for battery-powered portable devices.
- **Good Sensitivity and Frequency Response:* They can offer sensitivity and frequency response comparable to traditional condenser microphones for many applications.
- **Relative Robustness:* While sensitive to significant mechanical shocks, they are generally more robust than some other microphone types.

### 5. **Disadvantages of Electret Microphones**
- **Electret Lifespan:* Although the electret charge is designed to last a very long time, it can slowly degrade over time, especially under extreme temperature and humidity conditions, which may lead to reduced sensitivity.
- **Variable Audio Quality:* Audio quality can vary significantly depending on design and component quality. Low-end models may have more noise and less linear frequency response than high-quality studio condenser microphones.
- **Power Requirement (for FET):* While they don't need biasing for the capsule itself, they require a small power supply for the integrated FET.
- **Sensitivity to Electromagnetic Interference (EMI):*
The integrated amplifier circuit can be susceptible to interference
 if the microphone is not properly shielded.
 

  ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

 `;
const quartz = `# Quartz

A quartz (or quartz crystal) is an essential passive electronic component primarily used to generate precise and stable clock signals in a wide range of electronic devices. It exploits the physical property of piezoelectricity found in natural or synthetic quartz crystals.

### 1. What is Quartz (Material)?
- **Chemical Composition:** Quartz is a crystalline form of silicon dioxide (SiO₂), a chemical compound consisting of one silicon atom and two oxygen atoms. It's one of the most abundant minerals on Earth.
- **Crystal Structure:** Quartz has a unique hexagonal crystalline structure responsible for its piezoelectric properties.
- **Piezoelectricity:** The key property of quartz for electronic applications is piezoelectricity. Discovered by the Curie brothers in 1880, piezoelectricity is the ability of certain materials to generate an electric voltage in response to mechanical stress (direct piezoelectric effect) and, conversely, to mechanically deform in response to an applied electric voltage (inverse piezoelectric effect).

### 2. Operation of a Quartz Resonator (Crystal Oscillator)
In electronics, a "quartz" typically refers to a quartz resonator or crystal oscillator. This consists of a thin slice of quartz crystal precisely cut and polished to specific dimensions and orientation relative to its crystallographic axes. Metal electrodes (often gold or silver) are deposited on opposite faces of this slice.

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
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [NE555(IC timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

  `;
const ne555 = `
# NE555

The NE555 integrated circuit, more commonly called the 555 timer, is an extremely versatile and popular IC used for a wide variety of timing, delay, pulse generation, and oscillator applications. It was first introduced in 1971 by Signetics (which was later acquired by Philips, and now NXP Semiconductors) and has remained an electronics staple due to its ease of use, low cost, and stability.

### 1. Internal Architecture
The 555 IC is a monolithic circuit containing a combination of analog and digital components. Internally, it consists of:

- **Two voltage comparators:** They compare the voltage at their input pins with reference voltages.
- **An SR flip-flop:** This is a digital circuit with two stable states, used to store one bit of information and change state based on comparator outputs.
- **A discharge transistor (NPN):** This transistor is used to discharge an external timing capacitor.
- **A voltage divider network:** Composed of three identical resistors, this network creates two reference voltages: 1/3 of the supply voltage (VCC) and 2/3 of VCC. These reference voltages are used by the comparators.
- **An output driver stage:** This stage provides a high-current output capable of driving various loads.

### 2. **Pin Configuration (DIP-8 Package)**
The standard NE555 is available in an 8-pin Dual In-line Package (DIP). The pin configuration is as follows:

| Pin # | Name       | Function                          |
|-------|------------|-----------------------------------|
| 1     | GND        | Ground (0V)                       |
| 2     | TRIG       | Trigger (active-low input)        |
| 3     | OUT        | Output signal                     |
| 4     | RESET      | Reset (active-low)                |
| 5     | CTRL (CV)  | Control voltage                   |
| 6     | THR        | Threshold (comparator input)      |
| 7     | DIS        | Discharge (NPN transistor)        |
| 8     | VCC        | Power supply (+4.5V to +15V)      |

---
1. **GND (Ground):** Connected to the negative power rail (0V).
2. **Trigger (TRIG):** An input that initiates the timing cycle. Triggering is active-low; timing begins when the voltage on this pin falls below 1/3 VCC.
3. **Output (OUT):** The output pin where the timed pulse or oscillation is available. The output can sink or source up to 200mA, making it capable of directly driving LEDs, relays, or small speakers.
4. **Reset (RST):** An active-low input that can interrupt the timing cycle and reset the output to LOW, regardless of the trigger and threshold inputs' states.
5. **Control Voltage (CV):** An input that allows the user to modify the internal 2/3 VCC reference voltage used by the threshold comparator. By applying an external voltage to this pin, the timing characteristics can be altered. When unused, it's often connected to ground via a small capacitor (typically 0.01 µF) for noise filtering.
6. **Threshold (THR):** An input used to determine the end of the timing cycle in monostable mode or to help set the oscillation frequency in astable mode. When the voltage on this pin exceeds 2/3 VCC (or the voltage set by the control voltage pin), the flip-flop is reset.
7. **Discharge (DIS):** An open-collector output connected to the drain of the internal NPN discharge transistor. It's used to discharge the external timing capacitor at specific times during the timing cycle.
8. **VCC (Supply Voltage):** Connected to the positive power rail. The 555 timer can operate over a wide supply voltage range, typically from +4.5V to +16V (some versions can go up to +18V).

### 3. Operating Modes
The NE555 can be configured to operate in three main modes:

- **Monostable Mode (One-Shot):** In this mode, the 555 acts as a single-pulse generator ("one-shot"). When a trigger signal (a brief LOW pulse on the TRIGGER input) is applied, the output goes HIGH and remains so for a predetermined duration. This duration is determined by the values of an external resistor (R1) connected between VCC and the DISCHARGE pin, and an external capacitor (C1) connected between the DISCHARGE pin and GND. The output remains HIGH for approximately T = 1.1 * R1 * C1. After this time, the output goes LOW and stays LOW until another trigger signal is received. Applications include timers, delay circuits, pulse stretchers, and missing pulse detectors.

- **Astable Mode (Free-Running Oscillator):** In astable mode, the 555 oscillates continuously, producing a square wave output. The frequency and duty cycle of the output waveform are determined by two external resistors (RA and RB) and an external capacitor (C). RA is connected between VCC and the DISCHARGE pin, RB between the DISCHARGE pin and the THRESHOLD pin, and C between the THRESHOLD pin and GND.
  - The HIGH time (output HIGH) is approximately T_high = 0.693 * (RA + RB) * C.
  - The LOW time (output LOW) is approximately T_low = 0.693 * RB * C.
  - The oscillation frequency is approximately f = 1 / (T_high + T_low) = 1.44 / ((RA + 2RB) * C).
  - The duty cycle (percentage of time the output is HIGH) is approximately D = (RA + RB) / (RA + 2RB).

- **Bistable Mode (SR Flip-Flop):** Although less commonly used directly as a standalone SR flip-flop (as dedicated ICs exist for this purpose), the 555 can be wired to operate as a Set-Reset flip-flop. The TRIGGER and RESET inputs can be used as SET and RESET inputs respectively, and the OUT pin provides the flip-flop's state. The THRESHOLD pin is generally unused in this configuration.

### 4. NE555 Applications
Due to its versatility, the NE555 is used in numerous applications, including:

- **Timers and delays:** Controlling circuit activation/deactivation durations.
- **Oscillators:** Generating clock signals for various systems.
- **Pulse generators:** Creating pulses of specific durations and frequencies.
- **Alarms and sounders:** Producing audio signals.
- **Motor control:** Pulse-width modulation (PWM) for speed control.
- **Strobes and flashers:** Generating pulses to turn lights on/off at specific frequencies.
- **Relay control circuits:** Providing pulses to activate/deactivate relays.
- **Electronic toys and games.**
- **Automotive electronics.**

### 5. NE555 Advantages
- **Ease of use:** Requires few external components for many configurations.
- **Versatility:** Can be configured in multiple modes for various timing and oscillation applications.
- **Stability:** Provides relatively stable timing with proper external components.
- **Wide supply voltage range:** Operates with different voltages.
- **High output current capability:** Can directly drive modest loads.
- **Low cost:** A very affordable integrated circuit.
- **Wide availability:** Easily obtainable from many suppliers.

### Summary
The NE555 is an extremely popular and versatile timer IC that can be used in a wide range of timing, pulse generation, and oscillation applications. Its simplicity, robustness, and low cost have made it a
 staple for electronics hobbyists,
  students, and professionals for decades.
  
   ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tdaA2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)
`;

const tl494 = ` 
# TL494

The TL494 is a widely-used and versatile integrated circuit (IC) primarily designed for controlling switch-mode power supplies (SMPS) using pulse-width modulation (PWM). It incorporates all necessary functions for switch-mode power supply control, offering flexibility while reducing the number of required external components.

## 1. Key Features
The TL494 is a fixed-frequency PWM control circuit that includes the following functional blocks:

- **Internal oscillator:** An integrated oscillator whose frequency can be adjusted with external components (a resistor RT and capacitor CT). It can also be synchronized with an external oscillator for multi-power supply applications.
- **Two error amplifiers:** High-gain operational amplifiers that can be used for voltage and/or current regulation by comparing a feedback voltage with an internal reference.
- **Precise 5V reference voltage:** A stable 5V reference voltage source with typical tolerance of ±5%. This reference can be used for error comparators and other circuits.
- **Dead-time control comparator (DTC):** A comparator that introduces adjustable dead time in the PWM output signals. Dead time is a period when both output transistors in a push-pull configuration are turned off, preventing short circuits. A fixed offset of about 5% dead time is built-in.
- **Pulse-steering flip-flop:** Directs PWM pulses to appropriate outputs for push-pull operation.
- **Uncommitted output transistors:** Two open-collector output transistors that can be configured as common-collector or common-emitter and capable of sourcing or sinking up to 200mA (some versions up to 500mA).
- **Output control logic:** Allows selection of output operation mode: either push-pull (both outputs operate out-of-phase to drive a transformer or two transistors) or single-ended (outputs operate in parallel or independently for single-ended configurations).
- **Undervoltage lockout (UVLO):** A circuit that disables outputs when the supply voltage (VCC) is below a predefined threshold, protecting the system during insufficient power supply.

### 2. Pin Configuration (Typical DIP-16 Package)
While pin count may vary slightly by package, a typical DIP-16 configuration is:
| Pin # | Name         | Function                          |
|-------|--------------|-----------------------------------|
| 1     | COMP         | Compensation (regulation loop)    |
| 2     | -IN1         | Inverting input (Error Amp 1)     |
| 3     | +IN1         | Non-inverting input (Error Amp 1) |
| 4     | DTC          | Dead-time control                 |
| 5     | CT           | Timing capacitor                  |
| 6     | RT           | Timing resistor                   |
| 7     | GND          | Ground (0V)                       |
| 8     | Output 1     | Output 1 (open collector)         |
| 9     | VCC          | Power supply (+7V to +40V)        |
| 10    | VREF         | Internal 5V reference             |
| 11    | Output Ctrl  | Push-pull/single mode select      |
| 12    | -IN2         | Inverting input (Error Amp 2)     |
| 13    | +IN2         | Non-inverting input (Error Amp 2) |
| 14    | Feedback     | Voltage feedback                  |
| 15    | Emitter Out  | Common emitter for output transistors |
| 16    | Collector Out| Common collector for output transistors |

---
1. **COMP (Compensation):** Compensation pin for error amplifiers, used to stabilize the feedback loop.
2. **-IN1 (Error Amp 1 Inverting Input):** Inverting input of the first error amplifier.
3. **+IN1 (Error Amp 1 Non-Inverting Input):** Non-inverting input of the first error amplifier.
4. **DTC (Dead-Time Control):** Input to control dead-time duration. Higher voltage on this pin increases dead time.
5. **CT (Timing Capacitor):** Connection for the oscillator timing capacitor.
6. **RT (Timing Resistor):** Connection for the oscillator timing resistor.
7. **GND (Ground):** Circuit ground connection.
8. **Output 1:** First transistor output.
9. **VCC (Supply Voltage):** IC supply voltage (typically 7V to 40V).
10. **VREF (Reference):** 5V internal reference voltage output.
11. **Output Control:** Used to select output operation mode (single-ended or push-pull). Connect to VREF for push-pull mode and GND for single-ended mode.
12. **-IN2 (Error Amp 2 Inverting Input):** Inverting input of the second error amplifier.
13. **+IN2 (Error Amp 2 Non-Inverting Input):** Non-inverting input of the second error amplifier.
14. **Feedback:** Used to introduce output voltage feedback signal to one of the error amplifiers.
15. **Emitter Output:** Common emitter point for output transistors (if configured as common-emitter). Can be connected to ground or VCC depending on configuration.
16. **Collector Output:** Common collector point for output transistors (if configured as common-collector). Connected to the load.

### 3. Typical Applications
The TL494 is widely used in various power conversion applications, including:

- **Switch-mode power supplies (SMPS):** Output voltage control in AC-DC and DC-DC power supplies.
- **DC-DC converters:** Voltage regulation in boost, buck, and inverting converters.
- **Battery chargers:** Control of battery charging current and voltage.
- **Motor control:** Using PWM to control DC motor speed.
- **Solar inverters:** Converting DC power from solar panels to AC.
- **PC and server power supplies.**
- **Electronic ballasts for lamps.**
- **Uninterruptible power supplies (UPS).**

### 4. TL494 Advantages
- **High integration:** Combines many power control functions on a single chip, reducing external components.
- **Flexibility:** Can be configured for various power supply topologies and operation modes (single-ended or push-pull).
- **Precision:** Stable internal voltage reference enables accurate output regulation.
- **Built-in protection:** Undervoltage lockout (UVLO) protects the system from low-voltage operation.
- **Adjustable dead time:** Allows optimization of efficiency and prevents issues in push-pull configurations.
- **Synchronization capability:** Internal oscillator can be synchronized with an external source to reduce noise and facilitate multi-power supply system design.
- **Low cost and wide availability.**

### Summary
The TL494 is a powerful and versatile PWM control IC essential for designing efficient and reliable switch-mode power supplies. Its integration of multiple functions
and configuration flexibility make
 it a preferred choice for many power
  supply designers.
  
  ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

  `;
const tda2822 = `
# TDA2822

The TDA2822 is a low-power audio amplifier integrated circuit (IC) commonly used in battery-powered portable applications. It is a dual amplifier, meaning it contains two independent amplifiers in a single package. It can be configured to operate in stereo mode (to amplify two separate audio channels) or in bridged mode (BTL - Bridge-Tied Load) to deliver more power to a single speaker.

## 1. Key Features
- **Dual Low-Voltage Power Amplifier:** Contains two identical audio amplifiers designed to operate with low supply voltages.
- **Low Crossover Distortion:** Designed to minimize distortion at the point where the audio signal transitions between positive and negative waveform portions.
- **Low Quiescent Current:** Consumes minimal current when no audio signal is being amplified, which is crucial for battery-powered applications to extend battery life.
- **Stereo or Bridged Configuration:** Offers the flexibility to amplify two separate audio channels (stereo) or combine both amplifiers' power to drive a single speaker with higher output power (bridged).
- **Wide Supply Voltage Range:** Can operate with a broad supply voltage range, typically from 1.8V to 15V (depending on version and manufacturer).
- **Typically Fixed Closed-Loop Gain:** The amplifier gain is usually fixed internally (around 39dB for stereo configuration).

## 2. Pin Configuration (Typical DIP-8 Package)
The TDA2822 is typically available in an 8-pin DIP package. The standard pin configuration is:
| Pin # | Name       | Function                          |
|-------|------------|-----------------------------------|
| 1     | Output 1   | Amplifier 1 output (speaker)      |
| 2     | VCC        | Power supply (+1.8V to +15V)      |
| 3     | Output 2   | Amplifier 2 output (speaker)      |
| 4     | GND        | Ground (0V)                       |
| 5     | Input 2    | Audio input for amplifier 2       |
| 6     | Input 1    | Audio input for amplifier 1       |
| 7     | VCC (2nd)  | Power supply (duplicate)          |
| 8     | GND (2nd)  | Ground (duplicate)                |

---
1. **Output 1:** First amplifier output
2. **VCC (Positive Supply):** Positive power supply connection
3. **Output 2:** Second amplifier output
4. **GND (Ground):** Circuit ground (0V) connection
5. **Input 2:** Second amplifier input
6. **Input 1:** First amplifier input
7. **VCC (Positive Supply):** Note: On some schematics, pins 2 and 7 may be connected together to power
8. **GND (Ground):** Note: On some schematics, pins 4 and 8 may be connected together to ground

It's crucial to consult the specific manufacturer's datasheet as there may be slight variations in pin configuration.

## 3. Operating Modes
- **Stereo Mode:** Both amplifiers operate independently. One audio signal is applied to Input 1 with amplified output at Output 1, while another signal can be applied to Input 2 with its amplification at Output 2. This mode drives two separate speakers for stereo sound.
- **Bridged (BTL) Mode:** The amplifiers are configured so the first amplifier's output drives the second amplifier's inverting input (via a capacitor). Both outputs are then connected directly to the speaker terminals (without ground connection). This configuration delivers significantly higher output power to the speaker compared to stereo mode at the same supply voltage, but can only drive a single speaker.

## 4. Typical Applications
The TDA2822 is commonly used in low-power audio applications including:
- Portable cassette players (Walkman) and radios
- Small multimedia speakers
- Headphone amplifiers
- Mini radios for hearing aids
- Audio preamplifiers
- Audio amplifiers for electronic projects (Arduino, Raspberry Pi, etc.)
- Battery-powered portable audio systems

## 5. TDA2822 Advantages
- Low-voltage operation: Ideal for battery-powered applications
- Low quiescent current: Extends battery life
- Simple implementation: Requires few external components
- Configurable for stereo or bridged operation: Offers flexibility for different applications
- Low distortion: Provides clear sound reproduction for its power class
- Low cost and wide availability

## 6. TDA2822 Limitations
- Low output power: Not designed for large speakers or high-power requirements
- Typically fixed gain: Gain cannot be easily adjusted without additional external components
- Noise sensitivity: Like all audio amplifiers, can be sensitive to noise if the circuit isn't properly designed and shielded

### Summary
The TDA2822 is a dual, low-voltage, low-power audio amplifier IC valued for its simplicity, low quiescent current, and configuration flexibility (stereo or bridged). It's a common choice for portable audio applications and electronic projects requiring modest battery-powered audio amplification. Always consult the manufacturer's datasheet for the most accurate and detailed specifications and application recommendations.


 ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [LM386(IC audio).](${WEBSITE_URL}/component/LM386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;
const lm386 = `
# LM386

The LM386 is a low-power audio amplifier integrated circuit (IC) that is extremely popular due to its ease of use and minimal external component requirements. It is primarily designed for low-voltage audio applications, typically battery-powered.

## 1. Key Features
- **Low-Voltage Audio Power Amplifier:** Optimized to operate with low supply voltages, making it ideal for portable applications.
- **Fixed Internal Gain:** The voltage gain is internally set to 20 (26 dB), simplifying design by minimizing the need for external gain-setting components.
- **Externally Adjustable Gain:** By adding a resistor and capacitor between pins 1 and 8, the gain can be increased up to 200 (46 dB), providing flexibility.
- **Ground-Referenced Input:** Input signals can be ground-referenced, simplifying interface with other circuits.
- **Automatic Output DC Bias:** The quiescent output voltage automatically centers at half the supply voltage, simplifying capacitive coupling to speakers.
- **Low Quiescent Current Draw:** Consumes minimal current when no audio signal is being amplified, beneficial for battery-powered applications.
- **Low Distortion:** Offers relatively low total harmonic distortion for its power class.
- **Multiple Versions:** Different versions (LM386-1, LM386-3, LM386-4, etc.) are available with slightly different output powers and supply voltage ranges.

## 2. Pin Configuration (Typical DIP-8 Package)
The LM386 is typically available in an 8-pin DIP package with the following pinout:
| Pin # | Name       | Function                          |
|-------|------------|-----------------------------------|
| 1     | Gain       | Gain setting (with pin 8)         |
| 2     | Input -    | Inverting input (rarely used)     |
| 3     | Input +    | Main audio input                  |
| 4     | GND        | Ground (0V)                       |
| 5     | Output     | Amplified output (speaker)        |
| 6     | VCC        | Power supply (+4V to +12V)        |
| 7     | Bypass     | Noise filter (capacitor to GND)   |
| 8     | Gain       | Gain setting (with pin 1)         |

---

1. **Gain:** Used with pin 8 to set amplifier gain
2. **Input - (Inverting Input):** Amplifier inverting input
3. **Input + (Non-Inverting Input):** Amplifier non-inverting input (typically the audio signal input)
4. **GND (Ground):** Circuit ground (0V) connection
5. **Output:** Amplified audio output (typically connected to speaker through coupling capacitor)
6. **VCC (Positive Supply):** Positive power supply connection (typically 4V to 12V, or 5V to 18V depending on version)
7. **Bypass:** Used to bypass an internal resistor for better power supply rejection (typically connected to ground via capacitor)
8. **Gain:** Used with pin 1 to set amplifier gain

## 3. Typical Applications
The LM386 is used in numerous low-power audio applications including:
- AM/FM portable radio amplifiers
- Portable cassette player amplifiers
- Intercom systems
- Television audio systems
- Audio line drivers
- Ultrasonic drivers
- Small servo motors
- Audio power converters
- Headphone amplifiers
- Mini amplifiers for electronic projects (Arduino, Raspberry Pi, etc.)
- Practice guitar amplifiers
- Small amplified speakers
- Electronic toys with audio output

## 4. LM386 Advantages
- **Ease of use:** Requires very few external components for basic amplification
- **Low cost:** Very affordable integrated circuit
- **Low-voltage operation:** Ideal for battery-powered applications
- **Low quiescent current:** Saves battery power
- **Adjustable gain:** Provides some amplification flexibility
- **Compact size:** Available in DIP-8 package, easy to integrate into small circuits

## 5. LM386 Limitations
- **Low output power:** Not designed for high-power speakers. Typical output power ranges from a few hundred milliwatts to under one watt, depending on supply voltage and speaker load.
- **Limited audio quality:** While sufficient for many consumer applications, it doesn't offer the audio fidelity of more sophisticated power amplifiers.
- **Noise sensitivity:** Can be sensitive to power supply noise without proper filtering.

### Summary
The LM386 is a simple, economical, and widely-used low-power audio amplifier for portable applications and electronic projects requiring modest audio amplification. Its ease of use and minimal external component requirements make it a popular choice for beginners and applications where simplicity is paramount. Always consult the manufacturer's datasheet for the most accurate and detailed specifications and application recommendations.

.
 ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [tda2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

 `;
const tda3886 = `**_TDA3886_**

The TDA3886 integrated circuit is a high-performance audio power amplifier capable of delivering significant power with low distortion. It is a monolithic IC primarily designed for high-fidelity audio applications. However, there appears to be slight confusion regarding the reference, as the more commonly known and widely used high-performance audio amplifier IC from Texas Instruments (formerly National Semiconductor) with similar characteristics is the LM3886.


**Description (Based on LM3886):**

The LM3886 is a high-performance audio power amplifier IC capable of delivering substantial continuous average power across various loads with extremely low total harmonic distortion plus noise (THD+N). It is renowned for its excellent audio fidelity, robust design, and integrated protection features.

**Key Characteristics (of LM3886):**

• **High Output Power:** Can deliver 68W of continuous average power into a 4Ω load and 38W into an 8Ω load at 0.1% THD+N. It can also handle instantaneous peak output power up to 135W.

• **Low Distortion:** Features extremely low THD+N values (typically 0.03% at rated power into the nominal load across the audio spectrum) for high-fidelity audio reproduction.

• **High Signal-to-Noise Ratio (SNR):** Maintains an excellent SNR greater than 92dB, resulting in very low noise floor.

• **Wide Supply Voltage Range:** Operates across a broad supply voltage range, typically from ±10V to ±40V (or 20V to 80V in single-supply configurations).

• **SPiKe™ Protection Circuit:** Incorporates self-peak instantaneous temperature (°K) protection, safeguarding the output against overvoltages, undervoltages, overloads (including supply shorts), thermal runaway, and instantaneous temperature peaks.

• **Input Mute Function:** Includes an input mute function that can be used to cut the audio output signal.

• **Output Protection:** Provides protection against shorts to ground or supplies through internal current limiting circuitry.

• **Overvoltage Protection:** Protects against transients from inductive loads.

• **Undervoltage Protection:** Prevents internal biasing from occurring when the supply voltage is too low, eliminating turn-on/off transients.

• **Minimal External Components:** Requires very few external components to operate, simplifying circuit design.

**Typical Applications (of LM3886):**

Given its characteristics, a high-performance audio amplifier IC like the LM3886 is used in various audio applications, including:

• **Component Stereo Systems:** High-fidelity amplifiers for home stereo installations.
• **Compact Stereo Systems:** Amplifiers integrated into smaller audio systems.
• **Powered Speakers:** Active speakers where the amplifier is built into the speaker enclosure.
• **Surround Sound Amplifiers:** Power amplification stages in home theater systems.
• **High-End Stereo TVs:** Integrated audio amplifiers in premium televisions.
• **Professional Audio Equipment:** Studio monitors and other professional audio devices.
• **DIY Audio Projects:** Popular among audio enthusiasts for building their own high-quality amplifiers.

### **Pin Configuration:**

The LM3886 is typically available in an 11-pin TO-220 package.
 The pin configuration includes connections for positive and negative power supplies
 , non-inverting and inverting inputs, output, ground, mute control, and unused pins.
| Pin # | Name           | Function                          |
|-------|----------------|-----------------------------------|
| 1     | Mute/Standby   | Mute/standby control              |
| 2     | Non-Inv Input  | Non-inverting input (+)           |
| 3     | Inv Input      | Inverting input (-)               |
| 4     | VCC            | Power supply (+/-10V to +/-38V)   |
| 5     | Output 1       | Amplifier output (channel 1)      |
| 6     | Output 2       | Amplifier output (channel 2, if BTL) |
| 7     | VEE (GND)      | Ground (0V)                       |
| 8     | Bootstrapping  | Dynamic improvement               |
| 9     | Feedback       | Feedback for stability            |
| 10    | Compensation   | Frequency compensation            |
| 11    | Pre-GND        | Pre-amplifier ground              |

---
**Summary:**

If you were considering a high-performance audio amplifier
 IC capable of delivering significant power with low distortion for demanding audio applications, the LM3886 is a highly popular and well-regarded choice. If "TDA3886" refers to a specific IC from another manufacturer with similar specifications, the general principles and application areas would likely be comparable. Always refer to the specific datasheet
of the IC you are using for accurate information and application recommendations.

### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [tda2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
- [74HCxx (IC Logic).](${WEBSITE_URL}/component/serie74hcxx)

`;
const serie74hcxx = `
# 74HCXX

The "74HCxx series" refers to a popular family of digital logic integrated circuits using High-speed CMOS (Complementary Metal-Oxide-Semiconductor) technology. They belong to the larger 7400 series of logic ICs, which includes various logic technologies (TTL, LS, HCT, etc.). The "xx" designation represents a specific number identifying the IC's particular logic function (e.g., 74HC00 is a quad 2-input NAND gate, 74HC04 is a hex inverter, 74HC32 is a quad 2-input OR gate, etc.).

### Common 74HCxx ICs

| IC Number | Function |
|-----------|----------|
| 74HC00 | Quad 2-input NAND gate |
| 74HC02 | Quad 2-input NOR gate |
| 74HC04 | Hex inverter (NOT gate) |
| 74HC08 | Quad 2-input AND gate |
| 74HC32 | Quad 2-input OR gate |
| 74HC74 | Dual D-type flip-flop with preset and clear |
| 74HC138 | 3-to-8 line decoder/demultiplexer |
| 74HC139 | Dual 2-to-4 line decoder/demultiplexer |
| 74HC151 | 8-to-1 multiplexer |
| 74HC153 | Dual 4-to-1 multiplexer |
| 74HC164 | 8-bit serial-in/parallel-out shift register |
| 74HC165 | 8-bit parallel-in/serial-out shift register |
| 74HC573 | Octal D-type transparent latch (3-state) |
| 74HC574 | Octal D-type flip-flop (3-state) |
| 74HC595 | 8-bit shift register with output storage register (3-state) |

This table shows some of the most frequently encountered ICs in the 74HCxx series. Many other ICs exist in this family, offering a wide variety of logic functions for different digital electronics needs.

### Detailed Characteristics of 74HCxx Series

## 1. High-Speed CMOS (HCMOS) Technology

| Characteristic | Description |
|---------------|-------------|
| Low power consumption | Very low static current consumption (when inputs aren't changing state) makes them ideal for battery-powered applications |
| High switching speed | "HC" stands for High-speed CMOS, offering speeds comparable to 74LS TTL while maintaining CMOS power advantages |
| Wide supply voltage range | Typically 2V to 6V, offering more design flexibility than TTL |
| High noise immunity | Better noise immunity than TTL due to input thresholds being proportional to supply voltage |
| High input impedance | Very high input impedance allows connecting more outputs to a single input (high fan-out) |
| ESD sensitivity | More sensitive to electrostatic discharge than TTL - requires proper handling precautions |

## 2. Compatibility and Logic Functions

| Feature | Description |
|---------|-------------|
| Standard logic functions | Includes basic gates (AND, NAND, OR, NOR, XOR, NOT), flip-flops, counters, shift registers, multiplexers, decoders, buffers, and bus transceivers |
| Pin compatibility | Designed to be pin-compatible with many 74LS TTL series ICs (though voltage level differences must be considered) |
| HCT variants | 74HCTxx series has TTL-compatible input thresholds while maintaining CMOS output levels |

## 3. Typical Electrical Characteristics

| Parameter | Value |
|-----------|-------|
| Supply voltage (VCC) | 2V to 6V (with specified performance at 2V, 4.5V and 6V) |
| Static supply current (ICC) | Very low, typically a few microamps (µA) |
| Input voltage levels (VIL max) | Typically 0.8V to 1.5V (varies with VCC) |
| Input voltage levels (VIH min) | Typically 2.0V to 3.5V (varies with VCC) |
| Output voltage levels (VOL max) | Very close to 0V with low output current |
| Output voltage levels (VOH min) | Very close to VCC with low output current |
| Output current (IOH/IOL) | Moderate current sourcing/sinking capability (a few mA) |
| Propagation delay (tpd) | Typically a few nanoseconds (ns) |

### 4. Common Applications
74HCxx ICs are used in a wide range of digital electronics applications including:
- Control and interface logic
- Microcontroller-based digital systems
- Automation and robotics
- Electronic instrumentation
- Embedded systems
- Hobbyist and educational electronics projects
- "Glue logic" for connecting digital system components

### Summary
The 74HCxx series is a family of high-speed CMOS logic ICs offering low power consumption, good switching speed, wide operating voltage range, and compatibility with many TTL logic functions.
 They provide a versatile solution for various digital applications.
 ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [tda2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
 
 
 `;
const arduino = `
# What is Arduino and How Do I Get Started?

Arduino is a microcontroller board that makes it really easy to program electronics. It’s an easy way to get started with microcontrollers that I highly recommend since it lets you jump right into the code and do stuff from the start.

You can use it both for building simple things like a blinking LED – and advanced stuff like building an internet-connected robot. With Arduino, it’s simple to build really cool electronics projects without learning a bunch of theory. And it’s fun!

It has several inputs and outputs that are controlled by simple commands that you write into a program on your computer.

![Image  arduino board](/arduino/components/board.png)

## What Is Arduino Used For?

Arduino is a board with a microcontroller that can easily be programmed from the Arduino IDE.

A microcontroller is a small chip with several input and output pins. You can write code, for example, to set an output to be HIGH or LOW. And if you connect a Light-Emitting Diode (LED) to that output, the LED will turn on and off, depending if the output is HIGH or LOW.

This is really cool because it means you can control things in the real world with code!

And you’re not limited to just blinking LEDs. You can build your own remote control. Or connect a radar to detect your breath. Or about anything else you can think of.

The difference between an Arduino and a bare microcontroller is that the Arduino board has components added so that you can plug it straight into the USB port on your computer. And it comes with software that makes it super easy to create code and upload it.

For example, you can build an oscilloscope with just 7 lines of code.

It’s designed to be really easy to use, even for non-technical people. But the fact that it’s so quick and easy to get a prototype up and working with Arduino, makes it a super helpful tool even for professionals.

## The Basics of Arduino

To program your Arduino, you need to write C++ code in the Arduino IDE, then compile and upload this code to the Arduino board.

The basic structure for the code that you write and upload to your Arduino looks like this:

![image arduino code](/arduino/components/codesimple.png)


The setup() function runs one time, every time you power on your Arduino. This is where you set up everything you need for your program, like what pins should be inputs and outputs.

The loop() function starts after the setup() function has finished and runs over and over again until you turn off the power to your Arduino.

![image arduino code](/arduino/components/ide.png)

## *Inputs and Outputs*

Inputs and outputs are pins on the Arduino that you can use to either get information into the Arduino (input) or make things happen outside the Arduino (output).

For example, if you connect an LED to an output you can turn the light on and off by using the digitalWrite() command in your program code:

![image arduino code](/arduino/components/initializeide.png)

![image arduino code](/arduino/components/board2.png)

You can connect other things too. A buzzer to create sound, or a motor to make something move. This means the Arduino can “do stuff” in the real world.

Inputs are used to get information about what is happening in the real world. For example, you can check if the button is pushed or not by using the digitalRead() command. Or you can check the temperature in the room by connecting a temperature sensor and using the analogRead() command.

By combining inputs and outputs with some basic logic commands, you can make things happen automatically. Such as having a laser trigger wire to detect if anyone walks through a door, and making a ding-dong sound to alert a store clerk that a customer just entered.

## Overview of the Arduino Boards

![common type of arduino board](/arduino/components/component_type_arduino.png)

There are many different Arduino boards available. At the time of writing, there are 52 different boards available from Arduino’s official shop. I usually recommend you start learning Arduino by getting the UNO or the Leonardo board. These are more or less equal, but the Leonardo has some extra USB features.

If you have any special needs, like lots of inputs/outputs, WiFi, more processing power, small board, then here’s an overview of the main Arduino board types:

### **Arduino UNO**

This is the “classic” Arduino board that most people start with. The form factor is simple to work with and you can easily connect jumper wires over to a breadboard to connect components.

It has 14 digital input/output pins (of which 6 can be used as PWM outputs), 6 analog inputs, a USB connection, and a power jack.

It’s based on the microcontroller ATmega328P which does not have USB communication built into it. Instead, it uses a secondary processor for USB-to-serial communication, which connects the microcontroller to the computer’s USB port.


![image arduino code](/arduino/components/board.png)

### **Arduino Leonardo**

The Arduino Leonardo looks like the UNO and is in many ways similar to it. But because it is based on the ATmega32u4, it has an advantage with built-in USB communication. This allows it to emulate computer peripherals like mice and keyboards, making it especially useful for projects involving direct interaction with a computer.

### **Arduino Micro**

The Micro board is basically a smaller version of the Leonardo board. If you need a board with USB functionality that doesn’t take up much space, then this one is for you. Its small size makes it ideal for projects with a small footprint.

### **Arduino Nano**

*The Nano board is basically a smaller version of the UNO board.*

Unlike the Micro, it is designed to fit into a breadboard and has two rows of pins that align with the standard breadboard’s pin spacing. This makes it easy to build prototypes without needing to solder or connect any wires.

### **Arduino Mega**

If you want more input and output pins you should get an Arduino Mega board. It is based on the ATmega2560 microcontroller and is designed for projects that require more I/O lines, more sketch memory, and more RAM.

It has 54 digital input/output pins (of which 15 can be used as PWM outputs), 16 analog inputs, 4 UARTs (hardware serial ports), a USB connection, and a power jack.

The Mega is great for complex projects that require multiple sensors, large amounts of data, or both. For example robotics, large LED installations, or detailed data logging.

### **Arduino Due**

The Arduino Due is based on a 32-bit ARM processor. It has the same amount of input/output pins as the Arduino Mega, just much more powerful.

It has 54 digital input/output pins (of which 12 can be used as PWM outputs), 12 analog inputs, 4 UARTs (hardware serial ports), an 84 MHz crystal oscillator, a USB OTG capable connection, 2 DAC (digital to analog), 2 TWI, a power jack, an SPI header, and a JTAG header.

The Due is perfect for more demanding applications that require high-speed processing, complex computations, or high-precision analog measurements.

### **Arduino Giga**

The Arduino GIGA R1 WiFi is a new board of about the same size as the Mega and Due, but with some extra special features.

It has both Wi-Fi and Bluetooth, so you can connect it to other devices or the internet easily.

And it’s got two microcontrollers instead of one. One runs at 480 MHz and the other at 240 MHz, and they can talk to each other. This means you could use two programming languages – Arduino and MicroPython – at the same time.

It also has a few extra types of connectors to make building your project easier. This includes a USB-A connector, a 3.5mm jack (like a headphone plug), a USB-C connector, a Jtag connector, and a camera connector.


### **Arduino Mkr**

The MKR Family is a set of boards and other parts that can be mixed and matched to make cool projects without needing extra wiring. Each board comes with a special radio part (except for the MKR Zero) that lets it connect using Wi-Fi, Bluetooth, LoRa, Sigfox, or NB-IoT

### **Arduino Portenta**

The Arduino Portenta is a board designed for heavy-duty tasks.

It’s perfect for things like industrial jobs, complex computing, and running robots. The main board, the Portenta H7, has a dual-core processor that can handle demanding tasks really well.

It has Wi-Fi and Bluetooth, and some versions can even connect to mobile networks.

### More Arduino Tutorials

- [Arduino Programming Basics](${WEBSITE_URL}/component/arduino)

 ### *See other components:*
- [Resistor.](${WEBSITE_URL}/component/resistance)
- [Capacitor.](${WEBSITE_URL}/component/capacitor)
- [Transistor.](${WEBSITE_URL}/component/transistor)
- [Thyristor.](${WEBSITE_URL}/component/thyristor)
- [Inductor.](${WEBSITE_URL}/component/inductor)
- [Opto-coupler.](${WEBSITE_URL}/component/optoCoupler)
- [Regulator.](${WEBSITE_URL}/component/regulator)
- [Diode.](${WEBSITE_URL}/component/diode)
- [Transformer.](${WEBSITE_URL}/component/transformer)
- [Ceramic resonator.](${WEBSITE_URL}/component/ceramic-resonator)
- [Relay.](${WEBSITE_URL}/component/relay)
- [Fuse.](${WEBSITE_URL}/component/fuse)
- [Electret Microphone.](${WEBSITE_URL}/component/electret-micro)
- [Quartz.](${WEBSITE_URL}/component/quartz)
- [NE555(IC Timer).](${WEBSITE_URL}/component/NE555)
- [TL494(IC PWM).](${WEBSITE_URL}/component/tl494)
- [tda2822(IC audio).](${WEBSITE_URL}/component/tda2822)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/tda3886)
- [LM386(IC audio).](${WEBSITE_URL}/component/lm386)
 
 
`;

export {
  resistor,
  transistor,
  capacitor,
  diode,
  thyristor,
  inductor,
  optocoupler,
  regulator,
  diac,
  halleffectsensor,
  transformer,
  ceramicresonator,
  relay,
  fuse,
  microelectret,
  quartz,
  ne555,
  tl494,
  tda2822,
  lm386,
  tda3886,
  serie74hcxx,
  arduino,
};
