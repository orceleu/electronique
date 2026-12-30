title: Optokoppler: Funktion und galvanische Trennung erklärt
description: So übertragen Optokoppler Signale per Licht sicher zwischen zwei getrennten Stromkreisen und schützen Mikrocontroller vor Schäden.
image: /component_all_optocoupler.png

# Optokoppler

Ein Optokoppler, auch Optoisolator oder optischer Koppler genannt, ist ein elektronisches Bauteil, das ein elektrisches Signal zwischen zwei elektrisch vollständig getrennten Stromkreisen überträgt und dafür Licht als Übertragungsmedium nutzt.
![Verschiedene Optokoppler-Typen](/componentOpen/types_of_opto.png)
Er vereint eine Lichtquelle (meist eine Infrarot-LED) und einen Lichtempfänger (z. B. einen Fototransistor oder eine Fotodiode) in einem Gehäuse.

## **So funktioniert er:**

- **Eingangsseite (Steuerkreis):** Fließt ein Strom durch die LED, sendet sie Infrarotlicht aus.
- **Isolation:** Zwischen LED und Empfänger besteht keine direkte elektrische Verbindung. Die Isolation entsteht durch einen räumlichen Abstand, der oft mit einem transparenten Isolierstoff gefüllt ist.
- **Ausgangsseite (gesteuerter Kreis):** Das Licht der LED trifft auf den Lichtempfänger. Es aktiviert ihn, und er verändert daraufhin den Strom oder die Spannung im Ausgangskreis.

### **Die wichtigsten Vorteile von Optokopplern:**
Der Hauptvorteil eines Optokopplers ist die **galvanische Trennung**. Es gibt also keinen direkten leitenden Pfad zwischen den beiden Stromkreisen. Dadurch kann er:

- Empfindliche Schaltungen vor Spannungsspitzen oder hohen Strömen aus dem anderen Stromkreis schützen.
- Masseschleifen beseitigen, die Rauschen und Störungen verursachen können.
- Unterschiedliche Spannungspegel zwischen den beiden Kreisen anpassen.

### **Zusammenfassung:**
Ein Optokoppler ist eine **„Lichtbrücke“**, die ein elektrisches Signal mithilfe von Licht überträgt und dabei Eingang und Ausgang elektrisch vollständig voneinander trennt.

## **Anwendungen:**
**Optokoppler werden in vielen Bereichen eingesetzt, zum Beispiel:**
- Galvanische Trennung in der Leistungssteuerung
- Verbindung digitaler und analoger Systeme
- Isolation von Sensoren
- Schaltnetzteile
- Motorsteuerung

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Spule](/component/inductor)
- [Diode](/component/diode)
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
