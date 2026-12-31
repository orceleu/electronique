title: Schwingquarz: Funktion, Kennwerte und Anwendungen erklärt
description: So erzeugen Schwingquarze dank Piezoelektrizität präzise, stabile Taktsignale für Mikrocontroller und elektronische Zeitgeber.
image: /component_all_quartz.png

# Schwingquarz

Ein Schwingquarz (kurz Quarz) ist ein wichtiges passives elektronisches Bauteil, das vor allem dazu dient, in den verschiedensten elektronischen Geräten präzise und stabile Taktsignale zu erzeugen. Er nutzt die Piezoelektrizität, eine physikalische Eigenschaft natürlicher und synthetischer Quarzkristalle.

### 1. Was ist Quarz (Material)?
- **Chemische Zusammensetzung:** Quarz ist eine kristalline Form von Siliziumdioxid (SiO₂), einer chemischen Verbindung aus einem Siliziumatom und zwei Sauerstoffatomen. Er ist eines der häufigsten Minerale der Erde.
- **Kristallstruktur:** Quarz hat bei Raumtemperatur eine trigonale Kristallstruktur ohne Symmetriezentrum, auf der seine piezoelektrischen Eigenschaften beruhen.
- **Piezoelektrizität:** Das ist die entscheidende Eigenschaft von Quarz für die Elektronik. Die 1880 von den Brüdern Curie entdeckte Piezoelektrizität ist die Fähigkeit bestimmter Materialien, bei mechanischer Belastung eine elektrische Spannung zu erzeugen (direkter piezoelektrischer Effekt) und sich umgekehrt bei angelegter elektrischer Spannung mechanisch zu verformen (inverser piezoelektrischer Effekt).

### 2. Funktionsweise eines Quarzresonators (Schwingquarz)
In der Elektronik ist mit „Quarz“ meist ein Quarzresonator, also ein Schwingquarz, gemeint. Er besteht aus einer dünnen Quarzscheibe, die in genauen Abmessungen und in einer bestimmten Ausrichtung zu den Kristallachsen geschnitten und poliert ist. Auf die gegenüberliegenden Flächen der Scheibe sind Metallelektroden (oft Gold oder Silber) aufgebracht.

## Der Betrieb verbindet mechanische Resonanz und Piezoelektrizität:
1. **Anlegen einer Wechselspannung:** Liegt an den Elektroden des Quarzes eine Wechselspannung an, verformt sich der Kristall durch den inversen piezoelektrischen Effekt mechanisch.
2. **Mechanische Resonanz:** Die Quarzscheibe hat mechanische Eigenfrequenzen, die von ihren Abmessungen, ihrer Form und der Art des Schnitts (dem „Quarzschnitt“) abhängen. Stimmt die Frequenz der angelegten Spannung mit einer dieser Resonanzfrequenzen überein, schwingt der Kristall mit maximaler Amplitude.
3. **Erzeugen einer Wechselspannung:** Die mechanische Schwingung des Kristalls erzeugt durch den direkten piezoelektrischen Effekt wiederum eine Wechselspannung zwischen den Elektroden. Sie hat dieselbe Frequenz wie die mechanische Schwingung.
4. **Elektrische Resonanz:** Bei der mechanischen Resonanzfrequenz hat der Quarz eine sehr niedrige elektrische Impedanz (Serienresonanz) oder eine sehr hohe (Parallelresonanz). Er verhält sich wie ein RLC-Schwingkreis (Widerstand-Spule-Kondensator) mit sehr hohem Gütefaktor (Q). Ein hoher Gütefaktor bedeutet, dass die Resonanz sehr scharf und die Bandbreite sehr schmal ist. So lassen sich sehr stabile und präzise Frequenzen erzeugen.

### 3. Wichtige Kennwerte eines Quarzresonators
- **Resonanzfrequenz (f₀):** Die Frequenz, bei der der Kristall am leichtesten schwingt; sie wird durch Abmessungen und Schnitt bestimmt. Übliche Frequenzen reichen von einigen Kilohertz (kHz) bis zu mehreren Hundert Megahertz (MHz).
- **Frequenztoleranz:** Gibt an, wie genau die Resonanzfrequenz mit dem Nennwert übereinstimmt, meist in Millionstel (ppm) oder Prozent (%). Typische Toleranzen sind ±10 ppm bis ±100 ppm.
- **Temperaturstabilität:** Die Änderung der Resonanzfrequenz mit der Temperatur, angegeben in ppm/°C. Verschiedene Quarzschnitte (AT-Schnitt, BT-Schnitt usw.) sind unterschiedlich temperaturstabil. Am häufigsten wird der AT-Schnitt verwendet, weil er um die Raumtemperatur sehr stabil ist.
- **Gütefaktor (Q):** Ein Maß für die Schärfe der Resonanz. Schwingquarze haben extrem hohe Gütefaktoren (10.000 bis mehrere Hunderttausend) und dadurch eine ausgezeichnete Frequenzstabilität.
- **Äquivalenter Serienwiderstand (ESR):** Der wirksame Innenwiderstand des Quarzes bei seiner Resonanzfrequenz. Ein niedriger ESR ist erwünscht, weil er die Energieverluste in der Oszillatorschaltung gering hält.
- **Lastkapazität (CL):** Die vom Hersteller angegebene externe Kapazität, bei der die Resonanzfrequenz garantiert ist. Die Oszillatorschaltung muss dem Quarz diese Kapazität bieten, damit die Nennfrequenz erreicht wird.
- **Betriebsart (Serie oder parallel):** Ein Quarz kann in Serienresonanz (Impedanz minimal, Frequenz etwas niedriger) oder in Parallelresonanz (Impedanz maximal, Frequenz etwas höher) betrieben werden. Die Oszillatorschaltung wird für eine dieser Betriebsarten ausgelegt; das Datenblatt des Quarzes nennt die Betriebsart und die zugehörige Lastkapazität.
- **Alterung:** Eine langsame Änderung der Resonanzfrequenz im Laufe der Zeit, meist in ppm pro Jahr angegeben.

### 4. Anwendungen von Quarzen
Wegen ihrer hohen Frequenzgenauigkeit und Stabilität sind Quarzresonatoren in der Elektronik allgegenwärtig. Zu ihren Anwendungen gehören:
- **Taktoszillatoren:** Als präzise Taktquellen in Mikrocontrollern, Mikroprozessoren, Computern, Uhren und anderen Digitalschaltungen. Der Takt steuert den zeitlichen Ablauf aller Vorgänge in der Schaltung.
- **Frequenzreferenzen:** Liefern stabile Referenzfrequenzen für Funksender und -empfänger, Kommunikationssysteme, Messgeräte und Telekommunikationsanlagen.
- **Quarzfilter:** In der Signalverarbeitung für sehr selektive Filter mit schmaler Bandbreite, besonders in Hochfrequenzanwendungen (HF).
- **Sensoren:** Die Piezoelektrizität von Quarz wird auch in bestimmten Sensoren genutzt, um Druck, Kraft, Beschleunigung und andere physikalische Größen zu messen. Quarz-Drucksensoren nutzen zum Beispiel die Änderung der Resonanzfrequenz unter mechanischer Belastung.
- **Timer und Chronometer:** Die Frequenzstabilität von Quarz ermöglicht sehr genaue Zeitmesser.

### 5. Vorteile von Quarzresonatoren
- **Hohe Frequenzgenauigkeit und Stabilität:** Der hohe Gütefaktor sorgt für eine deutlich bessere Stabilität als bei LC- oder RC-Schaltungen.
- **Geringe Empfindlichkeit gegenüber Spannungs- und Temperaturschwankungen (bei bestimmten Schnitten):** Die Temperatur beeinflusst die Frequenz zwar leicht, manche Quarzschnitte halten diesen Effekt in einem bestimmten Temperaturbereich aber sehr klein.
- **Relativ niedrige Kosten:** Für viele gängige Anwendungen sind Schwingquarze preiswert.
- **Kleine Baugröße:** In kompakten Gehäusen für moderne Leiterplatten erhältlich.
- **Zuverlässig und langlebig:** Innerhalb ihrer Spezifikationen haben sie eine lange Lebensdauer.

### 6. Nachteile von Quarzresonatoren
- **Empfindlich gegenüber Stößen und Vibrationen:** Starke Stöße können den Kristall beschädigen oder seine Resonanzfrequenz verändern.
- **Begrenzter Frequenzbereich:** Quarze für sehr niedrige oder sehr hohe Frequenzen sind aufwendiger und teurer herzustellen.
- **Aktive Oszillatorschaltung nötig:** Ein Schwingquarz allein erzeugt keine Schwingung. Er muss in eine aktive Oszillatorschaltung (meist mit CMOS-Inverter oder Transistor) eingebaut sein, um ein Taktsignal zu liefern.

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
- [NE555 (Timer-IC)](/component/NE555)
- [TL494 (PWM-IC)](/component/tl494)
- [TDA2822 (Audio-IC)](/component/tda2822)
- [LM386 (Audio-IC)](/component/lm386)
- [TDA3886 (Audio-IC)](/component/tda3886)
- [74HCxx (Logik-ICs)](/component/serie74hcxx)
