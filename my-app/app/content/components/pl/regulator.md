title: Liniowe stabilizatory napięcia: 78XX, LM317 i LDO
description: Wszystko o liniowych stabilizatorach napięcia. Zobacz, jak utrzymują stałe napięcie wyjściowe mimo zmian napięcia wejściowego i prądu obciążenia.
image: /component_all_regulator.png

# Stabilizator liniowy  

Stabilizator liniowy to układ elektroniczny, który utrzymuje stałe napięcie wyjściowe mimo zmian napięcia wejściowego, prądu obciążenia lub temperatury. Jego tranzystor regulacyjny pracuje w zakresie liniowym, stąd nazwa „liniowy”, a nadmiar napięcia zamienia się w ciepło.  

W skrócie: jest to element, który ze zmiennego napięcia wejściowego wytwarza stabilne napięcie wyjściowe o ustalonej wartości.  
![Rodzaje stabilizatorów liniowych](/componentOpen/types_of_regulators.png)

## **Schemat regulowanego stabilizatora napięcia z LM317:**  

![Schemat stabilizatora liniowego](/componentOpen/schematics_regulator.png)
![Schemat stabilizatora 7805](/componentOpen/7805_schematic.png)

### **Najważniejsze informacje:**  

- **Stałe napięcie wyjściowe:** to jego główne zadanie. Zasilane urządzenie otrzymuje stabilne napięcie potrzebne do prawidłowej pracy.  
- **Wydzielanie ciepła:** nadmiar napięcia (różnica między napięciem wejściowym a wyjściowym) pomnożony przez prąd obciążenia zamienia się w ciepło. To główne ograniczenie stabilizatorów liniowych, ponieważ obniża ich sprawność i często wymaga użycia radiatora.  
- **Prostota i małe szumy:** stabilizatory liniowe są zwykle proste w użyciu, a ich napięcie wyjściowe zawiera bardzo mało szumów.  

### **Przykłady popularnych stabilizatorów liniowych:**  

1. **LDO (Low Dropout Regulator):**  
   - Rodzaj stabilizatora liniowego zoptymalizowany do pracy przy małej różnicy napięć między wejściem a wyjściem (tzw. dropout, minimalny spadek napięcia).  
   - Sprawniejszy niż standardowe stabilizatory liniowe, gdy napięcie wejściowe jest tylko nieco wyższe od wymaganego napięcia wyjściowego.  
   - Szeroko stosowany w urządzeniach zasilanych z baterii.  

2. **LM317:**  
   - Regulowany liniowy stabilizator napięcia.  
   - Jego napięcie wyjściowe ustawia się dwoma zewnętrznymi rezystorami.  
   - Zapewnia szeroki zakres napięć wyjściowych i przyzwoity prąd wyjściowy.  

3. **Seria 78xx:**  
   - Liniowe stabilizatory o stałym napięciu dodatnim.  
   - „xx” oznacza stałe napięcie wyjściowe (np. 7805 daje +5 V, a 7812 daje +12 V).  
   - Proste w użyciu i łatwo dostępne, służą do uzyskiwania stabilizowanych napięć dodatnich.  
   - Komplementarna **seria 79xx** dostarcza stabilizowane napięcia ujemne (np. 7905 dla -5 V).  

---

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Kondensator.](/component/capacitor)
- [Tranzystor.](/component/transistor)
- [Tyrystor.](/component/thyristor)
- [Cewka.](/component/inductor)
- [Transoptor.](/component/optoCoupler)
- [Dioda.](/component/diode)
- [Czujnik Halla.](/component/hallSensor)
- [Diak i triak.](/component/diac)
- [Transformator.](/component/transformer)
- [Rezonator ceramiczny.](/component/ceramic-resonator)
- [Przekaźnik.](/component/relay)
- [Bezpiecznik.](/component/fuse)
- [Mikrofon elektretowy.](/component/electret-micro)
- [Kwarc.](/component/quartz)
- [NE555 (układ czasowy).](/component/NE555)
- [TL494 (sterownik PWM).](/component/tl494)
- [TDA2822 (wzmacniacz audio).](/component/tda2822)
- [LM386 (wzmacniacz audio).](/component/lm386)
- [TDA3886 (wzmacniacz audio).](/component/tda3886)
- [74HCxx (układy logiczne).](/component/serie74hcxx)
