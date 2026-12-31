title: Wat is een transistor en hoe werkt hij? BJT en FET
description: Ontdek de basis van transistoren: BJT, FET, het verschil tussen NPN en PNP, en hoe ze elektrische signalen versterken of schakelen.
image: /component_all_transistor.png

# Transistor  

Een transistor is een fundamenteel elektronisch component dat een hoofdrol speelt bij het versterken en schakelen van elektrische signalen. Je vindt hem in talloze elektronische apparaten, zoals computers, televisies, mobiele telefoons en radio's (een processor kan er miljarden bevatten, met afmetingen op nanometerschaal). Een bipolaire transistor bestaat uit drie lagen halfgeleidermateriaal: N-type (negatief), P-type (positief) en weer N-type (negatief), of omgekeerd. Zo ontstaan er twee PN-juncties. Transistoren zijn in twee hoofdtypen te verdelen: de **bipolaire junctietransistor (BJT)** en de **veldeffecttransistor (FET)**.  

Bekijk hieronder de bijbehorende afbeeldingen en symbolen:  

---
   ![Soorten transistoren en hun symbolen](/componentOpen/transistors_types.png)

## **Bipolair (BJT - Bipolar Junction Transistor)**  
Een bipolaire transistor is een elektronisch component met drie aansluitingen (emitter, basis, collector), opgebouwd uit drie gedoteerde halfgeleiderlagen (NPN of PNP). Hij werkt als schakelaar of als stroomversterker: een kleine stroom op de **basis** stuurt een grotere stroom tussen de **emitter** en de **collector**. Er zijn twee hoofdtypen, **NPN** en **PNP**, die verschillen in de polariteit van de spanningen en de richting van de stroom.  

### **Het begrip versterking**  
Versterking is het vermogen om een elektrisch signaal te versterken, of het nu gaat om stroom, spanning of vermogen. Het is een fundamentele parameter die aangeeft hoe goed de transistor de amplitude (hoogte/spanning) van een signaal vergroot.  

Bij een bipolaire transistor zijn er vooral twee soorten versterking, die meestal worden gebruikt in de **gemeenschappelijke-emitterschakeling**, de meest gangbare schakeling om te versterken:  

1. **Stroomversterking (β of hFE)**  
   - Dit is de verhouding tussen de **collectorstroom (Ic)**, de uitgangsstroom, en de **basisstroom (Ib)**, de ingangsstroom.  
   - Ze geeft aan hoeveel keer de transistor de stroom in de basis versterkt tot een grotere stroom in de collector.  
   - Een typische β-waarde ligt tussen **50 en 300** voor kleinsignaaltransistoren, maar kan anders zijn bij vermogenstransistoren of speciale configuraties zoals darlingtonparen.  
   - **Formule:** β = Ic / Ib  

2. **Spanningsversterking (Av)**  
   - In een versterkerschakeling met een bipolaire transistor is de spanningsversterking de verhouding tussen de **uitgangsspanning (op de collector)** en de **ingangsspanning (op de basis)**.  
   - De waarde hangt af van de schakeling (gebruikte weerstanden enz.) en van de eigenschappen van de transistor.  

Samengevat is de **versterking** van een bipolaire transistor een factor die aangeeft met hoeveel het ingangssignaal wordt vermenigvuldigd om het uitgangssignaal te krijgen. Een hoge versterkingsfactor betekent meer versterking. Deze parameter is cruciaal voor de prestaties van een versterkerschakeling met een bipolaire transistor. Let op: de versterking van een transistor is niet constant en kan variëren met de collectorstroom, de collector-emitterspanning, de temperatuur en de signaalfrequentie.  

---  
![FET en BJT vergeleken](/componentOpen/fet_vs_bjt.png)

## **Veldeffect (FET - Field-Effect Transistor)**  
Een veldeffecttransistor is een elektronisch component met drie aansluitingen (**source, drain, gate**), waarbij een **elektrisch veld** op de gate de stroom tussen source en drain regelt. Anders dan bipolaire transistoren, die stroomgestuurd zijn, zijn FET's **spanningsgestuurd**, waardoor ze een zeer hoge ingangsimpedantie hebben. Er zijn twee hoofdtypen: **JFET (Junction FET)** en **MOSFET (Metal-Oxide-Semiconductor FET)**, elk met subcategorieën (N-kanaal of P-kanaal, en bij MOSFET's verrijkings- of verarmingstype). Kort gezegd is het een spanningsgestuurde schakelaar of versterker.  

### **1. JFET (Junction Field-Effect Transistor)**  
Een JFET is een type veldeffecttransistor waarbij een spanning op de gate de geleiding tussen source en drain regelt.  

**Belangrijkste punten:**  
- **Werking via een elektrisch veld:** Anders dan de stroomgestuurde bipolaire transistor gebruikt de JFET een elektrisch veld om de breedte van een geleidend kanaal tussen source en drain te regelen.  
- **PN-junctie:** De gate vormt een PN-junctie met het geleidende kanaal. Een sperspanning over deze junctie creëert een depletielaag die het kanaal vernauwt, waardoor er minder stroom tussen source en drain loopt.  
- **Spanningssturing:** Een kleine verandering van de gatespanning kan een grote verandering van de drain-sourcestroom veroorzaken.  
- **Hoge ingangsimpedantie:** Door de in sperrichting ingestelde PN-junctie heeft de JFET een zeer hoge ingangsimpedantie aan de gate. Hij neemt dus nauwelijks stroom af van de stuurschakeling.  
- **Twee typen:** JFET's met N-kanaal en met P-kanaal, afhankelijk van het type halfgeleider van het geleidende kanaal.  
- **Toepassingen:** Gebruikt in versterkers, schakelaars en schakelingen met hoge ingangsimpedantie.  

### **2. MOSFET (Metal-Oxide-Semiconductor FET)**  
Een MOSFET is een ander type veldeffecttransistor. Hij verschilt van de JFET in de manier waarop de gate de stroom regelt.  

**Belangrijkste punten:**  
- **Geïsoleerde gate:** Kenmerkend voor een MOSFET is dat de gate door een dunne oxidelaag (meestal siliciumdioxide, SiO₂) van het geleidende kanaal is geïsoleerd. Aan die opbouw dankt hij de naam "Metal-Oxide-Semiconductor".  
- **Sturing via een elektrisch veld (geen gatestroom):** Een spanning op de gate wekt een elektrisch veld over het oxide op. Dit veld trekt ladingsdragers (elektronen of gaten) in het onderliggende kanaal aan of stoot ze af. Zo verandert de geleidbaarheid van het kanaal, en dus de stroom tussen source en drain. Dankzij de isolatie is de gatestroom vrijwel nul.  
- **Twee werkingstypen:**  
  - **Verrijkingstype (enhancement):** Bij een gatespanning van nul is er geen kanaal. Een geschikte gatespanning laat een geleidend kanaal ontstaan. Dit type wordt het meest als schakelaar gebruikt.  
  - **Verarmingstype (depletion):** Bij een gatespanning van nul is er al een kanaal. Een geschikte gatespanning (met tegengestelde polariteit) stoot ladingsdragers af en verlaagt zo de geleidbaarheid van het kanaal.  
- **Twee kanaaltypen:** Net als JFET's zijn er MOSFET's met **N-kanaal (NMOS)** en met **P-kanaal (PMOS)**, afhankelijk van de ladingsdragers die in het kanaal overheersen.  
- **Extreem hoge ingangsimpedantie:** Door de oxide-isolatie van de gate hebben MOSFET's een nog hogere ingangsimpedantie dan JFET's, meestal in de orde van enkele gigaohms.  
- **Toepassingen:** MOSFET's zijn overal te vinden in de digitale elektronica (microprocessors, geheugens), voedingen, versterkers en vermogensschakelaars.  

### **RF-vermogens-FET (LDMOS - Laterally Diffused MOSFET)**  
Een LDMOS is een gespecialiseerde **RF-MOSFET voor hoog vermogen** met een **laterale structuur** die hogere spanningen verdraagt.  

**Belangrijkste punten:**  
- **Laterale structuur:** Anders dan gewone vermogens-MOSFET's, met een verticale structuur, zijn LDMOS-transistoren vlak (lateraal) opgebouwd. Die opbouw optimaliseert de verdeling van het elektrische veld en verbetert de spanningsvastheid.  
- **Dubbele diffusie:** Het kanaal ontstaat in twee diffusiestappen met doteringsstoffen. Daardoor zijn lengte en dotering nauwkeurig te beheersen, wat de RF-prestaties en de doorslagspanning optimaliseert.  
- **Belangrijkste toepassingen:** RF-vermogensversterkers voor zendmasten van mobiele netwerken, radar, radio- en tv-uitzendingen, industriële RF- en microgolfverwarming en sommige audiotoepassingen met hoog vermogen.  

## **Hybride (IGBT - Insulated Gate Bipolar Transistor)**  
De IGBT is een hybride transistor die een **MOSFET (ingang)** en een **bipolaire transistor (uitgang)** combineert. Hij wordt gestuurd door de gate-emitterspanning (zoals een MOSFET), maar geleidt (tussen collector en emitter) als een bipolaire transistor.  

**Voordelen:**  
- Weinig stuurvermogen nodig voor de gate (zoals bij een MOSFET).  
- Lagere geleidingsverliezen (bij een gegeven chipoppervlak) dan MOSFET's bij hoge spanning.  
- Verdraagt veel hogere spanningen dan MOSFET's.  

**Toepassingen:**  
- Vermogenselektronica (omvormers, motoraandrijvingen, elektrische voertuigen).  

---  

### **Overzichtstabel**  

| **Type**       | **Sturing**       | **Belangrijkste kenmerken**          | **Toepassingen**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Stroom (basis)   | Hoge stroomversterking, snel schakelen | Versterkers, analoge schakelingen  |  
| **JFET**       | Spanning (gate)   | Hoge ingangsimpedantie, eenvoudig ontwerp | Ruisarme versterkers, analoge schakelaars |  
| **MOSFET**     | Spanning (gate)   | Extreem hoge ingangsimpedantie, schaalbaar | Digitale logica, vermogenselektronica |  
| **LDMOS**      | Spanning (gate)   | Geoptimaliseerd voor RF/hoog vermogen | Zendmasten voor mobiele netwerken, radar |  
| **IGBT**       | Spanning (gate)   | Hoog rendement bij groot vermogen    | Motoraandrijvingen, omvormers, elektrische voertuigen |  

### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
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
