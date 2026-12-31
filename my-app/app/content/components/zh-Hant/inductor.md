title: 電感是什麼？線圈、鐵芯與電感值介紹
description: 了解電感如何抵抗電流的變化，並以磁場形式儲存能量。認識各種鐵芯材料、繞線方式、線圈種類與常見應用。
image: /component_all_inductor.png

# 電感（線圈）  

電感又稱線圈（電感值以亨利為單位），是一種被動電子元件，由導線以螺旋狀繞在鐵芯上製成（芯材可以是空氣、鐵、鐵氧體等）。簡單來說，它以磁場形式儲存能量，藉此抵抗流過它的電流變化。  

## 不同的種類：
![電感的種類](/componentOpen/inductor_types.png)

*線圈的種類非常多，可依以下方式分類：*  

### **芯材：**  
  - **空氣芯：** 用於高頻和低電感值。  
  - **鐵磁性鐵芯（鐵、鐵氧體）：** 用較少的匝數就能得到較高的電感值，用於電源供應器和低頻濾波器。  
  - **環形鐵芯：** 能更有效地限制磁場，減少干擾。  

### **繞組形狀：**  
  - **螺線管：** 典型的圓柱形。  
  - **環形：** 繞在圓環上。  
  - **SMD（表面黏著元件）線圈：** 用於小型印刷電路板的小線圈。  

 **繞線方式：**  
  - 單層。  
  - 多層。  
  - 蜂巢式。  

 **特定功能：**  
  - 功率電感。  
  - 訊號電感。  
  - 扼流圈（阻流線圈）。  

線圈是許多電子電路中不可或缺的元件：  

## **應用：**  

- **濾波：** 線圈用於濾波電路（低通、高通、帶通、帶拒），以選取或阻擋特定的訊號頻率。由於阻抗隨頻率變化，它有助於衰減特定的頻譜成分。  
- **RF（射頻）電路：** 在 RF 電路中，線圈（搭配電容）對發射機、接收機、振盪器和 RF 濾波器中諧振電路的調諧非常重要，有助於頻率選擇和阻抗匹配。  
- **轉換器（電源）：** 在交換式電源供應器（DC-DC、AC-DC）中，線圈（常稱為儲能電感或平滑扼流圈）在能量的儲存與傳遞上扮演關鍵角色。即使電晶體快速切換，它仍有助於使電流平滑，並維持穩定的輸出電壓。  

---  

### *其他元件：*
- [電阻](/component/resistance)
- [電容](/component/capacitor)
- [電晶體](/component/transistor)
- [二極體](/component/diode)
- [閘流體](/component/thyristor)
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
