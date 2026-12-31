title: Optocoupleur : rôle, fonctionnement et isolation galvanique
description: Découvrez comment un optocoupleur transmet un signal par la lumière entre deux circuits isolés et protège vos microcontrôleurs.
image: /component_all_optocoupler.png

# Optocoupleur

Un optocoupleur, aussi appelé photocoupleur ou opto-isolateur, est un composant électronique qui permet de transmettre un signal électrique entre deux circuits totalement isolés l’un de l’autre, en utilisant la lumière comme moyen de transmission.  
![Types d’optocoupleurs](/componentOpen/types_of_opto.png)
Il réunit une source de lumière (généralement une LED infrarouge) et un détecteur de lumière (comme un phototransistor ou une photodiode) dans un même boîtier.  

## **Fonctionnement :**  

- **Côté entrée (circuit de commande) :** un courant électrique appliqué à la LED lui fait émettre de la lumière infrarouge.  
- **Isolation :** il n’y a aucune liaison électrique directe entre la LED et le détecteur. L’isolation est assurée par un espace physique (souvent rempli d’un matériau isolant transparent).  
- **Côté sortie (circuit commandé) :** la lumière émise par la LED atteint le détecteur. Elle l’active, ce qui modifie le courant ou la tension dans le circuit de sortie.  

### **Principaux avantages des optocoupleurs :**  
Le principal avantage d’un optocoupleur est l’**isolation galvanique** qu’il assure. Il n’existe aucun chemin conducteur direct entre les deux circuits, ce qui permet de :  

- Protéger les circuits sensibles contre les pics de tension ou les forts courants provenant de l’autre circuit.  
- Éliminer les boucles de masse, qui peuvent causer du bruit et des interférences.  
- Adapter des niveaux de tension différents entre les deux circuits.  

### **En résumé :**  
Un optocoupleur est un **« pont de lumière »** qui transmet un signal électrique grâce à la lumière, en assurant une isolation électrique complète entre l’entrée et la sortie.  

## **Applications :**  
**Les optocoupleurs sont très utilisés dans diverses applications, notamment :**  
- Isolation des commandes de puissance  
- Interface entre systèmes numériques et analogiques  
- Isolation de capteurs  
- Alimentations à découpage  
- Commande de moteurs

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Bobine (inductance)](/component/inductor)
- [Diode](/component/diode)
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
