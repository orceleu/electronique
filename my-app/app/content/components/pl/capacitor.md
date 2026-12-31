title: Co to jest kondensator? Rodzaje, działanie i symbole
description: Dowiedz się, jak kondensator gromadzi energię w polu elektrycznym. Poznaj rodzaje kondensatorów, materiały dielektryczne i symbole na schematach.
image: /component_all_capacitor.png

# Kondensator

Kondensator to pasywny element elektroniczny, który służy do gromadzenia energii elektrycznej w polu elektrycznym. Działa jak zbiornik energii elektrycznej i składa się z dwóch przewodzących okładek (zwanych elektrodami), rozdzielonych materiałem izolacyjnym (zwanym dielektrykiem). Po przyłożeniu napięcia do okładek gromadzą się na nich przeciwne ładunki elektryczne, które wytwarzają pole elektryczne.  

Istnieją różne rodzaje kondensatorów, które różnią się budową i działaniem. Zobacz poszczególne rodzaje wraz z ich symbolami.  
![Różne rodzaje kondensatorów, które różnią się budową i działaniem.](/componentOpen/types_of_capacitors.png)

**Działanie:**  
*Ładowanie:* po przyłożeniu napięcia elektrony gromadzą się na jednej okładce, która ładuje się ujemnie, a druga okładka traci elektrony i ładuje się dodatnio.  
*Rozładowanie:* po odłączeniu napięcia kondensator może oddać zgromadzoną energię.  

## Najważniejsze parametry:
*Pojemność (C):* mierzona w faradach (F), określa, jaki ładunek kondensator może zgromadzić przy danym napięciu. Pojemność zależy od powierzchni okładek, odległości między nimi i rodzaju dielektryka.  
*Napięcie znamionowe:* maksymalne napięcie, które kondensator wytrzymuje bez ryzyka przebicia (uszkodzenia dielektryka).  

**Zastosowania:**  
- **Filtrowanie:** wygładzanie napięcia w zasilaczach.  
- **Gromadzenie energii:** natychmiastowe dostarczanie mocy w układach elektronicznych.  
- **Sprzęganie i odsprzęganie:** blokowanie prądu stałego (DC) przy jednoczesnym przepuszczaniu prądu przemiennego (AC).  
- **Odmierzanie czasu:** w układach czasowych (na przykład w oscylatorach).  

## Rodzaje

## Kondensatory biegunowe (spolaryzowane):

### **Kondensator elektrolityczny**
![Kondensator elektrolityczny to kondensator biegunowy, w którym zastosowano elektrolit](/componentOpen/electrolytic_cap.png)

Kondensator elektrolityczny to rodzaj kondensatora biegunowego, w którym jedną z elektrod jest elektrolit (ciekły lub stały), co pozwala uzyskać dużą pojemność przy niewielkich wymiarach. Jest jednym z najczęściej używanych kondensatorów w elektronice, zwłaszcza w układach wymagających dużych pojemności. Kondensatory te mają dużą pojemność (od mikrofaradów (µF) do faradów (F)), ale ograniczone napięcie znamionowe.  

*Zastosowania:*  
 *Filtrowanie zasilania:* wygładzanie napięcia stałego po wyprostowaniu (np. C1).
 ![Schemat filtrowania zasilania: wygładzanie napięcia stałego po wyprostowaniu](/componentOpen/diodebridge.png)
 *Sprzężenie AC:* w układach audio blokuje składową stałą, a przepuszcza sygnały przemienne.  
 *Gromadzenie energii:* w układach wymagających dużej pojemności.  

**Uwaga:**  
*Odwrotna polaryzacja:* odwrócenie biegunów może poważnie uszkodzić kondensator, spowodować wyciek elektrolitu, a nawet doprowadzić do wybuchu.  
*Trwałość:* kondensatory elektrolityczne mają ograniczoną żywotność, zwłaszcza w wysokiej temperaturze.  

---  

## Kondensatory niebiegunowe (niespolaryzowane):  

### **1. Kondensator ceramiczny**


  - Dielektrykiem jest ceramika, czyli materiał nieprzewodzący.  
  - Zazwyczaj są małe i tanie.
  
**Właściwości:**

  - *Brak biegunowości:* można je podłączyć w dowolnym kierunku.  
  - *Mała pojemność:* zwykle od pikofaradów (pF) do mikrofaradów (µF).  
  - *Praca przy wysokich częstotliwościach:* doskonała dzięki małej indukcyjności.  
  - *Stabilność temperaturowa:* bardzo dobra w typach C0G/NP0, gorsza w typach X7R i Y5V.
  
 **Zastosowania:**  
  - Odsprzęganie w układach cyfrowych.  
  - Filtrowanie wysokich częstotliwości.  
  - Układy RF (częstotliwości radiowych).  
*Wady:*
  - Mała pojemność w porównaniu z kondensatorami elektrolitycznymi.  
  - Spadek pojemności pod wpływem napięcia stałego, z wyjątkiem typów C0G/NP0.  

---  

### **2. Kondensator foliowy**

*Opis:*
   Dielektrykiem jest folia z tworzywa sztucznego (poliester, polipropylen, poliwęglan itp.).  
   Elektrody to często metal napylony na folię.  
*Właściwości:*  
  - Brak biegunowości: można go stosować w obwodach AC i DC.  
  - Średnia pojemność: od nanofaradów (nF) do mikrofaradów (µF).  
  - Małe straty: doskonała stabilność i małe rozpraszanie energii.  
  - Długa żywotność: wysoka niezawodność i trwałość.  
 **Zastosowania:**  
  - Filtry audio (wysoka jakość dźwięku).  
  - Sprzęganie i odsprzęganie w układach analogowych.  
  - Układy mocy (polipropylen do wysokich napięć).  
 **Wady:**  
  - Większe wymiary niż w przypadku kondensatorów ceramicznych o podobnej pojemności.  
  - Wyższa cena niż kondensatorów ceramicznych.  

---  

### **3. Kondensator zmienny**  
- **Opis:**  
  - Pojemność tych kondensatorów można regulować ręcznie lub elektronicznie.  
  - Często składają się z ruchomych płytek metalowych (rotor) i płytek nieruchomych (stator), rozdzielonych dielektrykiem (powietrze, ceramika itp.).  
- **Właściwości:**  
  - Regulowana pojemność: zależy od wzajemnego położenia płytek.  
  - Zakres pojemności: zwykle od kilku pikofaradów (pF) do kilkuset pF.  
  - Brak biegunowości: można go stosować w obwodach AC i DC.  
- **Zastosowania:**  
  - Strojenie częstotliwości w odbiornikach radiowych (dawne radia kryształkowe i tranzystorowe).  
  - Obwody strojenia RF w elektronice.  
- **Wady:**  
  - Delikatna mechanika (w modelach regulowanych ręcznie).  
  - Ograniczona pojemność w porównaniu z innymi rodzajami.  

---  

### **Odczytywanie wartości**

**Kondensatory ceramiczne:**
 ![Odczytywanie wartości kondensatorów ceramicznych](/componentOpen/capacitor_decodage.png)
Odczytywanie wartości → użyj **kalkulatora**.

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Tranzystor.](/component/transistor)
- [Dioda.](/component/diode)
- [Tyrystor.](/component/thyristor)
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
