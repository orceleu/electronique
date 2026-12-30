title: Cos’è la resistenza elettrica? Tipi, codice colori, formule
description: Impara il concetto di resistenza elettrica, come limita il passaggio della corrente e come si applica la legge di Ohm nei circuiti elettronici.
image: /component_all_resistance.png

# Il concetto di resistenza
La resistenza è l’opposizione di un circuito al passaggio della corrente elettrica. Limita la corrente: più la resistenza è alta, più è difficile per la corrente (misurata in ampere, A) circolare. Questo principio è illustrato perfettamente dalla legge di Ohm (V = R × I). Si può intendere così: maggiore è la resistenza (R), più alta è la tensione (V) necessaria per far scorrere una data corrente (I).
  ![Vignetta che illustra volt, ampere e ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
In parole semplici, la resistenza (o resistore) è un componente elettronico che limita il passaggio della corrente elettrica.
Nel circuito qui sotto si può osservare che più la resistenza è alta, più la corrente fatica a passare e più la luminosità diminuisce. Senza la resistenza, il LED si brucerebbe.

 ![La resistenza è l’opposizione di un circuito al passaggio della corrente elettrica.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Nota: le resistenze non hanno polarità.**
Esistono vari tipi di resistenze, diversi per forma e funzione. Osserva i vari tipi con i rispettivi simboli:
 ![Vari tipi di resistenze](/componentOpen/resistance_type_img.png)
## Resistenza fissa.
La resistenza fissa è un componente elettronico passivo il cui valore di resistenza elettrica è costante e non può essere modificato. È progettata per offrire un’opposizione precisa al passaggio della corrente elettrica in un circuito, limitando così il flusso di elettroni secondo la legge di Ohm (V = R × I). Le resistenze fisse si usano comunemente per controllare la corrente, dividere le tensioni o proteggere altri componenti elettronici.
Caratteristiche principali:
- *1. Valore fisso:* la resistenza è determinata durante la produzione e non cambia.  
- *2. Precisione:* il valore in ohm (Ω) e la tolleranza sono spesso indicati da un codice colori o da una sigla numerica.  

- *3. Applicazioni:* usata in quasi tutti i circuiti elettronici, dagli elettrodomestici ai sistemi industriali.  
Le resistenze fisse esistono in diversi tipi, ciascuno con caratteristiche specifiche adatte a particolari applicazioni.
**Ecco i tipi principali:**  
- *A 3, 4, 5, 6 bande*  
- *Ceramiche*  
- *SMD (a montaggio superficiale) ecc.*  

Le serie di resistenze E6, E12, E24, E48, E96 ed E192 fanno parte delle serie di valori normalizzati definite dalla norma IEC 60063. Corrispondono a valori di resistenza standardizzati, distribuiti in modo logaritmico per coprire un intervallo di valori con una data precisione. Ecco una spiegazione di ciascuna serie:  
### Serie E6.  
- *Precisione:* ±20%  
- *Numero di valori per decade:* 6  
- *Valori:* 1,0; 1,5; 2,2; 3,3; 4,7; 6,8  
- *Uso:* applicazioni generiche in cui non serve un’alta precisione.  

### Serie E12.  
- *Precisione:* ±10%  
- *Numero di valori per decade:* 12  
- *Valori:* 1,0; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2  
- *Uso:* circuiti comuni in cui basta una precisione media.  

### Serie E24.  
- *Precisione:* ±5%.  
- *Numero di valori per decade:* 24  
### Serie E48.  
- *Precisione:* ±2%.  
### Serie E96  
- *Precisione:* ±1%.  
### Serie E192  
- *Precisione:* ±0,5%, ±0,25% o migliore  

 **4. Tabella del codice colori delle resistenze:**  
*puoi calcolare facilmente i valori con il nostro calcolatore.*

 [Vai al calcolatore del codice colori (trova i colori).](/calc/resistance-to-color)

 oppure

 [Vai al calcolatore del codice colori (trova il valore).](/calc/resistor-code)
  ![Tabella del codice colori delle resistenze a 4 bande](/Resistor_4_band_Table.png)

 ![Tabella del codice colori delle resistenze a 4, 5 e 6 bande](/resistor_4_5_6_bands.png)

### Resistenze ceramiche e a filo:
Le resistenze ceramiche e a filo possono dissipare più calore. Non serve decodificarne il valore: di solito è stampato direttamente sul componente.



### Resistenze SMD:
Una resistenza SMD (Surface Mount Device) è un componente elettronico progettato per essere montato direttamente sulla superficie di un circuito stampato (PCB), senza bisogno di fori passanti. Le resistenze SMD sono molto usate nell’elettronica moderna per le dimensioni ridotte, la facilità di assemblaggio automatico e le prestazioni.  



### *Formule per i collegamenti in serie e in parallelo:*
- **Collegamento in serie:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Collegamento in parallelo:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Resistenze variabili:

Comprendono:  

**Potenziometri:**
Il potenziometro è un componente elettronico usato per regolare in modo variabile la resistenza elettrica. Spesso serve a controllare parametri come il volume audio, la luminosità dello schermo o la velocità di un motore.  

**Termistori:**
I termistori sono componenti elettronici la cui resistenza varia con la temperatura. Si usano per misurare, controllare o compensare le variazioni di temperatura in vari sistemi.  

**Fotoresistenze (LDR):**
Le fotoresistenze, chiamate anche LDR (Light Dependent Resistor) o celle fotoconduttive, sono componenti elettronici la cui resistenza varia con l’intensità della luce. Si usano comunemente per rilevare la luce e sono spesso integrate nei sistemi di controllo automatico dell’illuminazione.  


**MOV (varistori a ossido di metallo):**
I MOV (Metal Oxide Varistor) sono componenti elettronici usati per proteggere i circuiti dalle sovratensioni transitorie. Fanno da “parafulmine” per le apparecchiature elettroniche: assorbono i picchi di tensione ed evitano danni ai componenti sensibili. Ecco una spiegazione dettagliata del loro funzionamento, delle caratteristiche e delle applicazioni.  

*Funzionamento:*
Il MOV è un componente non lineare la cui resistenza varia in base alla tensione applicata:  
- *In condizioni normali:* il MOV ha una resistenza molto alta e lascia passare solo una corrente trascurabile.  
- *Durante una sovratensione:* quando la tensione supera una certa soglia (chiamata tensione di varistore), la resistenza del MOV cala bruscamente, lasciando passare la corrente e dissipando l’energia della sovratensione.  

Una volta dissipata la sovratensione, il MOV torna allo stato iniziale, a condizione che la sovratensione non abbia superato i suoi limiti.

### *Scopri altri componenti:*
- [Condensatore.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diodo.](/component/diode)
- [Tiristore.](/component/thyristor)
- [Induttore.](/component/inductor)
- [Fotoaccoppiatore.](/component/optoCoupler)
- [Regolatore.](/component/regulator)
- [Sensore a effetto Hall.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Trasformatore.](/component/transformer)
- [Risonatore ceramico.](/component/ceramic-resonator)
- [Relè.](/component/relay)
- [Fusibile.](/component/fuse)
- [Microfono a elettrete.](/component/electret-micro)
- [Quarzo.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logici).](/component/serie74hcxx)
