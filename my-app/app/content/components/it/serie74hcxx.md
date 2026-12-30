title: Serie 74HCxx: porte logiche digitali e funzioni
description: Guida alla famiglia High-speed CMOS 74HCxx: funzioni logiche, porte NAND, inverter e registri a scorrimento per i circuiti digitali.
image: /74hcxx.png

# 74HCXX

La “serie 74HCxx” è una popolare famiglia di circuiti integrati logici digitali in tecnologia High-speed CMOS (Complementary Metal-Oxide-Semiconductor). Appartiene alla più ampia serie 7400 di IC logici, che comprende varie tecnologie (TTL, LS, HCT ecc.). La sigla “xx” rappresenta un numero che identifica la funzione logica dell’integrato (es. il 74HC00 contiene quattro porte NAND a 2 ingressi, il 74HC04 sei inverter, il 74HC32 quattro porte OR a 2 ingressi ecc.).

### Integrati 74HCxx comuni

| Sigla | Funzione |
|-----------|----------|
| 74HC00 | Quattro porte NAND a 2 ingressi |
| 74HC02 | Quattro porte NOR a 2 ingressi |
| 74HC04 | Sei inverter (porte NOT) |
| 74HC08 | Quattro porte AND a 2 ingressi |
| 74HC32 | Quattro porte OR a 2 ingressi |
| 74HC74 | Doppio flip-flop di tipo D con preset e clear |
| 74HC138 | Decoder/demultiplexer da 3 a 8 linee |
| 74HC139 | Doppio decoder/demultiplexer da 2 a 4 linee |
| 74HC151 | Multiplexer 8 a 1 |
| 74HC153 | Doppio multiplexer 4 a 1 |
| 74HC164 | Registro a scorrimento a 8 bit, ingresso seriale/uscita parallela |
| 74HC165 | Registro a scorrimento a 8 bit, ingresso parallelo/uscita seriale |
| 74HC573 | Otto latch trasparenti di tipo D (3-state) |
| 74HC574 | Otto flip-flop di tipo D (3-state) |
| 74HC595 | Registro a scorrimento a 8 bit con registro di uscita (3-state) |

Questa tabella mostra alcuni degli integrati più frequenti della serie 74HCxx. In questa famiglia ne esistono molti altri, che offrono un’ampia varietà di funzioni logiche per le diverse esigenze dell’elettronica digitale.

### Caratteristiche dettagliate della serie 74HCxx

## 1. Tecnologia High-Speed CMOS (HCMOS)

| Caratteristica | Descrizione |
|---------------|-------------|
| Basso consumo | Il consumo statico di corrente molto basso (quando gli ingressi non cambiano stato) li rende ideali per le applicazioni a batteria |
| Alta velocità di commutazione | “HC” sta per High-speed CMOS: velocità paragonabile ai TTL 74LS, con i vantaggi di consumo dei CMOS |
| Ampio intervallo di alimentazione | In genere da 2 V a 6 V, con più flessibilità di progetto rispetto ai TTL |
| Elevata immunità al rumore | Migliore immunità al rumore rispetto ai TTL, perché le soglie di ingresso sono proporzionali alla tensione di alimentazione |
| Alta impedenza di ingresso | L’impedenza di ingresso molto alta permette di collegare molti ingressi a una sola uscita (fan-out elevato) |
| Sensibilità alle ESD | Più sensibili alle scariche elettrostatiche dei TTL: vanno maneggiati con le dovute precauzioni |

## 2. Compatibilità e funzioni logiche

| Caratteristica | Descrizione |
|---------|-------------|
| Funzioni logiche standard | Comprende porte di base (AND, NAND, OR, NOR, XOR, NOT), flip-flop, contatori, registri a scorrimento, multiplexer, decoder, buffer e transceiver per bus |
| Compatibilità dei pin | Progettati per avere la stessa piedinatura di molti integrati TTL della serie 74LS (ma occorre tenere conto delle differenze nei livelli di tensione) |
| Varianti HCT | La serie 74HCTxx ha soglie di ingresso compatibili TTL, mantenendo livelli di uscita CMOS |

## 3. Caratteristiche elettriche tipiche

| Parametro | Valore |
|-----------|-------|
| Tensione di alimentazione (VCC) | Da 2 V a 6 V (con prestazioni specificate a 2 V, 4,5 V e 6 V) |
| Corrente di alimentazione statica (ICC) | Molto bassa, in genere pochi microampere (µA) |
| Livelli di tensione di ingresso (VIL max) | 0,5 V con VCC = 2 V; 1,35 V con 4,5 V; 1,8 V con 6 V |
| Livelli di tensione di ingresso (VIH min) | 1,5 V con VCC = 2 V; 3,15 V con 4,5 V; 4,2 V con 6 V |
| Livelli di tensione di uscita (VOL max) | Molto vicino a 0 V con bassa corrente di uscita |
| Livelli di tensione di uscita (VOH min) | Molto vicino a VCC con bassa corrente di uscita |
| Corrente di uscita (IOH/IOL) | Capacità moderata di erogare/assorbire corrente (pochi mA) |
| Ritardo di propagazione (tpd) | In genere pochi nanosecondi (ns) |

### 4. Applicazioni comuni
Gli integrati 74HCxx sono usati in un’ampia gamma di applicazioni di elettronica digitale, tra cui:
- Logica di controllo e di interfaccia
- Sistemi digitali basati su microcontrollore
- Automazione e robotica
- Strumentazione elettronica
- Sistemi embedded
- Progetti di elettronica hobbistici e didattici
- “Glue logic” per collegare i componenti di un sistema digitale

### Riepilogo
La serie 74HCxx è una famiglia di IC logici CMOS ad alta velocità che offre basso consumo, buona velocità di commutazione, ampio intervallo di tensione di funzionamento e compatibilità con molte funzioni logiche TTL.
 È una soluzione versatile per varie applicazioni digitali.
 ### *Scopri altri componenti:*
- [Resistenza.](/component/resistance)
- [Condensatore.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristore.](/component/thyristor)
- [Induttore.](/component/inductor)
- [Fotoaccoppiatore.](/component/optoCoupler)
- [Regolatore.](/component/regulator)
- [Diodo.](/component/diode)
- [Trasformatore.](/component/transformer)
- [Risonatore ceramico.](/component/ceramic-resonator)
- [Relè.](/component/relay)
- [Fusibile.](/component/fuse)
- [Microfono a elettrete.](/component/electret-micro)
- [Quarzo.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [TDA3886 (IC audio).](/component/tda3886)
- [LM386 (IC audio).](/component/lm386)
