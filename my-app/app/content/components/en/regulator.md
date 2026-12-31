title: Linear Voltage Regulators | 78XX, LM317 & LDO ICs
description: Everything about linear voltage regulators. Learn how they maintain a stable output voltage despite variations in input or load current.
image: /component_all_regulator.png

# Linear Regulator  

A linear regulator is an electronic circuit that maintains a constant output voltage despite variations in input voltage, load current, or temperature. Its pass transistor works in its linear region, hence the term "linear", and the excess voltage is dissipated as heat.  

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
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Opto-coupler.](/component/optoCoupler)
- [Diode.](/component/diode)
- [Hall effect sensor.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Transformer.](/component/transformer)
- [Ceramic resonator.](/component/ceramic-resonator)
- [Relay.](/component/relay)
- [Fuse.](/component/fuse)
- [Electret micro.](/component/electret-micro)
- [Quartz.](/component/quartz)
- [NE555(IC timer).](/component/NE555)
- [TL494(IC PWM).](/component/tl494)
- [TDA2822(IC audio).](/component/tda2822)
- [LM386(IC audio).](/component/lm386)
- [TDA3886(IC audio).](/component/tda3886)
- [74HCxx (IC Logic).](/component/serie74hcxx)
