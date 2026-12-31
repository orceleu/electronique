title: 线性稳压器详解：78XX、LM317 与 LDO 稳压芯片
description: 全面了解线性稳压器：在输入电压或负载电流变化时，它如何保持输出电压稳定。
image: /component_all_regulator.png

# 线性稳压器  

线性稳压器是一种电子电路，在输入电压、负载电流或温度变化时都能保持输出电压恒定。它的调整管工作在线性区，因此称为“线性”，多余的电压以热量的形式耗散。  

简单来说，它接收变化的输入电压，并输出稳定的预定电压。  
![线性稳压器的种类](/componentOpen/types_of_regulators.png)

## **LM317 可调稳压电路图：**  

![线性稳压器电路图](/componentOpen/schematics_regulator.png)
![7805 稳压器电路图](/componentOpen/7805_schematic.png)

### **要点：**  

- **输出电压恒定：** 这是它的主要功能，确保被供电的设备获得正常工作所需的稳定电压。  
- **发热：** 多余的电压（输入与输出电压之差）乘以负载电流，就是以热量形式耗散的功率。这是线性稳压器的主要局限，因为它降低了效率，并且常常需要散热片。  
- **简单、低噪声：** 线性稳压器通常易于使用，输出电压的电子噪声非常小。  

### **常见线性稳压器示例：**  

1. **LDO（低压差稳压器）：**  
   - 一种经过优化的线性稳压器，可在输入与输出电压差（即“压差”）很小时工作。  
   - 当输入电压只比所需输出电压略高时，效率高于标准线性稳压器。  
   - 广泛用于电池供电的应用。  

2. **LM317：**  
   - 一种可调线性稳压器。  
   - 输出电压可通过两个外部电阻设定。  
   - 输出电压范围宽，并能提供适中的输出电流。  

3. **78xx 系列：**  
   - 固定正电压线性稳压器。  
   - “xx”表示固定的输出电压（例如 7805 输出 +5V，7812 输出 +12V）。  
   - 使用简单，容易买到，用于获得稳定的正电压。  
   - 与之互补的 **79xx 系列**提供稳定的负电压（例如 7905 输出 -5V）。  

---

### *查看其他元器件：*
- [电阻](/component/resistance)
- [电容](/component/capacitor)
- [晶体管](/component/transistor)
- [晶闸管](/component/thyristor)
- [电感](/component/inductor)
- [光耦](/component/optoCoupler)
- [二极管](/component/diode)
- [霍尔传感器](/component/hallSensor)
- [双向触发二极管与双向晶闸管（DIAC/TRIAC）](/component/diac)
- [变压器](/component/transformer)
- [陶瓷谐振器](/component/ceramic-resonator)
- [继电器](/component/relay)
- [保险丝](/component/fuse)
- [驻极体麦克风](/component/electret-micro)
- [石英晶振](/component/quartz)
- [NE555（定时器芯片）](/component/NE555)
- [TL494（PWM 芯片）](/component/tl494)
- [TDA2822（音频芯片）](/component/tda2822)
- [LM386（音频芯片）](/component/lm386)
- [TDA3886（音频芯片）](/component/tda3886)
- [74HCxx（逻辑芯片）](/component/serie74hcxx)
