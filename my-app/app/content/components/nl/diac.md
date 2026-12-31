title: DIAC en TRIAC: werking van bidirectionele thyristors
description: Ontdek hoe de DIAC en de TRIAC als bidirectionele schakelaars werken om vermogen efficiënt te regelen in wisselstroomschakelingen (AC).
image: /component_all_diac.png

# DIAC/TRIAC

Een **DIAC** (Diode for Alternating Current) en een **TRIAC** (Triode for Alternating Current) zijn twee soorten bidirectionele thyristors. Ze worden in wisselstroomschakelingen (AC) gebruikt om het vermogen van elektrische apparaten te regelen. Hieronder leggen we ze allebei uit:  

---

## **DIAC**  
### **Definitie:**  
Een DIAC is een **bidirectionele diode met twee aansluitingen** die pas stroom geleidt nadat haar **doorslagspanning (VBO)** even is bereikt. Ze hoort bij de thyristorfamilie, maar heeft **geen gate-aansluiting**.  

### **Werking:**  
- De DIAC blijft in **niet-geleidende toestand** zolang de spanning over haar aansluitingen lager is dan de doorslagspanning.  
- Komt de spanning in **een van beide richtingen** boven deze waarde, dan gaat de DIAC plotseling geleiden.  
- Ze blijft geleiden totdat de stroom onder een bepaalde waarde zakt, de **houdstroom (IH)**. Dan keert ze terug naar de niet-geleidende toestand.  

### **Belangrijkste eigenschappen:**  
✔ **Bidirectioneel** – Geleidt stroom in beide richtingen.  
✔ **Geen gate-aansluiting** – Het inschakelen hangt alleen af van de spanning over de aansluitingen.  
✔ **Symmetrische doorslagspanning** – De triggerspanning is meestal in beide richtingen gelijk.  
✔ **Vooral gebruikt als triggercomponent** voor andere thyristors, met name TRIAC's.  

### **Belangrijkste toepassingen:**  
- **Triggerschakelingen voor TRIAC's** (bijv. in dimmers en toerentalregelingen voor motoren).  
- **Overspanningsbeveiligingen.**  
- **Starten van fluorescentielampen.**  

---

## **TRIAC**  
### **Definitie:**  
Een TRIAC is een **bidirectionele thyristor met drie aansluitingen** (twee hoofdaansluitingen en een gate) voor **vermogensregeling bij wisselstroom**. Je kunt hem zien als **twee SCR's (unidirectionele thyristors) die antiparallel zijn geschakeld, met de gates aan elkaar verbonden.**  

### **Werking:**  
- De TRIAC kan tussen zijn twee hoofdaansluitingen in **beide richtingen** stroom geleiden zodra er een geschikte **gatestroom** loopt.  
- Eenmaal getriggerd **blijft hij geleiden**, ook als het gatesignaal wegvalt, zolang de hoofdstroom niet onder de **houdstroom** zakt.  
- Hij schakelt uit als de hoofdstroom aan het einde van elke halve periode van de wisselspanning nul nadert.  

### **Belangrijkste eigenschappen:**  
✔ **Bidirectioneel** – Regelt de stroom in beide richtingen van de wisselspanning.  
✔ **Gate-aansluiting** – Wordt ingeschakeld door een signaal op de gate.  
✔ **Te triggeren met positieve of negatieve gatesignalen**, ongeacht de polariteit van de spanning over de hoofdaansluitingen.  
✔ **Verwerkt grotere vermogens** dan DIAC's.  

### **Belangrijkste toepassingen:**  
- **Dimmers.**  
- **Toerentalregeling van AC-motoren** (ventilatoren, kleine motoren).  
- **Verwarmingsregelingen.**  
- **Solid-state relais voor AC.**  
- **AC-schakelcircuits.**  

---

### **Vergelijkend overzicht**  
| Eigenschap    | DIAC | TRIAC |
|--------------|------|-------|
| **Aansluitingen** | 2 (A1, A2) | 3 (MT1, MT2, gate) |
| **Triggering** | Door spanning (VBO) | Door gatestroom |
| **Geleiding** | Bidirectioneel | Bidirectioneel |
| **Gate-aansluiting?** | Nee | Ja |
| **Typisch gebruik** | TRIAC's triggeren | Vermogensregeling in AC-schakelingen |

### **Kort samengevat:**  
- **DIAC** = **triggercomponent** (geen gate, schakelt op spanning).  
- **TRIAC** = **component voor vermogensregeling** (gestuurd via de gate, gebruikt in dimmers en motorregelingen).  

Beide zijn essentieel voor **vermogensregeling bij wisselstroom**, waarbij de DIAC in veel schakelingen als **starter** voor de TRIAC dient.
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
- [LM386 (audio-IC).](/component/lm386)
- [TDA3886 (audio-IC).](/component/tda3886)
- [74HCxx (logica-IC).](/component/serie74hcxx)
