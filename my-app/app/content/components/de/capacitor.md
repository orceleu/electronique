title: Kondensator: Funktion, Arten und Schaltzeichen
description: So speichern Kondensatoren elektrische Energie in einem elektrischen Feld. Bauarten, Dielektrika und Schaltzeichen verständlich erklärt.
image: /component_all_capacitor.png

# Kondensator

Ein Kondensator ist ein passives elektronisches Bauteil, das elektrische Energie in einem elektrischen Feld speichert. Er wirkt wie ein Vorratsbehälter für Elektrizität und besteht aus zwei leitenden Platten (den Elektroden), die durch einen Isolierstoff (das Dielektrikum) getrennt sind. Legt man eine Spannung an die beiden Platten, sammeln sich auf ihnen entgegengesetzte elektrische Ladungen, und es entsteht ein elektrisches Feld.

Es gibt verschiedene Kondensatorarten, die sich in Aufbau und Funktionsweise unterscheiden. Sehen Sie sich die Bauarten mit ihren Schaltzeichen an.
![Verschiedene Kondensatorarten mit unterschiedlichem Aufbau und unterschiedlicher Funktionsweise](/componentOpen/types_of_capacitors.png)

**Funktionsweise:**
*Laden:* Liegt eine Spannung an, sammeln sich auf einer Platte Elektronen und laden sie negativ auf, während die andere Platte Elektronen abgibt und sich positiv auflädt.
*Entladen:* Wird die Spannung entfernt, kann der Kondensator die gespeicherte Energie wieder abgeben.

## Wichtige Kenngrößen:
*Kapazität (C):* Sie wird in Farad (F) gemessen und gibt an, wie viel Ladung der Kondensator bei einer bestimmten Spannung speichern kann. Sie hängt von der Fläche der Platten, ihrem Abstand und der Art des Dielektrikums ab.
*Nennspannung:* Die höchste Spannung, die der Kondensator ohne Gefahr eines Durchschlags (Versagen des Dielektrikums) aushält.

**Anwendungen:**
- **Filterung:** In Netzteilen zum Glätten der Spannung.
- **Energiespeicherung:** In elektronischen Schaltungen, um sofort Leistung bereitzustellen.
- **Kopplung und Entkopplung:** Um Gleichstrom (DC) zu sperren und Wechselstrom (AC) durchzulassen.
- **Zeitsteuerung:** In zeitbestimmenden Schaltungen (z. B. Oszillatoren).

## Arten

## Gepolt:

### **Elektrolytkondensator (Elko)**
![Der Elektrolytkondensator ist ein gepolter Kondensator, der einen Elektrolyten verwendet](/componentOpen/electrolytic_cap.png)

Ein Elektrolytkondensator ist ein gepolter Kondensator, bei dem ein Elektrolyt (flüssig oder fest) als eine der Elektroden dient. So lässt sich eine hohe Kapazität bei kleiner Baugröße erreichen. Er gehört zu den meistverwendeten Kondensatoren der Elektronik, vor allem in Schaltungen, die große Kapazitätswerte benötigen. Elkos bieten hohe Kapazitäten (von Mikrofarad (µF) bis Farad (F)), haben aber eine begrenzte Nennspannung.

*Anwendungen:*
 *Siebung in Netzteilen:* Glättung der Gleichspannung nach der Gleichrichtung (z. B. C1).
 ![Schaltplan einer Netzteilsiebung: Glättung der Gleichspannung nach der Gleichrichtung](/componentOpen/diodebridge.png)
 *AC-Kopplung:* In Audioschaltungen, um Gleichspannung zu sperren und Wechselspannungssignale durchzulassen.
 *Energiespeicherung:* In Schaltungen, die eine hohe Kapazität benötigen.

**Achtung:**
*Verpolung:* Eine falsche Polung kann den Kondensator schwer beschädigen, Elektrolyt austreten lassen oder ihn sogar zum Explodieren bringen.
*Lebensdauer:* Elektrolytkondensatoren haben eine begrenzte Lebensdauer, besonders bei hohen Temperaturen.

---

## Ungepolt:

### **1. Keramikkondensator**


  - Das Dielektrikum besteht aus Keramik, einem nicht leitenden Werkstoff.
  - Er ist meist klein und preiswert.

**Eigenschaften:**

  - *Ungepolt:* Kann in beliebiger Richtung angeschlossen werden.
  - *Geringe Kapazität:* Typischerweise im Bereich von Pikofarad (pF) bis Mikrofarad (µF).
  - *Hochfrequenzverhalten:* Dank geringer Induktivität hervorragend für hohe Frequenzen geeignet.
  - *Temperaturstabilität:* Bei Klasse-1-Keramik (C0G/NP0) sehr gut; bei Klasse-2-Keramik (X7R, Y5V) ändert sich die Kapazität mit der Temperatur.

 **Anwendungen:**
  - Entkopplung in Digitalschaltungen.
  - Filterung hoher Frequenzen.
  - HF-Schaltungen (Hochfrequenz).
*Nachteile:*
  - Geringe Kapazität im Vergleich zu Elektrolytkondensatoren.
  - Spannungsabhängig: Bei Klasse-2-Keramik sinkt die Kapazität mit der anliegenden Gleichspannung; zudem kann der piezoelektrische Effekt Störgeräusche verursachen.

---

### **2. Folienkondensator**

*Beschreibung:*
   Das Dielektrikum ist eine Kunststofffolie (Polyester, Polypropylen, Polycarbonat usw.).
   Die Elektroden bestehen häufig aus Metall, das auf die Folie aufgedampft ist.
*Eigenschaften:*
  - Ungepolt: In Gleich- und Wechselstromkreisen einsetzbar.
  - Mittlere Kapazität: Von Nanofarad (nF) bis Mikrofarad (µF).
  - Geringe Verluste: Hervorragende Stabilität und geringe Verlustleistung.
  - Lange Lebensdauer: Sehr zuverlässig und langlebig.
 **Anwendungen:**
  - Audiofilter (hohe Klangqualität).
  - Kopplung und Entkopplung in Analogschaltungen.
  - Leistungsschaltungen (Polypropylen für hohe Spannungen).
 **Nachteile:**
  - Bei vergleichbarer Kapazität größer als Keramikkondensatoren.
  - Teurer als Keramikkondensatoren.

---

### **3. Variabler Kondensator (Drehkondensator)**
- **Beschreibung:**
  - Die Kapazität dieser Kondensatoren lässt sich von Hand oder elektronisch einstellen.
  - Sie bestehen oft aus beweglichen Metallplatten (Rotor) und festen Platten (Stator), die durch ein Dielektrikum (Luft, Keramik usw.) getrennt sind.
- **Eigenschaften:**
  - Einstellbare Kapazität: Sie ändert sich mit der Stellung der Platten.
  - Kapazitätsbereich: Typischerweise von wenigen Pikofarad (pF) bis zu einigen Hundert pF.
  - Ungepolt: In Gleich- und Wechselstromkreisen einsetzbar.
- **Anwendungen:**
  - Senderabstimmung in Radios (alte Detektor- oder Transistorradios).
  - HF-Abstimmkreise in der Elektronik.
- **Nachteile:**
  - Mechanisch empfindlich (bei handbetätigten Ausführungen).
  - Im Vergleich zu anderen Arten geringe Kapazität.

---

### **Werte entschlüsseln**

**Keramikkondensatoren:**
 ![Wertecode von Keramikkondensatoren entschlüsseln](/componentOpen/capacitor_decodage.png)
Wert entschlüsseln → nutzen Sie einen **Rechner**.

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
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
