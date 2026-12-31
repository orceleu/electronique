title: Hoe werkt een transformator? Spanning omhoog en omlaag
description: Leer de basis van elektrische transformatoren en elektromagnetische inductie, en hoe ze wisselspanning veilig en efficiënt omzetten.
image: /component_transfo.png

# Transformator  

Een transformator is een passief elektrisch apparaat dat elektrische energie van een wisselstroomkring (AC) overdraagt naar een of meer andere kringen, waarbij de spanning wordt verhoogd (**step-up**) of verlaagd (**step-down**). Hij werkt volgens het principe van **elektromagnetische inductie**.  

---

## **Belangrijkste punten over transformatoren**  

### **Basiswerking:**  
1. **Primaire spoel:** Als er een wisselstroom door de primaire spoel loopt (de wikkeling die met de voedingsbron is verbonden), ontstaat er een magnetisch wisselveld rond de kern van de transformator.  
2. **Kern:** De kern, meestal van gelamelleerd weekijzer, bundelt en geleidt dit magnetische veld.  
3. **Secundaire spoel:** Het magnetische wisselveld in de kern induceert een wisselspanning in de secundaire spoel (de wikkeling die met de belasting is verbonden).  
4. **Spanningsomzetting:** De verhouding tussen het aantal windingen van de primaire spoel (**N₁**) en van de secundaire spoel (**N₂**) bepaalt hoe de spanning verandert:  
   - **Step-uptransformator:** Heeft de secundaire spoel **meer windingen** dan de primaire, dan is de uitgangsspanning **hoger** dan de ingangsspanning.  
   - **Step-downtransformator:** Heeft de secundaire spoel **minder windingen** dan de primaire, dan is de uitgangsspanning **lager** dan de ingangsspanning.  

### **Belangrijkste eigenschappen:**  
✔ **Werkt alleen met AC:** Voor inductie is een **veranderend magnetisch veld** nodig. Gelijkstroom (DC) wekt een constant magnetisch veld op en kan dus **geen spanning induceren** in de secundaire spoel.  
✔ **Passief apparaat:** Hij **wekt geen** elektrische energie op, maar **draagt energie over en zet haar om**.  
✔ **Geen rechtstreeks elektrisch contact:** De energie wordt via het magnetische veld overgedragen, wat zorgt voor **galvanische scheiding** tussen de primaire en de secundaire kring.  
✔ **Behoud van vermogen (ideaal geval):** Het ingangsvermogen (spanning × stroom) is gelijk aan het uitgangsvermogen (als je de verliezen verwaarloost). Stijgt de spanning, dan daalt dus de stroom, en omgekeerd.  

### **Veelvoorkomende toepassingen:**  
- **Elektriciteitsdistributie:** Onmisbaar om elektriciteit bij **hoge spanning** over lange afstanden te transporteren (om verliezen te beperken) en de spanning daarna te verlagen tot een veilig niveau voor huishoudens en industrie.  
- **Voeding van elektronische apparaten:** Veel elektronica gebruikt een transformator om de netspanning (bijv. 230 V of 120 V) te verlagen tot de spanning die de interne schakelingen nodig hebben (bijv. 12 V, 5 V).  
- **Galvanische scheiding:** Om twee kringen elektrisch van elkaar te scheiden en zo elektrische schokken of aardlussen te voorkomen.  
- **Impedantieaanpassing:** In audio- en communicatieschakelingen passen transformatoren de impedantie tussen trappen aan om de **signaaloverdracht te maximaliseren**.  

---

### **Soorten transformatoren**  
| Type | Functie | Voorbeeld |  
|------|----------|------------|  
| **Step-up** | Verhoogt de spanning | Elektriciteitscentrales → hoogspanningsnet |  
| **Step-down** | Verlaagt de spanning | Transformatorstations → huishoudens (230 V/120 V) |  
| **Scheidingstransformator** | Zorgt voor elektrische scheiding | Medische apparatuur, laboratoriuminstrumenten |  
| **Autotransformator** | Eén wikkeling met aftakkingen | Spanningsaanpassing in industriële apparatuur |  

### **Rendement en verliezen**  
Transformatoren hebben een zeer hoog rendement (meestal **95–99%**), maar er treden verliezen op door:  
- **Koperverliezen** (I²R-opwarming in de wikkelingen)  
- **IJzerverliezen** (wervelstromen en hysterese in de kern)  
- **Lekflux** (magnetisch veld dat niet beide spoelen koppelt)  

### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Spoel.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Spanningsregelaar.](/component/regulator)
- [Diode.](/component/diode)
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
