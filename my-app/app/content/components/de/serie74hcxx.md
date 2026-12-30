title: 74HCxx-Serie: Logik-ICs, Gatter und Funktionen im Überblick
description: Die 74HCxx-Familie in High-Speed-CMOS: Logikfunktionen, NAND-Gatter, Inverter und Schieberegister für Digitalschaltungen.
image: /74hcxx.png

# 74HCXX

Die „74HCxx-Serie“ ist eine beliebte Familie digitaler Logik-ICs in High-Speed-CMOS-Technik (Complementary Metal-Oxide-Semiconductor). Sie gehört zur größeren 7400er-Serie, die verschiedene Logiktechnologien umfasst (TTL, LS, HCT usw.). Das „xx“ steht für eine Nummer, die die jeweilige Logikfunktion des ICs angibt (z. B. ist der 74HC00 ein vierfaches NAND-Gatter mit 2 Eingängen, der 74HC04 ein sechsfacher Inverter und der 74HC32 ein vierfaches ODER-Gatter mit 2 Eingängen).

### Gängige 74HCxx-ICs

| IC-Nummer | Funktion |
|-----------|----------|
| 74HC00 | Vierfach-NAND-Gatter mit 2 Eingängen |
| 74HC02 | Vierfach-NOR-Gatter mit 2 Eingängen |
| 74HC04 | Sechsfach-Inverter (NICHT-Gatter) |
| 74HC08 | Vierfach-UND-Gatter mit 2 Eingängen |
| 74HC32 | Vierfach-ODER-Gatter mit 2 Eingängen |
| 74HC74 | Zweifach-D-Flipflop mit Preset und Clear |
| 74HC138 | 3-zu-8-Decoder/Demultiplexer |
| 74HC139 | Zweifach-2-zu-4-Decoder/Demultiplexer |
| 74HC151 | 8-zu-1-Multiplexer |
| 74HC153 | Zweifach-4-zu-1-Multiplexer |
| 74HC164 | 8-Bit-Schieberegister, serieller Eingang/parallele Ausgänge |
| 74HC165 | 8-Bit-Schieberegister, parallele Eingänge/serieller Ausgang |
| 74HC573 | Achtfach-D-Latch, transparent (3-State) |
| 74HC574 | Achtfach-D-Flipflop (3-State) |
| 74HC595 | 8-Bit-Schieberegister mit Ausgangs-Speicherregister (3-State) |

Diese Tabelle zeigt einige der am häufigsten verwendeten ICs der 74HCxx-Serie. Die Familie umfasst viele weitere ICs mit den verschiedensten Logikfunktionen für unterschiedliche Aufgaben der Digitalelektronik.

### Eigenschaften der 74HCxx-Serie im Detail

## 1. High-Speed-CMOS-Technik (HCMOS)

| Eigenschaft | Beschreibung |
|---------------|-------------|
| Geringer Stromverbrauch | Der sehr niedrige Ruhestrom (solange sich die Eingänge nicht ändern) macht sie ideal für Batteriebetrieb |
| Hohe Schaltgeschwindigkeit | „HC“ steht für High-Speed CMOS: Geschwindigkeit vergleichbar mit 74LS-TTL bei den Verbrauchsvorteilen von CMOS |
| Weiter Versorgungsspannungsbereich | Typischerweise 2V bis 6V, also mehr Spielraum beim Entwurf als bei TTL |
| Hohe Störfestigkeit | Bessere Störfestigkeit als TTL, weil die Eingangsschwellen proportional zur Versorgungsspannung sind |
| Hohe Eingangsimpedanz | Dank der sehr hohen Eingangsimpedanz lassen sich mehr Eingänge an einen einzigen Ausgang anschließen (hohes Fan-out) |
| ESD-Empfindlichkeit | Empfindlicher gegenüber elektrostatischen Entladungen als TTL; Vorsichtsmaßnahmen bei der Handhabung nötig |

## 2. Kompatibilität und Logikfunktionen

| Merkmal | Beschreibung |
|---------|-------------|
| Standard-Logikfunktionen | Grundgatter (UND, NAND, ODER, NOR, XOR, NICHT), Flipflops, Zähler, Schieberegister, Multiplexer, Decoder, Puffer und Bus-Transceiver |
| Pinkompatibilität | Pinkompatibel mit vielen ICs der TTL-Serie 74LS (die Unterschiede bei den Spannungspegeln sind jedoch zu beachten) |
| HCT-Varianten | Die Serie 74HCTxx hat TTL-kompatible Eingangsschwellen und behält die CMOS-Ausgangspegel bei |

## 3. Typische elektrische Kennwerte

| Parameter | Wert |
|-----------|-------|
| Versorgungsspannung (VCC) | 2V bis 6V (Kennwerte angegeben für 2V, 4.5V und 6V) |
| Ruhestrom (ICC) | Sehr niedrig, typischerweise wenige Mikroampere (µA) |
| Eingangspegel (VIL max) | Etwa 0.5V bei VCC = 2V bis 1.8V bei VCC = 6V |
| Eingangspegel (VIH min) | Etwa 1.5V bei VCC = 2V bis 4.2V bei VCC = 6V |
| Ausgangspegel (VOL max) | Bei geringem Ausgangsstrom sehr nahe an 0V |
| Ausgangspegel (VOH min) | Bei geringem Ausgangsstrom sehr nahe an VCC |
| Ausgangsstrom (IOH/IOL) | Kann mäßige Ströme liefern und aufnehmen (einige mA) |
| Signallaufzeit (tpd) | Typischerweise einige Nanosekunden (ns) |

### 4. Typische Anwendungen
74HCxx-ICs werden in vielen Bereichen der Digitalelektronik eingesetzt, zum Beispiel:
- Steuer- und Schnittstellenlogik
- Digitale Systeme mit Mikrocontrollern
- Automatisierung und Robotik
- Elektronische Messtechnik
- Eingebettete Systeme
- Elektronikprojekte für Hobby und Ausbildung
- „Glue Logic“ zur Verbindung digitaler Systemkomponenten

### Zusammenfassung
Die 74HCxx-Serie ist eine Familie schneller CMOS-Logik-ICs mit geringem Stromverbrauch, guter Schaltgeschwindigkeit, weitem Betriebsspannungsbereich und Kompatibilität mit vielen TTL-Logikfunktionen. Sie ist eine vielseitige Lösung für die verschiedensten digitalen Anwendungen.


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
- [TDA3886 (Audio-IC)](/component/tda3886)
- [LM386 (Audio-IC)](/component/lm386)
