title: Diak i triak: jak działają tyrystory dwukierunkowe?
description: Zobacz, jak diak i triak działają jako łączniki dwukierunkowe i skutecznie sterują mocą w obwodach prądu przemiennego (AC).
image: /component_all_diac.png

# Diak i triak (DIAC/TRIAC)

**Diak** (DIAC, Diode for Alternating Current) i **triak** (TRIAC, Triode for Alternating Current) to dwa rodzaje tyrystorów dwukierunkowych, stosowanych w obwodach prądu przemiennego (AC) do sterowania mocą urządzeń elektrycznych. Oto opis każdego z nich:  

---

## **Diak**  
### **Definicja:**  
Diak to **dwukierunkowa dioda o dwóch wyprowadzeniach**, która przewodzi prąd dopiero po chwilowym osiągnięciu **napięcia przełączania (VBO)**. Należy do rodziny tyrystorów, ale **nie ma bramki**.  

### **Działanie:**  
- Diak pozostaje w **stanie nieprzewodzenia**, dopóki napięcie na jego wyprowadzeniach jest niższe od napięcia przełączania.  
- Gdy napięcie przekroczy tę wartość w **dowolnym kierunku**, diak gwałtownie zaczyna przewodzić.  
- Przewodzi do chwili, gdy płynący przez niego prąd spadnie poniżej pewnej wartości, zwanej **prądem podtrzymania (IH)**. Wtedy wraca do stanu nieprzewodzenia.  

### **Najważniejsze cechy:**  
✔ **Dwukierunkowość** – przewodzi prąd w obu kierunkach.  
✔ **Brak bramki** – załączenie zależy wyłącznie od napięcia na wyprowadzeniach.  
✔ **Symetryczne napięcie przełączania** – napięcie wyzwalania jest zwykle takie samo w obu kierunkach.  
✔ **Służy głównie jako element wyzwalający** inne tyrystory, zwłaszcza triaki.  

### **Główne zastosowania:**  
- **Układy wyzwalania triaków** (np. w ściemniaczach i regulatorach prędkości silników).  
- **Układy ochrony przed przepięciami.**  
- **Zapłon świetlówek.**  

---

## **Triak**  
### **Definicja:**  
Triak to **tyrystor dwukierunkowy o trzech wyprowadzeniach** (dwa wyprowadzenia główne i bramka), stosowany do **sterowania mocą prądu przemiennego**. Można go sobie wyobrazić jako **dwa tyrystory SCR (jednokierunkowe) połączone przeciwrównolegle, ze zwartymi bramkami.**  

### **Działanie:**  
- Triak może przewodzić prąd w **obu kierunkach** między wyprowadzeniami głównymi, gdy do bramki doprowadzi się odpowiedni **prąd bramki**.  
- Po wyzwoleniu **pozostaje w stanie przewodzenia** nawet po zaniku sygnału bramki, o ile prąd główny nie spadnie poniżej **prądu podtrzymania**.  
- Wyłącza się, gdy prąd główny zbliża się do zera na końcu każdego półokresu napięcia przemiennego.  

### **Najważniejsze cechy:**  
✔ **Dwukierunkowość** – może sterować prądem przy obu kierunkach napięcia przemiennego.  
✔ **Bramka** – załączeniem steruje sygnał doprowadzony do bramki.  
✔ **Możliwość wyzwalania dodatnim lub ujemnym sygnałem bramki**, niezależnie od polaryzacji napięcia na wyprowadzeniach głównych.  
✔ **Praca z większymi mocami** niż w przypadku diaków.  

### **Główne zastosowania:**  
- **Ściemniacze światła.**  
- **Regulacja prędkości silników AC** (wentylatory, małe silniki).  
- **Sterowanie ogrzewaniem.**  
- **Przekaźniki półprzewodnikowe AC.**  
- **Układy łączeniowe AC.**  

---

### **Porównanie**  
| Cecha         | Diak | Triak |
|--------------|------|-------|
| **Wyprowadzenia** | 2 (A1, A2) | 3 (MT1, MT2, bramka) |
| **Wyzwalanie** | Napięciem (VBO) | Prądem bramki |
| **Przewodzenie** | Dwukierunkowe | Dwukierunkowe |
| **Bramka?** | Nie | Tak |
| **Typowe użycie** | Wyzwalanie triaków | Sterowanie mocą w obwodach AC |

### **W skrócie:**  
- **Diak** = **element wyzwalający** (bez bramki, przełączany napięciem).  
- **Triak** = **element sterujący mocą** (sterowany bramką, stosowany w ściemniaczach i regulatorach silników).  

Oba są niezbędne w **regulacji mocy prądu przemiennego**, a w wielu układach diak pełni rolę **„rozrusznika”** triaka.

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Kondensator.](/component/capacitor)
- [Tranzystor.](/component/transistor)
- [Tyrystor.](/component/thyristor)
- [Cewka.](/component/inductor)
- [Transoptor.](/component/optoCoupler)
- [Stabilizator.](/component/regulator)
- [Dioda.](/component/diode)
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
