title: Seria 74HCxx: cyfrowe bramki logiczne i ich funkcje
description: Przewodnik po rodzinie 74HCxx (High-speed CMOS). Poznaj funkcje logiczne, bramki NAND, inwertery i rejestry przesuwne do układów cyfrowych.
image: /74hcxx.png

# 74HCXX

„Seria 74HCxx” to popularna rodzina cyfrowych układów logicznych wykonanych w technologii High-speed CMOS (Complementary Metal-Oxide-Semiconductor). Należy do większej serii układów logicznych 7400, która obejmuje różne technologie (TTL, LS, HCT itd.). Oznaczenie „xx” zastępuje numer, który określa funkcję logiczną układu (np. 74HC00 to cztery 2-wejściowe bramki NAND, 74HC04 to sześć inwerterów, 74HC32 to cztery 2-wejściowe bramki OR itd.).

### Popularne układy 74HCxx

| Układ | Funkcja |
|-----------|----------|
| 74HC00 | Cztery 2-wejściowe bramki NAND |
| 74HC02 | Cztery 2-wejściowe bramki NOR |
| 74HC04 | Sześć inwerterów (bramek NOT) |
| 74HC08 | Cztery 2-wejściowe bramki AND |
| 74HC32 | Cztery 2-wejściowe bramki OR |
| 74HC74 | Dwa przerzutniki typu D z wejściami ustawiania i zerowania |
| 74HC138 | Dekoder/demultiplekser 3 na 8 |
| 74HC139 | Dwa dekodery/demultipleksery 2 na 4 |
| 74HC151 | Multiplekser 8 na 1 |
| 74HC153 | Dwa multipleksery 4 na 1 |
| 74HC164 | 8-bitowy rejestr przesuwny z wejściem szeregowym i wyjściami równoległymi |
| 74HC165 | 8-bitowy rejestr przesuwny z wejściami równoległymi i wyjściem szeregowym |
| 74HC573 | Osiem przezroczystych zatrzasków typu D (trójstanowe) |
| 74HC574 | Osiem przerzutników typu D (trójstanowe) |
| 74HC595 | 8-bitowy rejestr przesuwny z wyjściowym rejestrem zatrzaskowym (trójstanowy) |

Tabela przedstawia najczęściej spotykane układy serii 74HCxx. W tej rodzinie istnieje wiele innych układów, które oferują szeroki wybór funkcji logicznych do różnych potrzeb elektroniki cyfrowej.

### Szczegółowa charakterystyka serii 74HCxx

## 1. Technologia High-Speed CMOS (HCMOS)

| Cecha | Opis |
|---------------|-------------|
| Mały pobór mocy | Bardzo mały statyczny pobór prądu (gdy wejścia nie zmieniają stanu) sprawia, że idealnie nadają się do zasilania z baterii |
| Duża szybkość przełączania | „HC” oznacza High-speed CMOS: szybkość porównywalna z 74LS TTL przy zachowaniu energooszczędności CMOS |
| Szeroki zakres napięcia zasilania | Zwykle od 2 V do 6 V, co daje większą swobodę projektowania niż TTL |
| Duża odporność na zakłócenia | Lepsza niż w TTL, ponieważ progi wejściowe są proporcjonalne do napięcia zasilania |
| Duża impedancja wejściowa | Bardzo duża impedancja wejściowa pozwala jednemu wyjściu sterować wieloma wejściami (duża obciążalność, fan-out) |
| Wrażliwość na ESD | Bardziej wrażliwe na wyładowania elektrostatyczne niż TTL, wymagają odpowiednich środków ostrożności |

## 2. Zgodność i funkcje logiczne

| Cecha | Opis |
|---------|-------------|
| Standardowe funkcje logiczne | Obejmują podstawowe bramki (AND, NAND, OR, NOR, XOR, NOT), przerzutniki, liczniki, rejestry przesuwne, multipleksery, dekodery, bufory i transceivery magistrali |
| Zgodność wyprowadzeń | Rozkład pinów zgodny z wieloma układami TTL serii 74LS (trzeba jednak uwzględnić różnice poziomów napięć) |
| Wersje HCT | Seria 74HCTxx ma progi wejściowe zgodne z TTL i zachowuje poziomy wyjściowe CMOS |

## 3. Typowe parametry elektryczne

| Parametr | Wartość |
|-----------|-------|
| Napięcie zasilania (VCC) | Od 2 V do 6 V (parametry podawane przy 2 V, 4,5 V i 6 V) |
| Statyczny prąd zasilania (ICC) | Bardzo mały, zwykle kilka mikroamperów (µA) |
| Napięcie wejściowe stanu niskiego (VIL max) | Od około 0,5 V do 1,8 V (dla VCC od 2 V do 6 V) |
| Napięcie wejściowe stanu wysokiego (VIH min) | Od około 1,5 V do 4,2 V (dla VCC od 2 V do 6 V) |
| Napięcie wyjściowe stanu niskiego (VOL max) | Bardzo bliskie 0 V przy małym prądzie wyjściowym |
| Napięcie wyjściowe stanu wysokiego (VOH min) | Bardzo bliskie VCC przy małym prądzie wyjściowym |
| Prąd wyjściowy (IOH/IOL) | Umiarkowana wydajność prądowa w obu kierunkach (kilka mA) |
| Czas propagacji (tpd) | Zwykle kilka nanosekund (ns) |

### 4. Typowe zastosowania
Układy 74HCxx mają bardzo wiele zastosowań w elektronice cyfrowej, między innymi:
- Logika sterująca i interfejsy
- Systemy cyfrowe z mikrokontrolerami
- Automatyka i robotyka
- Elektroniczna aparatura pomiarowa
- Systemy wbudowane
- Projekty elektroniczne hobbystyczne i edukacyjne
- „Glue logic”, czyli logika łącząca części systemu cyfrowego

### Podsumowanie
Seria 74HCxx to rodzina szybkich układów logicznych CMOS o małym poborze mocy, dobrej szybkości przełączania, szerokim zakresie napięcia zasilania i zgodności z wieloma funkcjami logicznymi TTL.
 Jest wszechstronnym rozwiązaniem do różnych zastosowań cyfrowych.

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
