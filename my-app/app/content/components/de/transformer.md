title: Transformator: Funktion, Aufbau und Arten einfach erklärt
description: Grundlagen des Transformators: elektromagnetische Induktion und wie sich Wechselspannungen sicher und effizient umwandeln lassen.
image: /component_transfo.png

# Transformator

Ein Transformator ist ein passives elektrisches Gerät, das elektrische Energie von einem Wechselstromkreis (AC) auf einen oder mehrere andere überträgt und dabei die Spannung erhöht (**Aufwärtstransformator**) oder verringert (**Abwärtstransformator**). Er beruht auf dem Prinzip der **elektromagnetischen Induktion**.

---

## **Das Wichtigste über Transformatoren**

### **Grundlegende Funktionsweise:**
1. **Primärspule:** Fließt ein Wechselstrom durch die Primärspule (die mit der Stromquelle verbundene Wicklung), entsteht im Kern des Transformators ein magnetisches Wechselfeld.
2. **Kern:** Der Kern, meist aus geblechtem Weicheisen, bündelt und führt dieses Magnetfeld.
3. **Sekundärspule:** Das magnetische Wechselfeld im Kern induziert in der Sekundärspule (der mit der Last verbundenen Wicklung) eine Wechselspannung.
4. **Spannungsumwandlung:** Das Verhältnis der Windungszahlen von Primärspule (**N₁**) und Sekundärspule (**N₂**) bestimmt die Spannungsänderung:
   - **Aufwärtstransformator:** Hat die Sekundärspule **mehr Windungen** als die Primärspule, ist die Ausgangsspannung **höher** als die Eingangsspannung.
   - **Abwärtstransformator:** Hat die Sekundärspule **weniger Windungen** als die Primärspule, ist die Ausgangsspannung **niedriger** als die Eingangsspannung.

### **Wichtige Eigenschaften:**
✔ **Funktioniert nur mit Wechselstrom (AC):** Für die Induktion ist ein **veränderliches Magnetfeld** nötig. Gleichstrom (DC) erzeugt ein konstantes Magnetfeld und kann daher in der Sekundärspule **keine Spannung induzieren**.
✔ **Passives Bauteil:** Er **erzeugt keine** elektrische Energie, sondern **überträgt und wandelt** sie.
✔ **Keine direkte elektrische Verbindung:** Die Energie wird über das Magnetfeld übertragen. Primär- und Sekundärkreis sind dadurch **galvanisch getrennt** (außer beim Spartransformator).
✔ **Leistungserhaltung (im Idealfall):** Die Eingangsleistung (Spannung × Strom) ist gleich der Ausgangsleistung (ohne Verluste). Steigt also die Spannung, sinkt der Strom, und umgekehrt.

### **Typische Anwendungen:**
- **Stromverteilung:** Unverzichtbar, um Strom mit **hoher Spannung** über weite Strecken zu übertragen (und so Verluste gering zu halten) und die Spannung danach für Haushalte und Industrie auf sichere Werte zu senken.
- **Versorgung elektronischer Geräte:** Viele Geräte setzen mit Transformatoren die Netzspannung (z. B. 230V oder 120V) auf die intern benötigte Spannung (z. B. 12V, 5V) herab.
- **Galvanische Trennung:** Trennt zwei Stromkreise elektrisch und beugt so Stromschlägen oder Masseschleifen vor.
- **Impedanzanpassung:** In Audio- und Kommunikationsschaltungen passen Transformatoren die Impedanz zwischen den Stufen an, um die **Signalübertragung zu maximieren**.

---

### **Arten von Transformatoren**
| Typ | Funktion | Anwendungsbeispiel |
|------|----------|------------|
| **Aufwärtstransformator** | Erhöht die Spannung | Kraftwerke → Hochspannungsübertragung |
| **Abwärtstransformator** | Verringert die Spannung | Umspannwerke → Haushalt (230V/120V) |
| **Trenntransformator** | Sorgt für elektrische Trennung | Medizingeräte, Laborgeräte |
| **Spartransformator** | Eine einzige Wicklung mit Anzapfungen | Spannungsanpassung bei Industrieanlagen |

### **Wirkungsgrad und Verluste**
Transformatoren haben einen sehr hohen Wirkungsgrad (bei großen Leistungen typischerweise **95–99%**), doch es treten Verluste auf durch:
- **Kupferverluste** (I²R-Erwärmung der Wicklungen)
- **Eisenverluste** (Wirbelströme und Hysterese im Kern)
- **Streufluss** (Magnetfeld, das nicht beide Spulen durchsetzt)

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Spule](/component/inductor)
- [Optokoppler](/component/optoCoupler)
- [Spannungsregler](/component/regulator)
- [Diode](/component/diode)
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
