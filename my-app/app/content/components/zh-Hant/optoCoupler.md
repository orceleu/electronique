title: 光耦合器是什麼？光隔離原理與應用
description: 了解光耦合器如何利用光，在兩個互相隔離的電路之間安全地傳遞電訊號，避免微控制器受損，並認識它的優點與應用。
image: /component_all_optocoupler.png

# 光耦合器

光耦合器又稱光隔離器，是一種以光作為傳輸媒介，在兩個完全電氣隔離的電路之間傳遞電訊號的電子元件。  
![光耦合器的種類](/componentOpen/types_of_opto.png)
它把光源（通常是紅外線 LED）和光偵測器（例如光電晶體或光電二極體）結合在同一個封裝中。  

## **運作方式：**  

- **輸入側（控制電路）：** 電流流過 LED，使其發出紅外線。  
- **隔離：** LED 與偵測器之間沒有直接的電氣連接，由實體間隙（通常填有透明絕緣材料）確保隔離。  
- **輸出側（受控電路）：** LED 發出的光到達光偵測器並使其動作，進而改變輸出電路中的電流或電壓。  

### **光耦合器的主要優點：**  
光耦合器的主要優點是它提供的**電氣隔離**（galvanic isolation）。也就是說，兩個電路之間沒有直接的導電路徑，因此可以：  

- 保護敏感電路，免受另一個電路傳來的電壓突波或大電流影響。  
- 消除可能造成雜訊和干擾的接地迴路。  
- 在兩個電路之間轉換不同的電壓準位。  

### **總結：**  
光耦合器就像一座**光的橋樑**，利用光傳遞電訊號，確保輸入與輸出之間完全電氣隔離。  

## **應用：**  
**光耦合器廣泛用於各種應用，包括：**  
- 功率控制的隔離  
- 數位與類比系統之間的介面  
- 感測器隔離  
- 交換式電源供應器  
- 馬達控制

### *其他元件：*
- [電阻](/component/resistance)
- [電容](/component/capacitor)
- [電晶體](/component/transistor)
- [閘流體](/component/thyristor)
- [電感](/component/inductor)
- [二極體](/component/diode)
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
