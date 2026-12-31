title: Micro à électret : fonctionnement, types et branchement
description: Découvrez les micros à électret : leur charge électrostatique permanente les rend parfaits pour les téléphones et les appareils portables.
image: /component_micro.png

# Micro à électret

Un micro à électret est un type de microphone à condensateur (ou capacitif) qui utilise un matériau électret doté d’une charge électrostatique permanente. Contrairement aux micros à condensateur classiques, qui ont besoin d’une tension de polarisation externe, les micros à électret intègrent cette charge, ce qui les rend plus simples, plus petits et souvent moins chers. Ils sont extrêmement répandus dans une vaste gamme d’applications, du téléphone portable aux systèmes d’enregistrement professionnels.

*Voici une explication détaillée des micros à électret :*

## 1. **Principe de fonctionnement**
Le micro à électret repose sur la variation de capacité d’un condensateur sous l’effet des ondes sonores. Il comporte deux parties principales qui forment un condensateur :

- **Membrane :** fine membrane (généralement en plastique Mylar ou Téflon) recouverte d’un matériau conducteur (souvent une fine couche d’or ou d’aluminium). Cette membrane est l’une des armatures du condensateur et vibre sous l’effet des ondes sonores.
- **Plaque arrière :** plaque métallique fixe qui constitue l’autre armature du condensateur. L’une de ces deux armatures (généralement la plaque arrière, parfois la membrane) porte le matériau électret.

## **Qu’est-ce qu’un électret ?**  
Un électret est un matériau diélectrique (isolant électrique) qui a subi une polarisation électrique permanente. Cette polarisation est comparable à l’aimantation permanente d’un aimant. Une fois chargé, un électret conserve une charge électrique interne très longtemps (des décennies, voire des siècles) sans source d’alimentation externe. Parmi les matériaux électrets courants figurent certains polymères comme le Téflon FEP, le polycarbonate et le polypropylène, chargés par l’application d’un champ électrique intense lors de la fabrication ou par bombardement électronique.

**Comment le son est converti en signal électrique :**
1. **Ondes sonores :** les variations de pression de l’air dues aux ondes sonores font vibrer la membrane du micro.
2. **Variation de capacité :** la distance entre la membrane vibrante et la plaque arrière fixe (l’électret) change avec ces vibrations. Comme la capacité d’un condensateur est inversement proportionnelle à la distance entre ses armatures (C = εA/d, où C est la capacité, ε la permittivité du matériau entre les armatures, A leur surface et d la distance qui les sépare), la capacité du condensateur formé par la membrane et la plaque arrière varie avec les ondes sonores.
3. **Variation de charge (ou de potentiel) :** grâce à sa charge permanente, l’électret maintient une charge constante sur le condensateur. Lorsque la capacité change à cause du mouvement de la membrane, la tension (ou potentiel) entre les armatures doit varier (Q = CV, où Q est la charge, C la capacité et V la tension). Comme Q est constante (grâce à l’électret), une variation de C entraîne une variation de V.
4. **Amplification par un FET intégré :** la variation de tension produite par le condensateur à électret est très faible et son impédance de sortie est très élevée. Pour rendre ce signal exploitable, la plupart des micros à électret intègrent un transistor à effet de champ (FET) directement dans leur boîtier. Ce FET sert de convertisseur d’impédance (ou buffer) : il transforme la haute impédance du condensateur en une impédance de sortie bien plus basse, ce qui permet de transmettre le signal sur de plus longues distances sans perte notable. Le FET a besoin d’une petite alimentation externe (généralement entre 1.5 V et 10 V) pour fonctionner. Cette alimentation est souvent appelée « tension de polarisation », même si elle ne sert pas à polariser l’électret lui-même.
5. **Signal de sortie :** la sortie du FET est un signal de tension alternatif qui représente les variations de pression sonore captées par la membrane.

## 2. **Principaux éléments d’un micro à électret**
- **Capsule électret :** c’est le cœur du micro. Elle contient la membrane, la plaque arrière (avec l’électret) et souvent le FET d’adaptation d’impédance. Elle est généralement petite (quelques millimètres de diamètre).
- **Membrane :** membrane vibrante recouverte d’un matériau conducteur.
- **Plaque arrière (électret) :** plaque fixe en matériau électret, ou plaque métallique sur laquelle est fixé un matériau électret.
- **FET (transistor à effet de champ) :** étage adaptateur d’impédance intégré à la capsule ou placé tout près. Il a besoin d’une alimentation externe pour fonctionner.
- **Boîtier :** protège les éléments internes et permet la fixation mécanique.
- **Connecteur de sortie :** permet de relier le micro à un préampli ou à un autre appareil d’enregistrement. Les connecteurs courants sont le TRS (jack), le XLR et des connecteurs propriétaires pour certains appareils.

## 3. **Types de micros à électret**
Les micros à électret peuvent être classés selon plusieurs critères :

### **Type de membrane :**
  - *Micros à feuille d’électret (foil electret) :* l’électret est une fine feuille distincte de la plaque arrière.
  - *Micros à électret arrière (back electret) :* l’électret est intégré à la plaque arrière. C’est le type le plus courant.
  - *Micros à électret avant (front electret) :* l’électret est intégré à la membrane elle-même.

### **Directivité (diagramme polaire) :** comme tous les micros, les micros à électret existent avec différentes directivités, qui déterminent leur sensibilité aux sons selon leur provenance :
  - *Omnidirectionnel :* sensible aux sons venant de toutes les directions.
  - *Cardioïde :* plus sensible aux sons venant de l’avant, il rejette ceux de l’arrière.
  - *Supercardioïde et hypercardioïde :* directivité plus étroite que le cardioïde, avec une certaine sensibilité à l’arrière.
  - *Bidirectionnel (en 8) :* sensible aux sons venant de l’avant et de l’arrière, il rejette ceux des côtés.

### **Type de sortie :**
  - *Micros à deux fils :* un fil pour le signal de sortie et l’alimentation du FET, l’autre pour la masse.
  - *Micros à trois fils :* un fil pour le signal de sortie, un pour l’alimentation du FET et une masse séparée.

## **Applications :**
  - *Micros de téléphones et d’appareils portables :* petits, légers et peu gourmands en énergie.
  - *Micros de casques et d’écouteurs :* souvent miniaturisés, à directivité cardioïde pour isoler la voix du bruit ambiant.
  - *Micros-cravates :* petits micros omnidirectionnels ou cardioïdes utilisés pour les interviews et les présentations.
  - *Micros d’enregistrement (amateurs et professionnels) :* disponibles avec diverses directivités et qualités audio.
  - *Micros de systèmes de surveillance et de sécurité.*

### 4. **Avantages des micros à électret**
- **Simplicité et compacité :** l’absence de tension de polarisation externe complexe permet des conceptions très compactes.
- **Coût plus faible :** ils sont généralement moins chers à fabriquer que les micros à condensateur à polarisation externe.
- **Faible consommation :** l’amplificateur à FET intégré consomme très peu de courant, ce qui est idéal pour les appareils portables sur pile ou batterie.
- **Bonne sensibilité et bonne réponse en fréquence :** pour de nombreuses applications, elles peuvent être comparables à celles des micros à condensateur classiques.
- **Robustesse relative :** bien que sensibles aux chocs mécaniques importants, ils sont généralement plus robustes que certains autres types de micros.

### 5. **Inconvénients des micros à électret**
- **Durée de vie de l’électret :** bien que la charge de l’électret soit conçue pour durer très longtemps, elle peut se dégrader lentement, surtout dans des conditions extrêmes de température et d’humidité, ce qui peut réduire la sensibilité.
- **Qualité audio variable :** elle peut varier fortement selon la conception et la qualité des composants. Les modèles d’entrée de gamme peuvent avoir plus de bruit et une réponse en fréquence moins linéaire que les micros à condensateur de studio haut de gamme.
- **Alimentation nécessaire (pour le FET) :** la capsule elle-même n’a pas besoin de polarisation, mais le FET intégré demande une petite alimentation.
- **Sensibilité aux interférences électromagnétiques (EMI) :** le circuit amplificateur intégré peut capter des interférences si le micro n’est pas correctement blindé.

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
- [Quartz](/component/quartz)
- [NE555 (timer)](/component/NE555)
- [TL494 (contrôleur PWM)](/component/tl494)
- [TDA2822 (ampli audio)](/component/tda2822)
- [LM386 (ampli audio)](/component/lm386)
- [TDA3886 (ampli audio)](/component/tda3886)
- [74HCxx (circuits logiques)](/component/serie74hcxx)
