title: Wat is een relais en hoe werkt het? NO, NC en SPDT
description: Ontdek elektromechanische en elektronische relais. Leer hoe een stuurkring op lage spanning veilig apparaten met groot vermogen schakelt.
image: /component_relais.png

# Relais  
Een relais is een elektromechanische of elektronische schakelaar waarmee je een kring met groot vermogen (of hoge spanning) bedient via een stuurkring met klein vermogen (of lage spanning). Met andere woorden: het is een tussenschakel waarmee een kleine stroom een veel grotere stroom stuurt.  

Om een relais goed te begrijpen, bekijken we de basisprincipes, de soorten, de werking, de belangrijkste eigenschappen en de toepassingen:  

## 1. **Basiswerking (elektromechanisch relais)**  
De meeste relais zijn elektromechanisch en werken op basis van elektromagnetisme. Ze bestaan uit de volgende onderdelen:  
- **Spoel (elektromagneet):** Een wikkeling van geleidend draad rond een ferromagnetische kern. Als er een elektrische stroom door de spoel loopt, wekt die een magnetisch veld op.  
- **Anker (beweegbaar contact):** Een beweegbaar deel (meestal van ferromagnetisch metaal) dat door het magnetische veld van de spoel wordt aangetrokken.  
- **Terugstelveer:** Een veer die het anker in de ruststand houdt als de spoel niet bekrachtigd is.  
- **Elektrische contacten:** De punten waarop de gestuurde kring wordt aangesloten. Er zijn doorgaans twee soorten contacten, plus een gemeenschappelijke aansluiting:  
  - **Normaal open (NO):** Deze contacten zijn open (de kring is onderbroken) als de spoel niet bekrachtigd is, en sluiten (de kring is gesloten) als de spoel bekrachtigd wordt en het anker aantrekt.  
  - **Normaal gesloten (NC):** Deze contacten zijn gesloten (de kring is gesloten) als de spoel niet bekrachtigd is, en openen (de kring is onderbroken) als de spoel bekrachtigd wordt en het anker aantrekt.  
  - **Gemeenschappelijk contact (COM):** Een aansluiting die, afhankelijk van de toestand van de spoel, met het NO- of het NC-contact is verbonden.  

**Werking stap voor stap:**  
1. **Stuurkring (laag vermogen):** Er wordt een kleine elektrische stroom door de relaisspoel gestuurd.  
2. **Opwekken van het magnetische veld:** De stroom door de spoel wekt een magnetisch veld rond de kern op.  
3. **Aantrekken van het anker:** Het magnetische veld trekt het anker aan en overwint de kracht van de terugstelveer.  
4. **Omschakelen van de contacten:** Door de beweging van het anker veranderen de contacten van toestand:  
   - Normaal open (NO) contacten sluiten, zodat er stroom door de gestuurde kring loopt.  
   - Normaal gesloten (NC) contacten openen en onderbreken de stroom in de gestuurde kring.  
5. **Terug naar de begintoestand:** Als de spoelstroom wordt uitgeschakeld, verdwijnt het magnetische veld. De terugstelveer brengt het anker weer in zijn oorspronkelijke positie en de contacten keren terug naar hun rusttoestand (NO open, NC gesloten).  

## 2. **Soorten relais**  
Er zijn veel verschillende relais, voor uiteenlopende toepassingen:  
- **Elektromechanische relais (EMR):** Het hierboven beschreven type, waarbij een elektromagneet mechanische contacten bedient. Ze zijn robuust en kunnen hoge stromen schakelen.  
- **Reedrelais:** Hebben hermetisch afgesloten contacten in een glazen buisje, vacuüm of gevuld met inert gas. Een externe elektromagneet bedient ze. Ze zijn snel, gaan lang mee en hebben een lage contactweerstand, maar zijn gevoeliger voor schokken en trillingen.  
- **Solid-state relais (SSR):** Hebben geen bewegende delen. Ze schakelen de stroom met halfgeleidercomponenten (zoals thyristors, TRIAC's of MOSFET's). Ze zijn sneller en stil, gaan langer mee en veroorzaken geen elektrische boog, maar kunnen een hogere spanningsval hebben en warmte produceren.  
- **Tijdrelais:** Hebben een (elektronisch, pneumatisch of thermisch) mechanisme dat een vertraging inbouwt voordat de contacten omschakelen na het in- of uitschakelen van de stuurstroom.  
- **Vermogensrelais:** Ontworpen om hoge stromen en spanningen te schakelen. Gebruikt in de industrie, auto's en huishoudelijke apparaten.  
- **Miniatuurrelais:** Klein en licht; gebruikt op PCB's om signalen met laag tot gemiddeld vermogen te schakelen.  
- **Beveiligingsrelais:** Detecteren in elektriciteitsnetten fouten (overstroom, onderspanning enz.) en laten vermogensschakelaars afschakelen om de apparatuur te beschermen.  
- **Autorelais:** Speciaal ontworpen voor de zware omstandigheden in auto's (trillingen, extreme temperaturen enz.).  

### 3. **Belangrijkste eigenschappen van relais**  
- **Spoelspanning:** De spanning die nodig is om de spoel te voeden en het relais in te schakelen. Gangbare spanningen zijn 5 V, 12 V, 24 V DC en 24 V, 110 V, 230 V AC.  
- **Spoelstroom:** De stroom die de spoel bij de opgegeven stuurspanning verbruikt.  
- **Spoelweerstand:** De elektrische weerstand van de spoelwikkeling.  
- **Contactbelastbaarheid (spanning):** De maximale spanning die de contacten veilig kunnen schakelen.  
- **Contactbelastbaarheid (stroom):** De maximale stroom die de contacten veilig kunnen schakelen. Let op: het schakelvermogen kan verschillen naargelang het type belasting (resistief, inductief, capacitief).  
- **Contactconfiguratie:** Geeft het aantal en het type contacten aan (NO, NC, COM). Gangbare aanduidingen zijn:  
  - **SPST (Single Pole Single Throw, enkelpolig aan/uit):** Eén contactset, normaal open (SPST-NO) of normaal gesloten (SPST-NC).  
  - **SPDT (Single Pole Double Throw, enkelpolig wissel):** Een gemeenschappelijk contact dat met een van twee andere contacten verbinding maakt (één NO en één NC).  
  - **DPST (Double Pole Single Throw, dubbelpolig aan/uit):** Twee contactsets die gelijktijdig schakelen, elk NO of NC.  
  - **DPDT (Double Pole Double Throw, dubbelpolig wissel):** Twee SPDT-contactsets die gelijktijdig schakelen.  
- **Inschakeltijd:** De tijd die de contacten nodig hebben om van toestand te veranderen nadat de spoel is bekrachtigd.  
- **Afvaltijd:** De tijd die de contacten nodig hebben om naar hun rusttoestand terug te keren nadat de spoelstroom is uitgeschakeld.  
- **Levensduur (mechanisch en elektrisch):** Het aantal schakelcycli dat het relais mechanisch (zonder belasting) en elektrisch (onder opgegeven belasting) haalt voordat het defect raakt.  
- **Diëlektrische sterkte:** De maximale spanning die het relais tussen zijn verschillende kringen (spoel en contacten) verdraagt zonder elektrische doorslag.  
- **Contactweerstand:** De elektrische weerstand tussen gesloten contacten, die zo laag mogelijk moet zijn om vermogensverlies te beperken.  

### 4. **Toepassingen van relais**  
Relais worden in uiteenlopende toepassingen gebruikt, waaronder:  
- **Industriële automatisering:** Aansturen van motoren, kleppen, transportbanden en andere industriële apparatuur.  
- **Auto's:** Schakelen van koplampen, startmotoren, claxons enz.  
- **Huishoudelijke apparaten:** Aansturen van verwarmingselementen en motoren in koelkasten, wasmachines enz.  
- **Telecommunicatie:** Routeren van signalen, schakelen van verbindingen.  
- **Beveiligingssystemen:** Activeren van alarmen, vergrendelen van deuren.  
- **Voedingen:** Schakelen van kringen, beveiliging tegen overbelasting.  
- **Vermogensinterfaces:** Laten logische schakelingen met laag vermogen (microcontrollers enz.) apparaten met groot vermogen aansturen.  
- **Elektrische beveiliging:** Opsporen en isoleren van fouten in elektriciteitsnetten.  

### **Voordelen van relais**  
- **Galvanische scheiding:** Elektrische scheiding tussen de stuurkring en de gestuurde kring, die beschermt tegen spanningspieken en massaproblemen.  
- **Hoog schakelvermogen:** Elektromechanische relais kunnen grote stromen en spanningen schakelen.  
- **Gebruiksgemak:** Vrij eenvoudig te begrijpen en in schakelingen op te nemen.  
- **Flexibele contactconfiguratie:** Verkrijgbaar met verschillende contactconfiguraties, voor uiteenlopende behoeften.  
- **Relatief lage kosten (bij eenvoudige elektromechanische relais).**  

### **Nadelen van relais**  
- **Beperkte schakelsnelheid (bij elektromechanische relais):** Bewegende delen hebben mechanische traagheid.  
- **Mechanische slijtage (bij elektromechanische relais):** Contacten kunnen in de loop van de tijd slijten, wat de levensduur beperkt.  
- **Hoorbaar geluid (bij elektromechanische relais):** De beweging van het anker geeft een klik.  
- **Elektrische boog (bij elektromechanische relais die inductieve belastingen schakelen):** Hiervoor zijn schakelingen nodig die de boog onderdrukken.  
- **Verbruik van de spoel:** De spoel heeft continu stroom nodig om het relais ingeschakeld te houden.  

### **Conclusie**  
Een relais is een essentieel component in veel elektrische en elektronische systemen: een betrouwbare en veelzijdige manier om kringen met groot vermogen te bedienen met stuursignalen van klein vermogen. Welk type relais je kiest, hangt af van de eisen van de toepassing op het gebied van stroom, spanning, snelheid, levensduur en gebruiksomgeving.  

---  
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
- [Zekering.](/component/fuse)
- [Electretmicrofoon.](/component/electret-micro)
- [Kwartskristal.](/component/quartz)
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [LM386 (audio-IC).](/component/lm386)
- [TDA3886 (audio-IC).](/component/tda3886)
- [74HCxx (logica-IC).](/component/serie74hcxx)
