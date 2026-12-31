title: Diode : rôle, fonctionnement, polarité et types
description: Guide complet de la diode : découvrez comment ce composant essentiel agit comme une valve et ne laisse passer le courant que dans un seul sens.
image: /component_all_diode.png

# Diode

Une diode est un composant électronique qui ne laisse passer le courant que dans un seul sens. Elle agit comme une valve : elle laisse passer l’électricité dans un sens et la bloque dans l’autre. Elle possède deux bornes : l’**anode** (côté positif) et la **cathode** (côté négatif).

![Une diode ne laisse passer le courant que dans un seul sens](/componentOpen/diode_junctionpn.png)

Il existe toutefois plusieurs types de diodes. Observez les différents types avec leurs symboles :  

![Différents types de diodes avec leurs symboles](/componentOpen/types_of_diodes.png)

## *Types de diodes :*

### **1)- Diode standard (au silicium).**  
   - Utilisée pour **redresser le courant** (par exemple dans les alimentations).
   ![Pont de diodes qui convertit l’alternatif en continu](/componentOpen/diodebridge.png)

   - Exemple : **pont de diodes** (convertit l’alternatif en continu).  

 ### **2)- Diode Zener.**  
   - Laisse passer le courant en inverse au-delà d’une certaine tension → utilisée pour la **régulation de tension**.  
    **Exemple :** *circuit régulateur de tension simple à diode Zener*.  
  ![Circuit régulateur de tension simple à diode Zener](/componentOpen/zener_reg_schema.png)

 ### **3)- LED (diode électroluminescente).**  
   - Émet de la lumière lorsqu’un courant la traverse.  

 ### **4)- Diode Schottky.**  
   - Très faible chute de tension directe (~0.15 V à 0.4 V).  
   - Commutation extrêmement rapide → idéale pour les circuits rapides.  

 ### **5)- Varicap (diode varactor).**  
   - Diode dont la capacité change selon la tension inverse appliquée.  
   - **Fonctionnement :**  
- Se comporte comme un **condensateur variable**.  
- La tension inverse règle la largeur de la zone de déplétion, ce qui modifie la capacité.  

*Principales utilisations :*  
- Circuits d’accord des radios et téléviseurs.  
- Oscillateurs commandés en tension (VCO).  
- A largement remplacé les condensateurs variables mécaniques.  

 ### **6)- Photodiode.**  
   - Composant semi-conducteur qui convertit la **lumière en courant électrique**.  

 ### **7)- Diode tunnel (diode Esaki)**  
   - Composant semi-conducteur particulier qui exploite l’**effet tunnel quantique** pour présenter une **résistance négative**.  

*Caractéristiques principales :*

- **Résistance négative** → utile dans les oscillateurs et les amplificateurs.  
- **Commutation extrêmement rapide** → adaptée aux applications haute fréquence.  
- **Faible consommation**.

  ### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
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
