title: Co to jest rezonator kwarcowy? Precyzyjne oscylatory
description: Zobacz, jak kwarc dzięki piezoelektryczności wytwarza dokładny i stabilny sygnał zegarowy dla mikrokontrolerów i urządzeń do pomiaru czasu.
image: /component_all_quartz.png

# Kwarc

Kwarc (rezonator kwarcowy) to ważny pasywny element elektroniczny, który służy głównie do wytwarzania dokładnych i stabilnych sygnałów zegarowych w bardzo wielu urządzeniach elektronicznych. Wykorzystuje on piezoelektryczność, czyli właściwość fizyczną naturalnych i syntetycznych kryształów kwarcu.

### 1. Czym jest kwarc (materiał)?
- **Skład chemiczny:** kwarc to krystaliczna postać dwutlenku krzemu (SiO₂), związku chemicznego złożonego z jednego atomu krzemu i dwóch atomów tlenu. Jest jednym z najpowszechniejszych minerałów na Ziemi.
- **Struktura krystaliczna:** kwarc ma trygonalną strukturę krystaliczną, której zawdzięcza właściwości piezoelektryczne.
- **Piezoelektryczność:** to kluczowa właściwość kwarcu w zastosowaniach elektronicznych. Odkryta przez braci Curie w 1880 roku, piezoelektryczność to zdolność niektórych materiałów do wytwarzania napięcia elektrycznego pod wpływem naprężeń mechanicznych (prosty efekt piezoelektryczny) i odwrotnie, do mechanicznego odkształcania się pod wpływem przyłożonego napięcia (odwrotny efekt piezoelektryczny).

### 2. Działanie rezonatora kwarcowego
W elektronice słowo „kwarc” oznacza zwykle rezonator kwarcowy, czyli część, która ustala częstotliwość oscylatora. Jest to cienka płytka z kryształu kwarcu, precyzyjnie wycięta i wypolerowana do określonych wymiarów i pod określonym kątem względem osi krystalograficznych. Na przeciwległe powierzchnie płytki nanosi się metalowe elektrody (często ze złota lub srebra).

## Działanie łączy rezonans mechaniczny i piezoelektryczność:
1. **Przyłożenie napięcia przemiennego:** gdy do elektrod kwarcu przyłoży się napięcie przemienne, kryształ odkształca się mechanicznie wskutek odwrotnego efektu piezoelektrycznego.
2. **Rezonans mechaniczny:** płytka kwarcowa ma naturalne częstotliwości drgań mechanicznych, które zależą od jej wymiarów, kształtu i sposobu wycięcia (tzw. cięcia kryształu). Jeśli częstotliwość przyłożonego napięcia odpowiada jednej z tych częstotliwości rezonansowych, kryształ drga z maksymalną amplitudą.
3. **Wytwarzanie napięcia przemiennego:** drgania mechaniczne kryształu wytwarzają z kolei między elektrodami napięcie przemienne wskutek prostego efektu piezoelektrycznego. Napięcie to ma tę samą częstotliwość co drgania mechaniczne.
4. **Rezonans elektryczny:** przy częstotliwości rezonansu mechanicznego kwarc ma bardzo małą impedancję elektryczną (rezonans szeregowy) lub bardzo dużą (rezonans równoległy) i zachowuje się jak obwód RLC (rezystancja-indukcyjność-pojemność) o bardzo dużej dobroci (Q). Tak duża dobroć oznacza, że rezonans jest bardzo ostry, a pasmo bardzo wąskie, co pozwala wytwarzać bardzo stabilne i dokładne częstotliwości.

### 3. Najważniejsze parametry rezonatora kwarcowego
- **Częstotliwość rezonansowa (f₀):** częstotliwość, z którą kryształ drga najłatwiej; zależy od jego wymiarów i cięcia. Typowe częstotliwości wynoszą od kilku kiloherców (kHz) do kilkuset megaherców (MHz).
- **Tolerancja częstotliwości:** określa, jak bardzo częstotliwość rezonansowa kryształu zbliża się do wartości nominalnej. Zwykle podaje się ją w częściach na milion (ppm) lub w procentach (%). Typowe tolerancje to od ±10 ppm do ±100 ppm.
- **Stabilność temperaturowa:** zmiana częstotliwości rezonansowej wraz z temperaturą, wyrażona w ppm/°C. Różne cięcia kwarcu (AT, BT itd.) mają różną stabilność temperaturową. Najczęściej stosuje się cięcie AT ze względu na dobrą stabilność w pobliżu temperatury pokojowej.
- **Dobroć (Q):** miara ostrości rezonansu. Rezonatory kwarcowe mają niezwykle dużą dobroć (od 10 000 do kilkuset tysięcy), co zapewnia doskonałą stabilność częstotliwości.
- **Zastępcza rezystancja szeregowa (ESR):** efektywna rezystancja wewnętrzna kryształu przy częstotliwości rezonansowej. Pożądana jest mała wartość ESR, ponieważ ogranicza straty energii w układzie oscylatora.
- **Pojemność obciążenia (CL):** pojemność zewnętrzna podana przez producenta kryształu, dla której częstotliwość rezonansowa jest gwarantowana. Aby uzyskać częstotliwość nominalną, układ oscylatora musi zapewnić kryształowi właśnie taką pojemność.
- **Tryb pracy (szeregowy lub równoległy):** kryształ może pracować w rezonansie szeregowym (impedancja jest wtedy minimalna, a częstotliwość nieco niższa) lub w rezonansie równoległym (impedancja jest maksymalna, a częstotliwość nieco wyższa). Układ oscylatora projektuje się do pracy z kryształem w jednym z tych trybów, a nota katalogowa kryształu podaje tryb i odpowiednią pojemność obciążenia.
- **Starzenie:** powolna zmiana częstotliwości rezonansowej w czasie, zwykle wyrażana w ppm na rok.

### 4. Zastosowania kwarcu
Dzięki dużej dokładności i stabilności częstotliwości rezonatory kwarcowe są w elektronice wszechobecne. Ich zastosowania to między innymi:
- **Oscylatory zegarowe:** dokładne źródła sygnału zegarowego w mikrokontrolerach, mikroprocesorach, komputerach, zegarkach, zegarach i innych układach cyfrowych. Zegar steruje przebiegiem w czasie wszystkich operacji układu.
- **Wzorce częstotliwości:** zapewniają stabilną częstotliwość odniesienia dla nadajników i odbiorników radiowych, systemów łączności, przyrządów pomiarowych i sprzętu telekomunikacyjnego.
- **Filtry kwarcowe:** stosowane w układach przetwarzania sygnałów do budowy bardzo selektywnych filtrów o wąskim paśmie, zwłaszcza w technice częstotliwości radiowych (RF).
- **Czujniki:** piezoelektryczność kwarcu wykorzystuje się także w niektórych czujnikach do pomiaru ciśnienia, siły, przyspieszenia i innych wielkości fizycznych. Na przykład kwarcowe czujniki ciśnienia wykorzystują zmianę częstotliwości rezonansowej kryształu pod wpływem naprężeń mechanicznych.
- **Timery i chronometry:** stabilność częstotliwości kwarcu pozwala budować bardzo dokładne timery i chronometry.

### 5. Zalety rezonatorów kwarcowych
- **Duża dokładność i stabilność częstotliwości:** dzięki dużej dobroci Q są znacznie stabilniejsze niż obwody LC lub RC.
- **Mała wrażliwość na zmiany napięcia i temperatury (dla niektórych cięć):** temperatura wpływa nieznacznie na częstotliwość, ale niektóre cięcia kwarcu ograniczają ten efekt do minimum w danym zakresie temperatur.
- **Stosunkowo niski koszt:** w wielu typowych zastosowaniach rezonatory kwarcowe są ekonomiczne.
- **Małe wymiary:** dostępne w kompaktowych obudowach odpowiednich do nowoczesnych płytek PCB.
- **Niezawodność i trwałość:** używane zgodnie ze specyfikacją mają długą żywotność.

### 6. Wady rezonatorów kwarcowych
- **Wrażliwość na wstrząsy i wibracje:** silne uderzenia mogą uszkodzić kryształ lub zmienić jego częstotliwość rezonansową.
- **Ograniczony zakres częstotliwości:** produkcja kryształów na bardzo niskie lub bardzo wysokie częstotliwości bywa trudniejsza i droższa.
- **Konieczność użycia aktywnego układu oscylatora:** sam rezonator kwarcowy nie wytwarza oscylacji.
 Aby uzyskać sygnał zegarowy, trzeba go włączyć w aktywny układ oscylatora
  (zwykle z inwerterem CMOS lub tranzystorem).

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
- [NE555 (układ czasowy).](/component/NE555)
- [TL494 (sterownik PWM).](/component/tl494)
- [TDA2822 (wzmacniacz audio).](/component/tda2822)
- [LM386 (wzmacniacz audio).](/component/lm386)
- [TDA3886 (wzmacniacz audio).](/component/tda3886)
- [74HCxx (układy logiczne).](/component/serie74hcxx)
