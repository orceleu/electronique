title: Résistance électrique : rôle, types et code couleur
description: Comprenez la résistance électrique : comment elle limite le courant et comment elle s’applique avec la loi d’Ohm dans les circuits électroniques.
image: /component_all_resistance.png

# Notion de résistance
La résistance est l’opposition d’un circuit au passage du courant électrique. Elle limite le courant : plus la résistance est élevée, plus le courant (mesuré en ampères, A) a du mal à circuler. La loi d’Ohm (V = R × I) illustre parfaitement ce principe : plus la résistance (R) est grande, plus la tension (V) nécessaire pour faire passer un courant donné (I) est élevée.
  ![Illustration simple du volt, de l’ampère et de l’ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
En termes simples, une résistance est un composant électronique qui limite le passage du courant électrique.
Dans le circuit ci-dessous, on observe que plus la résistance est élevée, plus le courant a du mal à passer, donc moins la LED brille. Sans résistance, la LED grillerait tout simplement.

 ![LED jaunes avec différentes valeurs de résistance : plus la résistance est élevée, moins la LED brille](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Remarque : les résistances n’ont pas de polarité.**
Il existe différents types de résistances, qui se distinguent par leur forme et leur fonction. Observez les différents types avec leurs symboles :
 ![Différents types de résistances](/componentOpen/resistance_type_img.png)

## Résistance fixe.
Une résistance fixe est un composant électronique passif dont la valeur est constante et ne peut pas être modifiée. Elle est conçue pour offrir une opposition précise au passage du courant électrique dans un circuit, et limite ainsi le flux d’électrons selon la loi d’Ohm (V = R × I). Les résistances fixes servent couramment à limiter un courant, à diviser une tension ou à protéger d’autres composants électroniques.
Caractéristiques principales :
- *1. Valeur fixe :* la résistance est déterminée à la fabrication et ne change pas.  
- *2. Précision :* la valeur en ohms (Ω) est souvent indiquée par un code couleur ou un marquage chiffré.  

- *3. Applications :* utilisées dans presque tous les circuits électroniques, des appareils ménagers aux systèmes industriels.  

Il existe plusieurs types de résistances fixes, chacun avec des caractéristiques adaptées à des applications particulières.
**Voici les principaux types :**  
- *À 3, 4, 5 ou 6 anneaux*  
- *Céramique*  
- *CMS (SMD, montage en surface), etc.*  

Les séries de résistances E6, E12, E24, E48, E96 et E192 font partie des séries de valeurs normalisées définies par la norme IEC 60063. Elles correspondent à des valeurs normalisées, réparties de façon logarithmique pour couvrir une plage de valeurs avec une précision donnée. Voici le détail de chaque série :  
### Série E6.  
- *Précision :* ±20%  
- *Nombre de valeurs par décade :* 6  
- *Valeurs :* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Usage :* applications générales où une grande précision n’est pas nécessaire.  

### Série E12.  
- *Précision :* ±10%  
- *Nombre de valeurs par décade :* 12  
- *Valeurs :* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Usage :* circuits courants où une précision moyenne suffit.  

### Série E24.  
- *Précision :* ±5%.  
- *Nombre de valeurs par décade :* 24  
### Série E48.  
- *Précision :* ±2%.  
### Série E96  
- *Précision :* ±1%.  
### Série E192  
- *Précision :* ±0.5%, ±0.25% ou mieux  

 **4. Tableau du code couleur des résistances :**  
*vous pouvez calculer facilement les valeurs avec notre calculateur.*

 [Ouvrir le calculateur de code couleur (trouver les couleurs).](/calc/resistance-to-color)

 ou

 [Ouvrir le calculateur de code couleur (trouver la valeur).](/calc/resistor-code)
  ![Tableau du code couleur des résistances à 4 anneaux](/Resistor_4_band_Table.png)

 ![Tableau du code couleur des résistances à 4, 5 et 6 anneaux](/resistor_4_5_6_bands.png)

### Résistances céramiques et bobinées :
Les résistances céramiques et bobinées peuvent dissiper plus de chaleur. Pour connaître leur valeur, il suffit en général de la lire : elle est imprimée directement dessus.

### Résistances CMS (SMD) :
Une résistance CMS (composant monté en surface, SMD en anglais) est conçue pour être montée directement à la surface d’un circuit imprimé (PCB), sans trous traversants. Ces résistances sont très utilisées dans l’électronique moderne pour leur petite taille, leur facilité d’assemblage automatisé et leurs performances.  

### *Formules pour les montages en série et en parallèle :*
- **Montage en série :**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Montage en parallèle :**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...

## Résistances variables :

Elles comprennent :  

**Potentiomètres :**
Un potentiomètre est un composant électronique qui permet de faire varier une résistance électrique. Il sert souvent à régler des paramètres comme le volume audio, la luminosité d’un écran ou la vitesse d’un moteur.  

**Thermistances :**
Les thermistances sont des composants électroniques dont la résistance varie avec la température. Elles servent à mesurer, à contrôler ou à compenser les variations de température dans divers systèmes.  

**Photorésistances (LDR) :**
Les photorésistances, aussi appelées LDR (Light Dependent Resistors) ou cellules photoconductrices, sont des composants électroniques dont la résistance varie avec l’intensité lumineuse. Elles servent couramment à détecter la lumière et sont souvent intégrées aux systèmes d’éclairage automatique.  

**Varistances à oxyde métallique (MOV) :**
Les MOV (Metal Oxide Varistors) sont des composants électroniques qui protègent les circuits contre les surtensions transitoires. Elles jouent le rôle de « paratonnerre » pour les équipements électroniques : elles absorbent les pics de tension et évitent d’endommager les composants sensibles. Voici le détail de leur fonctionnement, de leurs caractéristiques et de leurs applications.  

*Fonctionnement :*
Une MOV est un composant non linéaire dont la résistance varie selon la tension appliquée :  
- *En conditions normales :* la MOV a une résistance très élevée et ne laisse passer qu’un courant négligeable.  
- *Lors d’une surtension :* lorsque la tension dépasse un certain seuil (appelé tension de claquage), la résistance de la MOV chute brusquement, ce qui laisse passer le courant et dissipe l’énergie de la surtension.  

Une fois la surtension dissipée, la MOV revient à son état initial, à condition que ses limites n’aient pas été dépassées.

### *Voir les autres composants :*
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Diode](/component/diode)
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
