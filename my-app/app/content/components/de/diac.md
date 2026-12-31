title: DIAC und TRIAC: Funktion, Unterschied und Anwendungen
description: So arbeiten DIAC und TRIAC als bidirektionale Schalter, um die Leistung in Wechselstromkreisen (AC) effizient zu steuern.
image: /component_all_diac.png

# DIAC/TRIAC

Ein **DIAC** (Diode for Alternating Current) und ein **TRIAC** (Triode for Alternating Current) sind zwei Arten bidirektionaler Thyristoren. Sie werden in Wechselstromkreisen (AC) eingesetzt, um die Leistung elektrischer Geräte zu steuern. Hier werden beide erklärt:

---

## **DIAC**
### **Definition:**
Ein DIAC ist eine **bidirektionale Diode mit zwei Anschlüssen**, die erst dann Strom leitet, wenn ihre **Durchbruchspannung (VBO)** kurzzeitig erreicht wurde. Er gehört zur Familie der Thyristoren, hat aber **keinen Gate-Anschluss**.

### **Funktionsweise:**
- Der DIAC bleibt **gesperrt**, solange die Spannung an seinen Anschlüssen unter der Durchbruchspannung liegt.
- Überschreitet die Spannung diesen Wert in **einer der beiden Richtungen**, wird der DIAC schlagartig leitend.
- Er leitet so lange, bis der durch ihn fließende Strom unter einen bestimmten Wert, den **Haltestrom (IH)**, sinkt. Dann kehrt er in den Sperrzustand zurück.

### **Wichtige Eigenschaften:**
✔ **Bidirektional** – Leitet den Strom in beide Richtungen.
✔ **Kein Gate-Anschluss** – Das Zünden hängt allein von der Spannung an den Anschlüssen ab.
✔ **Symmetrische Durchbruchspannung** – Die Zündspannung ist in beiden Richtungen in der Regel gleich.
✔ **Hauptsächlich als Triggerbauteil** für andere Thyristoren, vor allem TRIACs.

### **Hauptanwendungen:**
- **Triggerschaltungen für TRIACs** (z. B. in Dimmern und Drehzahlstellern).
- **Überspannungsschutzschaltungen.**
- **Startschaltungen für Leuchtstofflampen** (elektronische Vorschaltgeräte).

---

## **TRIAC**
### **Definition:**
Ein TRIAC ist ein **bidirektionaler Thyristor mit drei Anschlüssen** (zwei Hauptanschlüsse und ein Gate) zur **Leistungssteuerung bei Wechselstrom**. Man kann ihn sich als **zwei antiparallel geschaltete SCRs (unidirektionale Thyristoren) mit verbundenen Gates** vorstellen.

### **Funktionsweise:**
- Der TRIAC kann zwischen seinen beiden Hauptanschlüssen Strom in **beide Richtungen** leiten, wenn ein passender **Gate-Strom** fließt.
- Einmal gezündet, **bleibt er leitend**, auch wenn das Gate-Signal wegfällt, solange der Hauptstrom nicht unter den **Haltestrom** sinkt.
- Er schaltet ab, wenn der Hauptstrom am Ende jeder Halbwelle der Wechselspannung gegen null geht.

### **Wichtige Eigenschaften:**
✔ **Bidirektional** – Kann den Strom in beiden Halbwellen der Wechselspannung steuern.
✔ **Gate-Anschluss** – Das Zünden wird durch ein Signal am Gate gesteuert.
✔ **Mit positiven oder negativen Gate-Signalen zündbar**, unabhängig von der Polarität der Spannung an den Hauptanschlüssen.
✔ **Verträgt höhere Leistungen** als DIACs.

### **Hauptanwendungen:**
- **Dimmer.**
- **Drehzahlsteuerung von Wechselstrommotoren** (Lüfter, kleine Motoren).
- **Heizungssteuerungen.**
- **Halbleiterrelais für Wechselstrom.**
- **Wechselstrom-Schaltkreise.**

---

### **Vergleich im Überblick**
| Merkmal       | DIAC | TRIAC |
|--------------|------|-------|
| **Anschlüsse** | 2 (A1, A2) | 3 (MT1, MT2, Gate) |
| **Zündung** | Über die Spannung (VBO) | Über den Gate-Strom |
| **Stromleitung** | Bidirektional | Bidirektional |
| **Gate-Anschluss?** | Nein | Ja |
| **Typischer Einsatz** | Zünden von TRIACs | Leistungssteuerung in Wechselstromkreisen |

### **Kurz gesagt:**
- **DIAC** = **Triggerbauteil** (kein Gate, spannungsgesteuertes Schalten).
- **TRIAC** = **Leistungssteller** (über das Gate gesteuert, in Dimmern und Motorsteuerungen).

Beide sind für die **Leistungssteuerung bei Wechselstrom** unverzichtbar, wobei der DIAC in vielen Schaltungen als **Zündhilfe** für den TRIAC dient.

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
