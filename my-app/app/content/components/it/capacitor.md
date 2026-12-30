title: Cos’è un condensatore? Tipi, funzionamento e simboli
description: Scopri come i condensatori immagazzinano energia in un campo elettrico: i diversi tipi, i materiali dielettrici e i simboli negli schemi.
image: /component_all_capacitor.png

# Condensatore

Il condensatore è un componente elettronico passivo che immagazzina energia elettrica in un campo elettrico. Funziona come un serbatoio di elettricità ed è formato da due piastre conduttrici (chiamate armature) separate da un materiale isolante (chiamato dielettrico). Quando si applica una tensione tra le due armature, su ciascuna si accumulano cariche elettriche opposte, che creano un campo elettrico.  

Esistono vari tipi di condensatori, diversi per composizione e funzionamento. Osserva i diversi tipi con i rispettivi simboli.  
![Vari tipi di condensatori, diversi per composizione e funzionamento.](/componentOpen/types_of_capacitors.png)

**Funzionamento:**  
*Carica:* quando si applica una tensione, gli elettroni si accumulano su un’armatura, che assume carica negativa, mentre l’altra perde elettroni e assume carica positiva.  
*Scarica:* quando la tensione viene tolta, il condensatore può restituire l’energia immagazzinata.  

## Caratteristiche principali:
*Capacità (C):* si misura in farad (F) e indica la quantità di carica che il condensatore può immagazzinare per una data tensione. Dipende dalla superficie delle armature, dalla distanza tra loro e dalla natura del dielettrico.  
*Tensione nominale:* la tensione massima che il condensatore può sopportare senza rischio di scarica disruptiva (cedimento del dielettrico).  

**Applicazioni:**  
- **Filtraggio:** negli alimentatori, per livellare la tensione.  
- **Accumulo di energia:** nei circuiti elettronici, per fornire potenza istantanea.  
- **Accoppiamento e disaccoppiamento:** per bloccare la corrente continua (DC) lasciando passare la corrente alternata (AC).  
- **Temporizzazione:** nei circuiti di temporizzazione (come gli oscillatori).  

## Tipi

## Polarizzati:

### **Condensatore elettrolitico**
![Il condensatore elettrolitico è un condensatore polarizzato che usa un elettrolita](/componentOpen/electrolytic_cap.png)

Il condensatore elettrolitico è un condensatore polarizzato che usa un elettrolita (liquido o solido) come uno dei suoi elettrodi, per ottenere una capacità elevata in poco spazio. È uno dei condensatori più usati in elettronica, soprattutto nei circuiti che richiedono grandi valori di capacità. Offre una capacità elevata (dai microfarad (µF) ai farad (F)), ma ha una tensione nominale limitata.  

*Applicazioni:*  
 *Filtraggio dell’alimentazione:* per livellare la tensione continua dopo il raddrizzamento (es. C1).
 ![Schema del filtraggio dell’alimentazione: livella la tensione continua dopo il raddrizzamento](/componentOpen/diodebridge.png)
 *Accoppiamento in AC:* nei circuiti audio, per bloccare la componente continua lasciando passare i segnali alternati.  
 *Accumulo di energia:* nei circuiti che richiedono una capacità elevata.  

**Attenzione:**  
*Inversione di polarità:* invertire la polarità può danneggiare gravemente il condensatore, causare la fuoriuscita dell’elettrolita o addirittura un’esplosione.  
*Durata:* i condensatori elettrolitici hanno una vita limitata, soprattutto se esposti a temperature elevate.  

---  

## Non polarizzati:  

### **1. Condensatore ceramico**


  - Il dielettrico è in ceramica, un materiale non conduttore.  
  - Di solito è piccolo ed economico.
  
**Caratteristiche:**

  - *Non polarizzato:* può essere collegato in qualsiasi verso.  
  - *Bassa capacità:* in genere dai picofarad (pF) ai microfarad (µF).  
  - *Prestazioni in alta frequenza:* eccellente alle alte frequenze grazie alla bassa induttanza.  
  - *Stabilità termica:* molto buona nei tipi C0G/NP0, più modesta nei tipi ad alta capacità come X7R e Y5V.
  
 **Applicazioni:**  
  - Disaccoppiamento nei circuiti digitali.  
  - Filtraggio ad alta frequenza.  
  - Circuiti RF (radiofrequenza).  
*Svantaggi:*
  - Capacità ridotta rispetto ai condensatori elettrolitici.  
  - Nei tipi ad alta capacità, il valore cala con la tensione applicata; inoltre sono sensibili alle vibrazioni (effetto piezoelettrico).  

---  

### **2. Condensatore a film**

*Descrizione:*
   Il dielettrico è un film plastico (poliestere, polipropilene, policarbonato ecc.).  
   Gli elettrodi sono spesso costituiti da metallo depositato sul film.  
*Caratteristiche:*  
  - Non polarizzato: può essere usato in circuiti AC o DC.  
  - Capacità media: dai nanofarad (nF) ai microfarad (µF).  
  - Basse perdite: eccellente stabilità e ridotta dissipazione di energia.  
  - Lunga durata: molto affidabile e resistente nel tempo.  
 **Applicazioni:**  
  - Filtraggio audio (alta qualità sonora).  
  - Accoppiamento e disaccoppiamento nei circuiti analogici.  
  - Circuiti di potenza (polipropilene per l’alta tensione).  
 **Svantaggi:**  
  - A parità di capacità, è più ingombrante di un condensatore ceramico.  
  - È più costoso di un condensatore ceramico.  

---  

### **3. Condensatore variabile**  
- **Descrizione:**  
  - La sua capacità è regolabile, manualmente o elettronicamente.  
  - Spesso è formato da piastre metalliche mobili (rotore) e fisse (statore), separate da un dielettrico (aria, ceramica ecc.).  
- **Caratteristiche:**  
  - Capacità regolabile: varia in base alla posizione delle piastre.  
  - Intervallo di capacità: in genere da pochi picofarad (pF) a qualche centinaio di pF.  
  - Non polarizzato: può essere usato in circuiti AC o DC.  
- **Applicazioni:**  
  - Sintonia delle radio (vecchie radio a galena o a transistor).  
  - Circuiti di accordo RF in elettronica.  
- **Svantaggi:**  
  - Meccanicamente fragile (nei modelli manuali).  
  - Capacità limitata rispetto agli altri tipi.  

---  

### **Decodifica del valore**

**Condensatori ceramici:**
 ![Decodifica del valore dei condensatori ceramici](/componentOpen/capacitor_decodage.png)
Decodifica del valore → usa un **calcolatore**.
### *Scopri altri componenti:*
- [Resistenza.](/component/resistance)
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
