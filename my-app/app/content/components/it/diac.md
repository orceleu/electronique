title: DIAC e TRIAC: cosa sono i tiristori bidirezionali?
description: Scopri come DIAC e TRIAC funzionano da interruttori bidirezionali per controllare in modo efficiente la potenza nei circuiti in corrente alternata (AC).
image: /component_all_diac.png

# DIAC/TRIAC

Il **DIAC** (Diode for Alternating Current) e il **TRIAC** (Triode for Alternating Current) sono due tipi di tiristori bidirezionali usati nei circuiti in corrente alternata (AC) per controllare la potenza nei dispositivi elettrici. Ecco una spiegazione di ciascuno:  

---

## **DIAC**  
### **Definizione:**  
Il DIAC è un **diodo bidirezionale a due terminali** che conduce corrente elettrica solo dopo che è stata raggiunta, anche per un istante, la sua **tensione di innesco (VBO)**. Appartiene alla famiglia dei tiristori, ma **non ha il terminale di gate**.  

### **Funzionamento:**  
- Il DIAC resta **in stato di blocco** finché la tensione ai suoi capi è inferiore alla tensione di innesco.  
- Quando la tensione supera questo valore, **in un verso o nell’altro**, il DIAC inizia di colpo a condurre.  
- Continua a condurre finché la corrente che lo attraversa non scende sotto un certo valore, chiamato **corrente di mantenimento (IH)**; a quel punto torna in stato di blocco.  

### **Caratteristiche principali:**  
✔ **Bidirezionale** – Conduce corrente in entrambi i versi.  
✔ **Nessun terminale di gate** – L’attivazione dipende solo dalla tensione ai suoi capi.  
✔ **Tensione di innesco simmetrica** – La tensione di innesco è in genere la stessa nei due versi.  
✔ **Usato soprattutto come dispositivo di innesco** per altri tiristori, in particolare i TRIAC.  

### **Applicazioni principali:**  
- **Circuiti di innesco per TRIAC** (es. nei dimmer e nei regolatori di velocità dei motori).  
- **Circuiti di protezione dalle sovratensioni.**  
- **Innesco di lampade fluorescenti.**  

---

## **TRIAC**  
### **Definizione:**  
Il TRIAC è un **tiristore bidirezionale a tre terminali** (due terminali principali e un gate) usato per il **controllo della potenza in AC**. Si può immaginare come **due SCR (tiristori unidirezionali) collegati in antiparallelo con i gate uniti tra loro.**  

### **Funzionamento:**  
- Il TRIAC può condurre corrente in **entrambi i versi** tra i due terminali principali quando si applica una **corrente di gate** adeguata.  
- Una volta innescato, **resta in conduzione** anche se si toglie il segnale di gate, purché la corrente principale non scenda sotto la **corrente di mantenimento**.  
- Si spegne quando la corrente principale si avvicina a zero, alla fine di ogni semiperiodo della tensione alternata.  

### **Caratteristiche principali:**  
✔ **Bidirezionale** – Può controllare la corrente in entrambe le polarità della tensione alternata.  
✔ **Terminale di gate** – L’attivazione è controllata da un segnale applicato al gate.  
✔ **Può essere innescato da segnali di gate positivi o negativi**, qualunque sia la polarità della tensione sui terminali principali.  
✔ **Gestisce potenze maggiori** rispetto ai DIAC.  

### **Applicazioni principali:**  
- **Dimmer per luci.**  
- **Regolazione della velocità di motori AC** (ventilatori, piccoli motori).  
- **Controllo del riscaldamento.**  
- **Relè a stato solido per AC.**  
- **Circuiti di commutazione in AC.**  

---

### **Tabella di confronto**  
| Caratteristica | DIAC | TRIAC |
|--------------|------|-------|
| **Terminali** | 2 (A1, A2) | 3 (MT1, MT2, Gate) |
| **Innesco** | In tensione (VBO) | Tramite corrente di gate |
| **Conduzione** | Bidirezionale | Bidirezionale |
| **Terminale di gate?** | No | Sì |
| **Uso tipico** | Innesco dei TRIAC | Controllo della potenza nei circuiti AC |

### **In breve:**  
- **DIAC** = **dispositivo di innesco** (senza gate, commutazione controllata dalla tensione).  
- **TRIAC** = **dispositivo di controllo della potenza** (comandato dal gate, usato nei dimmer e nel controllo dei motori).  

Entrambi sono essenziali per la **regolazione della potenza in AC**; in molti circuiti è il DIAC a fare da **innesco** per il TRIAC.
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
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logici).](/component/serie74hcxx)
