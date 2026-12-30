title: Cos’è un transistor e come funziona? BJT e FET
description: Scopri le basi dei transistor: BJT, FET, differenza tra NPN e PNP, e come amplificano o commutano i segnali elettrici.
image: /component_all_transistor.png

# Transistor  

Il transistor è un componente elettronico fondamentale, che ha un ruolo chiave nell’amplificazione e nella commutazione dei segnali elettrici. È presente in numerosi dispositivi elettronici come computer, televisori, telefoni cellulari, radio ecc. (un processore può contenerne miliardi, di dimensioni nanometriche). Il transistor bipolare è composto da tre strati di materiale semiconduttore: tipo N (negativo), tipo P (positivo) e di nuovo tipo N (negativo), o viceversa, che formano due giunzioni PN. I transistor si dividono in due tipi principali: il **transistor bipolare a giunzione (BJT)** e il **transistor a effetto di campo (FET)**.  

Osserva qui sotto le immagini e i simboli corrispondenti:  

---
   ![Simboli e tipi di transistor.](/componentOpen/transistors_types.png)

## **Bipolare (BJT - Bipolar Junction Transistor)**  
Il transistor bipolare è un componente elettronico con tre terminali (emettitore, base, collettore), formato da tre strati di semiconduttore drogato (NPN o PNP). Funziona come interruttore o amplificatore di corrente: una piccola corrente applicata alla **base** controlla una corrente maggiore tra **emettitore** e **collettore**. Ci sono due tipi principali, **NPN** e **PNP**, che si distinguono per la polarità delle tensioni e il verso della corrente.  

### **Il concetto di guadagno**  
Indica la capacità del transistor di amplificare un segnale elettrico, in corrente, in tensione o in potenza. È un parametro fondamentale che quantifica l’efficacia del transistor nell’aumentare l’ampiezza (altezza/tensione) di un segnale.  

Per un transistor bipolare esistono principalmente due tipi di guadagno, usati di solito nella **configurazione a emettitore comune**, la più tipica per l’amplificazione:  

1. **Guadagno di corrente (β o hFE)**  
   - È il rapporto tra la **corrente di collettore (Ic)**, cioè la corrente di uscita, e la **corrente di base (Ib)**, cioè la corrente di ingresso.  
   - Indica quante volte il transistor amplifica la corrente iniettata nella base per produrre una corrente maggiore nel collettore.  
   - Un valore tipico di β è compreso tra **50 e 300** per i transistor di piccolo segnale, ma può essere diverso per i transistor di potenza o per configurazioni particolari come il Darlington.  
   - **Formula:** β = Ic / Ib  

2. **Guadagno di tensione (Av)**  
   - In un circuito amplificatore con transistor bipolare, il guadagno di tensione è il rapporto tra la **tensione di uscita (sul collettore)** e la **tensione di ingresso (sulla base)**.  
   - Il suo valore dipende dalla configurazione del circuito (resistenze usate ecc.) e dalle caratteristiche del transistor.  

In sintesi, il **guadagno** di un transistor bipolare è un fattore che indica per quante volte viene moltiplicato il segnale di ingresso per ottenere quello di uscita. Un guadagno alto significa un’amplificazione maggiore. Questo parametro è fondamentale per determinare le prestazioni di un amplificatore a transistor bipolare. È importante notare che il guadagno di un transistor non è costante e può variare in base alla corrente di collettore, alla tensione collettore-emettitore, alla temperatura e alla frequenza del segnale.  

---  
![Confronto tra transistor FET e BJT](/componentOpen/fet_vs_bjt.png)

## **A effetto di campo (FET - Field-Effect Transistor)**  
Il transistor a effetto di campo è un componente elettronico con tre terminali (**source, drain, gate**) in cui la corrente tra source e drain è controllata da un **campo elettrico** applicato al gate. A differenza dei transistor bipolari, controllati in corrente, i FET sono **controllati in tensione**, il che dà loro un’impedenza di ingresso molto alta. Ci sono due tipi principali: **JFET (FET a giunzione)** e **MOSFET (FET metallo-ossido-semiconduttore)**, ciascuno con sottocategorie (a canale N o a canale P; ad arricchimento o a svuotamento per i MOSFET). In breve, è un interruttore o amplificatore controllato in tensione.  

### **1. JFET (transistor a effetto di campo a giunzione)**  
Il JFET è un tipo di transistor a effetto di campo in cui la conduzione tra source e drain è controllata da una tensione applicata al gate.  

**Punti chiave:**  
- **Funzionamento a campo elettrico:** a differenza dei transistor bipolari, controllati in corrente, il JFET usa un campo elettrico per modulare la larghezza di un canale conduttivo tra source e drain.  
- **Giunzione PN:** il gate forma una giunzione PN con il canale conduttivo. Applicando una tensione inversa a questa giunzione si crea una zona di svuotamento che restringe il canale e riduce la corrente tra source e drain.  
- **Controllo in tensione:** una piccola variazione della tensione di gate può provocare una grande variazione della corrente drain-source.  
- **Alta impedenza di ingresso:** grazie alla giunzione PN polarizzata inversamente, il JFET presenta sul gate un’impedenza di ingresso molto alta, quindi assorbe pochissima corrente dal circuito di comando.  
- **Due tipi:** JFET a canale N e a canale P, a seconda del tipo di semiconduttore usato per il canale conduttivo.  
- **Applicazioni:** usato in amplificatori, interruttori e circuiti ad alta impedenza di ingresso.  

### **2. MOSFET (FET metallo-ossido-semiconduttore)**  
Il MOSFET è un altro tipo di transistor a effetto di campo, ma si distingue dal JFET per il modo in cui il gate controlla la corrente.  

**Punti chiave:**  
- **Gate isolato:** la caratteristica distintiva del MOSFET è che il gate è isolato dal canale conduttivo da un sottile strato di ossido (in genere biossido di silicio, SiO₂). A questa struttura deve il nome “metallo-ossido-semiconduttore”.  
- **Controllo a campo elettrico (senza corrente di gate):** applicando una tensione al gate si crea un campo elettrico attraverso l’ossido. Questo campo attira (o respinge) i portatori di carica (elettroni o lacune) nel canale sottostante, modulandone la conducibilità e quindi la corrente tra source e drain. Grazie all’isolamento del gate, la corrente di gate è praticamente nulla.  
- **Due modi di funzionamento:**  
  - **Ad arricchimento (enhancement):** con tensione di gate nulla non esiste alcun canale. Applicando una tensione di gate adeguata si crea un canale conduttivo. È il tipo più usato come interruttore.  
  - **A svuotamento (depletion):** il canale esiste già con tensione di gate nulla. Applicando una tensione di gate adeguata (di polarità opposta) si riduce la conducibilità del canale, respingendo i portatori di carica.  
- **Due tipi di canale:** come i JFET, i MOSFET esistono a **canale N (NMOS)** e a **canale P (PMOS)**, a seconda dei portatori di carica maggioritari nel canale.  
- **Impedenza di ingresso estremamente alta:** l’isolamento del gate con l’ossido dà ai MOSFET un’impedenza di ingresso ancora più alta dei JFET, in genere dell’ordine di diversi gigaohm.  
- **Applicazioni:** i MOSFET sono onnipresenti nell’elettronica digitale (microprocessori, memorie), negli alimentatori, nell’amplificazione e nella commutazione di potenza.  

### **FET di potenza RF (LDMOS - Laterally Diffused MOSFET)**  
L’LDMOS è un **MOSFET RF di alta potenza** specializzato, con una **struttura laterale** che sopporta meglio la tensione.  

**Punti chiave:**  
- **Struttura laterale:** a differenza dei MOSFET di potenza convenzionali a struttura verticale, gli LDMOS hanno una struttura planare (laterale). Questa configurazione ottimizza la distribuzione del campo elettrico e migliora la tenuta in tensione.  
- **Doppia diffusione:** il canale è formato con due fasi di diffusione di impurità, che permettono di controllarne con precisione la lunghezza e il drogaggio, ottimizzando le prestazioni RF e la tensione di rottura.  
- **Applicazioni principali:** amplificatori di potenza RF per stazioni base cellulari, radar, trasmissioni radio/TV, riscaldamento industriale RF/a microonde e alcune applicazioni audio di alta potenza.  

## **Ibrido (IGBT - Insulated Gate Bipolar Transistor)**  
L’IGBT è un transistor ibrido che combina un **MOSFET (ingresso)** e un **transistor bipolare (uscita)**. È controllato dalla tensione gate-emettitore (come un MOSFET), ma ha le caratteristiche di conduzione (tra collettore ed emettitore) di un transistor bipolare.  

**Vantaggi:**  
- Bassa potenza di pilotaggio del gate (come un MOSFET).  
- Perdite di conduzione inferiori (a parità di dimensioni del chip) rispetto ai MOSFET ad alta tensione.  
- Può gestire tensioni molto più alte dei normali MOSFET.  

**Applicazioni:**  
- Elettronica di potenza (inverter, azionamenti per motori, veicoli elettrici).  

---  

### **Tabella riassuntiva**  

| **Tipo**       | **Controllo**     | **Caratteristiche principali**       | **Applicazioni**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Corrente (base) | Alto guadagno di corrente, commutazione rapida | Amplificatori, circuiti analogici |  
| **JFET**       | Tensione (gate)   | Alta impedenza di ingresso, struttura semplice | Amplificatori a basso rumore, interruttori analogici |  
| **MOSFET**     | Tensione (gate)   | Impedenza di ingresso altissima, scalabile | Logica digitale, elettronica di potenza |  
| **LDMOS**      | Tensione (gate)   | Ottimizzato per RF/alta potenza      | Stazioni base cellulari, radar       |  
| **IGBT**       | Tensione (gate)   | Alto rendimento ad alta potenza      | Azionamenti per motori, inverter, veicoli elettrici |  

### *Scopri altri componenti:*
- [Resistenza.](/component/resistance)
- [Condensatore.](/component/capacitor)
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
