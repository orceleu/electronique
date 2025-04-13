import { WEBSITE_URL } from "@/app/constKey/constKey";

const resistor = `# Concept of Resistance
Resistance is the opposition of a circuit to the flow of electric current. It limits the current flow: the higher the resistance, the more difficult it is for the current (measured in amperes, A) to circulate. This principle is perfectly illustrated by Ohm's Law (V = R × I). The concept can be understood as follows: the greater the resistance (R), the higher the voltage (V) required to allow a given current (I) to flow.
  ![Image simple](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
In simple terms, a resistor is an electronic component that limits the flow of electric current.
In the circuit below, it can be observed that the higher the resistance, the harder it is for the current to pass through, resulting in lower brightness. Without the resistor, the LED would simply burn out.

 ![Image simple](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Note: Resistors do not have polarity.**
There are various types of resistors, which differ in their shape and functionality. Observe the different types along with their corresponding symbols:
 ![Image simple](/componentOpen/resistance_type_img.png) 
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

 [Go to color code calculator(find color code).](https://electronique.vercel.app/calc/resistance-to-color)

 or

 [Go to color code calculator(find value).](https://electronique.vercel.app/calc/resistor-code)
  ![Image simple](/Resistor_4_band_Table.png)

 ![Image simple](/resistor_4_5_6_bands.png)
 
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
- [TL494(IC PWM).](${WEBSITE_URL}/component/TL494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/TDA2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/LM386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)
`;
const transistor = `
# Transistor  

A transistor is a fundamental electronic component that plays a key role in amplifying and switching electrical signals. It is widely used in numerous electronic devices such as computers, televisions, mobile phones, radios, etc. (a processor can contain billions of them at nanometer-scale dimensions). The transistor is composed of three layers of semiconductor materials: N-type (negative), P-type (positive), and again N-type (negative) or vice versa, thus forming two PN junctions. Transistors can be divided into two main types: the **bipolar junction transistor (BJT)** and the **field-effect transistor (FET)**.  

Refer to the corresponding images and symbols below:  

---
   ![Image simple](/componentOpen/transistors_types.png)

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
![Image simple](/componentOpen/fet_vs_bjt.png)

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
- [TL494(IC PWM).](${WEBSITE_URL}/component/TL494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/TDA2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/LM386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)

`;
const capacitor = `
# Capacitor

A capacitor is a passive electronic component used to store electrical energy in an electric field. It acts as an electricity reservoir and consists of two conductive plates (called electrodes) separated by an insulating material (called a dielectric). When a voltage is applied across the two plates, opposite electric charges accumulate on each, creating an electric field.  

There are various types of capacitors, differing in composition and operation. Observe the different types along with their corresponding symbols.  
![Image simple](/componentOpen/types_of_capacitors.png)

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
![Image simple](/componentOpen/electrolytic_cap.png)

An electrolytic capacitor is a type of polarized capacitor that uses an electrolyte (liquid or solid) as one of its electrodes to achieve high capacitance in a compact size. It is one of the most commonly used capacitors in electronics, especially in circuits requiring large capacitance values. They offer high capacitance (ranging from microfarads (µF) to farads (F)) but have a limited rated voltage.  

*Applications:*  
 *Power supply filtering:* To smooth DC voltage after rectification (e.g., C1).
 ![Image simple](/componentOpen/diodebridge.png)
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
 ![Image simple](/componentOpen/capacitor_decodage.png)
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
- [TL494(IC PWM).](${WEBSITE_URL}/component/TL494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/TDA2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/LM386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)

`;
const diode = `
# Diode

A diode is an electronic component that allows current
 to flow in only one direction. It acts like a valve:
 it lets electricity pass in one direction but blocks
 it in the other. It consists of two terminals: the **anode** (positive side)
  and the **cathode** (negative side).

![Image simple](/componentOpen/diode_junctionpn.png)

That said, there are several types of diodes. Observe the different types along with their corresponding symbols:  

![Image simple](/componentOpen/types_of_diodes.png)

## *Types of Diodes:*

### **1)- Standard (Silicon) Diode.**  
   - Used for **rectifying current** (e.g., in power supplies).
   ![Image simple](/componentOpen/diodebridge.png)
 
   - Example: **Diode bridge circuit** (converts AC to DC).  

 ### **2)- Zener Diode.**  
   - Allows current to flow in reverse once a certain voltage is exceeded → used for **voltage regulation**.  
    **Example:** *Simple Zener-based voltage regulator circuit*.  
  ![Image simple](/componentOpen/zener_reg_schema.png)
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
- [TL494(IC PWM).](${WEBSITE_URL}/component/TL494)
- [TDA2822(IC audio).](${WEBSITE_URL}/component/TDA2822)
- [LM386(IC audio).](${WEBSITE_URL}/component/LM386)
- [TDA3886(IC audio).](${WEBSITE_URL}/component/ceramic-resonator)
`;
const thyristor = ` `;
const inductor = ` `;
const optocoupler = ` `;
const regulator = ` `;
const halleffectsensor = ` `;
const diac = ` `;
const transformer = ` `;
const ceramicresonator = ` `;
const relay = ` `;
const fuse = ` `;
const microelectret = ` `;
const quartz = ` `;
const ne555 = ` `;
const tl494 = ` `;
const tda2822 = ` `;
const lm386 = ` `;
const tda3886 = ` `;
export {
  resistor,
  transistor,
  capacitor,
  diode,
  thyristor,
  inductor,
  optocoupler,
  regulator,
};
