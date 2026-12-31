title: 光耦是什么？光电隔离原理与应用指南
description: 了解光耦如何利用光在两个隔离电路之间安全传输电信号，防止单片机损坏。
image: /component_all_optocoupler.png

# 光耦

光耦，又称光电耦合器或光隔离器，是一种以光为传输媒介，在两个电气上完全隔离的电路之间传递电信号的电子元器件。  
![光耦的种类](/componentOpen/types_of_opto.png)
它把光源（通常是红外 LED）和光探测器（如光电晶体管或光电二极管）集成在同一个封装中。  

## **工作原理：**  

- **输入侧（控制电路）：** 电流流过 LED，使其发出红外光。  
- **隔离：** LED 与探测器之间没有直接的电气连接。隔离由物理间隙（通常填充透明绝缘材料）来保证。  
- **输出侧（被控电路）：** LED 发出的光到达光探测器，使探测器动作，进而改变输出电路中的电流或电压。  

### **光耦的主要优点：**  
光耦的主要优点是能提供**电气隔离**，即两个电路之间没有直接的导电通路，因此可以：  

- 保护敏感电路，免受另一电路的电压尖峰或大电流影响。  
- 消除可能引起噪声和干扰的地环路。  
- 适配两个电路之间不同的电压等级。  

### **小结：**  
光耦就像一座 **“光桥”**，利用光来传输电信号，确保输入与输出之间完全电气隔离。  

## **应用：**  
**光耦广泛用于各种应用，包括：**  
- 功率控制隔离  
- 数字系统与模拟系统之间的接口  
- 传感器隔离  
- 开关电源  
- 电机控制

### *查看其他元器件：*
- [电阻](/component/resistance)
- [电容](/component/capacitor)
- [晶体管](/component/transistor)
- [晶闸管](/component/thyristor)
- [电感](/component/inductor)
- [二极管](/component/diode)
- [稳压器](/component/regulator)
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
