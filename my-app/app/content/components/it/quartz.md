title: Cos’è un cristallo di quarzo? Oscillatori di precisione
description: Scopri come i cristalli di quarzo sfruttano la piezoelettricità per generare segnali di clock precisi e stabili per microcontrollori e orologi.
image: /component_all_quartz.png

# Quarzo

Il quarzo (o cristallo di quarzo) è un componente elettronico passivo essenziale, usato soprattutto per generare segnali di clock precisi e stabili in un’ampia gamma di dispositivi elettronici. Sfrutta la piezoelettricità, una proprietà fisica dei cristalli di quarzo naturali o sintetici.

### 1. Cos’è il quarzo (il materiale)?
- **Composizione chimica:** il quarzo è una forma cristallina del biossido di silicio (SiO₂), un composto chimico formato da un atomo di silicio e due atomi di ossigeno. È uno dei minerali più abbondanti sulla Terra.
- **Struttura cristallina:** il quarzo ha una particolare struttura cristallina trigonale, priva di centro di simmetria, responsabile delle sue proprietà piezoelettriche.
- **Piezoelettricità:** è la proprietà chiave del quarzo per le applicazioni elettroniche. Scoperta dai fratelli Curie nel 1880, è la capacità di alcuni materiali di generare una tensione elettrica in risposta a una sollecitazione meccanica (effetto piezoelettrico diretto) e, viceversa, di deformarsi meccanicamente in risposta a una tensione elettrica applicata (effetto piezoelettrico inverso).

### 2. Funzionamento di un risonatore al quarzo
In elettronica, con “quarzo” si intende di solito un risonatore al quarzo, il cuore degli oscillatori a cristallo. È formato da una sottile lamina di cristallo di quarzo, tagliata e lucidata con precisione secondo dimensioni e orientamento specifici rispetto ai suoi assi cristallografici. Sulle facce opposte della lamina sono depositati elettrodi metallici (spesso d’oro o d’argento).

## Il funzionamento combina risonanza meccanica e piezoelettricità:
1. **Applicazione di una tensione alternata:** quando si applica una tensione alternata agli elettrodi del quarzo, il cristallo si deforma meccanicamente per l’effetto piezoelettrico inverso.
2. **Risonanza meccanica:** la lamina di quarzo ha frequenze naturali di vibrazione meccanica che dipendono dalle dimensioni, dalla forma e dal modo in cui è stata tagliata (il “taglio” del cristallo). Se la frequenza della tensione applicata coincide con una di queste frequenze di risonanza meccanica, il cristallo vibra con la massima ampiezza.
3. **Generazione di una tensione alternata:** la vibrazione meccanica del cristallo genera a sua volta una tensione alternata tra gli elettrodi, per l’effetto piezoelettrico diretto. Questa tensione ha la stessa frequenza della vibrazione meccanica.
4. **Risonanza elettrica:** alla frequenza di risonanza meccanica, il quarzo presenta un’impedenza elettrica molto bassa (risonanza serie) o molto alta (risonanza parallelo) e si comporta come un circuito RLC (resistenza-induttanza-capacità) con un fattore di qualità (Q) molto elevato. Un Q così alto significa che la risonanza è molto netta e la banda passante molto stretta, il che permette di generare frequenze molto stabili e precise.

### 3. Caratteristiche principali di un risonatore al quarzo
- **Frequenza di risonanza (f₀):** la frequenza a cui il cristallo vibra più facilmente, determinata dalle sue dimensioni e dal suo taglio. Le frequenze comuni vanno da pochi kilohertz (kHz) a diverse centinaia di megahertz (MHz).
- **Tolleranza di frequenza:** quanto la frequenza di risonanza del cristallo si avvicina al valore nominale, in genere espressa in parti per milione (ppm) o in percentuale (%). Le tolleranze tipiche vanno da ±10 ppm a ±100 ppm.
- **Stabilità termica:** la variazione della frequenza di risonanza al variare della temperatura, espressa in ppm/°C. I diversi tagli del quarzo (taglio AT, taglio BT ecc.) offrono stabilità termiche diverse. Il taglio AT è il più usato per la sua buona stabilità intorno alla temperatura ambiente.
- **Fattore di qualità (Q):** misura quanto è netta la risonanza. I cristalli di quarzo hanno fattori Q estremamente alti (da 10.000 a diverse centinaia di migliaia), che garantiscono un’eccellente stabilità in frequenza.
- **Resistenza serie equivalente (ESR):** la resistenza interna effettiva del cristallo alla frequenza di risonanza. È preferibile una ESR bassa, perché riduce al minimo le perdite di energia nel circuito oscillatore.
- **Capacità di carico (CL):** la capacità esterna, specificata dal produttore del cristallo, per la quale è garantita la frequenza di risonanza. Il circuito oscillatore deve presentare questa capacità al cristallo per ottenere la frequenza nominale.
- **Modo di funzionamento (serie o parallelo):** un cristallo può essere usato in risonanza serie (dove l’impedenza è minima e la frequenza leggermente più bassa) o in risonanza parallelo (dove l’impedenza è massima e la frequenza leggermente più alta). Il circuito oscillatore è progettato per lavorare con il cristallo in uno di questi modi, e il datasheet del cristallo specifica il modo e la relativa capacità di carico.
- **Invecchiamento:** una lenta variazione della frequenza di risonanza nel tempo, in genere espressa in ppm all’anno.

### 4. Applicazioni del quarzo
I risonatori al quarzo sono onnipresenti in elettronica grazie alla loro elevata precisione e stabilità in frequenza. Le loro applicazioni includono:
- **Oscillatori di clock:** usati come sorgenti precise di clock in microcontrollori, microprocessori, computer, orologi da polso e da parete e altri circuiti digitali. Il clock scandisce il ritmo di tutte le operazioni del circuito.
- **Riferimenti di frequenza:** forniscono riferimenti di frequenza stabili per trasmettitori e ricevitori radio, sistemi di comunicazione, strumenti di misura e apparecchiature per telecomunicazioni.
- **Filtri a quarzo:** usati nei circuiti di elaborazione del segnale per creare filtri molto selettivi con banda passante stretta, in particolare nelle applicazioni a radiofrequenza (RF).
- **Sensori:** la piezoelettricità del quarzo è sfruttata anche in alcuni tipi di sensori per misurare pressione, forza, accelerazione e altre grandezze fisiche. Per esempio, i sensori di pressione al quarzo usano la variazione della frequenza di risonanza del cristallo sotto sollecitazione meccanica.
- **Timer e cronometri:** la stabilità in frequenza del quarzo permette di realizzare timer e cronometri molto precisi.

### 5. Vantaggi dei risonatori al quarzo
- **Elevata precisione e stabilità in frequenza:** l’alto fattore Q garantisce una stabilità eccellente rispetto ai circuiti LC o RC.
- **Bassa sensibilità alle variazioni di tensione e temperatura (per alcuni tagli):** la temperatura influisce leggermente sulla frequenza, ma alcuni tagli del quarzo sono studiati per ridurre al minimo questo effetto entro un dato intervallo di temperatura.
- **Costo relativamente basso:** per molte applicazioni comuni i cristalli di quarzo sono economici.
- **Dimensioni ridotte:** disponibili in contenitori compatti adatti ai PCB moderni.
- **Affidabilità e longevità:** durano a lungo se usati entro le specifiche.

### 6. Svantaggi dei risonatori al quarzo
- **Sensibilità a urti e vibrazioni meccaniche:** urti violenti possono danneggiare il cristallo o alterarne la frequenza di risonanza.
- **Gamma di frequenze limitata:** produrre cristalli per frequenze molto basse o molto alte può essere più complesso e costoso.
- **Necessità di un circuito oscillatore attivo:** un cristallo di quarzo da solo non genera oscillazioni. Deve essere inserito in un circuito oscillatore attivo (in genere con un inverter CMOS o un transistor) per produrre un segnale di clock.
  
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
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logici).](/component/serie74hcxx)
