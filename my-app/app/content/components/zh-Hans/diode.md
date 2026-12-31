title: 二极管是什么？作用、极性与种类详解
description: 二极管完整指南：了解这种关键元器件如何像单向阀一样，只允许电流朝一个方向流动。
image: /component_all_diode.png

# 二极管

二极管是一种只允许电流朝一个方向流动的电子元器件。它就像一个单向阀：电流可以从一个方向通过，反方向则被阻断。它有两个引脚：**阳极**（正极）和**阴极**（负极）。

![二极管是一种只允许电流朝一个方向流动的电子元器件](/componentOpen/diode_junctionpn.png)

不过，二极管有多种类型。下图展示了不同的类型及其对应的电路符号：  

![各种类型的二极管及其对应的电路符号](/componentOpen/types_of_diodes.png)

## *二极管的种类：*

### **1)- 普通（硅）二极管**  
   - 用于**整流**（例如在电源中）。
   ![将交流电转换为直流电的二极管整流桥电路](/componentOpen/diodebridge.png)

   - 示例：**二极管整流桥**（将交流电转换为直流电）。  

 ### **2)- 齐纳二极管（稳压二极管）**  
   - 反向电压超过一定值后允许电流反向流过 → 用于**稳压**。  
    **示例：** *简单的齐纳二极管稳压电路*。  
  ![简单的齐纳二极管稳压电路](/componentOpen/zener_reg_schema.png)
 ### **3)- LED（发光二极管）**  
   - 电流流过时会发光。  

 ### **4)- 肖特基二极管**  
   - 正向压降非常低（约 0.15V 至 0.4V）。  
   - 开关速度极快 → 非常适合高速电路。  

 ### **5)- 变容二极管（Varicap/Varactor）**  
   - 电容量随所加反向电压而变化的二极管。  
   - **工作原理：**  
- 相当于一个**可变电容**。  
- 反向电压改变耗尽层的宽度，从而改变电容量。  
*主要用途：*  
- 收音机和电视机的调谐电路。  
- 压控振荡器（VCO）。  
- 已在很大程度上取代了机械式可变电容。  

 ### **6)- 光电二极管**  
   - 将**光转换为电流**的半导体器件。  

 ### **7)- 隧道二极管（江崎二极管）**  
   - 一种独特的半导体器件，利用**量子隧穿**效应呈现**负阻**特性。  
*主要特点：*

- **负阻特性** → 适用于振荡器和放大器。  
- **开关速度极快** → 适合高频应用。  
- **功耗低**。

### *查看其他元器件：*
- [电阻](/component/resistance)
- [电容](/component/capacitor)
- [晶体管](/component/transistor)
- [晶闸管](/component/thyristor)
- [电感](/component/inductor)
- [光耦](/component/optoCoupler)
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
