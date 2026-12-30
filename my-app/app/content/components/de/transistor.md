title: Transistor: Funktion und Arten (BJT, FET, MOSFET, IGBT)
description: Grundlagen des Transistors: BJT und FET, NPN und PNP im Vergleich und wie Transistoren elektrische Signale verstärken oder schalten.
image: /component_all_transistor.png

# Transistor

Der Transistor ist ein grundlegendes elektronisches Bauteil, das beim Verstärken und Schalten elektrischer Signale eine Schlüsselrolle spielt. Er steckt in zahllosen elektronischen Geräten wie Computern, Fernsehern, Mobiltelefonen und Radios (ein Prozessor kann Milliarden davon im Nanometermaßstab enthalten). Ein Bipolartransistor besteht aus drei Halbleiterschichten: N-dotiert (negativ), P-dotiert (positiv) und wieder N-dotiert (negativ) oder umgekehrt; so entstehen zwei PN-Übergänge. Transistoren lassen sich in zwei Hauptarten einteilen: den **Bipolartransistor (BJT)** und den **Feldeffekttransistor (FET)**.

Sehen Sie sich dazu die folgenden Bilder und Schaltzeichen an:

---
   ![Transistorarten mit ihren Schaltzeichen](/componentOpen/transistors_types.png)

## **Bipolartransistor (BJT - Bipolar Junction Transistor)**
Ein Bipolartransistor ist ein elektronisches Bauteil mit drei Anschlüssen (Emitter, Basis, Kollektor) und drei dotierten Halbleiterschichten (NPN oder PNP). Er arbeitet als Schalter oder Stromverstärker: Ein kleiner Strom an der **Basis** steuert einen größeren Strom zwischen **Emitter** und **Kollektor**. Es gibt zwei Hauptarten, **NPN** und **PNP**, die sich in Spannungspolarität und Stromrichtung unterscheiden.

### **Der Begriff Verstärkung**
Damit ist die Fähigkeit gemeint, ein elektrisches Signal zu verstärken, sei es Strom, Spannung oder Leistung. Dieser grundlegende Kennwert gibt an, wie wirksam der Transistor die Amplitude (die Höhe) eines Signals vergrößert.

Beim Bipolartransistor unterscheidet man hauptsächlich zwei Arten der Verstärkung. Sie werden meist für die **Emitterschaltung** angegeben, die typischste Verstärkerschaltung:

1. **Stromverstärkung (β oder hFE)**
   - Das Verhältnis zwischen dem **Kollektorstrom (Ic)**, dem Ausgangsstrom, und dem **Basisstrom (Ib)**, dem Eingangsstrom.
   - Sie gibt an, um wie viel Mal der Transistor den in die Basis fließenden Strom verstärkt, um im Kollektor einen größeren Strom zu erzeugen.
   - Bei Kleinsignaltransistoren liegt β typischerweise zwischen **50 und 300**, bei Leistungstransistoren oder besonderen Schaltungen wie Darlington-Paaren kann der Wert abweichen.
   - **Formel:** β = Ic / Ib

2. **Spannungsverstärkung (Av)**
   - In einer Verstärkerschaltung mit Bipolartransistor ist sie das Verhältnis zwischen der **Ausgangsspannung (am Kollektor)** und der **Eingangsspannung (an der Basis)**.
   - Ihr Wert hängt von der Schaltung (verwendete Widerstände usw.) und den Eigenschaften des Transistors ab.

Zusammengefasst gibt die **Verstärkung** eines Bipolartransistors an, mit welchem Faktor das Eingangssignal multipliziert wird, um das Ausgangssignal zu erhalten. Eine hohe Verstärkung bedeutet ein stärker vergrößertes Signal. Dieser Kennwert ist entscheidend für die Leistungsfähigkeit einer Verstärkerschaltung mit Bipolartransistor. Beachten Sie, dass die Verstärkung eines Transistors nicht konstant ist: Sie kann sich mit Kollektorstrom, Kollektor-Emitter-Spannung, Temperatur und Signalfrequenz ändern.

---
![FET und Bipolartransistor (BJT) im Vergleich](/componentOpen/fet_vs_bjt.png)

## **Feldeffekttransistor (FET - Field-Effect Transistor)**
Ein Feldeffekttransistor ist ein elektronisches Bauteil mit drei Anschlüssen (**Source, Drain, Gate**), bei dem ein **elektrisches Feld** am Gate den Strom zwischen Source und Drain steuert. Im Gegensatz zu den stromgesteuerten Bipolartransistoren sind FETs **spannungsgesteuert** und haben daher eine sehr hohe Eingangsimpedanz. Es gibt zwei Hauptarten: **JFET (Sperrschicht-FET)** und **MOSFET (Metall-Oxid-Halbleiter-FET)**, jeweils mit Unterarten (N-Kanal oder P-Kanal, beim MOSFET Anreicherungs- oder Verarmungstyp). Kurz gesagt: ein Schalter oder Verstärker, der durch Spannung gesteuert wird.

### **1. JFET (Sperrschicht-Feldeffekttransistor)**
Ein JFET ist ein Feldeffekttransistor, bei dem eine Spannung am Gate die Leitung zwischen Source und Drain steuert.

**Das Wichtigste:**
- **Steuerung durch ein elektrisches Feld:** Anders als stromgesteuerte Bipolartransistoren verändert der JFET mit einem elektrischen Feld die Breite eines leitenden Kanals zwischen Source und Drain.
- **PN-Übergang:** Das Gate bildet mit dem leitenden Kanal einen PN-Übergang. Eine Sperrspannung an diesem Übergang erzeugt eine Verarmungszone, die den Kanal verengt und den Strom zwischen Source und Drain verringert.
- **Spannungssteuerung:** Eine kleine Änderung der Gate-Spannung kann eine große Änderung des Drain-Source-Stroms bewirken.
- **Hohe Eingangsimpedanz:** Da der PN-Übergang in Sperrrichtung gepolt ist, hat der JFET am Gate eine sehr hohe Eingangsimpedanz und entnimmt dem Steuerkreis kaum Strom.
- **Zwei Typen:** N-Kanal- und P-Kanal-JFETs, je nach Halbleitertyp des leitenden Kanals.
- **Anwendungen:** In Verstärkern, Schaltern und Schaltungen mit hoher Eingangsimpedanz.

### **2. MOSFET (Metall-Oxid-Halbleiter-FET)**
Ein MOSFET ist eine weitere Art von Feldeffekttransistor. Vom JFET unterscheidet er sich darin, wie das Gate den Strom steuert.

**Das Wichtigste:**
- **Isoliertes Gate:** Das entscheidende Merkmal eines MOSFETs ist, dass sein Gate durch eine dünne Oxidschicht (typischerweise Siliziumdioxid, SiO₂) vom leitenden Kanal isoliert ist. Daher der Name „Metall-Oxid-Halbleiter“ (Metal-Oxide-Semiconductor).
- **Steuerung durch ein elektrisches Feld (kein Gate-Strom):** Eine Spannung am Gate erzeugt ein elektrisches Feld über dem Oxid. Dieses Feld zieht Ladungsträger (Elektronen oder Löcher) in den darunterliegenden Kanal oder verdrängt sie und verändert so dessen Leitfähigkeit und damit den Strom zwischen Source und Drain. Dank der Isolierung ist der Gate-Strom praktisch null.
- **Zwei Betriebsarten:**
  - **Anreicherungstyp (Enhancement Mode, selbstsperrend):** Ohne Gate-Spannung gibt es keinen Kanal. Eine passende Gate-Spannung erzeugt einen leitenden Kanal. Das ist der am häufigsten als Schalter verwendete Typ.
  - **Verarmungstyp (Depletion Mode, selbstleitend):** Der Kanal ist schon ohne Gate-Spannung vorhanden. Eine passende Gate-Spannung (mit entgegengesetzter Polarität) verdrängt Ladungsträger und verringert die Leitfähigkeit des Kanals.
- **Zwei Kanaltypen:** Wie JFETs gibt es MOSFETs als **N-Kanal (NMOS)** und **P-Kanal (PMOS)**, je nach den Majoritätsladungsträgern im Kanal.
- **Extrem hohe Eingangsimpedanz:** Durch die Oxidisolierung des Gates ist die Eingangsimpedanz noch höher als bei JFETs, typischerweise mehrere Gigaohm.
- **Anwendungen:** MOSFETs sind allgegenwärtig: in der Digitalelektronik (Mikroprozessoren, Speicher), in Netzteilen, Verstärkern und beim Schalten von Leistung.

### **HF-Leistungs-FET (LDMOS - Laterally Diffused MOSFET)**
Ein LDMOS ist ein spezieller **HF-MOSFET für hohe Leistung** mit **lateralem Aufbau**, der höhere Spannungen verträgt.

**Das Wichtigste:**
- **Lateraler Aufbau:** Anders als herkömmliche Leistungs-MOSFETs mit vertikalem Aufbau sind LDMOS-Transistoren planar (lateral) aufgebaut. Das optimiert die Verteilung des elektrischen Felds und verbessert die Spannungsfestigkeit.
- **Doppelte Diffusion:** Der Kanal entsteht durch zwei Diffusionsschritte mit Dotierstoffen. Länge und Dotierung lassen sich so genau steuern, was HF-Eigenschaften und Durchbruchspannung optimiert.
- **Hauptanwendungen:** HF-Leistungsverstärker für Mobilfunk-Basisstationen, Radar, Rundfunk- und Fernsehsender, industrielle HF- und Mikrowellenerwärmung sowie einige Audioanwendungen hoher Leistung.

## **Hybrid (IGBT - Insulated Gate Bipolar Transistor)**
Der IGBT ist ein Hybridtransistor, der einen **MOSFET (Eingang)** mit einem **Bipolartransistor (Ausgang)** kombiniert. Er wird wie ein MOSFET über die Gate-Emitter-Spannung gesteuert, hat zwischen Kollektor und Emitter aber die Leiteigenschaften eines Bipolartransistors.

**Vorteile:**
- Geringe Ansteuerleistung am Gate (wie beim MOSFET).
- Geringere Durchlassverluste (bei gleicher Chipgröße) als MOSFETs für hohe Spannungen.
- Verträgt deutlich höhere Spannungen als MOSFETs.

**Anwendungen:**
- Leistungselektronik (Wechselrichter, Motorantriebe, Elektrofahrzeuge).

---

### **Übersichtstabelle**

| **Typ**        | **Steuerung**     | **Wichtige Merkmale**                | **Anwendungen**                      |
|----------------|-------------------|--------------------------------------|--------------------------------------|
| **BJT (NPN/PNP)** | Strom (Basis)  | Hohe Stromverstärkung, schnelles Schalten | Verstärker, Analogschaltungen   |
| **JFET**       | Spannung (Gate)   | Hohe Eingangsimpedanz, einfacher Aufbau | Rauscharme Verstärker, Analogschalter |
| **MOSFET**     | Spannung (Gate)   | Extrem hohe Eingangsimpedanz, gut skalierbar | Digitale Logik, Leistungselektronik |
| **LDMOS**      | Spannung (Gate)   | Für HF/hohe Leistung optimiert       | Mobilfunk-Basisstationen, Radar      |
| **IGBT**       | Spannung (Gate)   | Hoher Wirkungsgrad bei großer Leistung | Motorantriebe, Wechselrichter, E-Fahrzeuge |

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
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
