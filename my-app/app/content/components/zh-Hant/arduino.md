title: Arduino 是什麼？微控制器開發板新手入門指南
description: 從零開始認識 Arduino 開發板：了解用它寫程式控制電子電路有多簡單，學會撰寫程式碼，完成你的第一個微控制器專題。
image: /arduino/components/board.png

# Arduino 是什麼？該如何入門？

Arduino 是一種微控制器開發板，讓你能輕鬆地用程式控制電子電路。我非常推薦用它來入門微控制器，因為你可以直接開始寫程式，一開始就能做出東西。

它既能做簡單的作品，例如讓 LED 閃爍，也能做進階的作品，例如打造一台連上網路的機器人。有了 Arduino，不必先學一大堆理論，就能輕鬆做出很酷的電子專題。而且過程很好玩！

它有多個輸入和輸出，只要在電腦上的程式裡寫幾個簡單的指令就能控制。

![Arduino 開發板圖片](/arduino/components/board.png)

## Arduino 有什麼用途？

Arduino 是一塊搭載微控制器的電路板，可以用 Arduino IDE 輕鬆編寫程式。

微控制器是一顆小型晶片，有多支輸入和輸出接腳。舉例來說，你可以寫程式把某個輸出設為 HIGH 或 LOW。如果在這個輸出接上發光二極體（LED），LED 就會隨著輸出是 HIGH 或 LOW 而亮起或熄滅。

這非常酷，因為這代表你可以用程式碼控制真實世界中的東西！

而且不只是讓 LED 閃爍而已。你可以自製遙控器，或接上雷達來偵測你的呼吸，幾乎任何你想得到的東西都做得出來。

Arduino 和單獨一顆微控制器的差別在於，Arduino 開發板已加上必要的元件，可以直接插到電腦的 USB 埠，還附有軟體，讓撰寫和上傳程式碼變得非常簡單。

例如，只要 7 行程式碼就能做出一台示波器。

它的設計非常容易使用，即使沒有技術背景的人也能上手。而且用 Arduino 能快速又輕鬆地做出可運作的原型，因此對專業人士來說也是非常實用的工具。

## Arduino 的基本概念

要為 Arduino 編寫程式，你需要在 Arduino IDE 中撰寫 C++ 程式碼，然後編譯並上傳到 Arduino 開發板。

你撰寫並上傳到 Arduino 的程式碼，基本結構如下：

![Arduino 程式碼的基本結構](/arduino/components/codesimple.png)


setup() 函式只執行一次，也就是每次接通 Arduino 電源時。程式需要的所有設定都寫在這裡，例如哪些接腳是輸入、哪些是輸出。

loop() 函式在 setup() 函式結束後開始執行，並且一再重複，直到你關閉 Arduino 的電源為止。

![Arduino IDE 中的程式碼](/arduino/components/ide.png)

## *輸入與輸出*

輸入和輸出是 Arduino 上的接腳，可以用來把資訊送進 Arduino（輸入），或讓 Arduino 外部發生動作（輸出）。

例如，把 LED 接到某個輸出後，就能在程式碼中用 digitalWrite() 指令點亮或關閉它：

![在 Arduino IDE 中設定輸出的程式碼](/arduino/components/initializeide.png)

![接上 LED 的 Arduino 開發板](/arduino/components/board2.png)

你也可以接上其他東西，例如用蜂鳴器發出聲音，或用馬達讓東西動起來。也就是說，Arduino 可以在真實世界中「做事」。

輸入則用來取得真實世界中的資訊。例如，你可以用 digitalRead() 指令檢查按鈕是否被按下，也可以接上溫度感測器，用 analogRead() 指令讀取室內溫度。

把輸入、輸出和一些基本的邏輯指令結合起來，就能讓事情自動發生。例如用雷射光束偵測是否有人走進門，並發出叮咚聲，提醒店員有客人上門。

## Arduino 開發板總覽

![常見的 Arduino 開發板類型](/arduino/components/component_type_arduino.png)

Arduino 開發板的種類很多。撰寫本文時，Arduino 官方商店共有 52 種不同的開發板。我通常建議從 UNO 或 Leonardo 開始學習 Arduino。兩者大致相同，但 Leonardo 多了一些 USB 功能。

如果你有特殊需求，例如大量的輸入／輸出、WiFi、更強的處理能力或更小的尺寸，以下是主要 Arduino 開發板類型的總覽：

### **Arduino UNO**

這是「經典」的 Arduino 開發板，大多數人都從它開始。它的外形規格容易使用，可以輕鬆地用跳線接到麵包板來連接元件。

它有 14 支數位輸入／輸出接腳（其中 6 支可作為 PWM 輸出）、6 個類比輸入、一個 USB 接頭和一個電源插座。

它採用 ATmega328P 微控制器，本身沒有內建 USB 通訊功能，因此使用另一顆處理器負責 USB 轉序列通訊，把微控制器連接到電腦的 USB 埠。


![Arduino UNO 開發板](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo 的外觀和 UNO 相似，許多方面也很接近。但它採用 ATmega32u4，優點是內建 USB 通訊功能，因此能模擬滑鼠和鍵盤等電腦周邊裝置，特別適合需要直接與電腦互動的專題。

### **Arduino Micro**

Micro 基本上是縮小版的 Leonardo。如果你需要具備 USB 功能又不佔空間的開發板，選它就對了。小巧的尺寸讓它非常適合空間有限的專題。

### **Arduino Nano**

*Nano 基本上是縮小版的 UNO。*

它和 Micro 一樣，是為了插在麵包板上而設計的，兩排接腳的間距與標準麵包板一致，不必焊接就能輕鬆製作原型。

### **Arduino Mega**

如果你需要更多輸入和輸出接腳，就該選擇 Arduino Mega。它採用 ATmega2560 微控制器，專為需要更多 I/O、更大程式記憶體和更多 RAM 的專題而設計。

它有 54 支數位輸入／輸出接腳（其中 15 支可作為 PWM 輸出）、16 個類比輸入、4 個 UART（硬體序列埠）、一個 USB 接頭和一個電源插座。

Mega 非常適合需要多個感測器、大量資料，或兩者兼具的複雜專題，例如機器人、大型 LED 裝置或詳細的資料記錄。

### **Arduino Due**

Arduino Due 採用 32 位元 ARM 處理器。它的數位輸入／輸出接腳數量和 Arduino Mega 相同，但效能強大得多。

它有 54 支數位輸入／輸出接腳（其中 12 支可作為 PWM 輸出）、12 個類比輸入、4 個 UART（硬體序列埠）、84 MHz 時脈、支援 USB OTG 的接頭、2 個 DAC（數位類比轉換器）、2 個 TWI、一個電源插座、一組 SPI 排針和一組 JTAG 排針。

Due 非常適合要求較高的應用，例如高速處理、複雜運算或高精度的類比量測。

### **Arduino Giga**

Arduino GIGA R1 WiFi 是一款較新的開發板，尺寸與 Mega 和 Due 差不多，但多了一些特別的功能。

它同時具備 Wi-Fi 和藍牙，可以輕鬆連接其他裝置或網際網路。

它的微控制器有兩個核心，而不是一個：一個以 480 MHz 執行，另一個以 240 MHz 執行，而且兩者可以互相溝通。這代表你可以同時使用 Arduino 和 MicroPython 兩種程式語言。

它還多了幾種接頭，讓專題製作更方便，包括 USB-A 接頭、3.5 mm 插孔（和耳機插孔一樣）、USB-C 接頭、JTAG 接頭和相機接頭。


### **Arduino MKR**

MKR 系列是一組可以自由搭配的開發板和配件，不需要額外配線就能做出很酷的專題。每款開發板（MKR Zero 除外）都附有專用的無線電模組，可透過 Wi-Fi、藍牙、LoRa、Sigfox 或 NB-IoT 連線。

### **Arduino Portenta**

Arduino Portenta 是為高負荷工作而設計的開發板。

它非常適合工業應用、複雜運算和機器人控制。主要的開發板 Portenta H7 配備雙核心處理器，能輕鬆應付高要求的工作。

它具備 Wi-Fi 和藍牙，部分版本甚至可以連上行動網路。

### 更多 Arduino 教學

- [Arduino 程式設計基礎](/component/arduino)

### *其他元件：*
- [電阻](/component/resistance)
- [電容](/component/capacitor)
- [電晶體](/component/transistor)
- [閘流體](/component/thyristor)
- [電感](/component/inductor)
- [光耦合器](/component/optoCoupler)
- [穩壓器](/component/regulator)
- [二極體](/component/diode)
- [變壓器](/component/transformer)
- [陶瓷諧振器](/component/ceramic-resonator)
- [繼電器](/component/relay)
- [保險絲](/component/fuse)
- [駐極體麥克風](/component/electret-micro)
- [石英晶體](/component/quartz)
- [NE555（計時器 IC）](/component/NE555)
- [TL494（PWM IC）](/component/tl494)
- [TDA2822（音訊 IC）](/component/tda2822)
- [TDA3886（音訊 IC）](/component/tda3886)
- [LM386（音訊 IC）](/component/lm386)
