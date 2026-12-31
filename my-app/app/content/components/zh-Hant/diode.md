title: 二極體是什麼？功能、極性與種類介紹
description: 完整的二極體指南：了解這個關鍵元件如何像閥門一樣，只讓電流往單一方向流動，並認識稽納、LED、蕭特基等常見種類。
image: /component_all_diode.png

# 二極體

二極體是一種只允許電流往單一方向流動的電子元件。它就像一個閥門：讓電流往一個方向通過，並阻擋另一個方向的電流。它有兩個端子：**陽極**（正極側）和**陰極**（負極側）。

![二極體是只允許電流往單一方向流動的電子元件](/componentOpen/diode_junctionpn.png)

二極體有好幾種類型。請看以下各種類型及其對應的符號：  

![各種類型的二極體及其對應的符號](/componentOpen/types_of_diodes.png)

## *二極體的種類：*

### **1)- 標準（矽）二極體**  
   - 用於**整流**（例如電源供應器）。
   ![將 AC 轉換為 DC 的二極體橋式電路](/componentOpen/diodebridge.png)

   - 範例：**橋式整流電路**（將 AC 轉換為 DC）。  

 ### **2)- 稽納二極體（Zener，齊納二極體）**  
   - 反向電壓超過特定值時，允許電流反向流動 → 用於**穩壓**。  
    **範例：** *以稽納二極體構成的簡單穩壓電路*。  
  ![以稽納二極體構成的簡單穩壓電路](/componentOpen/zener_reg_schema.png)
 ### **3)- LED（發光二極體）**  
   - 電流通過時會發光。  

 ### **4)- 蕭特基二極體**  
   - 順向壓降非常低（約 0.15V 至 0.4V）。  
   - 切換速度極快 → 非常適合高速電路。  

 ### **5)- 變容二極體（Varicap／Varactor）**  
   - 電容值隨施加的反向電壓而改變的二極體。  
   - **運作方式：**  
- 作用如同**可變電容**。  
- 反向電壓會調整空乏區的寬度，進而改變電容值。  
*主要用途：*  
- 收音機和電視的調諧電路。  
- 壓控振盪器（VCO）。  
- 已大致取代機械式可變電容。  

 ### **6)- 光電二極體**  
   - 將**光轉換為電流**的半導體元件。  

 ### **7)- 穿隧二極體（江崎二極體）**  
   - 一種獨特的半導體元件，利用**量子穿隧效應**呈現**負電阻**。  
*主要特點：*

- **負電阻** → 適用於振盪器和放大器。  
- **切換速度極快** → 適合高頻應用。  
- **功耗低**。
  
### *其他元件：*
- [電阻](/component/resistance)
- [電容](/component/capacitor)
- [電晶體](/component/transistor)
- [閘流體](/component/thyristor)
- [電感](/component/inductor)
- [光耦合器](/component/optoCoupler)
- [穩壓器](/component/regulator)
- [霍爾效應感測器](/component/hallSensor)
- [DIAC／TRIAC](/component/diac)
- [變壓器](/component/transformer)
- [陶瓷諧振器](/component/ceramic-resonator)
- [繼電器](/component/relay)
- [保險絲](/component/fuse)
- [駐極體麥克風](/component/electret-micro)
- [石英晶體](/component/quartz)
- [NE555（計時器 IC）](/component/NE555)
- [TL494（PWM IC）](/component/tl494)
- [TDA2822（音訊 IC）](/component/tda2822)
- [LM386（音訊 IC）](/component/lm386)
- [TDA3886（音訊 IC）](/component/tda3886)
- [74HCxx（邏輯 IC）](/component/serie74hcxx)
