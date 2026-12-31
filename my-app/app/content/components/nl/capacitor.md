title: Wat is een condensator? Soorten, werking en symbolen
description: Begrijp hoe condensatoren elektrische energie opslaan in een elektrisch veld. Ontdek de verschillende soorten, diëlektrische materialen en schemasymbolen.
image: /component_all_capacitor.png

# Condensator

Een condensator is een passief elektronisch component dat elektrische energie opslaat in een elektrisch veld. Hij werkt als een reservoir voor elektriciteit en bestaat uit twee geleidende platen (elektroden), gescheiden door een isolerend materiaal (het diëlektricum). Zet je een spanning over de twee platen, dan hopen zich op beide platen tegengestelde ladingen op en ontstaat er een elektrisch veld.  

Er zijn verschillende soorten condensatoren, die verschillen in opbouw en werking. Bekijk hieronder de soorten met de bijbehorende symbolen.  
![Verschillende soorten condensatoren, met een andere opbouw en werking](/componentOpen/types_of_capacitors.png)

**Werking:**  
*Laden:* Als er een spanning wordt aangelegd, hopen elektronen zich op één plaat op, die daardoor negatief geladen wordt. De andere plaat verliest elektronen en wordt positief geladen.  
*Ontladen:* Als de spanning wegvalt, kan de condensator de opgeslagen energie weer afgeven.  

## Belangrijkste eigenschappen:
*Capaciteit (C):* Uitgedrukt in farad (F). Ze geeft aan hoeveel lading de condensator bij een bepaalde spanning kan opslaan. De capaciteit hangt af van de oppervlakte van de platen, hun onderlinge afstand en de aard van het diëlektricum.  
*Nominale spanning:* De maximale spanning die de condensator verdraagt zonder risico op doorslag (falen van het diëlektricum).  

**Toepassingen:**  
- **Filteren:** In voedingen, om de spanning af te vlakken.  
- **Energieopslag:** In elektronische schakelingen, om direct vermogen te leveren.  
- **Koppelen en ontkoppelen:** Om gelijkstroom (DC) te blokkeren en wisselstroom (AC) door te laten.  
- **Timing:** In tijdschakelingen (zoals oscillatoren).  

## Soorten

## Gepolariseerd:

### **Elektrolytische condensator (elco)**
![Een elektrolytische condensator is een gepolariseerde condensator met een elektrolyt](/componentOpen/electrolytic_cap.png)

Een elektrolytische condensator, kortweg elco, is een gepolariseerde condensator die een (vloeibaar of vast) elektrolyt als een van zijn elektroden gebruikt om een hoge capaciteit in een klein formaat te bereiken. Het is een van de meest gebruikte condensatoren in de elektronica, vooral in schakelingen die een grote capaciteit vragen. Elco's bieden een hoge capaciteit (van microfarad (µF) tot farad (F)), maar hebben een beperkte nominale spanning.  

*Toepassingen:*  
 *Voedingsfiltering:* Om de gelijkspanning na het gelijkrichten af te vlakken (bijv. C1).
 ![Schema van voedingsfiltering: de gelijkspanning na het gelijkrichten afvlakken](/componentOpen/diodebridge.png)
 *AC-koppeling:* In audioschakelingen, om DC te blokkeren en AC-signalen door te laten.  
 *Energieopslag:* In schakelingen die een hoge capaciteit vragen.  

**Let op:**  
*Omgekeerde polariteit:* Verkeerd om aansluiten kan de condensator ernstig beschadigen, elektrolyt laten lekken of zelfs een explosie veroorzaken.  
*Levensduur:* Elco's hebben een beperkte levensduur, vooral bij hoge temperaturen.  

---  

## Niet-gepolariseerd:  

### **1. Keramische condensator**


  - Het diëlektricum is van keramiek, een niet-geleidend materiaal.  
  - Ze zijn meestal klein en goedkoop.
  
**Eigenschappen:**

  - *Niet-gepolariseerd:* Kan in beide richtingen worden aangesloten.  
  - *Lage capaciteit:* Meestal van picofarad (pF) tot microfarad (µF).  
  - *Gedrag bij hoge frequenties:* Uitstekend, dankzij de lage inductie.  
  - *Thermische stabiliteit:* Zeer stabiel bij C0G/NP0-typen, minder bij X7R- en Y5V-typen.
  
 **Toepassingen:**  
  - Ontkoppeling in digitale schakelingen.  
  - Hoogfrequentfiltering.  
  - RF-schakelingen (radiofrequentie).  
*Nadelen:*
  - Lage capaciteit vergeleken met elco's.  
  - De capaciteit daalt onder gelijkspanning, behalve bij C0G/NP0-typen.  

---  

### **2. Filmcondensator**

*Beschrijving:*
   Het diëlektricum is een kunststoffolie (polyester, polypropyleen, polycarbonaat enz.).  
   De elektroden bestaan vaak uit metaal dat op de folie is opgedampt.  
*Eigenschappen:*  
  - Niet-gepolariseerd: bruikbaar in AC- en DC-schakelingen.  
  - Gemiddelde capaciteit: van nanofarad (nF) tot microfarad (µF).  
  - Lage verliezen: uitstekende stabiliteit en weinig energieverlies.  
  - Lange levensduur: zeer betrouwbaar en duurzaam.  
 **Toepassingen:**  
  - Audiofiltering (hoge geluidskwaliteit).  
  - Koppelen en ontkoppelen in analoge schakelingen.  
  - Vermogensschakelingen (polypropyleen voor hoge spanning).  
 **Nadelen:**  
  - Groter dan keramische condensatoren met een vergelijkbare capaciteit.  
  - Duurder dan keramische condensatoren.  

---  

### **3. Variabele condensator**  
- **Beschrijving:**  
  - De capaciteit van deze condensatoren is instelbaar, met de hand of elektronisch.  
  - Ze bestaan vaak uit beweegbare metalen platen (rotor) en vaste platen (stator), gescheiden door een diëlektricum (lucht, keramiek enz.).  
- **Eigenschappen:**  
  - Instelbare capaciteit: varieert met de stand van de platen.  
  - Capaciteitsbereik: meestal van enkele picofarad (pF) tot een paar honderd pF.  
  - Niet-gepolariseerd: bruikbaar in AC- en DC-schakelingen.  
- **Toepassingen:**  
  - Afstemmen op een zender in radio's (oude kristalontvangers of transistorradio's).  
  - RF-afstemkringen in de elektronica.  
- **Nadelen:**  
  - Mechanisch kwetsbaar (bij handbediende modellen).  
  - Beperkte capaciteit vergeleken met andere soorten.  

---  

### **De waarde aflezen**

**Keramische condensatoren:**
 ![De waarde van keramische condensatoren aflezen](/componentOpen/capacitor_decodage.png)
Waarde ontcijferen → gebruik een **calculator**.
### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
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
