title: Lineaire spanningsregelaars: 78xx, LM317 en LDO
description: Alles over lineaire spanningsregelaars. Leer hoe ze de uitgangsspanning stabiel houden, ook als de ingangsspanning of de belastingsstroom varieert.
image: /component_all_regulator.png

# Lineaire spanningsregelaar  

Een lineaire spanningsregelaar is een elektronische schakeling die de uitgangsspanning constant houdt, ondanks variaties in ingangsspanning, belastingsstroom of temperatuur. De serietransistor werkt in zijn lineaire gebied, vandaar de term "lineair", en de overtollige spanning wordt als warmte afgevoerd.  

Kortom, het is een component dat een variabele ingangsspanning omzet in een stabiele, vooraf bepaalde uitgangsspanning.  
![Soorten lineaire spanningsregelaars](/componentOpen/types_of_regulators.png)

## **Schema van een regelbare spanningsregelaar met de LM317:**  

![Schema van een lineaire spanningsregelaar](/componentOpen/schematics_regulator.png)
![Schema van een 7805-spanningsregelaar](/componentOpen/7805_schematic.png)

### **Belangrijkste punten:**  

- **Constante uitgangsspanning:** Dit is de hoofdfunctie. Het gevoede apparaat krijgt zo de stabiele spanning die het nodig heeft om goed te werken.  
- **Warmteafvoer:** De overtollige spanning (het verschil tussen ingangs- en uitgangsspanning) maal de belastingsstroom wordt omgezet in warmte. Dit is de grootste beperking van lineaire spanningsregelaars: het verlaagt hun rendement en maakt vaak een koelplaat nodig.  
- **Eenvoud en weinig ruis:** Lineaire spanningsregelaars zijn over het algemeen eenvoudig toe te passen en leveren een uitgangsspanning met zeer weinig elektronische ruis.  

### **Voorbeelden van gangbare lineaire spanningsregelaars:**  

1. **LDO (Low Dropout Regulator):**  
   - Een type lineaire spanningsregelaar dat is geoptimaliseerd voor een klein spanningsverschil tussen ingang en uitgang (de "dropoutspanning").  
   - Efficiënter dan standaard lineaire regelaars als de ingangsspanning maar iets hoger is dan de gewenste uitgangsspanning.  
   - Veel gebruikt in toepassingen op batterijen.  

2. **LM317:**  
   - Een regelbare lineaire spanningsregelaar.  
   - De uitgangsspanning stel je in met twee externe weerstanden.  
   - Kan een breed bereik aan uitgangsspanningen en een redelijke uitgangsstroom leveren.  

3. **78xx-serie:**  
   - Lineaire spanningsregelaars met een vaste positieve uitgangsspanning.  
   - "xx" geeft de vaste uitgangsspanning aan (de 7805 levert bijv. +5 V, de 7812 levert +12 V).  
   - Eenvoudig in gebruik en overal verkrijgbaar om gestabiliseerde positieve spanningen te maken.  
   - De complementaire **79xx-serie** levert gestabiliseerde negatieve spanningen (bijv. de 7905 voor -5 V).  

---
### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Spoel.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Diode.](/component/diode)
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
