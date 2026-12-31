title: Wat is een electretmicrofoon? Werking en soorten
description: Ontdek electretmicrofoons: dankzij hun ingebouwde elektrostatische lading zijn ze perfect voor telefoons en draagbare elektronische apparaten.
image: /component_micro.png

# Electretmicrofoon

Een electretmicrofoon is een type condensatormicrofoon (capacitieve microfoon) met een electretmateriaal dat een permanente elektrostatische lading heeft. Klassieke condensatormicrofoons hebben een externe polarisatiespanning nodig, maar bij electretmicrofoons is die lading ingebouwd. Daardoor zijn ze eenvoudiger, kleiner en vaak goedkoper. Ze worden op enorme schaal gebruikt, van mobiele telefoons tot professionele opnamesystemen.

*Hieronder vind je een uitgebreide uitleg over electretmicrofoons:*

## 1. **Werkingsprincipe**
De electretmicrofoon berust op de capaciteitsverandering van een condensator onder invloed van geluidsgolven. Hij bestaat uit twee hoofddelen die samen een condensator vormen:

- **Membraan:** Een dun vlies (meestal van Mylar of Teflon) met een geleidende laag (vaak een dun laagje goud of aluminium). Dit membraan is één plaat van de condensator en trilt mee met de binnenkomende geluidsgolven.
- **Achterplaat (backplate):** Een vaste metalen plaat die de andere plaat van de condensator vormt. Een van deze twee platen (meestal de achterplaat, soms het membraan) is van electretmateriaal.

## **Wat is een electret?**  
Een electret is een diëlektrisch (elektrisch isolerend) materiaal dat permanent elektrisch gepolariseerd is. Die polarisatie is te vergelijken met de permanente magnetisatie van een magneet. Eenmaal geladen houdt een electret zeer lang (tientallen jaren of zelfs eeuwen) een interne elektrische lading vast, zonder externe voedingsbron. Gangbare electretmaterialen zijn bepaalde polymeren zoals Teflon FEP, polycarbonaat en polypropyleen. Ze worden tijdens de productie geladen met een sterk elektrisch veld of door elektronenbombardement.

**Hoe geluid wordt omgezet in een elektrisch signaal:**
1. **Geluidsgolven:** Variaties in de luchtdruk door geluidsgolven laten het membraan van de microfoon trillen.
2. **Capaciteitsverandering:** De afstand tussen het trillende membraan en de vaste achterplaat (het electret) verandert met deze trillingen. De capaciteit van een condensator is omgekeerd evenredig met de afstand tussen de platen (C = εA/d, waarbij C de capaciteit is, ε de permittiviteit van het materiaal tussen de platen, A de plaatoppervlakte en d de afstand ertussen). De capaciteit van de condensator die membraan en achterplaat vormen, varieert dus met de geluidsgolven.
3. **Verandering van de spanning (potentiaal):** Het electret heeft een permanente elektrische lading en houdt de lading op de condensator constant. Als de capaciteit door de beweging van het membraan verandert, moet de spanning (potentiaal) tussen de condensatorplaten mee veranderen (Q = CV, waarbij Q de lading is, C de capaciteit en V de spanning). Omdat Q constant is (dankzij het electret), veroorzaakt een verandering van C een verandering van V.
4. **Versterking door een ingebouwde FET:** De spanningsvariatie die de electretcondensator levert, is heel klein en heeft een zeer hoge uitgangsimpedantie. Om dit signaal bruikbaar te maken, hebben de meeste electretmicrofoons een veldeffecttransistor (FET) in de behuizing. Deze FET werkt als impedantieomzetter (buffer): hij zet de hoge impedantie van de condensator om in een veel lagere uitgangsimpedantie, zodat het signaal zonder noemenswaardig verlies over grotere afstanden kan worden doorgegeven. De FET heeft een kleine externe voeding nodig (meestal tussen 1,5 V en 10 V). Die voeding wordt vaak "biasspanning" genoemd, hoewel ze niet dient om het electret zelf te polariseren.
5. **Uitgangssignaal:** De uitgang van de FET levert een wisselspanning die de door het membraan opgevangen geluidsdrukvariaties weergeeft.

## 2. **Belangrijkste onderdelen van een electretmicrofoon**
- **Electretkapsel:** Dit is het hart van de microfoon, met het membraan, de achterplaat (met het electret) en vaak de FET voor de impedantieaanpassing. Het is meestal klein (enkele millimeters in diameter).
- **Membraan:** Trillend vlies met een geleidende laag.
- **Achterplaat (electret):** Vaste plaat van electretmateriaal, of een metalen plaat waarop electretmateriaal is aangebracht.
- **FET (veldeffecttransistor):** Impedantieomzetter in het kapsel of vlak erbij. Hij heeft een externe voeding nodig.
- **Behuizing:** Beschermt de interne onderdelen en maakt mechanische montage mogelijk.
- **Uitgangsconnector:** Hiermee sluit je de microfoon aan op een voorversterker of ander opnameapparaat. Gangbare connectoren zijn TRS (jack), XLR en merkgebonden connectoren voor bepaalde apparaten.

## 3. **Soorten electretmicrofoons**
Electretmicrofoons kun je op verschillende manieren indelen:

### **Type membraan:**
  - *Foil-electretmicrofoons:* Het membraan zelf is een dunne folie van electretmateriaal.
  - *Back-electretmicrofoons:* Het electret zit op de achterplaat. Dit is het meest voorkomende type.
  - *Front-electretmicrofoons:* Het electret zit aan de binnenkant van de voorkap.

### **Richtingskarakteristiek (polair patroon):** Zoals alle microfoons zijn electretmicrofoons verkrijgbaar met verschillende richtingskarakteristieken, die bepalen hoe gevoelig ze zijn voor geluid uit verschillende richtingen:
  - *Omnidirectioneel (rondomgevoelig):* Gevoelig voor geluid uit alle richtingen.
  - *Cardioïde (nierkarakteristiek):* Gevoeliger voor geluid van voren; onderdrukt geluid van achteren.
  - *Supercardioïde en hypercardioïde:* Smallere richtingskarakteristiek dan cardioïde, met enige gevoeligheid aan de achterkant.
  - *Bidirectioneel (achtkarakteristiek):* Gevoelig voor geluid van voren en van achteren; onderdrukt geluid van opzij.

### **Type uitgang:**
  - *Tweedraads microfoons:* Hebben twee aansluitdraden: een voor het uitgangssignaal én de voeding van de FET, en een voor massa.
  - *Driedraads microfoons:* Hebben drie draden: een voor het uitgangssignaal, een voor de voeding van de FET en een aparte massa.

## **Toepassingen:**
  - *Microfoons in mobiele telefoons en draagbare apparaten:* Klein, licht en zuinig.
  - *Microfoons in headsets en oortjes:* Vaak geminiaturiseerd en met cardioïde karakteristiek, om de stem van het omgevingsgeluid te scheiden.
  - *Lavalier- of dasspeldmicrofoons:* Kleine omnidirectionele of cardioïde microfoons voor interviews en presentaties.
  - *Opnamemicrofoons (amateur en professioneel):* Verkrijgbaar met verschillende richtingskarakteristieken en audiokwaliteiten.
  - *Microfoons voor bewakings- en beveiligingssystemen.*

### 4. **Voordelen van electretmicrofoons**
- **Eenvoud en klein formaat:** Omdat er geen ingewikkelde externe polarisatiespanning nodig is, zijn zeer compacte ontwerpen mogelijk.
- **Lagere kosten:** Ze zijn over het algemeen goedkoper te produceren dan condensatormicrofoons met externe polarisatie.
- **Laag energieverbruik:** De ingebouwde FET-versterker verbruikt heel weinig stroom, ideaal voor draagbare apparaten op batterijen.
- **Goede gevoeligheid en frequentiekarakteristiek:** Voor veel toepassingen zijn ze hierin vergelijkbaar met klassieke condensatormicrofoons.
- **Relatief robuust:** Ze zijn gevoelig voor zware mechanische schokken, maar over het algemeen steviger dan sommige andere microfoontypen.

### 5. **Nadelen van electretmicrofoons**
- **Levensduur van het electret:** De lading van het electret is bedoeld om zeer lang mee te gaan, maar kan in de loop van de tijd langzaam afnemen, vooral bij extreme temperatuur en vochtigheid. Dat kan de gevoeligheid verlagen.
- **Wisselende audiokwaliteit:** De audiokwaliteit kan sterk verschillen, afhankelijk van het ontwerp en de kwaliteit van de onderdelen. Goedkope modellen kunnen meer ruis en een minder vlakke frequentiekarakteristiek hebben dan hoogwaardige studiocondensatormicrofoons.
- **Voeding nodig (voor de FET):** Het kapsel zelf hoeft niet gepolariseerd te worden, maar de ingebouwde FET heeft wel een kleine voeding nodig.
- **Gevoeligheid voor elektromagnetische interferentie (EMI):**
De ingebouwde versterkerschakeling kan storing oppikken
 als de microfoon niet goed is afgeschermd.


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
- [Kwartskristal.](/component/quartz)
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [LM386 (audio-IC).](/component/lm386)
- [TDA3886 (audio-IC).](/component/tda3886)
- [74HCxx (logica-IC).](/component/serie74hcxx)
