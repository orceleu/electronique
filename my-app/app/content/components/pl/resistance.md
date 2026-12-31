title: Co to jest rezystancja? Rezystory i prawo Ohma | CircuitSkill
description: Poznaj pojęcie rezystancji elektrycznej. Zobacz, jak ogranicza ona przepływ prądu i jak działa prawo Ohma w układach elektronicznych.
image: /component_all_resistance.png

# Pojęcie rezystancji
Rezystancja (opór elektryczny) to przeciwstawianie się obwodu przepływowi prądu elektrycznego. Ogranicza ona prąd: im większa rezystancja, tym trudniej prądowi (mierzonemu w amperach, A) płynąć. Zasadę tę doskonale opisuje prawo Ohma (V = R × I). Można je rozumieć tak: im większa rezystancja (R), tym wyższe napięcie (V) jest potrzebne, aby popłynął dany prąd (I).
  ![Prosta ilustracja napięcia, prądu i rezystancji](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Mówiąc prosto, rezystor to element elektroniczny, który ogranicza przepływ prądu elektrycznego.
W poniższym układzie widać, że im większa rezystancja, tym trudniej prądowi płynąć i tym słabiej świeci dioda. Bez rezystora dioda LED po prostu by się spaliła.

 ![Rezystancja to przeciwstawianie się obwodu przepływowi prądu elektrycznego.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Uwaga: rezystory nie mają biegunowości.**
Istnieją różne rodzaje rezystorów, które różnią się kształtem i działaniem. Zobacz poszczególne rodzaje wraz z ich symbolami:
 ![Różne rodzaje rezystorów](/componentOpen/resistance_type_img.png)
## Rezystor stały.
Rezystor stały to pasywny element elektroniczny, którego rezystancja jest stała i nie można jej zmienić. Ma stawiać dokładnie określony opór przepływowi prądu w obwodzie i w ten sposób ograniczać ruch elektronów zgodnie z prawem Ohma (V = R × I). Rezystory stałe stosuje się powszechnie do ustalania prądu, dzielenia napięcia i ochrony innych elementów elektronicznych.
Najważniejsze cechy:
- *1. Stała wartość:* rezystancja jest ustalana podczas produkcji i się nie zmienia.  
- *2. Dokładność:* rezystor jest często oznaczony kodem barwnym lub liczbą, która podaje rezystancję w omach (Ω).  

- *3. Zastosowania:* używane w niemal wszystkich układach elektronicznych, od sprzętu domowego po systemy przemysłowe.  
Rezystory stałe występują w kilku odmianach, z których każda ma cechy odpowiednie do określonych zastosowań.
**Oto główne rodzaje:**  
- *z 3, 4, 5, 6 paskami*  
- *ceramiczne*  
- *SMD (do montażu powierzchniowego) itd.*  

Szeregi rezystorów E6, E12, E24, E48, E96 i E192 należą do znormalizowanych szeregów wartości określonych w normie IEC 60063. Odpowiadają one znormalizowanym rezystancjom rozłożonym logarytmicznie, tak aby pokryć zakres wartości z daną dokładnością. Oto szczegółowy opis każdego szeregu:  
### Szereg E6.  
- *Dokładność:* ±20%  
- *Liczba wartości na dekadę:* 6  
- *Wartości:* 1,0; 1,5; 2,2; 3,3; 4,7; 6,8  
- *Zastosowanie:* ogólne, gdy duża dokładność nie jest wymagana.  

### Szereg E12.  
- *Dokładność:* ±10%  
- *Liczba wartości na dekadę:* 12  
- *Wartości:* 1,0; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2  
- *Zastosowanie:* typowe układy, w których wystarcza średnia dokładność.  

### Szereg E24.  
- *Dokładność:* ±5%.  
- *Liczba wartości na dekadę:* 24  
### Szereg E48.  
- *Dokładność:* ±2%.  
### Szereg E96  
- *Dokładność:* ±1%.  
### Szereg E192  
- *Dokładność:* ±0,5%, ±0,25% lub lepsza  

 **4. Tabela kodu barwnego rezystorów:**  
*wartości łatwo obliczysz w naszym kalkulatorze.*

 [Przejdź do kalkulatora kodu barwnego (znajdź kolory).](/calc/resistance-to-color)

 lub

 [Przejdź do kalkulatora kodu barwnego (znajdź wartość).](/calc/resistor-code)
  ![Tabela kodu barwnego rezystorów z 4 paskami](/Resistor_4_band_Table.png)

 ![Tabela kodu barwnego rezystorów z 4, 5 i 6 paskami](/resistor_4_5_6_bands.png)

### Rezystory ceramiczne i drutowe:
Rezystory ceramiczne i drutowe mogą rozproszyć więcej ciepła. Ich rezystancję łatwo odczytać, ponieważ zwykle jest nadrukowana bezpośrednio na obudowie.



### Rezystory SMD:
Rezystor SMD (Surface Mount Device) to element elektroniczny przeznaczony do montażu bezpośrednio na powierzchni płytki drukowanej (PCB), bez otworów przelotowych. Rezystory SMD są szeroko stosowane w nowoczesnej elektronice ze względu na małe wymiary, łatwość automatycznego montażu i dobre parametry.  



### *Wzory na połączenie szeregowe i równoległe:*
- **Połączenie szeregowe:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Połączenie równoległe:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Rezystory zmienne:

Należą do nich:  

**Potencjometry:**
Potencjometr to element elektroniczny, który służy do płynnej regulacji rezystancji. Często steruje takimi parametrami jak głośność dźwięku, jasność ekranu czy prędkość silnika.  

**Termistory:**
Termistory to elementy elektroniczne, których rezystancja zmienia się wraz z temperaturą. Służą do pomiaru, regulacji lub kompensacji zmian temperatury w różnych systemach.  

**Fotorezystory (LDR):**
Fotorezystory, zwane też LDR (Light Dependent Resistor), to elementy elektroniczne, których rezystancja zmienia się wraz z natężeniem światła. Powszechnie stosuje się je do wykrywania światła, często w układach automatycznego sterowania oświetleniem.  


**MOV (warystory tlenkowe):**
Warystory MOV (Metal Oxide Varistor) to elementy elektroniczne, które chronią obwody przed przejściowymi przepięciami. Działają jak „piorunochrony” sprzętu elektronicznego: pochłaniają skoki napięcia i zapobiegają uszkodzeniu wrażliwych elementów. Poniżej opisano ich działanie, cechy i zastosowania.  

*Działanie:*
Warystor MOV to element nieliniowy, którego rezystancja zależy od przyłożonego napięcia:  
- *W normalnych warunkach:* warystor ma bardzo dużą rezystancję i przepuszcza tylko znikomy prąd.  
- *Podczas przepięcia:* gdy napięcie przekroczy pewien próg (zwany napięciem warystora), rezystancja gwałtownie spada, dzięki czemu prąd może popłynąć, a energia przepięcia zostaje rozproszona.  

Po rozproszeniu przepięcia warystor wraca do stanu początkowego, o ile nie przekroczyło ono jego możliwości.

### *Zobacz inne elementy:*
- [Kondensator.](/component/capacitor)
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
