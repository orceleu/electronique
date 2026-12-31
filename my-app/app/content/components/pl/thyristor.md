title: Co to jest tyrystor (SCR)? Zasada działania i układ
description: Zobacz, jak tyrystor działa jako łącznik sterowany elektronicznie. Poznaj wyzwalanie bramką, przepływ prądu od anody do katody i układy SCR.
image: /component_thyristor.png

# Tyrystor  
![Zdjęcie tyrystora](/component_thyristor.png)
To specjalny łącznik elektryczny, który potrzebuje małego „pchnięcia” (krótkiego impulsu prądu), aby się załączyć i przepuścić duży prąd. Po załączeniu przewodzi dalej, nawet gdy początkowe „pchnięcie” zniknie, a wyłącza się dopiero wtedy, gdy płynący przez niego prąd zostanie przerwany (sprowadzony do zera).  

## **Definicja:**  
Tyrystor to jednokierunkowy element półprzewodnikowy o trzech wyprowadzeniach (anoda, katoda, bramka), który działa jako łącznik sterowany elektronicznie i wyzwalany krótkim impulsem prądu bramki. Po wyzwoleniu przewodzi duży prąd od anody do katody i pozostaje w stanie przewodzenia nawet po zaniku prądu bramki, dopóki prąd główny nie zostanie przerwany lub odwrócony.  

### **Przyjrzyjmy się temu bliżej:**  

### **Budowa:**  
Składa się z czterech naprzemiennie domieszkowanych warstw półprzewodnika typu P i N (PNPN), które tworzą trzy złącza.  

 ### **Wyprowadzenia:**  
*Ma trzy główne wyprowadzenia:*  
- **Anoda (A):** dodatnie wejście prądu.  
- **Katoda (K):** ujemne wyjście prądu.  
- **Bramka (G):** elektroda sterująca, która zapoczątkowuje przewodzenie.  

 ## **Działanie:**  
- **Stan blokowania (OFF):** dopóki do bramki nie doprowadzi się prądu (lub gdy napięcie anoda-katoda jest zbyt niskie), tyrystor nie przewodzi. Zachowuje się jak otwarty łącznik.  
- **Wyzwalanie (załączenie):** krótki dodatni impuls prądu bramki względem katody „wyzwala” tyrystor. Złącza wewnętrzne polaryzują się tak, że od anody do katody może płynąć duży prąd.  
- **Stan przewodzenia (ON):** po wyzwoleniu tyrystor przewodzi nadal, nawet gdy prąd bramki zaniknie. Zachowuje się jak zamknięty łącznik. Prąd płynie, dopóki między anodą a katodą utrzymuje się napięcie dodatnie i prąd nie zostanie przerwany.  
- **Wyłączenie:** aby wyłączyć tyrystor i przywrócić stan blokowania, trzeba zmniejszyć prąd anoda-katoda poniżej pewnej wartości (zwanej prądem podtrzymania) lub odwrócić napięcie anoda-katoda.  

### **Co warto zapamiętać:**  
- **Jednokierunkowy:** prąd może płynąć tylko w jednym kierunku, od anody do katody.  
- **Sterowany prądem:** załączenie wywołuje prąd bramki.  
- **Samopodtrzymujący:** po załączeniu przewodzi, dopóki prąd główny nie zostanie przerwany.  

**Podsumowując,** wyobraź sobie furtkę, która jest zamknięta, dopóki nie otrzyma małego impulsu do otwarcia. Po otwarciu pozostaje otwarta, nawet gdy impuls zniknie, a zamyka się dopiero wtedy, gdy całkowicie ustanie strumień przechodzących przez nią ludzi.  

*Tyrystory są szeroko stosowane w sterowaniu mocą, na przykład:*  
- Ściemniacze światła  
- Sterowanie silnikami  
- Zasilacze  
- Układy prostowania prądu przemiennego  

---

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Kondensator.](/component/capacitor)
- [Tranzystor.](/component/transistor)
- [Dioda.](/component/diode)
- [Cewka.](/component/inductor)
- [Transoptor.](/component/optoCoupler)
- [Stabilizator.](/component/regulator)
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
