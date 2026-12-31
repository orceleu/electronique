title: Wat is elektrische weerstand? Soorten en kleurcode
description: Leer wat elektrische weerstand is, hoe weerstand de stroom beperkt en hoe je de wet van Ohm toepast in elektronische schakelingen.
image: /component_all_resistance.png

# Het begrip weerstand
Weerstand is de tegenwerking die een schakeling aan de elektrische stroom biedt. Ze beperkt de stroom: hoe hoger de weerstand, hoe moeilijker de stroom (uitgedrukt in ampère, A) kan lopen. De wet van Ohm (V = R × I) laat dit principe perfect zien. Je kunt het zo begrijpen: hoe groter de weerstand (R), hoe hoger de spanning (V) die nodig is om een bepaalde stroom (I) te laten lopen.
  ![Cartoon over volt, ampère en ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Eenvoudig gezegd is een weerstand een elektronisch component dat de elektrische stroom beperkt.
In de schakeling hieronder zie je dat de stroom er bij een hogere weerstand moeilijker doorheen komt, waardoor de LED minder fel brandt. Zonder weerstand zou de LED gewoon doorbranden.

 ![Weerstand is de tegenwerking die een schakeling aan de elektrische stroom biedt](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Let op: weerstanden hebben geen polariteit.**
Er zijn verschillende soorten weerstanden, die verschillen in vorm en werking. Bekijk hieronder de soorten met de bijbehorende symbolen:
 ![Verschillende soorten weerstanden](/componentOpen/resistance_type_img.png)
## Vaste weerstand.
Een vaste weerstand is een passief elektronisch component met een constante weerstandswaarde die je niet kunt veranderen. Hij is ontworpen om de elektrische stroom in een schakeling een precieze tegenwerking te bieden en beperkt zo de elektronenstroom volgens de wet van Ohm (V = R × I). Vaste weerstanden worden veel gebruikt om stroom te begrenzen, spanningen te delen of andere elektronische componenten te beschermen.
Belangrijkste eigenschappen:
- *1. Vaste waarde:* De weerstand wordt bij de productie bepaald en verandert niet.  
- *2. Nauwkeurigheid:* De waarde in ohm (Ω) wordt vaak aangegeven met een kleurcode of een getal.  

- *3. Toepassingen:* Gebruikt in bijna alle elektronische schakelingen, van huishoudelijke apparaten tot industriële systemen.  
Er zijn verschillende soorten vaste weerstanden, elk met eigen eigenschappen voor bepaalde toepassingen.
**Dit zijn de belangrijkste soorten:**  
- *3, 4, 5 of 6 kleurringen*  
- *Keramisch*  
- *SMD (Surface Mount Device) enz.*  

De weerstandsreeksen E6, E12, E24, E48, E96 en E192 horen bij de gestandaardiseerde waardereeksen uit de norm IEC 60063. Ze bestaan uit genormaliseerde weerstandswaarden die logaritmisch zijn verdeeld, om een waardebereik met een bepaalde nauwkeurigheid te dekken. Hieronder wordt elke reeks uitgelegd:  
### E6-reeks.  
- *Nauwkeurigheid:* ±20%  
- *Aantal waarden per decade:* 6  
- *Waarden:* 1,0; 1,5; 2,2; 3,3; 4,7; 6,8  
- *Gebruik:* Algemene toepassingen waarvoor geen hoge nauwkeurigheid nodig is.  

### E12-reeks.  
- *Nauwkeurigheid:* ±10%  
- *Aantal waarden per decade:* 12  
- *Waarden:* 1,0; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2  
- *Gebruik:* Gangbare schakelingen waarvoor een gemiddelde nauwkeurigheid volstaat.  

### E24-reeks.  
- *Nauwkeurigheid:* ±5%.  
- *Aantal waarden per decade:* 24  
### E48-reeks.  
- *Nauwkeurigheid:* ±2%.  
### E96-reeks  
- *Nauwkeurigheid:* ±1%.  
### E192-reeks  
- *Nauwkeurigheid:* ±0,5%, ±0,25% of beter  

 **4. Kleurcodetabel voor weerstanden:**  
*Met onze calculator bereken je de waarden heel eenvoudig.*

 [Naar de kleurcodecalculator (kleurcode vinden).](/calc/resistance-to-color)

 of

 [Naar de kleurcodecalculator (waarde vinden).](/calc/resistor-code)
  ![Kleurcodetabel voor weerstanden met 4 ringen](/Resistor_4_band_Table.png)

 ![Kleurcodetabel voor weerstanden met 4, 5 en 6 ringen](/resistor_4_5_6_bands.png)

### Keramische en draadgewonden weerstanden:
Keramische en draadgewonden weerstanden kunnen meer warmte afvoeren. De waarde staat er meestal rechtstreeks op gedrukt.



### SMD-weerstanden:
Een SMD-weerstand (Surface Mount Device) is een elektronisch component dat rechtstreeks op het oppervlak van een printplaat (PCB) wordt gemonteerd, zonder doorgaande gaten. SMD-weerstanden worden in moderne elektronica veel gebruikt vanwege hun kleine formaat, de eenvoudige automatische montage en hun prestaties.  



### *Formules voor serie- en parallelschakeling:*
- **Serieschakeling:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Parallelschakeling:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Variabele weerstanden:

Hieronder vallen:  

**Potentiometers:**
Een potentiometer is een elektronisch component waarmee je een weerstand traploos instelt. Hij wordt vaak gebruikt om bijvoorbeeld het geluidsvolume, de helderheid van een scherm of het toerental van een motor te regelen.  

**Thermistors:**
Thermistors zijn elektronische componenten waarvan de weerstand met de temperatuur varieert. Ze worden gebruikt om in allerlei systemen de temperatuur te meten of te regelen, of temperatuurschommelingen te compenseren.  

**Fotoweerstanden (LDR's):**
Fotoweerstanden, ook wel LDR's (Light Dependent Resistors) of fotogeleidende cellen genoemd, zijn elektronische componenten waarvan de weerstand met de lichtsterkte varieert. Ze worden veel gebruikt om licht te detecteren en zitten vaak in automatische verlichtingsregelingen.  


**MOV's (metaaloxidevaristors):**
MOV's (Metal Oxide Varistors) zijn elektronische componenten die schakelingen tegen kortstondige overspanningen beschermen. Ze werken als "bliksemafleiders" voor elektronische apparatuur: ze vangen spanningspieken op en voorkomen schade aan gevoelige componenten. Hieronder vind je een uitgebreide uitleg van hun werking, eigenschappen en toepassingen.  

*Werking:*
Een MOV is een niet-lineair component waarvan de weerstand afhangt van de aangelegde spanning:  
- *Onder normale omstandigheden:* De MOV heeft een zeer hoge weerstand en laat slechts een verwaarloosbare stroom door.  
- *Bij een overspanning:* Als de spanning een bepaalde drempel (de doorslagspanning) overschrijdt, daalt de weerstand van de MOV sterk. Er gaat dan stroom lopen, die de energie van de overspanning afvoert.  

Als de overspanning is afgevoerd, keert de MOV terug naar zijn begintoestand, mits de overspanning zijn maximale belastbaarheid niet heeft overschreden.

### *Bekijk ook andere componenten:*
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diode.](/component/diode)
- [Thyristor.](/component/thyristor)
- [Spoel.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Spanningsregelaar.](/component/regulator)
- [Hall-sensor.](/component/hallSensor)
- [Diac-triac.](/component/diac)
- [Transformator.](/component/transformer)
- [Keramische resonator.](/component/ceramic-resonator)
- [Relais.](/component/relay)
- [Zekering.](/component/fuse)
- [Electretmicrofoon.](/component/electret-micro)
- [Kwartskristal.](/component/quartz)
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [LM386 (audio-IC).](/component/lm386)
- [TDA3886 (audio-IC).](/component/tda3886)
- [74HCxx (logica-IC).](/component/serie74hcxx)
