title: Was ist Arduino? Mikrocontroller-Einstieg für Anfänger
description: Starten Sie mit Arduino-Boards: Elektronik einfach programmieren, Code schreiben und die ersten eigenen Mikrocontroller-Projekte bauen.
image: /arduino/components/board.png

# Was ist Arduino und wie fange ich an?

Arduino ist ein Mikrocontroller-Board, mit dem sich Elektronik wirklich einfach programmieren lässt. Es ist ein leichter Einstieg in die Welt der Mikrocontroller, den ich sehr empfehle, denn Sie können sofort mit dem Code loslegen und von Anfang an etwas bewirken.

Sie können damit einfache Dinge wie eine blinkende LED bauen, aber auch Anspruchsvolles wie einen mit dem Internet verbundenen Roboter. Mit Arduino entstehen tolle Elektronikprojekte, ohne dass Sie viel Theorie lernen müssen. Und es macht Spaß!

Das Board hat mehrere Ein- und Ausgänge, die Sie mit einfachen Befehlen in einem am Computer geschriebenen Programm steuern.

![Arduino-Board](/arduino/components/board.png)

## Wofür wird Arduino verwendet?

Arduino ist ein Board mit einem Mikrocontroller, der sich bequem über die Arduino IDE programmieren lässt.

Ein Mikrocontroller ist ein kleiner Chip mit mehreren Ein- und Ausgangspins. Sie können zum Beispiel Code schreiben, der einen Ausgang auf HIGH oder LOW setzt. Schließen Sie an diesen Ausgang eine Leuchtdiode (LED) an, geht sie an oder aus, je nachdem, ob der Ausgang HIGH oder LOW ist.

Das ist wirklich faszinierend, denn so steuern Sie mit Code Dinge in der realen Welt!

Und Sie sind nicht auf blinkende LEDs beschränkt. Sie können Ihre eigene Fernbedienung bauen. Oder ein Radar anschließen, das Ihre Atmung erkennt. Oder fast alles andere, was Ihnen einfällt.

Der Unterschied zwischen einem Arduino und einem einzelnen Mikrocontroller: Auf dem Arduino-Board sind weitere Bauteile vorhanden, sodass Sie es direkt an den USB-Anschluss Ihres Computers stecken können. Dazu gibt es eine Software, mit der das Schreiben und Hochladen von Code kinderleicht ist.

Sie können zum Beispiel mit nur 7 Zeilen Code ein Oszilloskop bauen.

Arduino ist bewusst sehr einfach gehalten, auch für Menschen ohne technische Vorkenntnisse. Weil sich damit aber so schnell und leicht ein funktionierender Prototyp aufbauen lässt, ist es auch für Profis ein äußerst nützliches Werkzeug.

## Arduino-Grundlagen

Um Ihren Arduino zu programmieren, schreiben Sie C++-Code in der Arduino IDE, kompilieren ihn und laden ihn auf das Arduino-Board hoch.

Der Code, den Sie schreiben und auf Ihren Arduino hochladen, ist grundsätzlich so aufgebaut:

![Grundstruktur eines Arduino-Programms](/arduino/components/codesimple.png)


Die Funktion setup() wird bei jedem Einschalten des Arduino einmal ausgeführt. Hier richten Sie alles ein, was Ihr Programm braucht, zum Beispiel welche Pins Eingänge und welche Ausgänge sein sollen.

Die Funktion loop() startet, sobald setup() fertig ist, und läuft immer wieder von vorn, bis Sie die Stromversorgung des Arduino abschalten.

![Arduino-Code in der Arduino IDE](/arduino/components/ide.png)

## *Ein- und Ausgänge*

Ein- und Ausgänge sind Pins am Arduino, über die Informationen in den Arduino gelangen (Eingang) oder mit denen Sie außerhalb des Arduino etwas auslösen (Ausgang).

Wenn Sie zum Beispiel eine LED an einen Ausgang anschließen, können Sie sie mit dem Befehl digitalWrite() in Ihrem Programm ein- und ausschalten:

![Arduino-Code zum Ansteuern einer LED](/arduino/components/initializeide.png)

![Arduino-Board mit angeschlossener LED](/arduino/components/board2.png)

Sie können auch andere Dinge anschließen: einen Summer, um Töne zu erzeugen, oder einen Motor, um etwas zu bewegen. So kann der Arduino in der realen Welt etwas bewirken.

Über Eingänge erfahren Sie, was in der realen Welt geschieht. Mit dem Befehl digitalRead() prüfen Sie zum Beispiel, ob ein Taster gedrückt ist. Oder Sie messen die Raumtemperatur, indem Sie einen Temperatursensor anschließen und den Befehl analogRead() verwenden.

Wenn Sie Ein- und Ausgänge mit einfachen Logikbefehlen verbinden, können Sie Abläufe automatisieren. Zum Beispiel kann eine Laser-Lichtschranke erkennen, ob jemand durch eine Tür geht, und ein Klingelton meldet dem Verkaufspersonal, dass gerade Kundschaft eingetreten ist.

## Überblick über die Arduino-Boards

![Gängige Arduino-Boards](/arduino/components/component_type_arduino.png)

Es gibt viele verschiedene Arduino-Boards. Zum Zeitpunkt der Erstellung dieses Textes sind im offiziellen Arduino-Shop 52 verschiedene Boards erhältlich. Für den Einstieg empfehle ich meist den UNO oder den Leonardo. Beide sind mehr oder weniger gleichwertig, der Leonardo hat jedoch einige zusätzliche USB-Funktionen.

Falls Sie besondere Anforderungen haben, etwa viele Ein-/Ausgänge, WLAN, mehr Rechenleistung oder ein kleines Board, finden Sie hier einen Überblick über die wichtigsten Arduino-Boards:

### **Arduino UNO**

Das ist das „klassische“ Arduino-Board, mit dem die meisten anfangen. Seine Bauform ist praktisch, und Sie können Bauteile leicht mit Steckbrücken über ein Breadboard anschließen.

Es hat 14 digitale Ein-/Ausgangspins (davon 6 als PWM-Ausgänge nutzbar), 6 analoge Eingänge, einen USB-Anschluss und eine Buchse für die Stromversorgung.

Es basiert auf dem Mikrocontroller ATmega328P, der keine eigene USB-Schnittstelle besitzt. Stattdessen übernimmt ein zweiter Prozessor die USB-Seriell-Wandlung und verbindet den Mikrocontroller mit dem USB-Anschluss des Computers.


![Arduino-UNO-Board](/arduino/components/board.png)

### **Arduino Leonardo**

Der Arduino Leonardo sieht aus wie der UNO und ist ihm in vielem ähnlich. Da er aber auf dem ATmega32u4 basiert, hat er den Vorteil einer eingebauten USB-Schnittstelle. Er kann sich daher als Computer-Peripherie wie Maus oder Tastatur ausgeben und eignet sich besonders für Projekte, die direkt mit einem Computer zusammenarbeiten.

### **Arduino Micro**

Der Micro ist im Grunde eine kleinere Ausgabe des Leonardo. Wenn Sie ein Board mit USB-Funktionen brauchen, das wenig Platz einnimmt, ist er die richtige Wahl. Dank seiner geringen Größe ist er ideal für kompakte Projekte.

### **Arduino Nano**

*Der Nano ist im Grunde eine kleinere Ausgabe des UNO.*

Wie der Micro passt er auf ein Breadboard: Seine zwei Pinreihen entsprechen dem üblichen Rastermaß. So lassen sich Prototypen leicht und ohne Löten aufbauen.

### **Arduino Mega**

Wenn Sie mehr Ein- und Ausgangspins möchten, nehmen Sie einen Arduino Mega. Er basiert auf dem Mikrocontroller ATmega2560 und ist für Projekte gedacht, die mehr I/O-Leitungen, mehr Programmspeicher und mehr RAM benötigen.

Er hat 54 digitale Ein-/Ausgangspins (davon 15 als PWM-Ausgänge nutzbar), 16 analoge Eingänge, 4 UARTs (serielle Hardware-Schnittstellen), einen USB-Anschluss und eine Buchse für die Stromversorgung.

Der Mega ist hervorragend für komplexe Projekte mit mehreren Sensoren, großen Datenmengen oder beidem, zum Beispiel Robotik, große LED-Installationen oder umfangreiche Datenaufzeichnung.

### **Arduino Due**

Der Arduino Due basiert auf einem 32-Bit-ARM-Prozessor. Er hat genauso viele digitale Ein-/Ausgangspins wie der Arduino Mega, ist aber deutlich leistungsfähiger.

Er hat 54 digitale Ein-/Ausgangspins (davon 12 als PWM-Ausgänge nutzbar), 12 analoge Eingänge, 4 UARTs (serielle Hardware-Schnittstellen), einen 84-MHz-Takt, einen USB-OTG-fähigen Anschluss, 2 DACs (Digital-Analog-Wandler), 2 TWI-Schnittstellen, eine Buchse für die Stromversorgung, eine SPI-Stiftleiste und eine JTAG-Stiftleiste.

Der Due ist perfekt für anspruchsvollere Anwendungen, die schnelle Verarbeitung, aufwendige Berechnungen oder hochgenaue Analogmessungen erfordern.

### **Arduino Giga**

Der Arduino GIGA R1 WiFi ist ein neues Board, etwa so groß wie Mega und Due, aber mit einigen besonderen Extras.

Er beherrscht WLAN und Bluetooth und lässt sich daher leicht mit anderen Geräten oder dem Internet verbinden.

Außerdem hat er zwei Mikrocontroller-Kerne statt einem. Einer läuft mit 480 MHz, der andere mit 240 MHz, und beide können miteinander kommunizieren. Sie könnten also zwei Programmiersprachen gleichzeitig nutzen: Arduino und MicroPython.

Dazu kommen einige zusätzliche Anschlüsse, die den Aufbau Ihres Projekts erleichtern: ein USB-A-Anschluss, eine 3,5-mm-Buchse (wie für Kopfhörer), ein USB-C-Anschluss, ein JTAG-Anschluss und ein Kameraanschluss.


### **Arduino MKR**

Die MKR-Familie besteht aus Boards und Zubehörteilen, die sich beliebig kombinieren lassen, um ohne zusätzliche Verdrahtung tolle Projekte zu bauen. Jedes Board (außer dem MKR Zero) hat ein eigenes Funkmodul für WLAN, Bluetooth, LoRa, Sigfox oder NB-IoT.

### **Arduino Portenta**

Der Arduino Portenta ist ein Board für anspruchsvolle Aufgaben.

Er eignet sich perfekt für Industrieanwendungen, aufwendige Berechnungen und die Steuerung von Robotern. Das Hauptboard, der Portenta H7, hat einen Dual-Core-Prozessor, der auch fordernde Aufgaben sehr gut bewältigt.

Er hat WLAN und Bluetooth und kann sich mit einem passenden Erweiterungsboard sogar mit Mobilfunknetzen verbinden.

### Weitere Arduino-Tutorials

- [Grundlagen der Arduino-Programmierung](/component/arduino)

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
