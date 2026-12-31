title: 線性穩壓器：78XX、LM317 與 LDO 穩壓 IC
description: 線性穩壓器完整介紹：了解它如何在輸入電壓或負載電流變化時維持穩定的輸出電壓，並認識 LDO、LM317 和 78xx 系列。
image: /component_all_regulator.png

# 線性穩壓器  

線性穩壓器是一種電子電路，即使輸入電壓、負載電流或溫度變化，仍能維持固定的輸出電壓。它的調整電晶體工作在線性區，因此稱為「線性」，多餘的電壓則以熱的形式消耗掉。  

簡單來說，它接受變動的輸入電壓，並產生穩定且預先設定的輸出電壓。  
![線性穩壓器的種類](/componentOpen/types_of_regulators.png)

## **使用 LM317 的可調穩壓器電路圖：**  

![線性穩壓器電路圖](/componentOpen/schematics_regulator.png)
![7805 穩壓器電路圖](/componentOpen/7805_schematic.png)

### **重點：**  

- **輸出電壓固定：** 這是它的主要功能，確保受電裝置獲得正常運作所需的穩定電壓。  
- **散熱：** 多餘的電壓（輸入與輸出電壓的差）乘以負載電流，就是以熱的形式消耗的功率。這是線性穩壓器的主要限制，因為它會降低效率，而且常需要加裝散熱片。  
- **簡單且雜訊低：** 線性穩壓器通常容易使用，輸出電壓的電子雜訊非常低。  

### **常見的線性穩壓器：**  

1. **LDO（低壓差穩壓器）：**  
   - 一種線性穩壓器，針對輸入與輸出之間的小電壓差（即「壓差」，dropout voltage）最佳化。  
   - 當輸入電壓只比所需的輸出電壓略高時，效率優於標準線性穩壓器。  
   - 廣泛用於以電池供電的應用。  

2. **LM317：**  
   - 一種可調式線性穩壓器。  
   - 輸出電壓可用兩個外部電阻設定。  
   - 能提供寬廣的輸出電壓範圍和適中的輸出電流。  

3. **78xx 系列：**  
   - 固定輸出的正電壓線性穩壓器。  
   - 「xx」表示固定的輸出電壓（例如 7805 提供 +5V，7812 提供 +12V）。  
   - 使用簡單且容易取得，適合用來獲得穩定的正電壓。  
   - 與其互補的 **79xx 系列**提供穩定的負電壓（例如 7905 提供 -5V）。  

---

### *其他元件：*
- [電阻](/component/resistance)
- [電容](/component/capacitor)
- [電晶體](/component/transistor)
- [閘流體](/component/thyristor)
- [電感](/component/inductor)
- [光耦合器](/component/optoCoupler)
- [二極體](/component/diode)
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
