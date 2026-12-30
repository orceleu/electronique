title: Cos’è un tiristore (SCR)? Funzionamento e circuiti
description: Scopri come un tiristore agisce da interruttore a controllo elettronico: innesco del gate, corrente tra anodo e catodo e applicazioni degli SCR.
image: /component_thyristor.png

# Tiristore  
![Tiristore](/component_thyristor.png)
È un interruttore elettrico speciale che ha bisogno di una piccola “spinta” (una breve corrente) per attivarsi e lasciar passare una corrente elevata. Una volta attivato, continua a condurre anche se la “spinta” iniziale scompare, e si spegne solo quando la corrente che lo attraversa viene interrotta (portata a zero).  

## **Definizione:**  
Il tiristore è un componente a semiconduttore unidirezionale con tre terminali (anodo, catodo, gate) che agisce da interruttore a controllo elettronico, innescato da una breve corrente applicata al gate. Una volta innescato, conduce una corrente elevata dall’anodo al catodo e resta in conduzione anche dopo che la corrente di gate è stata tolta, finché la corrente principale non viene interrotta o invertita.  

### **Vediamolo più nel dettaglio:**  

### **Struttura:**  
È composto da quattro strati di materiale semiconduttore drogati alternativamente di tipo P e N (PNPN), che formano tre giunzioni.  

 ### **Terminali:**  
*Ha tre terminali principali:*  
- **Anodo (A):** l’ingresso positivo della corrente.  
- **Catodo (K):** l’uscita negativa della corrente.  
- **Gate (G):** l’elettrodo di controllo che avvia la conduzione.  

 ## **Funzionamento:**  
- **Stato di blocco (OFF):** finché non si applica alcuna corrente al gate (o se la tensione anodo-catodo è troppo bassa), il tiristore non conduce corrente. Si comporta come un interruttore aperto.  
- **Innesco (accensione):** applicando al gate una breve corrente positiva rispetto al catodo, il tiristore viene “innescato”. Le giunzioni interne si polarizzano in modo da lasciar passare una corrente elevata dall’anodo al catodo.  
- **Stato di conduzione (ON):** una volta innescato, il tiristore resta in conduzione anche se si toglie la corrente di gate. Si comporta come un interruttore chiuso. La corrente continua a scorrere finché si mantiene una tensione positiva tra anodo e catodo e la corrente non viene interrotta.  
- **Spegnimento (estinzione):** per spegnere il tiristore e riportarlo in stato di blocco, bisogna ridurre la corrente anodo-catodo sotto un certo valore (chiamato corrente di mantenimento) oppure invertire la tensione anodo-catodo.  

### **Punti chiave da ricordare:**  
- **Unidirezionale:** la corrente può scorrere in un solo verso, dall’anodo al catodo.  
- **Controllato in corrente:** l’accensione è avviata da una corrente di gate.  
- **Automantenimento:** una volta acceso, resta acceso finché la corrente principale non viene interrotta.  

**In sintesi,** immagina un cancello che resta chiuso finché non riceve un piccolo impulso per aprirsi. Una volta aperto, resta aperto anche se l’impulso scompare, e si chiude solo se il flusso di persone che lo attraversa si ferma del tutto.  

*I tiristori sono molto usati nelle applicazioni di controllo della potenza, come:*  
- Dimmer per luci  
- Controllo di motori  
- Alimentatori  
- Sistemi di raddrizzamento AC  

---
### *Scopri altri componenti:*
- [Resistenza.](/component/resistance)
- [Condensatore.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diodo.](/component/diode)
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
