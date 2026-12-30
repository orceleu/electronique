title: Cos’è un relè e come funziona? Contatti NO, NC e SPDT
description: Scopri i relè elettromeccanici ed elettronici: come un circuito di comando a bassa tensione può commutare in sicurezza carichi di alta potenza.
image: /component_relais.png

# Relè  
Il relè è un interruttore elettromeccanico o elettronico che permette di controllare un circuito ad alta potenza (o ad alta tensione) tramite un circuito di comando a bassa potenza (o a bassa tensione). In altre parole, fa da intermediario e permette a una piccola corrente di controllarne una molto più grande.  

Per capire il relè nel dettaglio, vediamo gli aspetti fondamentali, i tipi, il funzionamento, le caratteristiche principali e le applicazioni:  

## 1. **Principio di funzionamento di base (relè elettromeccanico)**  
La maggior parte dei relè è elettromeccanica e si basa sull’elettromagnetismo. È composta dalle seguenti parti:  
- **Bobina (o elettromagnete):** un avvolgimento di filo conduttore attorno a un nucleo ferromagnetico. Quando una corrente elettrica attraversa la bobina, questa genera un campo magnetico.  
- **Armatura (o ancora mobile):** una parte mobile (di solito in metallo ferromagnetico) attratta dal campo magnetico generato dalla bobina.  
- **Molla di richiamo:** una molla che tiene l’armatura in posizione di riposo quando la bobina non è alimentata.  
- **Contatti elettrici:** sono i punti a cui si collega il circuito controllato. In genere si distinguono:  
  - **Normalmente aperto (NO):** è aperto (il circuito è interrotto) quando la bobina non è alimentata e si chiude (il circuito è completo) quando la bobina è alimentata e attrae l’armatura.  
  - **Normalmente chiuso (NC):** è chiuso (il circuito è completo) quando la bobina non è alimentata e si apre (il circuito è interrotto) quando la bobina è alimentata e attrae l’armatura.  
  - **Contatto comune (COM):** un terminale che si collega al contatto NO o al contatto NC, a seconda dello stato della bobina.  

**Funzionamento passo per passo:**  
1. **Circuito di comando (bassa potenza):** si applica una corrente elettrica di bassa intensità alla bobina del relè.  
2. **Generazione del campo magnetico:** la corrente che attraversa la bobina crea un campo magnetico attorno al nucleo.  
3. **Attrazione dell’armatura:** il campo magnetico attrae l’armatura, vincendo la forza della molla di richiamo.  
4. **Cambio di stato dei contatti:** il movimento dell’armatura fa cambiare stato ai contatti elettrici:  
   - I contatti normalmente aperti (NO) si chiudono, lasciando passare la corrente nel circuito controllato.  
   - I contatti normalmente chiusi (NC) si aprono, interrompendo la corrente nel circuito controllato.  
5. **Ritorno allo stato iniziale:** quando si toglie la corrente alla bobina, il campo magnetico scompare. La forza della molla di richiamo riporta l’armatura nella posizione originale e i contatti tornano allo stato di riposo (NO aperto, NC chiuso).  

## 2. **Tipi di relè**  
Esiste una grande varietà di relè, adatti ad applicazioni diverse:  
- **Relè elettromeccanici (EMR):** il tipo descritto sopra, che usa un elettromagnete per azionare contatti meccanici. Sono robusti e possono commutare correnti elevate.  
- **Relè reed:** usano contatti sigillati ermeticamente in un tubo di vetro sotto vuoto o riempito di gas inerte. L’azionamento avviene tramite un elettromagnete esterno. Sono veloci, durano a lungo e hanno una bassa resistenza di contatto, ma sono più sensibili a urti e vibrazioni.  
- **Relè a stato solido (SSR):** non hanno parti in movimento. Usano componenti a semiconduttore (come tiristori, TRIAC o MOSFET) per commutare la corrente. Sono più veloci, silenziosi, durano di più e non generano archi elettrici, ma possono avere una caduta di tensione maggiore e produrre calore.  
- **Relè temporizzati:** integrano un meccanismo (elettronico, pneumatico o termico) che introduce un ritardo prima che i contatti cambino stato dopo l’applicazione o la rimozione della corrente di comando.  
- **Relè di potenza:** progettati per commutare correnti e tensioni elevate. Si usano nell’industria, nelle automobili e negli elettrodomestici.  
- **Relè miniatura:** piccoli e leggeri, usati sui PCB per commutare segnali di bassa e media potenza.  
- **Relè di protezione:** usati nelle reti elettriche per rilevare i guasti (sovracorrente, sottotensione ecc.) e far scattare gli interruttori automatici che proteggono le apparecchiature.  
- **Relè per auto:** progettati appositamente per l’ambiente difficile delle automobili (vibrazioni, temperature estreme ecc.).  

### 3. **Caratteristiche principali dei relè**  
- **Tensione della bobina:** la tensione necessaria per alimentare la bobina e attivare il relè. Le tensioni comuni sono 5 V, 12 V e 24 V DC, e 24 V, 110 V e 230 V AC.  
- **Corrente della bobina:** la corrente assorbita dalla bobina alla tensione di comando specificata.  
- **Resistenza della bobina:** la resistenza elettrica dell’avvolgimento della bobina.  
- **Portata dei contatti (tensione):** la tensione massima che i contatti possono commutare in sicurezza.  
- **Portata dei contatti (corrente):** la corrente massima che i contatti possono commutare in sicurezza. Tieni presente che la capacità di commutazione può variare in base al tipo di carico (resistivo, induttivo, capacitivo).  
- **Configurazione dei contatti:** indica il numero e il tipo di contatti (NO, NC, COM). Le sigle comuni sono:  
  - **SPST (unipolare a una via):** un solo gruppo di contatti, normalmente aperto (SPST-NO) o normalmente chiuso (SPST-NC).  
  - **SPDT (unipolare a due vie, in scambio):** un contatto comune che può collegarsi a uno di altri due contatti (uno NO e uno NC).  
  - **DPST (bipolare a una via):** due gruppi di contatti che operano insieme, ciascuno NO o NC.  
  - **DPDT (bipolare a due vie):** due gruppi di contatti SPDT che operano insieme.  
- **Tempo di eccitazione:** il tempo necessario perché i contatti cambino stato dopo che la bobina è stata alimentata.  
- **Tempo di rilascio:** il tempo necessario perché i contatti tornino allo stato di riposo dopo che è stata tolta la corrente alla bobina.  
- **Durata (meccanica ed elettrica):** il numero di cicli di commutazione che il relè può eseguire prima di guastarsi, meccanicamente (senza carico) ed elettricamente (con un carico specificato).  
- **Rigidità dielettrica:** la tensione massima che il relè può sopportare tra i suoi diversi circuiti (bobina e contatti) senza scarica elettrica.  
- **Resistenza di contatto:** la resistenza elettrica tra i contatti chiusi, che deve essere la più bassa possibile per ridurre al minimo le perdite di potenza.  

### 4. **Applicazioni dei relè**  
I relè sono usati in un’ampia gamma di applicazioni, tra cui:  
- **Automazione industriale:** controllo di motori, valvole, nastri trasportatori e altre apparecchiature industriali.  
- **Automobili:** comando di fari, motorini di avviamento, clacson ecc.  
- **Elettrodomestici:** controllo di elementi riscaldanti e motori in frigoriferi, lavatrici ecc.  
- **Telecomunicazioni:** instradamento dei segnali, commutazione di circuiti.  
- **Sistemi di sicurezza:** attivazione di allarmi, chiusura delle porte.  
- **Alimentatori:** commutazione di circuiti, protezione dai sovraccarichi.  
- **Interfacce di potenza:** permettono ai circuiti logici a bassa potenza (microcontrollori ecc.) di controllare dispositivi ad alta potenza.  
- **Protezione elettrica:** rilevamento e isolamento dei guasti nelle reti elettriche.  

### **Vantaggi dei relè**  
- **Isolamento galvanico:** separazione elettrica tra il circuito di comando e quello controllato, che protegge dai picchi di tensione e dai problemi di massa.  
- **Elevata capacità di commutazione:** i relè elettromeccanici possono commutare correnti e tensioni elevate.  
- **Facilità d’uso:** relativamente semplici da capire e da integrare nei circuiti.  
- **Flessibilità nella configurazione dei contatti:** disponibili in diverse configurazioni per rispondere a varie esigenze.  
- **Costo relativamente basso (per i relè elettromeccanici di base).**  

### **Svantaggi dei relè**  
- **Velocità di commutazione limitata (per i relè elettromeccanici):** le parti in movimento hanno un’inerzia meccanica.  
- **Usura meccanica (per i relè elettromeccanici):** i contatti possono usurarsi nel tempo, limitando la durata.  
- **Rumore udibile (per i relè elettromeccanici):** il movimento dell’armatura produce un clic.  
- **Archi elettrici (per i relè elettromeccanici che commutano carichi induttivi):** richiedono circuiti di soppressione dell’arco.  
- **Consumo della bobina:** la bobina richiede una corrente continuativa per tenere attivato il relè (tranne nei relè bistabili).  

### **Conclusione**  
Il relè è un componente essenziale in molti sistemi elettrici ed elettronici: offre un modo affidabile e versatile per controllare circuiti ad alta potenza con segnali di comando a bassa potenza. La scelta del tipo di relè dipende dai requisiti specifici dell’applicazione in termini di corrente, tensione, velocità, durata e ambiente di funzionamento.  

---  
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
- [Fusibile.](/component/fuse)
- [Microfono a elettrete.](/component/electret-micro)
- [Quarzo.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logici).](/component/serie74hcxx)
