title: Lineare Spannungsregler: 78xx, LM317 und LDO erklärt
description: Alles über lineare Spannungsregler: So halten sie die Ausgangsspannung stabil, auch wenn Eingangsspannung oder Laststrom schwanken.
image: /component_all_regulator.png

# Linearregler

Ein Linearregler ist eine elektronische Schaltung, die ihre Ausgangsspannung konstant hält, auch wenn Eingangsspannung, Laststrom oder Temperatur schwanken. Die überschüssige Spannung wird dabei in Wärme umgesetzt. „Linear“ heißt er, weil sein Leistungstransistor im linearen Bereich arbeitet, also wie ein regelbarer Widerstand, statt zu schalten.

Kurz gesagt: Das Bauteil macht aus einer schwankenden Eingangsspannung eine stabile, festgelegte Ausgangsspannung.
![Verschiedene Linearregler](/componentOpen/types_of_regulators.png)

## **Schaltplan eines einstellbaren Spannungsreglers mit LM317:**

![Schaltplan eines Linearreglers](/componentOpen/schematics_regulator.png)
![Schaltplan mit dem Spannungsregler 7805](/componentOpen/7805_schematic.png)

### **Das Wichtigste:**

- **Konstante Ausgangsspannung:** Das ist die Hauptaufgabe. Das versorgte Gerät erhält so die stabile Spannung, die es für den einwandfreien Betrieb braucht.
- **Wärmeentwicklung:** Die überschüssige Spannung (die Differenz zwischen Eingangs- und Ausgangsspannung) multipliziert mit dem Laststrom wird als Wärme abgegeben. Das ist die größte Einschränkung von Linearreglern: Es senkt ihren Wirkungsgrad und macht oft Kühlkörper nötig.
- **Einfach und rauscharm:** Linearregler sind meist einfach einzusetzen und liefern eine Ausgangsspannung mit sehr wenig elektronischem Rauschen.

### **Beispiele gängiger Linearregler:**

1. **LDO (Low-Dropout-Regler):**
   - Ein Linearregler, der für eine kleine Spannungsdifferenz zwischen Eingang und Ausgang (die „Dropout-Spannung“) optimiert ist.
   - Regelt auch dann noch, wenn die Eingangsspannung nur wenig über der gewünschten Ausgangsspannung liegt; mit dieser niedrigeren Eingangsspannung geht weniger Energie verloren als bei Standard-Linearreglern.
   - Weit verbreitet in batteriebetriebenen Anwendungen.

2. **LM317:**
   - Ein einstellbarer linearer Spannungsregler.
   - Seine Ausgangsspannung wird mit zwei externen Widerständen eingestellt.
   - Bietet einen weiten Bereich von Ausgangsspannungen und einen ordentlichen Ausgangsstrom.

3. **78xx-Serie:**
   - Lineare Festspannungsregler für positive Spannungen.
   - Das „xx“ gibt die feste Ausgangsspannung an (z. B. liefert der 7805 +5V und der 7812 +12V).
   - Einfach zu verwenden und überall erhältlich, wenn geregelte positive Spannungen gebraucht werden.
   - Die ergänzende **79xx-Serie** liefert geregelte negative Spannungen (z. B. der 7905 für -5V).

---

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Spule](/component/inductor)
- [Optokoppler](/component/optoCoupler)
- [Diode](/component/diode)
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
