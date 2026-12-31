title: Wat is een kwartskristal? Werking en oscillatoren
description: Ontdek hoe kwartskristallen met piëzo-elektriciteit nauwkeurige, stabiele kloksignalen opwekken voor microcontrollers en elektronische timers.
image: /component_all_quartz.png

# Kwartskristal

Een kwartskristal (kortweg kwarts) is een essentieel passief elektronisch component dat vooral dient om nauwkeurige en stabiele kloksignalen op te wekken in allerlei elektronische apparaten. Het maakt gebruik van piëzo-elektriciteit, een natuurkundige eigenschap van natuurlijke en synthetische kwartskristallen.

### 1. Wat is kwarts (het materiaal)?
- **Chemische samenstelling:** Kwarts is een kristallijne vorm van siliciumdioxide (SiO₂), een chemische verbinding van één siliciumatoom en twee zuurstofatomen. Het is een van de meest voorkomende mineralen op aarde.
- **Kristalstructuur:** Kwarts heeft een trigonale kristalstructuur, waaraan het zijn piëzo-elektrische eigenschappen dankt.
- **Piëzo-elektriciteit:** Dit is de belangrijkste eigenschap van kwarts voor elektronische toepassingen. Piëzo-elektriciteit, in 1880 ontdekt door de gebroeders Curie, is het vermogen van bepaalde materialen om een elektrische spanning op te wekken als reactie op mechanische belasting (direct piëzo-elektrisch effect) en, omgekeerd, mechanisch te vervormen als reactie op een aangelegde elektrische spanning (omgekeerd piëzo-elektrisch effect).

### 2. Werking van een kwartsresonator (kristaloscillator)
In de elektronica bedoelt men met een "kwarts" meestal een kwartskristalresonator: het onderdeel dat de frequentie van een oscillator bepaalt. Hij bestaat uit een dun plaatje kwartskristal dat nauwkeurig op maat is gezaagd en gepolijst, met een bepaalde oriëntatie ten opzichte van de kristallografische assen. Op de twee tegenoverliggende vlakken van dit plaatje zijn metalen elektroden (vaak goud of zilver) aangebracht.

## De werking combineert mechanische resonantie en piëzo-elektriciteit:
1. **Aanleggen van een wisselspanning:** Als er een wisselspanning op de elektroden van het kwarts staat, vervormt het kristal mechanisch door het omgekeerde piëzo-elektrische effect.
2. **Mechanische resonantie:** Het kwartsplaatje heeft natuurlijke mechanische trillingsfrequenties, die afhangen van de afmetingen, de vorm en de manier waarop het is gezaagd (de "snede" van het kristal). Komt de frequentie van de aangelegde spanning overeen met een van deze mechanische resonantiefrequenties, dan trilt het kristal met maximale amplitude.
3. **Opwekken van een wisselspanning:** De mechanische trilling van het kristal wekt op haar beurt een wisselspanning tussen de elektroden op, door het directe piëzo-elektrische effect. Deze spanning heeft dezelfde frequentie als de mechanische trilling.
4. **Elektrische resonantie:** Bij de mechanische resonantiefrequentie heeft het kwarts een zeer lage elektrische impedantie (serieresonantie) of een zeer hoge impedantie (parallelresonantie). Het gedraagt zich als een RLC-kring (weerstand-spoel-condensator) met een zeer hoge kwaliteitsfactor (Q). Door die hoge Q-factor is de resonantie zeer scherp en de bandbreedte zeer smal, waardoor je heel stabiele en nauwkeurige frequenties kunt opwekken.

### 3. Belangrijkste eigenschappen van een kwartsresonator
- **Resonantiefrequentie (f₀):** De frequentie waarbij het kristal het gemakkelijkst trilt, bepaald door de afmetingen en de snede. Gangbare frequenties lopen van enkele kilohertz (kHz) tot enkele honderden megahertz (MHz).
- **Frequentietolerantie:** Hoe dicht de resonantiefrequentie van het kristal bij de nominale waarde ligt, meestal uitgedrukt in delen per miljoen (ppm) of procent (%). Typische toleranties zijn ±10 ppm tot ±100 ppm.
- **Temperatuurstabiliteit:** De variatie van de resonantiefrequentie bij temperatuurveranderingen, uitgedrukt in ppm/°C. Verschillende kwartssneden (AT-snede, BT-snede enz.) hebben een verschillende temperatuurstabiliteit. De AT-snede wordt het meest gebruikt, vanwege haar goede stabiliteit rond kamertemperatuur.
- **Kwaliteitsfactor (Q):** Een maat voor de scherpte van de resonantie. Kwartskristallen hebben extreem hoge Q-factoren (10.000 tot enkele honderdduizenden) en dus een uitstekende frequentiestabiliteit.
- **Equivalente serieweerstand (ESR):** De effectieve interne weerstand van het kristal bij de resonantiefrequentie. Een lage ESR is gewenst, omdat die de energieverliezen in de oscillatorschakeling beperkt.
- **Belastingscapaciteit (CL):** De door de fabrikant opgegeven externe capaciteit waarbij de resonantiefrequentie is gegarandeerd. De oscillatorschakeling moet deze capaciteit aan het kristal aanbieden om de nominale frequentie te krijgen.
- **Bedrijfsmodus (serie of parallel):** Een kristal kan in serieresonantie werken (minimale impedantie, iets lagere frequentie) of in parallelresonantie (maximale impedantie, iets hogere frequentie). De oscillatorschakeling is ontworpen voor een van deze modi; de datasheet van het kristal vermeldt de modus en de bijbehorende belastingscapaciteit.
- **Veroudering:** Een langzame verandering van de resonantiefrequentie in de loop van de tijd, meestal uitgedrukt in ppm per jaar.

### 4. Toepassingen van kwarts
Kwartsresonatoren zijn dankzij hun nauwkeurige en stabiele frequentie overal in de elektronica te vinden. Toepassingen zijn onder meer:
- **Klokoscillatoren:** Leveren nauwkeurige kloksignalen in microcontrollers, microprocessors, computers, horloges, klokken en andere digitale schakelingen. De klok bepaalt de timing van alle bewerkingen.
- **Frequentiereferenties:** Leveren een stabiele referentiefrequentie voor radiozenders en -ontvangers, communicatiesystemen, meetinstrumenten en telecomapparatuur.
- **Kwartsfilters:** Worden in signaalverwerking gebruikt voor zeer selectieve filters met een smalle bandbreedte, vooral in radiofrequente (RF) toepassingen.
- **Sensoren:** De piëzo-elektriciteit van kwarts wordt ook benut in bepaalde sensoren die druk, kracht, versnelling en andere natuurkundige grootheden meten. Kwartsdruksensoren gebruiken bijvoorbeeld de verandering van de resonantiefrequentie van het kristal onder mechanische belasting.
- **Timers en chronometers:** De frequentiestabiliteit van kwarts maakt zeer nauwkeurige timers en chronometers mogelijk.

### 5. Voordelen van kwartsresonatoren
- **Zeer nauwkeurige en stabiele frequentie:** Hun hoge Q-factor geeft een uitstekende stabiliteit vergeleken met LC- of RC-schakelingen.
- **Weinig gevoelig voor spannings- en temperatuurschommelingen (bij bepaalde sneden):** De temperatuur beïnvloedt de frequentie een beetje, maar sommige kwartssneden zijn ontworpen om dit effect binnen een bepaald temperatuurbereik zo klein mogelijk te houden.
- **Relatief lage kosten:** Voor veel gangbare toepassingen zijn kwartskristallen voordelig.
- **Klein formaat:** Verkrijgbaar in compacte behuizingen voor moderne PCB's.
- **Betrouwbaar en duurzaam:** Ze gaan lang mee als ze binnen de specificaties worden gebruikt.

### 6. Nadelen van kwartsresonatoren
- **Gevoelig voor mechanische schokken en trillingen:** Zware schokken kunnen het kristal beschadigen of de resonantiefrequentie veranderen.
- **Beperkt frequentiebereik:** Kristallen voor zeer lage of zeer hoge frequenties zijn soms ingewikkelder en duurder om te maken.
- **Actieve oscillatorschakeling nodig:** Een kwartskristal gaat niet uit zichzelf oscilleren.
 Het moet in een actieve oscillatorschakeling worden opgenomen
  (meestal met een CMOS-inverter of transistor) om een kloksignaal te leveren.
  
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
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [LM386 (audio-IC).](/component/lm386)
- [TDA3886 (audio-IC).](/component/tda3886)
- [74HCxx (logica-IC).](/component/serie74hcxx)
