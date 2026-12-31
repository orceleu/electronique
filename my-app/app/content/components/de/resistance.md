title: Elektrischer Widerstand: Farbcode, E-Reihen und Arten
description: Was ist elektrischer Widerstand? So begrenzt er den Strom, und so wenden Sie das ohmsche Gesetz in elektronischen Schaltungen an.
image: /component_all_resistance.png

# Was ist Widerstand?
Der Widerstand ist das Maß dafür, wie stark ein Stromkreis den elektrischen Strom hemmt. Er begrenzt den Stromfluss: Je höher der Widerstand, desto schwerer kann der Strom (gemessen in Ampere, A) fließen. Das ohmsche Gesetz (V = R × I) beschreibt diesen Zusammenhang perfekt. Man kann es so verstehen: Je größer der Widerstand (R), desto höher ist die Spannung (V), die für einen bestimmten Strom (I) nötig ist.
  ![Anschauliche Zeichnung zu Volt, Ampere und Ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Einfach gesagt ist ein Widerstand ein elektronisches Bauteil, das den elektrischen Strom begrenzt.
In der folgenden Schaltung sieht man: Je höher der Widerstand, desto schwerer kommt der Strom hindurch und desto schwächer leuchtet die LED. Ohne Widerstand würde die LED einfach durchbrennen.

 ![Gelbe LEDs mit verschiedenen Vorwiderständen: Je höher der Widerstand, desto schwächer das Licht.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Hinweis: Widerstände haben keine Polarität.**
Es gibt verschiedene Arten von Widerständen, die sich in Form und Funktion unterscheiden. Sehen Sie sich die Bauarten mit ihren Schaltzeichen an:
 ![Verschiedene Arten von Widerständen](/componentOpen/resistance_type_img.png)
## Festwiderstand
Ein Festwiderstand ist ein passives elektronisches Bauteil, dessen Widerstandswert konstant ist und nicht verändert werden kann. Er setzt dem Strom in einer Schaltung einen genau festgelegten Widerstand entgegen und begrenzt so nach dem ohmschen Gesetz (V = R × I) den Fluss der Elektronen. Festwiderstände werden häufig verwendet, um Ströme einzustellen, Spannungen zu teilen oder andere Bauteile zu schützen.
Wichtigste Eigenschaften:
- *1. Fester Wert:* Der Widerstandswert wird bei der Herstellung festgelegt und ändert sich nicht.
- *2. Genauigkeit:* Der Wert in Ohm (Ω) und die Toleranz sind meist durch einen Farbcode oder einen Zahlenaufdruck angegeben.

- *3. Anwendungen:* In fast allen elektronischen Schaltungen, vom Haushaltsgerät bis zur Industrieanlage.
Festwiderstände gibt es in mehreren Arten, deren Eigenschaften jeweils zu bestimmten Anwendungen passen.
**Die wichtigsten Arten:**
- *3, 4, 5, 6 Farbringe*
- *Keramik*
- *SMD (Surface Mount Device) usw.*

Die Widerstandsreihen E6, E12, E24, E48, E96 und E192 gehören zu den Normreihen der Norm IEC 60063. Sie enthalten genormte Widerstandswerte, die logarithmisch verteilt sind und so einen Wertebereich mit einer bestimmten Genauigkeit abdecken. Hier die einzelnen Reihen im Detail:
### E6-Reihe
- *Toleranz:* ±20%
- *Werte pro Dekade:* 6
- *Werte:* 1,0; 1,5; 2,2; 3,3; 4,7; 6,8
- *Verwendung:* Allgemeine Anwendungen ohne hohe Genauigkeitsanforderungen.

### E12-Reihe
- *Toleranz:* ±10%
- *Werte pro Dekade:* 12
- *Werte:* 1,0; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2
- *Verwendung:* Übliche Schaltungen, für die eine mittlere Genauigkeit ausreicht.

### E24-Reihe
- *Toleranz:* ±5%
- *Werte pro Dekade:* 24
### E48-Reihe
- *Toleranz:* ±2%
### E96-Reihe
- *Toleranz:* ±1%
### E192-Reihe
- *Toleranz:* ±0,5%, ±0,25% oder besser

 **4. Farbcode-Tabelle für Widerstände:**
*Mit unserem Rechner bestimmen Sie die Werte ganz einfach.*

 [Zum Farbcode-Rechner (Farbcode finden)](/calc/resistance-to-color)

 oder

 [Zum Farbcode-Rechner (Wert finden)](/calc/resistor-code)
  ![Farbcode-Tabelle für Widerstände mit 4 Ringen](/Resistor_4_band_Table.png)

 ![Farbcode-Tabelle für Widerstände mit 4, 5 und 6 Ringen](/resistor_4_5_6_bands.png)

### Keramik- und Drahtwiderstände:
Keramik- und Drahtwiderstände können mehr Wärme abgeben. Ihr Widerstandswert ist meist direkt aufgedruckt.



### SMD-Widerstände:
Ein SMD-Widerstand (Surface Mount Device) ist ein elektronisches Bauteil, das direkt auf die Oberfläche einer Leiterplatte (PCB) montiert wird und keine Bohrungen benötigt. SMD-Widerstände sind in der modernen Elektronik wegen ihrer geringen Größe, der einfachen automatischen Bestückung und ihrer guten Eigenschaften weit verbreitet.



### *Formeln für Reihen- und Parallelschaltung:*
- **Reihenschaltung:**

  R_total = R_1 + R_2 + R_3 +...

- **Parallelschaltung:**

 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Veränderliche Widerstände:

Dazu gehören:

**Potentiometer:**
Ein Potentiometer ist ein elektronisches Bauteil, mit dem sich ein elektrischer Widerstand stufenlos einstellen lässt. Man regelt damit oft Größen wie Lautstärke, Bildschirmhelligkeit oder Motordrehzahl.

**Thermistoren:**
Thermistoren sind elektronische Bauteile, deren Widerstand sich mit der Temperatur ändert. Sie dienen in verschiedenen Systemen dazu, Temperaturen zu messen, zu regeln oder Temperaturschwankungen auszugleichen.

**Fotowiderstände (LDRs):**
Fotowiderstände, auch LDRs (Light Dependent Resistors) oder Fotoleiter genannt, sind elektronische Bauteile, deren Widerstand sich mit der Lichtstärke ändert. Sie dienen meist zur Lichterkennung und sind oft in automatischen Beleuchtungssteuerungen eingebaut.


**MOV (Metalloxid-Varistoren):**
MOVs (Metal Oxide Varistors) sind elektronische Bauteile, die Schaltungen vor kurzzeitigen Überspannungen schützen. Sie wirken wie „Blitzableiter“ für elektronische Geräte: Sie nehmen Spannungsspitzen auf und verhindern Schäden an empfindlichen Bauteilen. Im Folgenden werden Funktionsweise, Eigenschaften und Anwendungen genauer erklärt.

*Funktionsweise:*
Ein MOV ist ein nichtlineares Bauteil, dessen Widerstand von der angelegten Spannung abhängt:
- *Im Normalbetrieb:* Der MOV hat einen sehr hohen Widerstand und lässt nur einen vernachlässigbar kleinen Strom durch.
- *Bei einer Überspannung:* Übersteigt die Spannung eine bestimmte Schwelle (die Durchbruchspannung), sinkt der Widerstand des MOV stark. Er lässt Strom durch und nimmt die Energie der Überspannung auf.

Ist die Überspannung abgebaut, kehrt der MOV in seinen Ausgangszustand zurück, sofern sie seine Belastungsgrenzen nicht überschritten hat.

### *Weitere Bauteile:*
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Diode](/component/diode)
- [Thyristor](/component/thyristor)
- [Spule](/component/inductor)
- [Optokoppler](/component/optoCoupler)
- [Spannungsregler](/component/regulator)
- [Hall-Sensor](/component/hallSensor)
- [DIAC und TRIAC](/component/diac)
- [Transformator](/component/transformer)
- [Keramikresonator](/component/ceramic-resonator)
- [Relais](/component/relay)
- [Sicherung](/component/fuse)
- [Elektretmikrofon](/component/electret-micro)
- [Schwingquarz](/component/quartz)
- [NE555 (Timer-IC)](/component/NE555)
- [TL494 (PWM-IC)](/component/tl494)
- [TDA2822 (Audio-IC)](/component/tda2822)
- [LM386 (Audio-IC)](/component/lm386)
- [TDA3886 (Audio-IC)](/component/tda3886)
- [74HCxx (Logik-ICs)](/component/serie74hcxx)
