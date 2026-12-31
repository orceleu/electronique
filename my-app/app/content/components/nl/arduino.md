title: Wat is Arduino? Microcontrollergids voor beginners
description: Aan de slag met Arduino-boards. Ontdek hoe eenvoudig je elektronica programmeert, code schrijft en je allereerste microcontrollerprojecten bouwt.
image: /arduino/components/board.png

# Wat is Arduino en hoe begin je ermee?

Arduino is een microcontrollerboard waarmee je heel eenvoudig elektronica programmeert. Het is een toegankelijke manier om met microcontrollers te beginnen en ik raad het van harte aan: je duikt meteen in de code en krijgt vanaf het begin iets werkend.

Je kunt er eenvoudige dingen mee bouwen, zoals een knipperende LED, maar ook geavanceerde projecten zoals een robot die met internet verbonden is. Met Arduino maak je gemakkelijk heel gave elektronicaprojecten zonder eerst een berg theorie te leren. En het is leuk!

Het board heeft verschillende in- en uitgangen, die je aanstuurt met eenvoudige opdrachten in een programma dat je op je computer schrijft.

![Arduino-board](/arduino/components/board.png)

## Waar wordt Arduino voor gebruikt?

Arduino is een board met een microcontroller die je eenvoudig programmeert vanuit de Arduino IDE.

Een microcontroller is een kleine chip met een aantal ingangs- en uitgangspinnen. In je code kun je bijvoorbeeld een uitgang HIGH of LOW maken. Sluit je op die uitgang een lichtgevende diode (LED) aan, dan gaat de LED aan of uit, afhankelijk van of de uitgang HIGH of LOW is.

Dat is heel bijzonder, want het betekent dat je met code dingen in de echte wereld kunt aansturen!

En het blijft niet bij knipperende LED's. Je kunt je eigen afstandsbediening bouwen. Of een radar aansluiten die je ademhaling detecteert. Of zo'n beetje alles wat je verder kunt bedenken.

Het verschil tussen een Arduino en een losse microcontroller is dat op het Arduino-board extra componenten zitten, zodat je het rechtstreeks op de USB-poort van je computer kunt aansluiten. Bovendien hoort er software bij waarmee je heel gemakkelijk code schrijft en uploadt.

Zo kun je met slechts 7 regels code een oscilloscoop bouwen.

Arduino is ontworpen om heel gebruiksvriendelijk te zijn, ook voor mensen zonder technische achtergrond. Maar omdat je er zo snel en eenvoudig een werkend prototype mee maakt, is het ook voor professionals een bijzonder handig hulpmiddel.

## De basis van Arduino

Om je Arduino te programmeren schrijf je C++-code in de Arduino IDE. Daarna compileer je die code en upload je haar naar het Arduino-board.

De basisstructuur van de code die je schrijft en naar je Arduino uploadt, ziet er zo uit:

![Basisstructuur van Arduino-code](/arduino/components/codesimple.png)


De functie setup() wordt één keer uitgevoerd, telkens als je de Arduino inschakelt. Hier stel je alles in wat je programma nodig heeft, zoals welke pinnen ingangen en welke uitgangen zijn.

De functie loop() start zodra setup() klaar is en wordt steeds opnieuw uitgevoerd, totdat je de voeding van je Arduino uitschakelt.

![Arduino-code in de Arduino IDE](/arduino/components/ide.png)

## *Ingangen en uitgangen*

Ingangen en uitgangen zijn pinnen op de Arduino waarmee je informatie de Arduino in haalt (ingang) of buiten de Arduino iets laat gebeuren (uitgang).

Sluit je bijvoorbeeld een LED aan op een uitgang, dan kun je het licht aan- en uitzetten met de opdracht digitalWrite() in je programmacode:

![Arduino-code om een uitgang in te stellen en aan te sturen](/arduino/components/initializeide.png)

![Arduino-board met aangesloten LED](/arduino/components/board2.png)

Je kunt ook andere dingen aansluiten: een zoemer om geluid te maken of een motor om iets te laten bewegen. Zo kan de Arduino in de echte wereld iets "doen".

Ingangen gebruik je om informatie te krijgen over wat er in de echte wereld gebeurt. Met de opdracht digitalRead() controleer je bijvoorbeeld of een knop is ingedrukt. Of je meet de temperatuur in de kamer door een temperatuursensor aan te sluiten en de opdracht analogRead() te gebruiken.

Door ingangen en uitgangen te combineren met wat eenvoudige logica laat je dingen automatisch gebeuren. Denk aan een laserstraal die detecteert dat iemand door een deur loopt, waarna een dingdong de verkoper laat weten dat er een klant binnenkomt.

## Overzicht van de Arduino-boards

![Veelgebruikte typen Arduino-boards](/arduino/components/component_type_arduino.png)

Er zijn veel verschillende Arduino-boards. Op het moment van schrijven zijn er 52 verschillende boards verkrijgbaar in de officiële Arduino-winkel. Meestal raad ik aan om Arduino te leren met de UNO of de Leonardo. Die zijn min of meer gelijkwaardig, maar de Leonardo heeft een paar extra USB-functies.

Heb je speciale wensen, zoals veel in- en uitgangen, WiFi, meer rekenkracht of een klein board? Hieronder vind je een overzicht van de belangrijkste Arduino-boards:

### **Arduino UNO**

Dit is het "klassieke" Arduino-board waarmee de meeste mensen beginnen. Het formaat is prettig om mee te werken en je legt met jumperdraden eenvoudig verbindingen naar een breadboard om componenten aan te sluiten.

Het heeft 14 digitale in-/uitgangspinnen (waarvan er 6 als PWM-uitgang te gebruiken zijn), 6 analoge ingangen, een USB-aansluiting en een voedingsaansluiting.

Het is gebaseerd op de microcontroller ATmega328P, die zelf geen ingebouwde USB-communicatie heeft. Daarom zorgt een tweede processor voor de omzetting van USB naar serieel, zodat de microcontroller met de USB-poort van de computer verbonden is.


![Arduino UNO-board](/arduino/components/board.png)

### **Arduino Leonardo**

De Arduino Leonardo ziet eruit als de UNO en lijkt er in veel opzichten op. Maar doordat hij op de ATmega32u4 is gebaseerd, heeft hij het voordeel van ingebouwde USB-communicatie. Daardoor kan hij randapparatuur zoals een muis of toetsenbord nabootsen, wat vooral handig is voor projecten met directe interactie met een computer.

### **Arduino Micro**

De Micro is in feite een kleinere versie van de Leonardo. Heb je een board met USB-functies nodig dat weinig ruimte inneemt, dan is dit de juiste keuze. Door het kleine formaat is hij ideaal voor compacte projecten.

### **Arduino Nano**

*De Nano is in feite een kleinere versie van de UNO.*

Net als de Micro is hij gemaakt om in een breadboard te passen: hij heeft twee rijen pinnen met dezelfde steek als een standaard breadboard. Zo bouw je gemakkelijk prototypes zonder te solderen.

### **Arduino Mega**

Wil je meer in- en uitgangspinnen, neem dan een Arduino Mega. Dit board is gebaseerd op de microcontroller ATmega2560 en ontworpen voor projecten die meer I/O-lijnen, meer programmageheugen en meer RAM vragen.

Het heeft 54 digitale in-/uitgangspinnen (waarvan er 15 als PWM-uitgang te gebruiken zijn), 16 analoge ingangen, 4 UART's (hardwarematige seriële poorten), een USB-aansluiting en een voedingsaansluiting.

De Mega is ideaal voor complexe projecten met meerdere sensoren, grote hoeveelheden gegevens of allebei. Denk aan robotica, grote LED-installaties of uitgebreide datalogging.

### **Arduino Due**

De Arduino Due is gebaseerd op een 32-bits ARM-processor. Hij heeft evenveel digitale in-/uitgangspinnen als de Arduino Mega, maar is veel krachtiger.

Hij heeft 54 digitale in-/uitgangspinnen (waarvan er 12 als PWM-uitgang te gebruiken zijn), 12 analoge ingangen, 4 UART's (hardwarematige seriële poorten), een klok van 84 MHz, een aansluiting met USB OTG, 2 DAC's (digitaal naar analoog), 2 TWI-bussen, een voedingsaansluiting, een SPI-header en een JTAG-header.

De Due is perfect voor veeleisende toepassingen met snelle verwerking, complexe berekeningen of zeer nauwkeurige analoge metingen.

### **Arduino Giga**

De Arduino GIGA R1 WiFi is een nieuw board van ongeveer hetzelfde formaat als de Mega en de Due, maar met een aantal bijzondere extra's.

Het heeft zowel Wi-Fi als Bluetooth, zodat je het gemakkelijk met andere apparaten of met internet verbindt.

De microcontroller heeft bovendien twee kernen in plaats van één. De ene draait op 480 MHz en de andere op 240 MHz, en ze kunnen met elkaar communiceren. Je kunt dus twee programmeertalen tegelijk gebruiken: Arduino en MicroPython.

Het board heeft ook een paar extra aansluitingen die het bouwen van je project makkelijker maken: een USB-A-connector, een 3,5mm-jack (zoals voor een hoofdtelefoon), een USB-C-connector, een JTAG-connector en een cameraconnector.


### **Arduino MKR**

De MKR-familie is een reeks boards en andere onderdelen die je vrij kunt combineren om leuke projecten te maken zonder extra bedrading. Elk board (behalve de MKR Zero) heeft een speciale radiomodule waarmee het verbinding maakt via Wi-Fi, Bluetooth, LoRa, Sigfox of NB-IoT.

### **Arduino Portenta**

De Arduino Portenta is een board voor zware taken.

Het is perfect voor industriële toepassingen, complexe berekeningen en het aansturen van robots. Het belangrijkste board, de Portenta H7, heeft een dualcoreprocessor die veeleisende taken heel goed aankan.

Het heeft Wi-Fi en Bluetooth, en sommige versies kunnen zelfs verbinding maken met mobiele netwerken.

### Meer Arduino-tutorials

- [De basis van programmeren met Arduino](/component/arduino)

 ### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Spoel.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Spanningsregelaar.](/component/regulator)
- [Diode.](/component/diode)
- [Transformator.](/component/transformer)
- [Keramische resonator.](/component/ceramic-resonator)
- [Relais.](/component/relay)
- [Zekering.](/component/fuse)
- [Electretmicrofoon.](/component/electret-micro)
- [Kwartskristal.](/component/quartz)
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [TDA3886 (audio-IC).](/component/tda3886)
- [LM386 (audio-IC).](/component/lm386)
