title: DIAC et TRIAC : rôle, fonctionnement et différences
description: Découvrez comment le DIAC et le TRIAC, thyristors bidirectionnels, servent d’interrupteurs pour commander la puissance en courant alternatif (AC).
image: /component_all_diac.png

# DIAC/TRIAC

Le **DIAC** (Diode for Alternating Current) et le **TRIAC** (Triode for Alternating Current) sont deux types de thyristors bidirectionnels utilisés dans les circuits à courant alternatif (AC) pour commander la puissance des appareils électriques. Voici une explication de chacun :  

---

## **DIAC**  
### **Définition :**  
Un DIAC est une **diode bidirectionnelle à deux bornes** qui ne conduit le courant qu’après que sa **tension de retournement (VBO)** a été momentanément atteinte. Il appartient à la famille des thyristors, mais **n’a pas de gâchette**.  

### **Fonctionnement :**  
- Le DIAC reste **bloqué** tant que la tension à ses bornes est inférieure à sa tension de retournement.  
- Lorsque la tension dépasse cette valeur, **dans un sens ou dans l’autre**, le DIAC se met brusquement à conduire.  
- Il continue de conduire jusqu’à ce que le courant qui le traverse descende sous une certaine valeur, appelée **courant de maintien (IH)** ; il revient alors à l’état bloqué.  

### **Caractéristiques principales :**  
✔ **Bidirectionnel** – conduit le courant dans les deux sens.  
✔ **Sans gâchette** – l’amorçage dépend uniquement de la tension à ses bornes.  
✔ **Tension de retournement symétrique** – la tension de déclenchement est généralement la même dans les deux sens.  
✔ **Surtout utilisé pour déclencher** d’autres thyristors, en particulier les TRIAC.  

### **Principales applications :**  
- **Circuits de déclenchement des TRIAC** (par exemple dans les variateurs de lumière et de vitesse de moteur).  
- **Circuits de protection contre les surtensions.**  
- **Amorçage de lampes au néon.**  

---

## **TRIAC**  
### **Définition :**  
Un TRIAC est un **thyristor bidirectionnel à trois bornes** (deux bornes principales et une gâchette) utilisé pour la **commande de puissance en alternatif**. On peut le voir comme **deux SCR (thyristors unidirectionnels) montés tête-bêche, avec leurs gâchettes reliées.**  

### **Fonctionnement :**  
- Le TRIAC peut conduire le courant **dans les deux sens** entre ses deux bornes principales lorsqu’un **courant de gâchette** approprié est appliqué.  
- Une fois amorcé, il **continue de conduire** même si le signal de gâchette disparaît, tant que le courant principal ne descend pas sous le **courant de maintien**.  
- Il se bloque lorsque le courant principal s’approche de zéro, à la fin de chaque demi-période (alternance) de la tension alternative.  

### **Caractéristiques principales :**  
✔ **Bidirectionnel** – commande le courant dans les deux sens de la tension alternative.  
✔ **Gâchette** – l’amorçage est commandé par un signal appliqué à la gâchette.  
✔ **Déclenchable par un signal de gâchette positif ou négatif**, quelle que soit la polarité de la tension entre les bornes principales.  
✔ **Supporte des puissances plus élevées** que le DIAC.  

### **Principales applications :**  
- **Variateurs de lumière.**  
- **Variation de vitesse des moteurs AC** (ventilateurs, petits moteurs).  
- **Régulation de chauffage.**  
- **Relais statiques AC.**  
- **Circuits de commutation AC.**  

---

### **Tableau comparatif**  
| Caractéristique | DIAC | TRIAC |
|--------------|------|-------|
| **Bornes** | 2 (A1, A2) | 3 (MT1, MT2, gâchette) |
| **Déclenchement** | Par la tension (VBO) | Par le courant de gâchette |
| **Conduction** | Bidirectionnelle | Bidirectionnelle |
| **Gâchette ?** | Non | Oui |
| **Usage typique** | Déclenchement des TRIAC | Commande de puissance dans les circuits AC |

### **En bref :**  
- **DIAC** = **composant de déclenchement** (sans gâchette, commutation commandée par la tension).  
- **TRIAC** = **composant de commande de puissance** (commandé par la gâchette, utilisé dans les variateurs de lumière et de vitesse).  

Les deux sont essentiels à la **régulation de puissance en alternatif**, et le DIAC sert souvent de **déclencheur** au TRIAC dans de nombreux circuits.

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Bobine (inductance)](/component/inductor)
- [Optocoupleur](/component/optoCoupler)
- [Régulateur](/component/regulator)
- [Diode](/component/diode)
- [Transformateur](/component/transformer)
- [Résonateur céramique](/component/ceramic-resonator)
- [Relais](/component/relay)
- [Fusible](/component/fuse)
- [Micro à électret](/component/electret-micro)
- [Quartz](/component/quartz)
- [NE555 (timer)](/component/NE555)
- [TL494 (contrôleur PWM)](/component/tl494)
- [TDA2822 (ampli audio)](/component/tda2822)
- [LM386 (ampli audio)](/component/lm386)
- [TDA3886 (ampli audio)](/component/tda3886)
- [74HCxx (circuits logiques)](/component/serie74hcxx)
