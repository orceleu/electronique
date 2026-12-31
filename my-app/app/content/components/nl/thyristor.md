title: Wat is een thyristor? Werking, gate en schakeling
description: Leer hoe een thyristor (SCR) als elektronisch gestuurde schakelaar werkt: triggeren via de gate, stroom van anode naar kathode en uitschakelen.
image: /component_thyristor.png

# Thyristor  
![Thyristor](/component_thyristor.png)
Een speciale elektrische schakelaar die een klein "duwtje" (een korte stroom) nodig heeft om in te schakelen en een grote stroom door te laten. Eenmaal ingeschakeld blijft hij geleiden, ook als het eerste "duwtje" verdwijnt. Hij schakelt pas uit als de stroom die erdoorheen loopt wordt onderbroken (tot nul gedwongen).  

## **Definitie:**  
Een thyristor is een unidirectioneel halfgeleidercomponent met drie aansluitingen (anode, kathode, gate). Hij werkt als een elektronisch gestuurde schakelaar die wordt getriggerd door een korte stroom op de gate. Eenmaal getriggerd geleidt hij een grote stroom van de anode naar de kathode en blijft hij geleiden, ook als de gatestroom wegvalt, totdat de hoofdstroom wordt onderbroken of omgekeerd.  

### **We bekijken het stap voor stap:**  

### **Opbouw:**  
Hij bestaat uit vier lagen afwisselend P- en N-gedoteerd halfgeleidermateriaal (PNPN), die drie juncties vormen.  

 ### **Aansluitingen:**  
*Hij heeft drie hoofdaansluitingen:*  
- **Anode (A):** Hier gaat de stroom naar binnen (positieve kant).  
- **Kathode (K):** Hier gaat de stroom naar buiten (negatieve kant).  
- **Gate (G):** De stuurelektrode die de geleiding start.  

 ## **Werking:**  
- **Sperrende toestand (UIT):** Zolang er geen stroom op de gate staat (of als de anode-kathodespanning te laag is), geleidt de thyristor geen stroom. Hij gedraagt zich als een open schakelaar.  
- **Triggeren (inschakelen):** Met een korte positieve stroom op de gate, ten opzichte van de kathode, wordt de thyristor "getriggerd". De interne juncties worden dan zo ingesteld dat er een grote stroom van de anode naar de kathode kan lopen.  
- **Geleidende toestand (AAN):** Eenmaal getriggerd blijft de thyristor geleiden, ook als de gatestroom wegvalt. Hij gedraagt zich als een gesloten schakelaar. Er blijft stroom lopen zolang er een positieve spanning tussen anode en kathode staat en de stroom niet wordt onderbroken.  
- **Uitschakelen (doven):** Om de thyristor uit te schakelen en terug in de sperrende toestand te brengen, moet de anode-kathodestroom onder een bepaalde waarde (de houdstroom) zakken of moet de anode-kathodespanning worden omgekeerd.  

### **Belangrijk om te onthouden:**  
- **Unidirectioneel:** De stroom kan maar in één richting lopen, van de anode naar de kathode.  
- **Stroomgestuurd:** Een gatestroom start het inschakelen.  
- **Zelfhoudend:** Eenmaal ingeschakeld blijft hij aan zolang de hoofdstroom niet wordt onderbroken.  

**Samengevat:** stel je een poortje voor dat dicht blijft totdat het een kleine impuls krijgt om open te gaan. Eenmaal open blijft het open, ook als de impuls verdwijnt. Het gaat pas dicht als er helemaal niemand meer doorheen loopt.  

*Thyristors worden veel gebruikt voor vermogensregeling, zoals in:*  
- Dimmers  
- Motorregelingen  
- Voedingen  
- Gelijkrichters voor wisselstroom  

---
### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diode.](/component/diode)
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
