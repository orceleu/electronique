title: 74HCxx-serie: digitale logica-IC's en poorten
description: Gids voor de High-speed CMOS-familie 74HCxx. Leer alles over logische functies, NAND-poorten, inverters en schuifregisters voor digitale schakelingen.
image: /74hcxx.png

# 74HCXX

De "74HCxx-serie" is een populaire familie van digitale logica-IC's in High-speed CMOS-technologie (Complementary Metal-Oxide-Semiconductor). Ze hoort bij de grotere 7400-serie van logica-IC's, die verschillende technologieën omvat (TTL, LS, HCT enz.). De "xx" staat voor een nummer dat de logische functie van het IC aangeeft (de 74HC00 bevat bijv. vier NAND-poorten met 2 ingangen, de 74HC04 zes inverters, de 74HC32 vier OR-poorten met 2 ingangen, enz.).

### Gangbare 74HCxx-IC's

| IC-nummer | Functie |
|-----------|----------|
| 74HC00 | Viervoudige NAND-poort met 2 ingangen |
| 74HC02 | Viervoudige NOR-poort met 2 ingangen |
| 74HC04 | Zesvoudige inverter (NOT-poort) |
| 74HC08 | Viervoudige AND-poort met 2 ingangen |
| 74HC32 | Viervoudige OR-poort met 2 ingangen |
| 74HC74 | Tweevoudige D-flipflop met preset en clear |
| 74HC138 | 3-naar-8-decoder/demultiplexer |
| 74HC139 | Tweevoudige 2-naar-4-decoder/demultiplexer |
| 74HC151 | 8-naar-1-multiplexer |
| 74HC153 | Tweevoudige 4-naar-1-multiplexer |
| 74HC164 | 8-bits schuifregister, serieel in/parallel uit |
| 74HC165 | 8-bits schuifregister, parallel in/serieel uit |
| 74HC573 | Achtvoudige transparante D-latch (3-state) |
| 74HC574 | Achtvoudige D-flipflop (3-state) |
| 74HC595 | 8-bits schuifregister met uitgangsregister (3-state) |

Deze tabel toont enkele van de meest gebruikte IC's uit de 74HCxx-serie. De familie telt nog veel meer IC's, met een grote verscheidenheid aan logische functies voor allerlei digitale toepassingen.

### Uitgebreide eigenschappen van de 74HCxx-serie

## 1. High-speed CMOS-technologie (HCMOS)

| Eigenschap | Beschrijving |
|---------------|-------------|
| Laag energieverbruik | Door het zeer lage statische stroomverbruik (als de ingangen niet van toestand veranderen) ideaal voor toepassingen op batterijen |
| Hoge schakelsnelheid | "HC" staat voor High-speed CMOS: snelheden vergelijkbaar met 74LS-TTL, met behoud van het lage verbruik van CMOS |
| Breed voedingsspanningsbereik | Meestal 2 V tot 6 V, wat meer ontwerpvrijheid geeft dan TTL |
| Hoge storingsongevoeligheid | Minder gevoelig voor storing dan TTL, omdat de ingangsdrempels evenredig zijn met de voedingsspanning |
| Hoge ingangsimpedantie | Door de zeer hoge ingangsimpedantie kan één uitgang veel ingangen aansturen (hoge fan-out) |
| Gevoeligheid voor ESD | Gevoeliger voor elektrostatische ontlading dan TTL; vraagt om de juiste voorzorgsmaatregelen |

## 2. Compatibiliteit en logische functies

| Kenmerk | Beschrijving |
|---------|-------------|
| Standaard logische functies | Omvat basispoorten (AND, NAND, OR, NOR, XOR, NOT), flipflops, tellers, schuifregisters, multiplexers, decoders, buffers en bustransceivers |
| Pincompatibiliteit | Ontworpen om pincompatibel te zijn met veel IC's uit de 74LS-TTL-serie (let wel op de verschillen in spanningsniveaus) |
| HCT-varianten | De 74HCTxx-serie heeft TTL-compatibele ingangsdrempels en behoudt de CMOS-uitgangsniveaus |

## 3. Typische elektrische eigenschappen

| Parameter | Waarde |
|-----------|-------|
| Voedingsspanning (VCC) | 2 V tot 6 V (prestaties gespecificeerd bij 2 V, 4,5 V en 6 V) |
| Statische voedingsstroom (ICC) | Zeer laag, meestal enkele microampère (µA) |
| Ingangsspanningsniveaus (VIL max) | Ongeveer 0,5 V tot 1,8 V (bij VCC van 2 V tot 6 V) |
| Ingangsspanningsniveaus (VIH min) | Ongeveer 1,5 V tot 4,2 V (bij VCC van 2 V tot 6 V) |
| Uitgangsspanningsniveaus (VOL max) | Zeer dicht bij 0 V bij lage uitgangsstroom |
| Uitgangsspanningsniveaus (VOH min) | Zeer dicht bij VCC bij lage uitgangsstroom |
| Uitgangsstroom (IOH/IOL) | Kan een bescheiden stroom leveren of opnemen (enkele mA) |
| Propagatievertraging (tpd) | Meestal enkele nanoseconden (ns) |

### 4. Gangbare toepassingen
74HCxx-IC's worden gebruikt in uiteenlopende digitale toepassingen, waaronder:
- Stuur- en interfacelogica
- Digitale systemen met microcontrollers
- Automatisering en robotica
- Elektronische meetapparatuur
- Embedded systemen
- Elektronicaprojecten voor hobby en onderwijs
- "Glue logic" om onderdelen van een digitaal systeem met elkaar te verbinden

### Samenvatting
De 74HCxx-serie is een familie van High-speed CMOS-logica-IC's met een laag energieverbruik, een goede schakelsnelheid, een breed voedingsspanningsbereik en compatibiliteit met veel logische TTL-functies.
 Ze is een veelzijdige oplossing voor allerlei digitale toepassingen.
 ### *Bekijk ook andere componenten:*
- [Weerstand.](/component/resistance)
- [Condensator.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Spoel.](/component/inductor)
- [Optocoupler.](/component/optoCoupler)
- [Spanningsregelaar.](/component/regulator)
- [Diode.](/component/diode)
- [Transformator.](/component/transformer)
- [Keramische resonator.](/component/ceramic-resonator)
- [Relais.](/component/relay)
- [Zekering.](/component/fuse)
- [Electretmicrofoon.](/component/electret-micro)
- [Kwartskristal.](/component/quartz)
- [NE555 (timer-IC).](/component/NE555)
- [TL494 (PWM-IC).](/component/tl494)
- [TDA2822 (audio-IC).](/component/tda2822)
- [TDA3886 (audio-IC).](/component/tda3886)
- [LM386 (audio-IC).](/component/lm386)
