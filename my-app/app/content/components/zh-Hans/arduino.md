title: Arduino 是什么？单片机开发板新手入门指南
description: Arduino 开发板入门：了解如何轻松地为电子电路编程、编写代码，并完成您的第一个单片机项目。
image: /arduino/components/board.png

# Arduino 是什么？如何入门？

Arduino 是一种单片机（微控制器）开发板，让电子编程变得非常简单。它是入门单片机的捷径，我强烈推荐，因为您可以直接上手写代码，一开始就能做出东西来。

它既能做 LED 闪烁这样的简单项目，也能做联网机器人这样的高级项目。有了 Arduino，不用先学一大堆理论，就能轻松做出很酷的电子作品。而且，过程非常有趣！

它有多个输入和输出，您只需在电脑上编写程序，用简单的指令就能控制它们。

![Arduino 开发板图片](/arduino/components/board.png)

## Arduino 有什么用？

Arduino 是一块带有单片机的电路板，可以用 Arduino IDE 轻松编程。

单片机是一块带有多个输入和输出引脚的小芯片。例如，您可以编写代码，把某个输出设为 HIGH（高电平）或 LOW（低电平）。如果在这个输出上接一个发光二极管（LED），LED 就会随着输出的高低电平点亮或熄灭。

这真的很酷，因为这意味着您可以用代码控制现实世界中的东西！

而且远不止让 LED 闪烁。您可以自己做一个遥控器，或者接上雷达来检测您的呼吸，几乎任何您能想到的东西都可以。

Arduino 与单独一颗单片机的区别在于：Arduino 板上已经加好了所需的元器件，可以直接插到电脑的 USB 接口上。它还配有软件，让编写和上传代码变得极其简单。

例如，只用 7 行代码就能做出一台示波器。

它的设计初衷就是简单易用，即使没有技术背景的人也能上手。而且用 Arduino 可以又快又轻松地做出能工作的原型，因此对专业人士来说也是非常得力的工具。

## Arduino 基础知识

要给 Arduino 编程，您需要在 Arduino IDE 中编写 C++ 代码，然后编译并上传到 Arduino 开发板。

编写并上传到 Arduino 的代码，基本结构如下：

![Arduino 代码的基本结构](/arduino/components/codesimple.png)


setup() 函数在每次给 Arduino 上电时运行一次。程序所需的一切都在这里设置，例如哪些引脚作为输入、哪些作为输出。

setup() 函数执行完后，loop() 函数开始运行，并不断循环，直到您切断 Arduino 的电源。

![Arduino IDE 中的代码](/arduino/components/ide.png)

## *输入和输出*

输入和输出都是 Arduino 上的引脚：输入用来让 Arduino 获取信息，输出用来控制 Arduino 外部的东西。

例如，把 LED 接到一个输出引脚上，就可以在程序中用 digitalWrite() 指令点亮或熄灭它：

![在 Arduino 代码中初始化引脚](/arduino/components/initializeide.png)

![连接 LED 的 Arduino 开发板](/arduino/components/board2.png)

您也可以连接其他东西，比如用蜂鸣器发出声音，或用电机让物体动起来。也就是说，Arduino 能在现实世界中“做事”。

输入用来获取现实世界中正在发生的情况。例如，用 digitalRead() 指令可以检查按键是否被按下；接上温度传感器后，用 analogRead() 指令可以读取室内温度。

把输入、输出和一些基本的逻辑指令结合起来，就能让事情自动发生。例如，用激光束检测是否有人走进门，然后发出“叮咚”声，提醒店员有顾客光临。

## Arduino 开发板一览

![常见的 Arduino 开发板类型](/arduino/components/component_type_arduino.png)

Arduino 开发板种类繁多。撰写本文时，Arduino 官方商店有 52 种不同的开发板。我通常建议从 UNO 或 Leonardo 开始学习 Arduino。两者大致相当，不过 Leonardo 多了一些 USB 功能。

如果您有特殊需求，例如大量的输入/输出、WiFi、更强的处理能力或更小的尺寸，可以参考下面的 Arduino 主要型号介绍：

### **Arduino UNO**

这是大多数人入门时使用的“经典”Arduino 开发板。它的外形便于操作，用杜邦线就能轻松连接到面包板上的元器件。

它有 14 个数字输入/输出引脚（其中 6 个可用作 PWM 输出）、6 个模拟输入、一个 USB 接口和一个电源插座。

它基于 ATmega328P 单片机，这款芯片没有内置 USB 通信功能，因此板上用了另一个处理器来实现 USB 转串口通信，将单片机连接到电脑的 USB 接口。


![Arduino UNO 开发板](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo 外观与 UNO 相似，很多方面也类似。但它基于 ATmega32u4，优势在于内置 USB 通信功能。因此它可以模拟鼠标、键盘等电脑外设，特别适合需要与电脑直接交互的项目。

### **Arduino Micro**

Micro 基本上就是缩小版的 Leonardo。如果您需要一块带 USB 功能又不占地方的开发板，它就是合适的选择。小巧的尺寸使它非常适合空间有限的项目。

### **Arduino Nano**

*Nano 基本上就是缩小版的 UNO。*

与 Micro 一样，它可以直接插在面包板上，两排引脚的间距与标准面包板一致，无需焊接就能轻松搭建原型。

### **Arduino Mega**

如果您需要更多的输入和输出引脚，可以选择 Arduino Mega。它基于 ATmega2560 单片机，专为需要更多 I/O、更大程序存储空间和更多 RAM 的项目而设计。

它有 54 个数字输入/输出引脚（其中 15 个可用作 PWM 输出）、16 个模拟输入、4 个 UART（硬件串口）、一个 USB 接口和一个电源插座。

Mega 非常适合需要多个传感器、大量数据或两者兼有的复杂项目，例如机器人、大型 LED 装置或详细的数据记录。

### **Arduino Due**

Arduino Due 基于 32 位 ARM 处理器。它的数字输入/输出引脚数量与 Arduino Mega 相同，但性能强大得多。

它有 54 个数字输入/输出引脚（其中 12 个可用作 PWM 输出）、12 个模拟输入、4 个 UART（硬件串口）、84 MHz 时钟、一个支持 USB OTG 的接口、2 个 DAC（数模转换器）、2 个 TWI、一个电源插座、一个 SPI 接口和一个 JTAG 接口。

Due 非常适合要求更高的应用，例如高速处理、复杂运算或高精度模拟测量。

### **Arduino Giga**

Arduino GIGA R1 WiFi 是一款较新的开发板，尺寸与 Mega 和 Due 差不多，但多了一些特殊功能。

它同时具备 Wi-Fi 和蓝牙，可以轻松连接其他设备或互联网。

它的单片机有两个内核，而不是一个：一个运行在 480 MHz，另一个运行在 240 MHz，两者可以相互通信。这意味着您可以同时使用两种编程语言：Arduino 和 MicroPython。

它还多了几种接口，让项目搭建更方便，包括 USB-A 接口、3.5mm 音频插孔（与耳机插头相同）、USB-C 接口、JTAG 接口和摄像头接口。


### **Arduino Mkr**

MKR 系列由一组开发板和配件组成，可以自由搭配，无需额外接线就能做出很酷的项目。每块开发板都带有专用的无线模块（MKR Zero 除外），可通过 Wi-Fi、蓝牙、LoRa、Sigfox 或 NB-IoT 联网。

### **Arduino Portenta**

Arduino Portenta 是为高强度任务设计的开发板。

它非常适合工业应用、复杂运算和机器人控制。主板 Portenta H7 采用双核处理器，能够出色地完成高要求的任务。

它具备 Wi-Fi 和蓝牙，有些版本甚至可以连接移动网络。

### 更多 Arduino 教程

- [Arduino 编程基础](/component/arduino)

### *查看其他元器件：*
- [电阻](/component/resistance)
- [电容](/component/capacitor)
- [晶体管](/component/transistor)
- [晶闸管](/component/thyristor)
- [电感](/component/inductor)
- [光耦](/component/optoCoupler)
- [稳压器](/component/regulator)
- [二极管](/component/diode)
- [变压器](/component/transformer)
- [陶瓷谐振器](/component/ceramic-resonator)
- [继电器](/component/relay)
- [保险丝](/component/fuse)
- [驻极体麦克风](/component/electret-micro)
- [石英晶振](/component/quartz)
- [NE555（定时器芯片）](/component/NE555)
- [TL494（PWM 芯片）](/component/tl494)
- [TDA2822（音频芯片）](/component/tda2822)
- [TDA3886（音频芯片）](/component/tda3886)
- [LM386（音频芯片）](/component/lm386)
