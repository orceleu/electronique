title: Elektretmikrofon: Funktion, Aufbau, Arten und Anwendungen
description: Elektret-Kondensatormikrofone erklärt: Warum ihre eingebaute elektrostatische Ladung sie ideal für Telefone und mobile Geräte macht.
image: /component_micro.png

# Elektretmikrofon

Ein Elektretmikrofon ist ein Kondensatormikrofon (kapazitives Mikrofon), das ein Elektretmaterial mit dauerhafter elektrostatischer Ladung verwendet. Herkömmliche Kondensatormikrofone benötigen eine externe Polarisationsspannung; bei Elektretmikrofonen ist diese Ladung bereits eingebaut. Dadurch sind sie einfacher, kleiner und oft günstiger. Sie sind in unzähligen Anwendungen verbreitet, vom Mobiltelefon bis zur professionellen Aufnahmetechnik.

*Hier werden Elektretmikrofone ausführlich erklärt:*

## 1. **Funktionsprinzip**
Das Elektretmikrofon beruht darauf, dass Schallwellen die Kapazität eines Kondensators verändern. Dieser Kondensator besteht aus zwei Hauptteilen:

- **Membran:** Eine dünne Folie (meist aus Kunststoff wie Mylar oder Teflon) mit einer leitfähigen Beschichtung (oft eine dünne Schicht Gold oder Aluminium). Sie bildet eine Platte des Kondensators und schwingt mit den eintreffenden Schallwellen.
- **Gegenelektrode (Backplate):** Eine feste Metallplatte, die die andere Platte des Kondensators bildet. Eine der beiden Platten (meist die Gegenelektrode, manchmal die Membran) besteht aus Elektretmaterial.

## **Was ist ein Elektret?**
Ein Elektret ist ein dielektrisches (elektrisch isolierendes) Material, das dauerhaft elektrisch polarisiert wurde. Diese Polarisation ist mit der dauerhaften Magnetisierung eines Magneten vergleichbar. Einmal geladen, behält ein Elektret seine innere elektrische Ladung sehr lange (Jahrzehnte oder sogar Jahrhunderte), ohne eine externe Stromversorgung zu benötigen. Gängige Elektretmaterialien sind bestimmte Polymere wie Teflon FEP, Polycarbonat und Polypropylen. Sie werden bei der Herstellung durch ein starkes elektrisches Feld oder durch Elektronenbeschuss geladen.

**So wird Schall in ein elektrisches Signal umgewandelt:**
1. **Schallwellen:** Die durch Schallwellen verursachten Luftdruckschwankungen bringen die Membran des Mikrofons zum Schwingen.
2. **Änderung der Kapazität:** Durch diese Schwingungen ändert sich der Abstand zwischen der schwingenden Membran und der festen Gegenelektrode (dem Elektret). Die Kapazität eines Kondensators ist umgekehrt proportional zum Plattenabstand (C = εA/d, wobei C die Kapazität, ε die Permittivität des Materials zwischen den Platten, A die Plattenfläche und d der Plattenabstand ist). Daher ändert sich die Kapazität des Kondensators aus Membran und Gegenelektrode mit den Schallwellen.
3. **Änderung der Spannung (des Potenzials):** Der dauerhaft geladene Elektret hält die Ladung des Kondensators konstant. Ändert sich die Kapazität durch die Bewegung der Membran, muss sich die Spannung (das Potenzial) zwischen den Kondensatorplatten ändern (Q = CV, wobei Q die Ladung, C die Kapazität und V die Spannung ist). Da Q dank des Elektrets konstant ist, führt eine Änderung von C zu einer Änderung von V.
4. **Verstärkung durch einen integrierten FET:** Die Spannungsänderung des Elektretkondensators ist sehr klein, und seine Ausgangsimpedanz ist sehr hoch. Damit das Signal nutzbar wird, enthalten die meisten Elektretmikrofone direkt im Gehäuse einen Feldeffekttransistor (FET). Dieser FET arbeitet als Impedanzwandler (Puffer): Er setzt die hohe Impedanz des Kondensators in eine viel niedrigere Ausgangsimpedanz um, sodass sich das Signal ohne nennenswerte Verluste über größere Strecken übertragen lässt. Der FET benötigt eine kleine externe Versorgung (typischerweise zwischen 1,5 V und 10 V). Sie wird oft „Bias-Spannung“ genannt, obwohl sie nicht zur Polarisation des Elektrets selbst dient.
5. **Ausgangssignal:** Am Ausgang des FET liegt ein Wechselspannungssignal an, das den von der Membran erfassten Schalldruckschwankungen entspricht.

## 2. **Hauptbestandteile eines Elektretmikrofons**
- **Elektretkapsel:** Das Herzstück des Mikrofons. Sie enthält die Membran, die Gegenelektrode (mit dem Elektret) und oft den FET zur Impedanzwandlung. Sie ist meist klein (einige Millimeter Durchmesser).
- **Membran:** Schwingende Folie mit leitfähiger Beschichtung.
- **Gegenelektrode (Elektret):** Feste Platte aus Elektretmaterial oder eine Metallplatte, auf der Elektretmaterial angebracht ist.
- **FET (Feldeffekttransistor):** Impedanzwandler in der Kapsel oder in ihrer unmittelbaren Nähe. Er benötigt eine externe Stromversorgung.
- **Gehäuse:** Schützt die inneren Bauteile und dient zur mechanischen Befestigung.
- **Ausgangsstecker:** Verbindet das Mikrofon mit einem Vorverstärker oder einem anderen Aufnahmegerät. Üblich sind TRS (Klinke), XLR und bei manchen Geräten herstellerspezifische Stecker.

## 3. **Arten von Elektretmikrofonen**
Elektretmikrofone lassen sich nach mehreren Kriterien einteilen:

### **Lage des Elektrets:**
  - *Folien-Elektretmikrofone:* Die Membran selbst besteht aus der Elektretfolie.
  - *Back-Elektretmikrofone:* Der Elektret ist auf der Gegenelektrode angebracht. Das ist die häufigste Bauart.
  - *Front-Elektretmikrofone:* Der Elektret sitzt an der Innenseite der Kapselvorderseite, die zugleich als feste Elektrode dient; eine eigene Gegenelektrode entfällt.

### **Richtwirkung (Richtcharakteristik):** Wie alle Mikrofone gibt es Elektretmikrofone mit unterschiedlichen Richtcharakteristiken. Sie bestimmen, wie empfindlich das Mikrofon für Schall aus verschiedenen Richtungen ist:
  - *Kugel (omnidirektional):* Empfindlich für Schall aus allen Richtungen.
  - *Niere:* Empfindlicher für Schall von vorn, dämpft Schall von hinten.
  - *Superniere und Hyperniere:* Engere Richtwirkung als die Niere, mit etwas Empfindlichkeit nach hinten.
  - *Acht (bidirektional):* Empfindlich für Schall von vorn und hinten, dämpft Schall von den Seiten.

### **Art des Ausgangs:**
  - *Zweidraht-Mikrofone:* Haben zwei Anschlussdrähte: einen für Ausgangssignal und FET-Versorgung, den anderen für Masse.
  - *Dreidraht-Mikrofone:* Haben drei Drähte: einen für das Ausgangssignal, einen für die FET-Versorgung und eine getrennte Masse.

## **Anwendungen:**
  - *Mikrofone in Mobiltelefonen und tragbaren Geräten:* Klein, leicht und sparsam.
  - *Mikrofone in Headsets und Ohrhörern:* Oft miniaturisiert und mit Nierencharakteristik, um die Stimme von Umgebungsgeräuschen zu trennen.
  - *Lavalier-Mikrofone (Ansteckmikrofone):* Kleine Mikrofone mit Kugel- oder Nierencharakteristik für Interviews und Vorträge.
  - *Aufnahmemikrofone (Amateur- und Profibereich):* Erhältlich mit verschiedenen Richtcharakteristiken und Klangqualitäten.
  - *Mikrofone für Überwachungs- und Sicherheitssysteme.*

### 4. **Vorteile von Elektretmikrofonen**
- **Einfach und kompakt:** Da keine aufwendige externe Polarisationsspannung nötig ist, sind sehr kompakte Bauformen möglich.
- **Niedrigere Kosten:** Sie sind in der Regel günstiger herzustellen als extern polarisierte Kondensatormikrofone.
- **Geringer Stromverbrauch:** Der integrierte FET-Verstärker verbraucht sehr wenig Strom, ideal für batteriebetriebene tragbare Geräte.
- **Gute Empfindlichkeit und guter Frequenzgang:** In vielen Anwendungen sind Empfindlichkeit und Frequenzgang mit herkömmlichen Kondensatormikrofonen vergleichbar.
- **Relativ robust:** Starke mechanische Stöße vertragen sie zwar schlecht, sie sind aber meist robuster als manche anderen Mikrofonarten.

### 5. **Nachteile von Elektretmikrofonen**
- **Lebensdauer des Elektrets:** Die Ladung des Elektrets soll sehr lange halten, kann aber mit der Zeit langsam nachlassen, besonders bei extremer Temperatur und Feuchtigkeit. Die Empfindlichkeit kann dadurch sinken.
- **Schwankende Klangqualität:** Die Klangqualität kann je nach Konstruktion und Qualität der Bauteile stark variieren. Einfache Modelle rauschen unter Umständen stärker und haben einen weniger linearen Frequenzgang als hochwertige Studio-Kondensatormikrofone.
- **Stromversorgung nötig (für den FET):** Die Kapsel selbst braucht zwar keine Polarisationsspannung, der integrierte FET aber eine kleine Versorgung.
- **Empfindlich gegenüber elektromagnetischen Störungen (EMI):**
Die integrierte Verstärkerschaltung kann Störungen aufnehmen, wenn das Mikrofon nicht richtig abgeschirmt ist.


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
- [Schwingquarz](/component/quartz)
- [NE555 (Timer-IC)](/component/NE555)
- [TL494 (PWM-IC)](/component/tl494)
- [TDA2822 (Audio-IC)](/component/tda2822)
- [LM386 (Audio-IC)](/component/lm386)
- [TDA3886 (Audio-IC)](/component/tda3886)
- [74HCxx (Logik-ICs)](/component/serie74hcxx)
