title: Relais: Funktion, Aufbau, Arten und Anschlüsse (SPDT)
description: Elektromechanische und elektronische Relais: So schaltet ein Steuerkreis mit niedriger Spannung sicher Geräte mit hoher Leistung.
image: /component_relais.png

# Relais
Ein Relais ist ein elektromechanischer oder elektronischer Schalter, mit dem ein Steuerkreis kleiner Leistung (oder niedriger Spannung) einen Stromkreis großer Leistung (oder hoher Spannung) steuert. Es dient also als Vermittler: Ein kleiner Strom kann einen viel größeren schalten.

Um Relais genau zu verstehen, betrachten wir ihre Grundlagen, Arten, Funktionsweise, wichtigen Kennwerte und Anwendungen:

## 1. **Grundprinzip (elektromechanisches Relais)**
Die meisten Relais sind elektromechanisch und beruhen auf dem Elektromagnetismus. Sie bestehen aus folgenden Teilen:
- **Spule (Elektromagnet):** Eine Wicklung aus leitendem Draht um einen ferromagnetischen Kern. Fließt Strom durch die Spule, erzeugt sie ein Magnetfeld.
- **Anker (beweglicher Kontakt):** Ein bewegliches Teil (meist aus ferromagnetischem Metall), das vom Magnetfeld der Spule angezogen wird.
- **Rückstellfeder:** Eine Feder, die den Anker in Ruhestellung hält, solange die Spule stromlos ist.
- **Elektrische Kontakte:** Hier wird der gesteuerte Stromkreis angeschlossen. Man unterscheidet im Allgemeinen folgende Kontakte:
  - **Schließer (NO, Normally Open):** Diese Kontakte sind offen (der Stromkreis ist unterbrochen), wenn die Spule stromlos ist, und schließen (der Stromkreis ist geschlossen), wenn die Spule erregt wird und den Anker anzieht.
  - **Öffner (NC, Normally Closed):** Diese Kontakte sind geschlossen (der Stromkreis ist geschlossen), wenn die Spule stromlos ist, und öffnen (der Stromkreis ist unterbrochen), wenn die Spule erregt wird und den Anker anzieht.
  - **Gemeinsamer Kontakt (COM):** Ein Anschluss, der je nach Zustand der Spule mit dem NO- oder dem NC-Kontakt verbunden ist.

**Ablauf Schritt für Schritt:**
1. **Steuerkreis (kleine Leistung):** Ein kleiner elektrischer Strom wird durch die Relaisspule geschickt.
2. **Aufbau des Magnetfelds:** Der Strom durch die Spule erzeugt ein Magnetfeld um den Kern.
3. **Anziehen des Ankers:** Das Magnetfeld zieht den Anker an und überwindet die Kraft der Rückstellfeder.
4. **Umschalten der Kontakte:** Durch die Bewegung des Ankers ändern die elektrischen Kontakte ihren Zustand:
   - Schließer (NO) schließen, und im gesteuerten Stromkreis kann Strom fließen.
   - Öffner (NC) öffnen und unterbrechen den Strom im gesteuerten Stromkreis.
5. **Rückkehr in den Ausgangszustand:** Wird der Spulenstrom abgeschaltet, verschwindet das Magnetfeld. Die Rückstellfeder bringt den Anker in seine Ausgangslage zurück, und die Kontakte kehren in den Ruhezustand zurück (NO offen, NC geschlossen).

## 2. **Arten von Relais**
Es gibt viele verschiedene Relais für unterschiedliche Anwendungen:
- **Elektromechanische Relais (EMR):** Der oben beschriebene Typ, bei dem ein Elektromagnet mechanische Kontakte betätigt. Sie sind robust und können hohe Ströme schalten.
- **Reedrelais:** Verwenden hermetisch dichte Kontakte in einem Glasröhrchen, das evakuiert oder mit Schutzgas gefüllt ist. Betätigt werden sie durch einen äußeren Elektromagneten. Sie sind schnell, langlebig und haben einen geringen Kontaktwiderstand, reagieren aber empfindlicher auf Stöße und Vibrationen.
- **Halbleiterrelais (SSR, Solid-State-Relais):** Haben keine beweglichen Teile. Sie schalten den Strom mit Halbleiterbauteilen (z. B. Thyristoren, TRIACs oder MOSFETs). Sie sind schneller, geräuschlos, langlebiger und erzeugen keine Lichtbögen, können aber einen höheren Spannungsabfall haben und Wärme erzeugen.
- **Zeitrelais:** Enthalten einen Mechanismus (elektronisch, pneumatisch oder thermisch), der die Kontakte nach dem Ein- oder Ausschalten des Steuerstroms verzögert umschaltet.
- **Leistungsrelais:** Zum Schalten hoher Ströme und Spannungen, in Industrie, Fahrzeugen und Haushaltsgeräten.
- **Miniaturrelais:** Klein und leicht, auf Leiterplatten zum Schalten von Signalen kleiner bis mittlerer Leistung.
- **Schutzrelais:** Erkennen in Stromnetzen Fehler (Überstrom, Unterspannung usw.) und lösen Leistungsschalter aus, um Anlagen zu schützen.
- **Kfz-Relais:** Speziell für die rauen Bedingungen im Fahrzeug (Vibrationen, extreme Temperaturen usw.) ausgelegt.

### 3. **Wichtige Kennwerte von Relais**
- **Spulenspannung:** Die Spannung, die zum Betrieb der Spule und zum Anziehen des Relais nötig ist. Üblich sind 5V, 12V, 24V DC und 24V, 110V, 230V AC.
- **Spulenstrom:** Der Strom, den die Spule bei der angegebenen Steuerspannung aufnimmt.
- **Spulenwiderstand:** Der elektrische Widerstand der Spulenwicklung.
- **Kontaktbelastbarkeit (Spannung):** Die höchste Spannung, die die Kontakte sicher schalten können.
- **Kontaktbelastbarkeit (Strom):** Der höchste Strom, den die Kontakte sicher schalten können. Beachten Sie, dass das Schaltvermögen von der Art der Last (ohmsch, induktiv, kapazitiv) abhängen kann.
- **Kontaktanordnung:** Gibt Anzahl und Art der Kontakte (NO, NC, COM) an. Übliche Bezeichnungen sind:
  - **SPST (Single Pole Single Throw):** Ein einzelner Kontaktsatz, entweder Schließer (SPST-NO) oder Öffner (SPST-NC).
  - **SPDT (Single Pole Double Throw, Wechsler):** Ein gemeinsamer Kontakt, der mit einem von zwei anderen Kontakten verbunden wird (einem NO und einem NC).
  - **DPST (Double Pole Single Throw):** Zwei gleichzeitig schaltende Kontaktsätze, jeweils NO oder NC.
  - **DPDT (Double Pole Double Throw):** Zwei gleichzeitig schaltende SPDT-Kontaktsätze.
- **Ansprechzeit:** Die Zeit, die die Kontakte nach dem Einschalten der Spule zum Umschalten brauchen.
- **Rückfallzeit:** Die Zeit, die die Kontakte nach dem Abschalten des Spulenstroms brauchen, um in den Ruhezustand zurückzukehren.
- **Lebensdauer (mechanisch und elektrisch):** Die Anzahl der Schaltspiele, die das Relais mechanisch (ohne Last) und elektrisch (unter festgelegter Last) bis zum Ausfall schafft.
- **Durchschlagfestigkeit:** Die höchste Spannung, die das Relais zwischen seinen getrennten Stromkreisen (Spule und Kontakte) ohne elektrischen Durchschlag aushält.
- **Kontaktwiderstand:** Der elektrische Widerstand zwischen geschlossenen Kontakten. Er sollte möglichst klein sein, um Verluste gering zu halten.

### 4. **Anwendungen von Relais**
Relais werden in vielen Bereichen eingesetzt, zum Beispiel:
- **Industrieautomation:** Steuerung von Motoren, Ventilen, Förderbändern und anderen Industrieanlagen.
- **Fahrzeuge:** Schalten von Scheinwerfern, Anlasser, Hupe usw.
- **Haushaltsgeräte:** Steuerung von Heizelementen und Motoren in Kühlschränken, Waschmaschinen usw.
- **Telekommunikation:** Signalführung, Leitungsvermittlung.
- **Sicherheitssysteme:** Auslösen von Alarmen, Verriegeln von Türen.
- **Stromversorgungen:** Umschalten von Stromkreisen, Überlastschutz.
- **Leistungsschnittstellen:** Logikschaltungen kleiner Leistung (Mikrocontroller usw.) können damit Geräte hoher Leistung steuern.
- **Elektrischer Schutz:** Erkennen und Abtrennen von Fehlern in Stromnetzen.

### **Vorteile von Relais**
- **Galvanische Trennung:** Steuerkreis und gesteuerter Kreis sind elektrisch getrennt; das schützt vor Spannungsspitzen und Masseproblemen.
- **Hohes Schaltvermögen:** Elektromechanische Relais können große Ströme und Spannungen schalten.
- **Einfache Verwendung:** Relativ leicht zu verstehen und in Schaltungen einzubauen.
- **Flexible Kontaktanordnung:** In verschiedenen Kontaktanordnungen für unterschiedliche Anforderungen erhältlich.
- **Relativ niedrige Kosten (bei einfachen elektromechanischen Relais).**

### **Nachteile von Relais**
- **Begrenzte Schaltgeschwindigkeit (bei elektromechanischen Relais):** Die beweglichen Teile haben eine mechanische Trägheit.
- **Mechanischer Verschleiß (bei elektromechanischen Relais):** Die Kontakte nutzen sich mit der Zeit ab, was die Lebensdauer begrenzt.
- **Schaltgeräusch (bei elektromechanischen Relais):** Die Bewegung des Ankers erzeugt ein Klicken.
- **Lichtbögen (bei elektromechanischen Relais mit induktiven Lasten):** Erfordern Schaltungen zur Funkenlöschung.
- **Stromverbrauch der Spule:** Die Spule braucht dauerhaft Strom, um das Relais angezogen zu halten.

### **Fazit**
Ein Relais ist in vielen elektrischen und elektronischen Systemen ein unverzichtbares Bauteil. Es bietet eine zuverlässige und vielseitige Möglichkeit, Stromkreise hoher Leistung mit Steuersignalen kleiner Leistung zu schalten. Welcher Relaistyp der richtige ist, hängt von den Anforderungen an Strom, Spannung, Geschwindigkeit, Lebensdauer und Einsatzumgebung ab.

---

### *Weitere Bauteile:*
- [Widerstand](/component/resistance)
- [Kondensator](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Spule](/component/inductor)
- [Optokoppler](/component/optoCoupler)
- [Spannungsregler](/component/regulator)
- [Diode](/component/diode)
- [Transformator](/component/transformer)
- [Keramikresonator](/component/ceramic-resonator)
- [Sicherung](/component/fuse)
- [Elektretmikrofon](/component/electret-micro)
- [Schwingquarz](/component/quartz)
- [NE555 (Timer-IC)](/component/NE555)
- [TL494 (PWM-IC)](/component/tl494)
- [TDA2822 (Audio-IC)](/component/tda2822)
- [LM386 (Audio-IC)](/component/lm386)
- [TDA3886 (Audio-IC)](/component/tda3886)
- [74HCxx (Logik-ICs)](/component/serie74hcxx)
