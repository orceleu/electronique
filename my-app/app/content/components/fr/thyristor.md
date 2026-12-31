title: Thyristor (SCR) : fonctionnement, gâchette et circuit
description: Découvrez comment un thyristor agit comme un interrupteur commandé : amorçage par la gâchette, courant d’anode à cathode et usages des SCR.
image: /component_thyristor.png

# Thyristor  
![Thyristor](/component_thyristor.png)
C’est un interrupteur électrique particulier qui a besoin d’une petite « impulsion » (un bref courant) pour s’enclencher et laisser passer un courant important. Une fois enclenché, il continue de conduire même si l’« impulsion » initiale disparaît, et ne s’éteint que lorsque le courant qui le traverse est interrompu (ramené à zéro).  

## **Définition :**  
Un thyristor est un composant semi-conducteur unidirectionnel à trois bornes (anode, cathode, gâchette) qui agit comme un interrupteur commandé électroniquement, déclenché par un bref courant appliqué à sa gâchette. Une fois amorcé par ce courant, il conduit un courant important de l’anode vers la cathode et reste conducteur même après la disparition du courant de gâchette, jusqu’à ce que le courant principal soit interrompu ou inversé.  

### **Voyons cela plus en détail :**  

### **Structure :**  
Il se compose de quatre couches de matériaux semi-conducteurs dopés alternativement P et N (PNPN), qui forment trois jonctions.  

 ### **Bornes :**  
*Il possède trois bornes principales :*  
- **Anode (A) :** entrée positive du courant.  
- **Cathode (K) :** sortie négative du courant.  
- **Gâchette (G) :** électrode de commande qui déclenche la conduction.  

 ## **Fonctionnement :**  
- **État bloqué (OFF) :** tant qu’aucun courant n’est appliqué à la gâchette (ou si la tension anode-cathode est trop faible), le thyristor ne conduit pas. Il se comporte comme un interrupteur ouvert.  
- **Amorçage (mise en conduction) :** en appliquant un bref courant positif à la gâchette par rapport à la cathode, on « amorce » le thyristor. Les jonctions internes se polarisent de façon à laisser passer un courant important de l’anode vers la cathode.  
- **État passant (ON) :** une fois amorcé, le thyristor reste conducteur même si le courant de gâchette disparaît. Il se comporte comme un interrupteur fermé. Le courant continue de circuler tant qu’une tension positive est maintenue entre l’anode et la cathode et que le courant n’est pas interrompu.  
- **Blocage (extinction) :** pour éteindre le thyristor et le ramener à l’état bloqué, il faut réduire le courant anode-cathode sous une certaine valeur (appelée courant de maintien) ou inverser la tension anode-cathode.  

### **Points clés à retenir :**  
- **Unidirectionnel :** le courant ne circule que dans un sens, de l’anode vers la cathode.  
- **Commandé en courant :** la mise en conduction est déclenchée par un courant de gâchette.  
- **Auto-entretenu :** une fois amorcé, il le reste tant que le courant principal n’est pas interrompu.  

**En résumé,** imaginez un portail qui reste fermé jusqu’à ce qu’il reçoive une petite impulsion pour s’ouvrir. Une fois ouvert, il le reste même si l’impulsion disparaît, et il ne se referme que si le flux de personnes qui le traverse s’arrête complètement.  

*Les thyristors sont très utilisés dans les applications de commande de puissance, comme :*  
- Variateurs de lumière  
- Commandes de moteurs  
- Alimentations  
- Systèmes de redressement du courant alternatif  

---

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Diode](/component/diode)
- [Bobine (inductance)](/component/inductor)
- [Optocoupleur](/component/optoCoupler)
- [Régulateur](/component/regulator)
- [Capteur à effet Hall](/component/hallSensor)
- [Diac-Triac](/component/diac)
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
