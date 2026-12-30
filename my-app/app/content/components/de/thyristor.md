title: Thyristor (SCR): Funktion, Aufbau und Schaltung erklärt
description: So arbeitet ein Thyristor als elektronisch gesteuerter Schalter: Zünden über das Gate, Strom von Anode zu Kathode, Abschalten des SCR.
image: /component_thyristor.png

# Thyristor
![Bild eines Thyristors](/component_thyristor.png)
Ein besonderer elektrischer Schalter, der einen kleinen „Anstoß“ (einen kurzen Strom) braucht, um einzuschalten und einen großen Strom fließen zu lassen. Einmal eingeschaltet, leitet er weiter, auch wenn der erste „Anstoß“ verschwindet. Er schaltet erst ab, wenn der Strom durch ihn unterbrochen wird (auf null geht).

## **Definition:**
Ein Thyristor ist ein unidirektionales Halbleiterbauteil mit drei Anschlüssen (Anode, Kathode, Gate). Er wirkt als elektronisch gesteuerter Schalter, der durch einen kurzen Strom am Gate gezündet wird. Danach leitet er einen großen Strom von der Anode zur Kathode und bleibt auch ohne Gate-Strom leitend, bis der Hauptstrom unterbrochen oder umgekehrt wird.

### **Schauen wir genauer hin:**

### **Aufbau:**
Er besteht aus vier abwechselnd P- und N-dotierten Halbleiterschichten (PNPN), die drei Übergänge bilden.

 ### **Anschlüsse:**
*Er hat drei Hauptanschlüsse:*
- **Anode (A):** Hier fließt der Strom hinein (positiv).
- **Kathode (K):** Hier fließt der Strom heraus (negativ).
- **Gate (G):** Die Steuerelektrode, die das Leiten auslöst.

 ## **Funktionsweise:**
- **Sperrzustand (AUS):** Solange kein Strom am Gate anliegt (oder die Anoden-Kathoden-Spannung zu niedrig ist), leitet der Thyristor nicht. Er verhält sich wie ein offener Schalter.
- **Zünden (Einschalten):** Ein kurzer positiver Strom am Gate, bezogen auf die Kathode, „zündet“ den Thyristor. Die inneren Übergänge werden so gepolt, dass ein großer Strom von der Anode zur Kathode fließen kann.
- **Leitender Zustand (EIN):** Einmal gezündet, bleibt der Thyristor auch ohne Gate-Strom leitend. Er verhält sich wie ein geschlossener Schalter. Der Strom fließt, solange zwischen Anode und Kathode eine positive Spannung anliegt und der Strom nicht unterbrochen wird.
- **Abschalten (Löschen):** Um den Thyristor abzuschalten und wieder in den Sperrzustand zu bringen, muss der Anoden-Kathoden-Strom unter einen bestimmten Wert (den Haltestrom) sinken oder die Anoden-Kathoden-Spannung umgepolt werden.

### **Das sollten Sie sich merken:**
- **Unidirektional:** Der Strom kann nur in einer Richtung fließen, von der Anode zur Kathode.
- **Stromgesteuert:** Das Einschalten wird durch einen Gate-Strom ausgelöst.
- **Selbsthaltend:** Einmal eingeschaltet, bleibt er an, solange der Hauptstrom nicht unterbrochen wird.

**Zusammengefasst:** Stellen Sie sich ein Tor vor, das geschlossen bleibt, bis es einen kleinen Impuls zum Öffnen erhält. Ist es einmal offen, bleibt es auch ohne Impuls offen und schließt erst, wenn überhaupt niemand mehr hindurchgeht.

*Thyristoren werden häufig in der Leistungssteuerung eingesetzt, zum Beispiel in:*
- Dimmern
- Motorsteuerungen
- Netzteilen
- Gleichrichteranlagen für Wechselstrom

---

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Diode](/component/diode)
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
