title: What is an Optocoupler? Optical Isolation Guide
description: Learn how optocouplers use light to transfer electrical signals safely between two isolated circuits. Prevent damage to microcontrollers.
image: /component_all_optocoupler.png

# Optocoupler

An optocoupler, also called an opto-isolator or optical coupler, is an electronic component that allows an electrical signal to be transferred between two completely electrically isolated circuits by using light as the transmission medium.  
![Image optocoupler type](/componentOpen/types_of_opto.png)
It combines a light source (typically an infrared LED) and a light detector (such as a phototransistor or photodiode) in a single package.  

## **How It Works:**  

- **Input side (control circuit):** An electric current applied to the LED causes it to emit infrared light.  
- **Isolation:** There is no direct electrical connection between the LED and the detector. The isolation is ensured by a physical gap (often filled with a transparent insulating material).  
- **Output side (controlled circuit):** The light emitted by the LED reaches the light detector. This light activates the detector, which in turn modifies the current or voltage in the output circuit.  

### **Key Advantages of Optocouplers:**  
The main advantage of an optocoupler is the **galvanic isolation** it provides. This means there is no direct conductive path between the two circuits, allowing it to:  

- Protect sensitive circuits from voltage spikes or high currents coming from the other circuit.  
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
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Diode.](/component/diode)
- [Regulator.](/component/regulator)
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
