title: Mikrofon elektretowy: co to jest i jak działa?
description: Poznaj elektretowe mikrofony pojemnościowe. Zobacz, dlaczego dzięki trwałemu ładunkowi świetnie nadają się do telefonów i urządzeń przenośnych.
image: /component_micro.png

# Mikrofon elektretowy

Mikrofon elektretowy to rodzaj mikrofonu pojemnościowego, w którym zastosowano materiał elektretowy o trwałym ładunku elektrostatycznym. Tradycyjne mikrofony pojemnościowe wymagają zewnętrznego napięcia polaryzacji, natomiast mikrofony elektretowe mają ten ładunek wbudowany, dzięki czemu są prostsze, mniejsze i często tańsze. Są niezwykle rozpowszechnione w bardzo wielu zastosowaniach, od telefonów komórkowych po profesjonalne systemy nagraniowe.

*Oto szczegółowe omówienie mikrofonów elektretowych:*

## 1. **Zasada działania**
Mikrofon elektretowy wykorzystuje zmiany pojemności kondensatora wywołane falami dźwiękowymi. Składa się z dwóch głównych części, które tworzą kondensator:

- **Membrana:** cienka błona (zwykle z tworzywa Mylar lub teflonu) pokryta materiałem przewodzącym (często cienką warstwą złota lub aluminium). Membrana jest jedną okładką kondensatora i drga pod wpływem docierających fal dźwiękowych.
- **Elektroda tylna:** nieruchoma płytka metalowa, która stanowi drugą okładkę kondensatora. Jedna z tych dwóch okładek (zwykle elektroda tylna, czasem membrana) zawiera materiał elektretowy.

## **Co to jest elektret?**  
Elektret to dielektryk (izolator elektryczny), który został trwale spolaryzowany elektrycznie. Polaryzacja ta jest odpowiednikiem trwałego namagnesowania magnesu. Raz naładowany elektret zachowuje wewnętrzny ładunek elektryczny przez bardzo długi czas (dziesiątki, a nawet setki lat) bez zewnętrznego źródła zasilania. Typowe materiały elektretowe to niektóre polimery, takie jak teflon FEP, poliwęglan i polipropylen. Ładuje się je podczas produkcji silnym polem elektrycznym lub przez bombardowanie elektronami.

**Jak dźwięk zamienia się w sygnał elektryczny:**
1. **Fale dźwiękowe:** zmiany ciśnienia powietrza wywołane falami dźwiękowymi wprawiają membranę mikrofonu w drgania.
2. **Zmiana pojemności:** odległość między drgającą membraną a nieruchomą elektrodą tylną (elektretem) zmienia się wraz z tymi drganiami. Pojemność kondensatora jest odwrotnie proporcjonalna do odległości między okładkami (C = εA/d, gdzie C to pojemność, ε to przenikalność elektryczna materiału między okładkami, A to powierzchnia okładek, a d to odległość między nimi), dlatego pojemność kondensatora utworzonego przez membranę i elektrodę tylną zmienia się w rytm fal dźwiękowych.
3. **Zmiana napięcia (potencjału):** elektret ma trwały ładunek elektryczny, więc utrzymuje stały ładunek kondensatora. Gdy ruch membrany zmienia pojemność, musi się zmienić napięcie (różnica potencjałów) między okładkami kondensatora (Q = CV, gdzie Q to ładunek, C to pojemność, a V to napięcie). Ponieważ Q jest stałe (dzięki elektretowi), zmiana C powoduje zmianę V.
4. **Wzmocnienie przez wbudowany tranzystor FET:** zmiany napięcia wytwarzane przez kondensator elektretowy są bardzo małe, a jego impedancja wyjściowa jest bardzo duża. Aby sygnał nadawał się do użycia, większość mikrofonów elektretowych ma tranzystor polowy (FET) wbudowany bezpośrednio w obudowę. FET działa jako konwerter impedancji (bufor): zamienia dużą impedancję kondensatora na znacznie mniejszą impedancję wyjściową, dzięki czemu sygnał można przesłać na większą odległość bez znacznych strat. FET wymaga do pracy niewielkiego zewnętrznego zasilania (zwykle od 1,5 V do 10 V). Zasilanie to często nazywa się „napięciem polaryzacji”, choć nie służy ono do polaryzacji samego elektretu.
5. **Sygnał wyjściowy:** na wyjściu tranzystora FET pojawia się napięcie przemienne, które odwzorowuje zmiany ciśnienia akustycznego odebrane przez membranę.

## 2. **Główne części mikrofonu elektretowego**
- **Kapsuła elektretowa:** serce mikrofonu. Zawiera membranę, elektrodę tylną (z elektretem) i często tranzystor FET dopasowujący impedancję. Zwykle jest mała (kilka milimetrów średnicy).
- **Membrana:** drgająca błona pokryta materiałem przewodzącym.
- **Elektroda tylna (elektret):** nieruchoma płytka z materiału elektretowego lub płytka metalowa z przymocowanym materiałem elektretowym.
- **FET (tranzystor polowy):** wzmacniacz dopasowujący impedancję, wbudowany w kapsułę lub umieszczony tuż przy niej. Do pracy wymaga zewnętrznego zasilania.
- **Obudowa:** chroni elementy wewnętrzne i umożliwia mechaniczne zamocowanie mikrofonu.
- **Złącze wyjściowe:** pozwala podłączyć mikrofon do przedwzmacniacza lub innego urządzenia nagrywającego. Typowe złącza to TRS (jack), XLR oraz złącza firmowe w niektórych urządzeniach.

## 3. **Rodzaje mikrofonów elektretowych**
Mikrofony elektretowe można podzielić według kilku kryteriów:

### **Rodzaj membrany:**
  - *Mikrofony z membraną elektretową (foil electret):* sama membrana jest cienką folią z materiału elektretowego.
  - *Mikrofony z elektretem tylnym (back electret):* elektret jest częścią elektrody tylnej. To najczęściej spotykany typ.
  - *Mikrofony z elektretem przednim (front electret):* elektret znajduje się po wewnętrznej stronie przedniej pokrywy.

### **Kierunkowość (charakterystyka kierunkowa):** jak wszystkie mikrofony, mikrofony elektretowe mają różne charakterystyki, które określają ich czułość na dźwięki z różnych kierunków:
  - *Dookólna:* czuły na dźwięk ze wszystkich kierunków.
  - *Kardioidalna:* bardziej czuły na dźwięk z przodu, tłumi dźwięk z tyłu.
  - *Superkardioidalna i hiperkardioidalna:* węższa niż kardioidalna, z pewną czułością z tyłu.
  - *Dwukierunkowa (ósemkowa):* czuły na dźwięk z przodu i z tyłu, tłumi dźwięk z boków.

### **Rodzaj wyjścia:**
  - *Mikrofony dwuprzewodowe:* mają dwa przewody: jeden dla sygnału wyjściowego i zasilania FET, drugi dla masy.
  - *Mikrofony trójprzewodowe:* mają trzy przewody: jeden dla sygnału wyjściowego, jeden dla zasilania FET i osobną masę.

## **Zastosowania:**
  - *Mikrofony w telefonach komórkowych i urządzeniach przenośnych:* małe, lekkie i energooszczędne.
  - *Mikrofony w zestawach słuchawkowych:* często zminiaturyzowane, o charakterystyce kardioidalnej, która oddziela głos od hałasu otoczenia.
  - *Mikrofony krawatowe (lavalier):* małe mikrofony dookólne lub kardioidalne, używane podczas wywiadów i prezentacji.
  - *Mikrofony do nagrań (amatorskie i profesjonalne):* dostępne z różnymi charakterystykami i o różnej jakości dźwięku.
  - *Mikrofony w systemach monitoringu i bezpieczeństwa.*

### 4. **Zalety mikrofonów elektretowych**
- **Prostota i małe wymiary:** brak potrzeby stosowania skomplikowanego zewnętrznego napięcia polaryzacji pozwala na bardzo kompaktowe konstrukcje.
- **Niższy koszt:** zwykle są tańsze w produkcji niż mikrofony pojemnościowe z zewnętrzną polaryzacją.
- **Mały pobór mocy:** wbudowany wzmacniacz FET pobiera bardzo mały prąd, dlatego idealnie nadają się do urządzeń przenośnych zasilanych z baterii.
- **Dobra czułość i pasmo przenoszenia:** w wielu zastosowaniach czułością i charakterystyką częstotliwościową dorównują tradycyjnym mikrofonom pojemnościowym.
- **Stosunkowo duża odporność:** choć są wrażliwe na silne wstrząsy mechaniczne, zwykle są wytrzymalsze niż niektóre inne typy mikrofonów.

### 5. **Wady mikrofonów elektretowych**
- **Trwałość elektretu:** choć ładunek elektretu ma się utrzymywać bardzo długo, z czasem może powoli zanikać, zwłaszcza przy skrajnej temperaturze i wilgotności, co może obniżyć czułość.
- **Zróżnicowana jakość dźwięku:** jakość dźwięku może się znacznie różnić zależnie od konstrukcji i jakości elementów. Tanie modele mogą mieć większe szumy i mniej liniową charakterystykę częstotliwościową niż wysokiej klasy studyjne mikrofony pojemnościowe.
- **Konieczność zasilania (FET):** sama kapsuła nie wymaga polaryzacji, ale wbudowany tranzystor FET potrzebuje niewielkiego zasilania.
- **Wrażliwość na zakłócenia elektromagnetyczne (EMI):**
wbudowany układ wzmacniacza może być podatny na zakłócenia,
 jeśli mikrofon nie jest odpowiednio ekranowany.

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
- [Kwarc.](/component/quartz)
- [NE555 (układ czasowy).](/component/NE555)
- [TL494 (sterownik PWM).](/component/tl494)
- [TDA2822 (wzmacniacz audio).](/component/tda2822)
- [LM386 (wzmacniacz audio).](/component/lm386)
- [TDA3886 (wzmacniacz audio).](/component/tda3886)
- [74HCxx (układy logiczne).](/component/serie74hcxx)
