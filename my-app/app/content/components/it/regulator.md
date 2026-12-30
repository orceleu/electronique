title: Regolatori di tensione lineari: 78XX, LM317 e LDO
description: Tutto sui regolatori di tensione lineari: come mantengono stabile la tensione di uscita al variare dell’ingresso o della corrente di carico.
image: /component_all_regulator.png

# Regolatore lineare  

Il regolatore lineare è un circuito elettronico che mantiene costante la tensione di uscita nonostante le variazioni della tensione di ingresso, della corrente di carico o della temperatura. Il termine “lineare” deriva dal suo transistor interno, che lavora in zona lineare come una resistenza variabile e dissipa in calore la tensione in eccesso.  

In breve, è un componente che riceve una tensione di ingresso variabile e fornisce una tensione di uscita stabile e predeterminata.  
![Tipi di regolatori lineari](/componentOpen/types_of_regulators.png)

## **Schema di un regolatore di tensione variabile con LM317:**  

![Schema di un regolatore lineare](/componentOpen/schematics_regulator.png)
![Schema del regolatore 7805](/componentOpen/7805_schematic.png)

### **Punti chiave:**  

- **Tensione di uscita costante:** è la sua funzione principale. Garantisce al dispositivo alimentato la tensione stabile necessaria per funzionare correttamente.  
- **Dissipazione di calore:** la tensione in eccesso (la differenza tra tensione di ingresso e di uscita) moltiplicata per la corrente di carico viene dissipata in calore. È il limite principale dei regolatori lineari, perché ne riduce il rendimento e spesso rende necessario un dissipatore.  
- **Semplicità e basso rumore:** i regolatori lineari sono in genere semplici da usare e producono una tensione di uscita con pochissimo rumore elettronico.  

### **Esempi di regolatori lineari comuni:**  

1. **LDO (regolatore a basso dropout):**  
   - Tipo di regolatore lineare ottimizzato per funzionare con una piccola differenza di tensione tra ingresso e uscita (la “tensione di dropout”).  
   - Più efficiente dei regolatori lineari standard quando la tensione di ingresso è solo leggermente superiore alla tensione di uscita desiderata.  
   - Molto usato nelle applicazioni a batteria.  

2. **LM317:**  
   - Regolatore di tensione lineare variabile.  
   - La tensione di uscita si imposta con due resistenze esterne.  
   - Può fornire un’ampia gamma di tensioni di uscita e una discreta corrente.  

3. **Serie 78xx:**  
   - Regolatori di tensione lineari positivi a tensione fissa.  
   - “xx” indica la tensione di uscita fissa (es. il 7805 fornisce +5 V, il 7812 fornisce +12 V).  
   - Semplici da usare e facili da trovare, per ottenere tensioni positive regolate.  
   - La **serie 79xx**, complementare, fornisce tensioni negative regolate (es. il 7905 per -5 V).  

---
### *Scopri altri componenti:*
- [Resistenza.](/component/resistance)
- [Condensatore.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristore.](/component/thyristor)
- [Induttore.](/component/inductor)
- [Fotoaccoppiatore.](/component/optoCoupler)
- [Diodo.](/component/diode)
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
