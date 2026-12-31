title: Co to jest tranzystor i jak działa? BJT, FET i MOSFET
description: Poznaj podstawy tranzystorów: BJT, FET, różnice między NPN i PNP oraz to, jak wzmacniają i przełączają sygnały elektryczne.
image: /component_all_transistor.png

# Tranzystor  

Tranzystor to podstawowy element elektroniczny, który odgrywa kluczową rolę we wzmacnianiu i przełączaniu sygnałów elektrycznych. Jest szeroko stosowany w wielu urządzeniach elektronicznych, takich jak komputery, telewizory, telefony komórkowe, radia itp. (procesor może zawierać miliardy tranzystorów o wymiarach rzędu nanometrów). Tranzystor bipolarny składa się z trzech warstw półprzewodnika: typu N (ujemnego), typu P (dodatniego) i ponownie typu N (ujemnego) lub odwrotnie, które tworzą dwa złącza PN. Tranzystory dzieli się na dwa główne rodzaje: **tranzystory bipolarne (BJT)** i **tranzystory polowe (FET)**.  

Zobacz odpowiednie ilustracje i symbole poniżej:  

---
   ![Rodzaje i symbole tranzystorów.](/componentOpen/transistors_types.png)

## **Tranzystor bipolarny (BJT - Bipolar Junction Transistor)**  
Tranzystor bipolarny to element elektroniczny o trzech wyprowadzeniach (emiter, baza, kolektor), zbudowany z trzech domieszkowanych warstw półprzewodnika (NPN lub PNP). Działa jako łącznik lub wzmacniacz prądu: mały prąd doprowadzony do **bazy** steruje większym prądem między **emiterem** a **kolektorem**. Istnieją dwa główne rodzaje, **NPN** i **PNP**, które różnią się polaryzacją napięć i kierunkiem prądu.  

### **Pojęcie wzmocnienia**  
Wzmocnienie określa zdolność tranzystora do wzmacniania sygnału elektrycznego: prądu, napięcia lub mocy. To podstawowy parametr, który mówi, jak skutecznie tranzystor zwiększa amplitudę (wysokość, napięcie) sygnału.  

W przypadku tranzystora bipolarnego wyróżnia się przede wszystkim dwa rodzaje wzmocnienia. Najczęściej używa się ich w **układzie wspólnego emitera**, czyli najbardziej typowym układzie wzmacniającym:  

1. **Wzmocnienie prądowe (β lub hFE)**  
   - To stosunek **prądu kolektora (Ic)**, czyli prądu wyjściowego, do **prądu bazy (Ib)**, czyli prądu wejściowego.  
   - Określa, ile razy tranzystor wzmacnia prąd wprowadzony do bazy, aby uzyskać większy prąd kolektora.  
   - Typowa wartość β wynosi od **50 do 300** dla tranzystorów małosygnałowych, ale może być inna w tranzystorach mocy lub w szczególnych układach, takich jak układ Darlingtona.  
   - **Wzór:** β = Ic / Ib  

2. **Wzmocnienie napięciowe (Av)**  
   - We wzmacniaczu z tranzystorem bipolarnym wzmocnienie napięciowe to stosunek **napięcia wyjściowego (na kolektorze)** do **napięcia wejściowego (na bazie)**.  
   - Jego wartość zależy od konfiguracji układu (użytych rezystorów itp.) i parametrów tranzystora.  

Podsumowując, **wzmocnienie** tranzystora bipolarnego to współczynnik, który określa, ile razy sygnał wejściowy zostaje zwiększony, aby powstał sygnał wyjściowy. Duże wzmocnienie oznacza silniejsze wzmacnianie sygnału. Parametr ten ma kluczowe znaczenie dla właściwości wzmacniacza z tranzystorem bipolarnym. Trzeba pamiętać, że wzmocnienie tranzystora nie jest stałe i może się zmieniać zależnie od prądu kolektora, napięcia kolektor-emiter, temperatury i częstotliwości sygnału.  

---  
![Porównanie tranzystorów FET i BJT](/componentOpen/fet_vs_bjt.png)

## **Tranzystor polowy (FET - Field-Effect Transistor)**  
Tranzystor polowy to element elektroniczny o trzech wyprowadzeniach (**źródło, dren, bramka**), w którym prądem między źródłem a drenem steruje **pole elektryczne** wytworzone przez napięcie bramki. W odróżnieniu od tranzystorów bipolarnych, sterowanych prądem, tranzystory FET są **sterowane napięciem**, dzięki czemu mają bardzo dużą impedancję wejściową. Istnieją dwa główne rodzaje: **JFET (złączowy FET)** i **MOSFET (Metal-Oxide-Semiconductor FET)**, każdy z podtypami (z kanałem N lub P, a w przypadku MOSFET-ów także wzbogacane lub zubożane). W skrócie: jest to łącznik lub wzmacniacz sterowany napięciem.  

### **1. JFET (złączowy tranzystor polowy)**  
JFET to rodzaj tranzystora polowego, w którym przewodzeniem między źródłem a drenem steruje napięcie przyłożone do bramki.  

**Najważniejsze informacje:**  
- **Sterowanie polem elektrycznym:** w odróżnieniu od tranzystorów bipolarnych, sterowanych prądem, JFET za pomocą pola elektrycznego zmienia szerokość przewodzącego kanału między źródłem a drenem.  
- **Złącze PN:** bramka tworzy z przewodzącym kanałem złącze PN. Napięcie wsteczne przyłożone do tego złącza wytwarza obszar zubożony, który zwęża kanał i zmniejsza prąd między źródłem a drenem.  
- **Sterowanie napięciem:** mała zmiana napięcia bramki może wywołać dużą zmianę prądu dren-źródło.  
- **Duża impedancja wejściowa:** dzięki złączu PN spolaryzowanemu zaporowo JFET ma bardzo dużą impedancję wejściową bramki, więc pobiera z obwodu sterującego minimalny prąd.  
- **Dwa rodzaje:** JFET z kanałem N i z kanałem P, zależnie od typu półprzewodnika, z którego wykonano kanał.  
- **Zastosowania:** wzmacniacze, łączniki i układy o dużej impedancji wejściowej.  

### **2. MOSFET (Metal-Oxide-Semiconductor FET)**  
MOSFET to inny rodzaj tranzystora polowego. Od JFET-a różni się sposobem, w jaki bramka steruje prądem.  

**Najważniejsze informacje:**  
- **Izolowana bramka:** cechą charakterystyczną MOSFET-a jest bramka odizolowana od przewodzącego kanału cienką warstwą tlenku (zwykle dwutlenku krzemu, SiO₂). Od tej budowy pochodzi nazwa „metal-tlenek-półprzewodnik”.  
- **Sterowanie polem elektrycznym (bez prądu bramki):** napięcie przyłożone do bramki wytwarza w tlenku pole elektryczne. Pole to przyciąga (lub odpycha) nośniki ładunku (elektrony lub dziury) w leżącym pod spodem kanale i zmienia jego przewodność, a tym samym prąd między źródłem a drenem. Dzięki izolacji prąd bramki jest praktycznie równy zeru.  
- **Dwa tryby pracy:**  
  - **Tryb wzbogacany (enhancement):** przy zerowym napięciu bramki kanał nie istnieje. Powstaje dopiero po przyłożeniu odpowiedniego napięcia do bramki. To najczęściej stosowany rodzaj w roli łącznika.  
  - **Tryb zubożany (depletion):** kanał istnieje już przy zerowym napięciu bramki. Odpowiednie napięcie bramki (o przeciwnej polaryzacji) zmniejsza przewodność kanału, odpychając nośniki ładunku.  
- **Dwa rodzaje kanału:** podobnie jak JFET-y, MOSFET-y występują w odmianach z **kanałem N (NMOS)** i z **kanałem P (PMOS)**, zależnie od nośników większościowych w kanale.  
- **Niezwykle duża impedancja wejściowa:** dzięki tlenkowej izolacji bramki MOSFET-y mają jeszcze większą impedancję wejściową niż JFET-y, zwykle rzędu kilku gigaomów.  
- **Zastosowania:** MOSFET-y są wszechobecne w elektronice cyfrowej (mikroprocesory, pamięci), zasilaczach, wzmacniaczach i układach przełączania mocy.  

### **FET mocy RF (LDMOS - Laterally Diffused MOSFET)**  
LDMOS to specjalny **MOSFET RF dużej mocy** o **strukturze lateralnej**, która lepiej znosi wysokie napięcia.  

**Najważniejsze informacje:**  
- **Struktura lateralna:** w odróżnieniu od zwykłych MOSFET-ów mocy o strukturze pionowej tranzystory LDMOS mają budowę płaską (lateralną). Taki układ poprawia rozkład pola elektrycznego i wytrzymałość napięciową.  
- **Podwójna dyfuzja:** kanał powstaje w dwóch etapach dyfuzji domieszek, co pozwala dokładnie kontrolować jego długość i domieszkowanie oraz zoptymalizować parametry RF i napięcie przebicia.  
- **Główne zastosowania:** wzmacniacze mocy RF w stacjach bazowych telefonii komórkowej, radary, nadajniki radiowe i telewizyjne, przemysłowe nagrzewanie RF i mikrofalowe oraz niektóre układy audio dużej mocy.  

## **Tranzystor hybrydowy (IGBT - Insulated Gate Bipolar Transistor)**  
IGBT to tranzystor hybrydowy, który łączy **MOSFET (wejście)** i **tranzystor bipolarny (wyjście)**. Steruje się nim napięciem bramka-emiter (jak MOSFET-em), ale przewodzi (między kolektorem a emiterem) tak jak tranzystor bipolarny.  

**Zalety:**  
- Mała moc sterowania bramki (jak w MOSFET-ach).  
- Mniejsze straty przewodzenia niż w MOSFET-ach przy wysokim napięciu (przy tej samej powierzchni struktury).  
- Może pracować przy znacznie wyższych napięciach niż MOSFET-y.  

**Zastosowania:**  
- Energoelektronika (falowniki, napędy silników, pojazdy elektryczne).  

---  

### **Tabela podsumowująca**  

| **Rodzaj**     | **Sterowanie**    | **Najważniejsze cechy**              | **Zastosowania**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Prąd (baza)      | Duże wzmocnienie prądowe, szybkie przełączanie | Wzmacniacze, układy analogowe |  
| **JFET**       | Napięcie (bramka) | Duża impedancja wejściowa, prosta budowa | Wzmacniacze niskoszumne, klucze analogowe |  
| **MOSFET**     | Napięcie (bramka) | Ogromna impedancja wejściowa, skalowalność | Logika cyfrowa, energoelektronika |  
| **LDMOS**      | Napięcie (bramka) | Zoptymalizowany do RF i dużej mocy   | Stacje bazowe, radary                |  
| **IGBT**       | Napięcie (bramka) | Wysoka sprawność przy dużej mocy     | Napędy silników, falowniki, pojazdy elektryczne |

### *Zobacz inne elementy:*
- [Rezystor.](/component/resistance)
- [Kondensator.](/component/capacitor)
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
