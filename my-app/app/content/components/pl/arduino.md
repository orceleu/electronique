title: Co to jest Arduino? Mikrokontrolery dla początkujących
description: Zacznij pracę z płytkami Arduino. Zobacz, jak łatwo programuje się elektronikę, napisz kod i zbuduj swoje pierwsze projekty z mikrokontrolerem.
image: /arduino/components/board.png

# Co to jest Arduino i jak zacząć?

Arduino to płytka z mikrokontrolerem, dzięki której programowanie elektroniki staje się naprawdę proste. To łatwy sposób na rozpoczęcie przygody z mikrokontrolerami i gorąco go polecam, bo od razu możesz przejść do kodu i coś zrobić.

Nadaje się zarówno do prostych rzeczy, takich jak migająca dioda LED, jak i do zaawansowanych, na przykład robota połączonego z internetem. Z Arduino łatwo zbudujesz naprawdę fajne projekty elektroniczne bez wkuwania teorii. I jest to świetna zabawa!

Płytka ma wiele wejść i wyjść, którymi sterujesz za pomocą prostych poleceń zapisanych w programie na komputerze.

![Zdjęcie płytki Arduino](/arduino/components/board.png)

## Do czego służy Arduino?

Arduino to płytka z mikrokontrolerem, który można łatwo zaprogramować w środowisku Arduino IDE.

Mikrokontroler to mały układ scalony z wieloma pinami wejściowymi i wyjściowymi. W kodzie możesz na przykład ustawić wyjście w stan HIGH lub LOW. Jeśli podłączysz do tego wyjścia diodę świecącą (LED), będzie się ona zapalać i gasnąć zależnie od tego, czy wyjście jest w stanie HIGH, czy LOW.

To naprawdę świetne, bo oznacza, że za pomocą kodu możesz sterować rzeczami w prawdziwym świecie!

I nie musisz ograniczać się do migania diodami LED. Możesz zbudować własnego pilota. Albo podłączyć radar, który wykryje Twój oddech. Albo zrobić prawie wszystko, co przyjdzie Ci do głowy.

Arduino różni się od samego mikrokontrolera tym, że na płytce są dodatkowe elementy, dzięki którym podłączysz ją bezpośrednio do portu USB w komputerze. Dostajesz też oprogramowanie, w którym bardzo łatwo napisać kod i wgrać go na płytkę.

Możesz na przykład zbudować oscyloskop, pisząc zaledwie 7 linii kodu.

Arduino zaprojektowano tak, aby było bardzo łatwe w użyciu, także dla osób bez technicznego przygotowania. A ponieważ działający prototyp powstaje na nim szybko i bez trudu, jest niezwykle pomocnym narzędziem również dla profesjonalistów.

## Podstawy Arduino

Aby zaprogramować Arduino, piszesz kod w C++ w Arduino IDE, a następnie kompilujesz go i wgrywasz na płytkę.

Podstawowa struktura kodu, który piszesz i wgrywasz na Arduino, wygląda tak:

![Podstawowa struktura kodu Arduino](/arduino/components/codesimple.png)


Funkcja setup() wykonuje się jeden raz po każdym włączeniu zasilania Arduino. To w niej przygotowujesz wszystko, czego potrzebuje program, na przykład określasz, które piny mają być wejściami, a które wyjściami.

Funkcja loop() rusza po zakończeniu funkcji setup() i powtarza się w kółko, dopóki nie wyłączysz zasilania Arduino.

![Kod w Arduino IDE](/arduino/components/ide.png)

## *Wejścia i wyjścia*

Wejścia i wyjścia to piny Arduino, które służą do wprowadzania informacji do Arduino (wejście) albo do wywoływania działań poza nim (wyjście).

Jeśli na przykład podłączysz diodę LED do wyjścia, możesz ją zapalać i gasić poleceniem digitalWrite() w kodzie programu:

![Kod inicjalizacji wyjścia w Arduino IDE](/arduino/components/initializeide.png)

![Płytka Arduino z podłączoną diodą LED](/arduino/components/board2.png)

Możesz też podłączyć inne rzeczy: brzęczyk, aby wydać dźwięk, albo silnik, aby coś poruszyć. Dzięki temu Arduino może „działać” w prawdziwym świecie.

Wejścia służą do zbierania informacji o tym, co dzieje się w otoczeniu. Możesz na przykład sprawdzić poleceniem digitalRead(), czy przycisk jest wciśnięty. Możesz też zmierzyć temperaturę w pokoju, podłączając czujnik temperatury i używając polecenia analogRead().

Łącząc wejścia i wyjścia z kilkoma prostymi poleceniami logicznymi, sprawisz, że pewne rzeczy będą działy się automatycznie. Na przykład bariera laserowa wykryje, że ktoś przechodzi przez drzwi, a dźwięk „ding-dong” powiadomi sprzedawcę, że właśnie wszedł klient.

## Przegląd płytek Arduino

![Popularne typy płytek Arduino](/arduino/components/component_type_arduino.png)

Dostępnych jest wiele różnych płytek Arduino. W chwili pisania tego tekstu oficjalny sklep Arduino oferuje 52 różne płytki. Zwykle polecam zacząć naukę od płytki UNO albo Leonardo. Są one mniej więcej równorzędne, ale Leonardo ma kilka dodatkowych funkcji USB.

Jeśli masz szczególne potrzeby, na przykład dużo wejść i wyjść, WiFi, większą moc obliczeniową lub małe wymiary, oto przegląd głównych typów płytek Arduino:

### **Arduino UNO**

To „klasyczna” płytka Arduino, od której zaczyna większość osób. Jej format jest wygodny w pracy, a przewody połączeniowe łatwo poprowadzić do płytki stykowej, aby podłączyć elementy.

Ma 14 cyfrowych pinów wejścia/wyjścia (z których 6 może pracować jako wyjścia PWM), 6 wejść analogowych, złącze USB i gniazdo zasilania.

Jest oparta na mikrokontrolerze ATmega328P, który nie ma wbudowanej komunikacji USB. Zamiast tego używa drugiego procesora jako konwertera USB na port szeregowy, który łączy mikrokontroler z portem USB komputera.


![Płytka Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo wygląda jak UNO i pod wieloma względami jest do niego podobne. Ponieważ jednak opiera się na układzie ATmega32u4, ma tę zaletę, że komunikacja USB jest wbudowana. Dzięki temu może emulować urządzenia peryferyjne komputera, takie jak mysz i klawiatura, co przydaje się szczególnie w projektach bezpośrednio współpracujących z komputerem.

### **Arduino Micro**

Płytka Micro to w zasadzie mniejsza wersja Leonardo. Jeśli potrzebujesz płytki z funkcjami USB, która nie zajmuje dużo miejsca, to jest właśnie ta. Niewielkie wymiary sprawiają, że idealnie pasuje do małych projektów.

### **Arduino Nano**

*Płytka Nano to w zasadzie mniejsza wersja płytki UNO.*

Podobnie jak Micro, zaprojektowano ją tak, aby pasowała do płytki stykowej: ma dwa rzędy pinów o rozstawie zgodnym ze standardową płytką stykową. Dzięki temu łatwo budować prototypy bez lutowania.

### **Arduino Mega**

Jeśli potrzebujesz więcej pinów wejściowych i wyjściowych, wybierz płytkę Arduino Mega. Jest oparta na mikrokontrolerze ATmega2560 i przeznaczona do projektów, które wymagają większej liczby linii I/O, więcej pamięci na program i więcej RAM-u.

Ma 54 cyfrowe piny wejścia/wyjścia (z których 15 może pracować jako wyjścia PWM), 16 wejść analogowych, 4 porty UART (sprzętowe porty szeregowe), złącze USB i gniazdo zasilania.

Mega świetnie sprawdza się w złożonych projektach z wieloma czujnikami, dużą ilością danych lub jednym i drugim naraz, na przykład w robotyce, dużych instalacjach LED albo szczegółowej rejestracji danych.

### **Arduino Due**

Arduino Due jest oparte na 32-bitowym procesorze ARM. Ma tyle samo cyfrowych pinów wejścia/wyjścia co Arduino Mega, ale jest znacznie wydajniejsze.

Ma 54 cyfrowe piny wejścia/wyjścia (z których 12 może pracować jako wyjścia PWM), 12 wejść analogowych, 4 porty UART (sprzętowe porty szeregowe), zegar 84 MHz, złącze USB z obsługą OTG, 2 przetworniki DAC (cyfrowo-analogowe), 2 interfejsy TWI, gniazdo zasilania, złącze SPI i złącze JTAG.

Due doskonale nadaje się do bardziej wymagających zastosowań, w których potrzebne są szybkie przetwarzanie, złożone obliczenia lub precyzyjne pomiary analogowe.

### **Arduino Giga**

Arduino GIGA R1 WiFi to nowa płytka o wymiarach zbliżonych do Mega i Due, ale z kilkoma dodatkowymi, wyjątkowymi funkcjami.

Ma zarówno Wi-Fi, jak i Bluetooth, więc łatwo połączysz ją z innymi urządzeniami lub z internetem.

Jej mikrokontroler ma dwa rdzenie zamiast jednego. Jeden pracuje z częstotliwością 480 MHz, drugi 240 MHz, i mogą się ze sobą komunikować. Oznacza to, że możesz używać jednocześnie dwóch języków programowania: Arduino i MicroPythona.

Ma też kilka dodatkowych złączy, które ułatwiają budowę projektu: złącze USB-A, gniazdo jack 3,5 mm (jak do słuchawek), złącze USB-C, złącze JTAG i złącze kamery.


### **Arduino Mkr**

Rodzina MKR to zestaw płytek i innych modułów, które można dowolnie łączyć, aby tworzyć ciekawe projekty bez dodatkowego okablowania. Każda płytka (oprócz MKR Zero) ma specjalny moduł radiowy, który pozwala łączyć się przez Wi-Fi, Bluetooth, LoRa, Sigfox lub NB-IoT.

### **Arduino Portenta**

Arduino Portenta to płytka zaprojektowana do ciężkich zadań.

Doskonale nadaje się do zastosowań przemysłowych, złożonych obliczeń i sterowania robotami. Główna płytka, Portenta H7, ma dwurdzeniowy procesor, który bardzo dobrze radzi sobie z wymagającymi zadaniami.

Ma Wi-Fi i Bluetooth, a niektóre wersje mogą łączyć się nawet z sieciami komórkowymi.

### Więcej poradników o Arduino

- [Podstawy programowania Arduino](/component/arduino)

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Kondensator.](/component/capacitor)
- [Tranzystor.](/component/transistor)
- [Tyrystor.](/component/thyristor)
- [Cewka.](/component/inductor)
- [Transoptor.](/component/optoCoupler)
- [Stabilizator.](/component/regulator)
- [Dioda.](/component/diode)
- [Transformator.](/component/transformer)
- [Rezonator ceramiczny.](/component/ceramic-resonator)
- [Przekaźnik.](/component/relay)
- [Bezpiecznik.](/component/fuse)
- [Mikrofon elektretowy.](/component/electret-micro)
- [Kwarc.](/component/quartz)
- [NE555 (układ czasowy).](/component/NE555)
- [TL494 (sterownik PWM).](/component/tl494)
- [TDA2822 (wzmacniacz audio).](/component/tda2822)
- [TDA3886 (wzmacniacz audio).](/component/tda3886)
- [LM386 (wzmacniacz audio).](/component/lm386)
