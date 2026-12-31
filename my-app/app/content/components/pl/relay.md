title: Co to jest przekaźnik i jak działa? Styki NO, NC, SPDT
description: Poznaj przekaźniki elektromechaniczne i półprzewodnikowe. Zobacz, jak obwód niskiego napięcia bezpiecznie steruje urządzeniami dużej mocy.
image: /component_relais.png

# Przekaźnik  
Przekaźnik to łącznik elektromechaniczny lub elektroniczny, który pozwala sterować obwodem dużej mocy (lub wysokiego napięcia) za pomocą obwodu sterującego małej mocy (lub niskiego napięcia). Innymi słowy, działa jako pośrednik: mały prąd steruje znacznie większym.  

Aby dobrze zrozumieć przekaźnik, przyjrzyjmy się jego podstawom, rodzajom, działaniu, najważniejszym parametrom i zastosowaniom:  

## 1. **Podstawowa zasada działania (przekaźnik elektromechaniczny)**  
Większość przekaźników to przekaźniki elektromechaniczne, które wykorzystują elektromagnetyzm. Składają się z następujących części:  
- **Cewka (elektromagnes):** uzwojenie z przewodu na rdzeniu ferromagnetycznym. Gdy przez cewkę płynie prąd elektryczny, wytwarza ona pole magnetyczne.  
- **Zwora (część ruchoma):** ruchomy element (zwykle z metalu ferromagnetycznego), przyciągany przez pole magnetyczne cewki.  
- **Sprężyna powrotna:** utrzymuje zworę w położeniu spoczynkowym, gdy cewka nie jest zasilana.  
- **Styki elektryczne:** punkty, do których podłącza się obwód sterowany. Zazwyczaj wyróżnia się dwa rodzaje styków oraz styk wspólny:  
  - **Normalnie otwarte (NO):** są otwarte (obwód jest przerwany), gdy cewka nie jest zasilana, a zamykają się (obwód jest zamknięty), gdy zasilona cewka przyciąga zworę.  
  - **Normalnie zamknięte (NC):** są zamknięte (obwód jest zamknięty), gdy cewka nie jest zasilana, a otwierają się (obwód jest przerwany), gdy zasilona cewka przyciąga zworę.  
  - **Styk wspólny (COM):** wyprowadzenie, które łączy się ze stykiem NO lub NC zależnie od stanu cewki.  

**Działanie krok po kroku:**  
1. **Obwód sterujący (mała moc):** do cewki przekaźnika doprowadza się prąd elektryczny o małym natężeniu.  
2. **Powstanie pola magnetycznego:** prąd płynący przez cewkę wytwarza pole magnetyczne wokół rdzenia.  
3. **Przyciągnięcie zwory:** pole magnetyczne przyciąga zworę, pokonując siłę sprężyny powrotnej.  
4. **Zmiana stanu styków:** ruch zwory zmienia stan styków elektrycznych:  
   - Styki normalnie otwarte (NO) zamykają się i w obwodzie sterowanym płynie prąd.  
   - Styki normalnie zamknięte (NC) otwierają się i przerywają prąd w obwodzie sterowanym.  
5. **Powrót do stanu początkowego:** po odłączeniu prądu cewki pole magnetyczne zanika. Sprężyna powrotna przywraca zworę do pierwotnego położenia, a styki wracają do stanu spoczynkowego (NO otwarte, NC zamknięte).  

## 2. **Rodzaje przekaźników**  
Istnieje wiele rodzajów przekaźników, dostosowanych do różnych zastosowań:  
- **Przekaźniki elektromechaniczne (EMR):** opisany wyżej typ, w którym elektromagnes porusza stykami mechanicznymi. Są odporne i mogą przełączać duże prądy.  
- **Przekaźniki kontaktronowe:** mają styki hermetycznie zamknięte w szklanej rurce z próżnią lub gazem obojętnym. Uruchamia je zewnętrzny elektromagnes. Są szybkie, trwałe i mają małą rezystancję styków, ale są bardziej wrażliwe na wstrząsy i wibracje.  
- **Przekaźniki półprzewodnikowe (SSR):** nie mają części ruchomych. Prąd przełączają elementy półprzewodnikowe (takie jak tyrystory, triaki lub tranzystory MOSFET). Są szybsze, ciche, trwalsze i nie wytwarzają łuku elektrycznego, ale mogą mieć większy spadek napięcia i się nagrzewają.  
- **Przekaźniki czasowe:** zawierają mechanizm (elektroniczny, pneumatyczny lub termiczny), który opóźnia zmianę stanu styków po podaniu lub odłączeniu prądu sterującego.  
- **Przekaźniki mocy:** przeznaczone do przełączania dużych prądów i napięć. Stosowane w przemyśle, motoryzacji i sprzęcie AGD.  
- **Przekaźniki miniaturowe:** małe i lekkie, stosowane na płytkach PCB do przełączania sygnałów małej i średniej mocy.  
- **Przekaźniki zabezpieczeniowe:** stosowane w sieciach energetycznych do wykrywania zakłóceń (przetężenie, zbyt niskie napięcie itp.) i wyzwalania wyłączników, które chronią urządzenia.  
- **Przekaźniki samochodowe:** zaprojektowane specjalnie do trudnych warunków w pojazdach (wibracje, skrajne temperatury itp.).  

### 3. **Najważniejsze parametry przekaźników**  
- **Napięcie cewki:** napięcie potrzebne do zasilenia cewki i zadziałania przekaźnika. Typowe napięcia to 5 V, 12 V, 24 V DC oraz 24 V, 110 V, 230 V AC.  
- **Prąd cewki:** prąd pobierany przez cewkę przy podanym napięciu sterującym.  
- **Rezystancja cewki:** rezystancja elektryczna uzwojenia cewki.  
- **Obciążalność styków (napięcie):** największe napięcie, które styki mogą bezpiecznie przełączać.  
- **Obciążalność styków (prąd):** największy prąd, który styki mogą bezpiecznie przełączać. Zdolność łączeniowa może zależeć od rodzaju obciążenia (rezystancyjne, indukcyjne, pojemnościowe).  
- **Konfiguracja styków:** określa liczbę i rodzaj styków (NO, NC, COM). Typowe oznaczenia to:  
  - **SPST (Single Pole Single Throw):** jeden zestaw styków, normalnie otwarty (SPST-NO) lub normalnie zamknięty (SPST-NC).  
  - **SPDT (Single Pole Double Throw):** styk wspólny, który może łączyć się z jednym z dwóch pozostałych styków (jeden NO i jeden NC).  
  - **DPST (Double Pole Single Throw):** dwa zestawy styków działające jednocześnie, każdy NO lub NC.  
  - **DPDT (Double Pole Double Throw):** dwa zestawy styków SPDT działające jednocześnie.  
- **Czas zadziałania:** czas potrzebny na zmianę stanu styków po zasileniu cewki.  
- **Czas powrotu:** czas potrzebny na powrót styków do stanu spoczynkowego po odłączeniu prądu cewki.  
- **Trwałość (mechaniczna i elektryczna):** liczba cykli przełączania, które przekaźnik może wykonać przed awarią mechanicznie (bez obciążenia) i elektrycznie (przy określonym obciążeniu).  
- **Wytrzymałość dielektryczna:** największe napięcie między poszczególnymi obwodami przekaźnika (cewką i stykami), które przekaźnik wytrzymuje bez przebicia.  
- **Rezystancja styków:** rezystancja elektryczna między zamkniętymi stykami. Powinna być jak najmniejsza, aby ograniczyć straty mocy.  

### 4. **Zastosowania przekaźników**  
Przekaźniki mają bardzo wiele zastosowań, między innymi:  
- **Automatyka przemysłowa:** sterowanie silnikami, zaworami, przenośnikami i innymi urządzeniami przemysłowymi.  
- **Motoryzacja:** włączanie reflektorów, rozruszników, klaksonów itp.  
- **Sprzęt AGD:** sterowanie elementami grzejnymi oraz silnikami w lodówkach, pralkach itp.  
- **Telekomunikacja:** kierowanie sygnałów, przełączanie obwodów.  
- **Systemy bezpieczeństwa:** uruchamianie alarmów, blokowanie drzwi.  
- **Zasilacze:** przełączanie obwodów, ochrona przed przeciążeniem.  
- **Interfejsy mocy:** pozwalają układom logicznym małej mocy (mikrokontrolerom itp.) sterować urządzeniami dużej mocy.  
- **Zabezpieczenia elektryczne:** wykrywanie i odłączanie uszkodzeń w sieciach energetycznych.  

### **Zalety przekaźników**  
- **Izolacja galwaniczna:** elektryczne oddzielenie obwodu sterującego od sterowanego chroni przed skokami napięcia i problemami z masą.  
- **Duża zdolność łączeniowa:** przekaźniki elektromechaniczne mogą przełączać duże prądy i napięcia.  
- **Łatwość użycia:** stosunkowo łatwo je zrozumieć i zastosować w układach.  
- **Różne konfiguracje styków:** dostępne w wielu wersjach styków, odpowiednich do różnych potrzeb.  
- **Stosunkowo niski koszt (podstawowe przekaźniki elektromechaniczne).**  

### **Wady przekaźników**  
- **Ograniczona szybkość przełączania (przekaźniki elektromechaniczne):** części ruchome mają bezwładność mechaniczną.  
- **Zużycie mechaniczne (przekaźniki elektromechaniczne):** styki z czasem się zużywają, co ogranicza żywotność.  
- **Słyszalny dźwięk (przekaźniki elektromechaniczne):** ruch zwory powoduje klikanie.  
- **Łuk elektryczny (przekaźniki elektromechaniczne przełączające obciążenia indukcyjne):** wymaga układów gaszących łuk.  
- **Pobór mocy przez cewkę:** aby przekaźnik pozostał załączony, przez cewkę musi stale płynąć prąd.  

### **Wnioski**  
Przekaźnik jest niezbędnym elementem wielu systemów elektrycznych i elektronicznych: w niezawodny i wszechstronny sposób pozwala sterować obwodami dużej mocy za pomocą sygnałów małej mocy. Wybór rodzaju przekaźnika zależy od wymagań danego zastosowania: prądu, napięcia, szybkości, trwałości i warunków pracy.  

---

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
- [Bezpiecznik.](/component/fuse)
- [Mikrofon elektretowy.](/component/electret-micro)
- [Kwarc.](/component/quartz)
- [NE555 (układ czasowy).](/component/NE555)
- [TL494 (sterownik PWM).](/component/tl494)
- [TDA2822 (wzmacniacz audio).](/component/tda2822)
- [LM386 (wzmacniacz audio).](/component/lm386)
- [TDA3886 (wzmacniacz audio).](/component/tda3886)
- [74HCxx (układy logiczne).](/component/serie74hcxx)
