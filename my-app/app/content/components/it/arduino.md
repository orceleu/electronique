title: Cos’è Arduino? Guida ai microcontrollori per principianti
description: Inizia con le schede Arduino: scopri com’è facile programmare l’elettronica, scrivere codice e realizzare i tuoi primi progetti con un microcontrollore.
image: /arduino/components/board.png

# Cos’è Arduino e come si inizia?

Arduino è una scheda a microcontrollore che rende davvero facile programmare l’elettronica. È un modo semplice per avvicinarsi ai microcontrollori e te lo consiglio vivamente, perché ti permette di passare subito al codice e di creare qualcosa fin dall’inizio.

Puoi usarla sia per cose semplici, come un LED che lampeggia, sia per cose avanzate, come un robot connesso a Internet. Con Arduino è facile realizzare progetti di elettronica davvero belli senza dover studiare un mucchio di teoria. Ed è divertente!

Ha diversi ingressi e uscite, controllati da semplici comandi che scrivi in un programma sul tuo computer.

![Scheda Arduino](/arduino/components/board.png)

## A cosa serve Arduino?

Arduino è una scheda con un microcontrollore che si programma facilmente dall’IDE di Arduino.

Un microcontrollore è un piccolo chip con diversi pin di ingresso e di uscita. Puoi scrivere del codice, per esempio, per portare un’uscita a livello HIGH o LOW. Se a quell’uscita colleghi un diodo a emissione luminosa (LED), il LED si accende e si spegne a seconda che l’uscita sia HIGH o LOW.

È davvero interessante, perché significa che puoi controllare cose del mondo reale con il codice!

E non devi limitarti a far lampeggiare i LED. Puoi costruire il tuo telecomando, collegare un radar per rilevare il tuo respiro o realizzare quasi qualsiasi altra cosa ti venga in mente.

La differenza tra Arduino e un semplice microcontrollore è che la scheda Arduino ha componenti aggiuntivi che ti permettono di collegarla direttamente alla porta USB del computer. Inoltre è accompagnata da un software che rende semplicissimo scrivere il codice e caricarlo.

Per esempio, puoi costruire un oscilloscopio con sole 7 righe di codice.

È progettato per essere molto facile da usare, anche per chi non ha una formazione tecnica. Ma il fatto che con Arduino si ottenga un prototipo funzionante in modo così rapido e semplice lo rende uno strumento utilissimo anche per i professionisti.

## Le basi di Arduino

Per programmare Arduino devi scrivere codice C++ nell’IDE di Arduino, poi compilarlo e caricarlo sulla scheda.

La struttura di base del codice che scrivi e carichi su Arduino è questa:

![Struttura di base del codice Arduino](/arduino/components/codesimple.png)


La funzione setup() viene eseguita una sola volta, ogni volta che alimenti Arduino. È qui che prepari tutto ciò che serve al programma, per esempio quali pin saranno ingressi e quali uscite.

La funzione loop() parte quando setup() è terminata e si ripete all’infinito finché non togli l’alimentazione ad Arduino.

![Codice Arduino nell’IDE](/arduino/components/ide.png)

## *Ingressi e uscite*

Gli ingressi e le uscite sono pin di Arduino che puoi usare per portare informazioni dentro Arduino (ingresso) o per far succedere qualcosa all’esterno (uscita).

Per esempio, se colleghi un LED a un’uscita, puoi accendere e spegnere la luce con il comando digitalWrite() nel codice del programma:

![Codice Arduino per inizializzare un pin](/arduino/components/initializeide.png)

![LED collegato a una scheda Arduino](/arduino/components/board2.png)

Puoi collegare anche altro: un buzzer per emettere un suono o un motore per far muovere qualcosa. In questo modo Arduino può “agire” nel mondo reale.

Gli ingressi servono a ottenere informazioni su ciò che accade nel mondo reale. Per esempio, puoi verificare se un pulsante è premuto o no con il comando digitalRead(). Oppure puoi controllare la temperatura della stanza collegando un sensore di temperatura e usando il comando analogRead().

Combinando ingressi e uscite con qualche comando logico di base, puoi far accadere le cose in automatico. Per esempio, un raggio laser può rilevare se qualcuno attraversa una porta e far suonare un ding-dong per avvisare il commesso che è appena entrato un cliente.

## Panoramica delle schede Arduino

![Tipi comuni di schede Arduino](/arduino/components/component_type_arduino.png)

Esistono molte schede Arduino diverse. Al momento della stesura di questo testo, nel negozio ufficiale di Arduino ce ne sono 52. Di solito consiglio di iniziare a imparare Arduino con la scheda UNO o la Leonardo. Sono più o meno equivalenti, ma la Leonardo ha alcune funzioni USB in più.

Se hai esigenze particolari, come molti ingressi e uscite, WiFi, maggiore potenza di calcolo o una scheda piccola, ecco una panoramica dei principali tipi di schede Arduino:

### **Arduino UNO**

È la scheda Arduino “classica”, quella con cui inizia la maggior parte delle persone. Il formato è comodo da usare e puoi collegarla facilmente a una breadboard con dei cavetti jumper per connettere i componenti.

Ha 14 pin di ingresso/uscita digitali (6 dei quali utilizzabili come uscite PWM), 6 ingressi analogici, una connessione USB e un connettore di alimentazione.

È basata sul microcontrollore ATmega328P, che non ha la comunicazione USB integrata. Usa quindi un secondo processore per la conversione da USB a seriale, che collega il microcontrollore alla porta USB del computer.


![Scheda Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo somiglia alla UNO e per molti aspetti è simile. Essendo però basata sull’ATmega32u4, ha il vantaggio della comunicazione USB integrata. Può quindi emulare periferiche del computer come mouse e tastiere, il che la rende particolarmente utile nei progetti che interagiscono direttamente con un computer.

### **Arduino Micro**

La scheda Micro è in pratica una versione più piccola della Leonardo. Se ti serve una scheda con funzionalità USB che non occupi molto spazio, è quella giusta. Le dimensioni ridotte la rendono ideale per i progetti compatti.

### **Arduino Nano**

*La scheda Nano è in pratica una versione più piccola della UNO.*

Come la Micro, è progettata per essere inserita in una breadboard e ha due file di pin allineate al passo standard della breadboard. Questo rende facile realizzare prototipi senza dover saldare fili.

### **Arduino Mega**

Se vuoi più pin di ingresso e di uscita, scegli una scheda Arduino Mega. È basata sul microcontrollore ATmega2560 ed è pensata per i progetti che richiedono più linee di I/O, più memoria per gli sketch e più RAM.

Ha 54 pin di ingresso/uscita digitali (15 dei quali utilizzabili come uscite PWM), 16 ingressi analogici, 4 UART (porte seriali hardware), una connessione USB e un connettore di alimentazione.

La Mega è ottima per progetti complessi che richiedono più sensori, grandi quantità di dati o entrambe le cose. Per esempio robotica, grandi installazioni a LED o registrazione dettagliata di dati.

### **Arduino Due**

Arduino Due è basata su un processore ARM a 32 bit. Ha lo stesso numero di pin di ingresso/uscita digitali della Arduino Mega, ma è molto più potente.

Ha 54 pin di ingresso/uscita digitali (12 dei quali utilizzabili come uscite PWM), 12 ingressi analogici, 4 UART (porte seriali hardware), un clock a 84 MHz, una connessione USB OTG, 2 DAC (convertitori digitale-analogico), 2 TWI, un connettore di alimentazione, un connettore SPI e un connettore JTAG.

La Due è perfetta per le applicazioni più impegnative, che richiedono elaborazione ad alta velocità, calcoli complessi o misure analogiche di alta precisione.

### **Arduino Giga**

Arduino GIGA R1 WiFi è una scheda recente, grande all’incirca come la Mega e la Due, ma con alcune funzioni speciali in più.

Ha sia il Wi-Fi sia il Bluetooth, quindi puoi collegarla facilmente ad altri dispositivi o a Internet.

Il suo microcontrollore ha due core invece di uno. Uno lavora a 480 MHz e l’altro a 240 MHz, e possono comunicare tra loro. Puoi quindi usare due linguaggi di programmazione, Arduino e MicroPython, contemporaneamente.

Ha anche alcuni tipi di connettori in più che semplificano la realizzazione del progetto: un connettore USB-A, un jack da 3,5 mm (come quello delle cuffie), un connettore USB-C, un connettore JTAG e un connettore per fotocamera.


### **Arduino Mkr**

La famiglia MKR è un insieme di schede e altri moduli che si possono combinare per creare bei progetti senza cablaggi aggiuntivi. Ogni scheda (tranne la MKR Zero) integra un modulo radio che le permette di connettersi tramite Wi-Fi, Bluetooth, LoRa, Sigfox o NB-IoT.

### **Arduino Portenta**

Arduino Portenta è una scheda progettata per i compiti gravosi.

È perfetta per applicazioni industriali, calcoli complessi e controllo di robot. La scheda principale, la Portenta H7, ha un processore dual-core che gestisce molto bene i compiti impegnativi.

Ha Wi-Fi e Bluetooth, e alcune versioni possono connettersi anche alle reti mobili.

### Altri tutorial su Arduino

- [Le basi della programmazione di Arduino](/component/arduino)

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
