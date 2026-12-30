title: Microfono a elettrete: cos’è e come funziona
description: Scopri i microfoni a condensatore a elettrete: la carica elettrostatica integrata li rende perfetti per telefoni e dispositivi elettronici portatili.
image: /component_micro.png

# Microfono a elettrete

Il microfono a elettrete è un tipo di microfono a condensatore (o capacitivo) che usa un materiale, l’elettrete, dotato di una carica elettrostatica permanente. A differenza dei microfoni a condensatore tradizionali, che richiedono una tensione di polarizzazione esterna, i microfoni a elettrete hanno questa carica integrata, e sono quindi più semplici, più piccoli e spesso meno costosi. Sono estremamente diffusi in un’ampia gamma di applicazioni, dai telefoni cellulari ai sistemi di registrazione professionali.

*Ecco una spiegazione dettagliata dei microfoni a elettrete:*

## 1. **Principio di funzionamento**
Il microfono a elettrete si basa sulla variazione di capacità di un condensatore provocata dalle onde sonore. È composto da due parti principali che formano un condensatore:

- **Diaframma:** una membrana sottile (in genere di plastica, come Mylar o Teflon) rivestita di materiale conduttore (spesso un sottile strato d’oro o di alluminio). Il diaframma è una delle armature del condensatore e vibra in risposta alle onde sonore in arrivo.
- **Piastra posteriore (backplate):** una piastra metallica fissa che costituisce l’altra armatura del condensatore. Una delle due armature (di solito la piastra posteriore, a volte il diaframma) porta il materiale elettrete.

## **Cos’è un elettrete?**  
L’elettrete è un materiale dielettrico (isolante elettrico) che ha subito una polarizzazione elettrica permanente. Questa polarizzazione è analoga alla magnetizzazione permanente di un magnete. Una volta caricato, l’elettrete conserva una carica elettrica interna per moltissimo tempo (decenni o addirittura secoli) senza bisogno di una fonte di alimentazione esterna. Tra i materiali più comuni ci sono alcuni polimeri come il Teflon FEP, il policarbonato e il polipropilene, che vengono caricati applicando un intenso campo elettrico durante la produzione oppure tramite bombardamento elettronico.

**Come il suono diventa un segnale elettrico:**
1. **Onde sonore:** le variazioni di pressione dell’aria causate dalle onde sonore fanno vibrare il diaframma del microfono.
2. **Variazione di capacità:** la distanza tra il diaframma che vibra e la piastra posteriore fissa (l’elettrete) cambia con queste vibrazioni. Poiché la capacità di un condensatore è inversamente proporzionale alla distanza tra le armature (C = εA/d, dove C è la capacità, ε la permittività del materiale tra le armature, A l’area delle armature e d la distanza tra loro), la capacità del condensatore formato dal diaframma e dalla piastra posteriore varia con le onde sonore.
3. **Variazione di tensione (o potenziale):** l’elettrete, avendo una carica elettrica permanente, mantiene costante la carica del condensatore. Quando la capacità cambia per il movimento del diaframma, la tensione (o potenziale) tra le armature deve variare (Q = CV, dove Q è la carica, C la capacità e V la tensione). Poiché Q è costante (grazie all’elettrete), una variazione di C provoca una variazione di V.
4. **Amplificazione con un FET integrato:** la variazione di tensione prodotta dal condensatore a elettrete è molto piccola e ha un’impedenza di uscita molto alta. Per rendere utilizzabile questo segnale, la maggior parte dei microfoni a elettrete integra un transistor a effetto di campo (FET) direttamente nel contenitore. Il FET fa da convertitore di impedenza (o buffer): trasforma l’alta impedenza del condensatore in un’impedenza di uscita molto più bassa, così il segnale può essere trasmesso a distanze maggiori senza perdite significative. Per funzionare, il FET richiede una piccola alimentazione esterna (in genere tra 1,5 V e 10 V). Spesso la si chiama “tensione di polarizzazione” (bias), anche se non serve a polarizzare l’elettrete.
5. **Segnale di uscita:** l’uscita del FET è un segnale di tensione alternata che rappresenta le variazioni di pressione sonora captate dal diaframma.

## 2. **Componenti principali di un microfono a elettrete**
- **Capsula a elettrete:** è il cuore del microfono e contiene il diaframma, la piastra posteriore (con l’elettrete) e spesso il FET adattatore di impedenza. In genere è piccola (pochi millimetri di diametro).
- **Diaframma:** membrana vibrante rivestita di materiale conduttore.
- **Piastra posteriore (elettrete):** piastra fissa in materiale elettrete, oppure piastra metallica a cui è applicato un materiale elettrete.
- **FET (transistor a effetto di campo):** adattatore di impedenza integrato nella capsula o molto vicino a essa. Per funzionare richiede un’alimentazione esterna.
- **Contenitore:** protegge i componenti interni e offre un’interfaccia meccanica per il montaggio.
- **Connettore di uscita:** permette di collegare il microfono a un preamplificatore o a un altro dispositivo di registrazione. I connettori comuni includono TRS (jack), XLR e connettori proprietari per alcuni dispositivi.

## 3. **Tipi di microfoni a elettrete**
I microfoni a elettrete si possono classificare secondo diversi criteri:

### **Posizione dell’elettrete:**
  - *Microfoni a film di elettrete (foil):* il film di elettrete costituisce il diaframma stesso.
  - *Microfoni back electret:* l’elettrete è applicato sulla piastra posteriore. È il tipo più comune.
  - *Microfoni front electret:* l’elettrete è applicato sulla faccia interna della parte anteriore della capsula, che sostituisce la piastra posteriore.

### **Direttività (diagramma polare):** come tutti i microfoni, quelli a elettrete sono disponibili con direttività diverse, che ne determinano la sensibilità ai suoni provenienti dalle varie direzioni:
  - *Omnidirezionale:* sensibile ai suoni da tutte le direzioni.
  - *Cardioide:* più sensibile ai suoni frontali, attenua quelli posteriori.
  - *Supercardioide e ipercardioide:* direttività più stretta del cardioide, con una certa sensibilità posteriore.
  - *Bidirezionale (a otto):* sensibile ai suoni frontali e posteriori, attenua quelli laterali.

### **Tipo di uscita:**
  - *Microfoni a due fili:* hanno due fili di collegamento: uno per il segnale di uscita e l’alimentazione del FET, l’altro per la massa.
  - *Microfoni a tre fili:* hanno tre fili: uno per il segnale di uscita, uno per l’alimentazione del FET e uno separato per la massa.

## **Applicazioni:**
  - *Microfoni per telefoni cellulari e dispositivi portatili:* piccoli, leggeri e a basso consumo.
  - *Microfoni per cuffie e auricolari:* spesso miniaturizzati, con direttività cardioide per isolare la voce dal rumore ambientale.
  - *Microfoni lavalier (da bavero):* piccoli microfoni omnidirezionali o cardioidi usati per interviste e presentazioni.
  - *Microfoni da registrazione (amatoriali e professionali):* disponibili con varie direttività e qualità audio.
  - *Microfoni per sistemi di sorveglianza e sicurezza.*

### 4. **Vantaggi dei microfoni a elettrete**
- **Semplicità e dimensioni compatte:** non servendo una complessa tensione di polarizzazione esterna, si possono realizzare modelli molto compatti.
- **Costo inferiore:** in genere sono più economici da produrre dei microfoni a condensatore con polarizzazione esterna.
- **Basso consumo:** l’amplificatore a FET integrato consuma pochissima corrente, il che li rende ideali per i dispositivi portatili a batteria.
- **Buona sensibilità e risposta in frequenza:** in molte applicazioni possono offrire sensibilità e risposta in frequenza paragonabili a quelle dei microfoni a condensatore tradizionali.
- **Relativa robustezza:** pur essendo sensibili agli urti meccanici forti, in genere sono più robusti di altri tipi di microfoni.

### 5. **Svantaggi dei microfoni a elettrete**
- **Durata dell’elettrete:** anche se la carica dell’elettrete è pensata per durare moltissimo, può degradarsi lentamente nel tempo, soprattutto in condizioni estreme di temperatura e umidità, con una possibile riduzione della sensibilità.
- **Qualità audio variabile:** la qualità audio può variare molto a seconda del progetto e della qualità dei componenti. I modelli economici possono avere più rumore e una risposta in frequenza meno lineare rispetto ai microfoni a condensatore da studio di alta qualità.
- **Necessità di alimentazione (per il FET):** la capsula non ha bisogno di polarizzazione, ma il FET integrato richiede una piccola alimentazione.
- **Sensibilità alle interferenze elettromagnetiche (EMI):** il circuito amplificatore integrato può essere soggetto a interferenze se il microfono non è schermato correttamente.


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
- [Quarzo.](/component/quartz)
- [NE555 (IC timer).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC audio).](/component/tda2822)
- [LM386 (IC audio).](/component/lm386)
- [TDA3886 (IC audio).](/component/tda3886)
- [74HCxx (IC logici).](/component/serie74hcxx)
