title: Condensateur : rôle, fonctionnement, types et symboles
description: Comprenez comment un condensateur stocke l’énergie dans un champ électrique. Découvrez les types, les diélectriques et les symboles des schémas.
image: /component_all_capacitor.png

# Condensateur

Un condensateur est un composant électronique passif qui stocke de l’énergie électrique dans un champ électrique. Il agit comme un réservoir d’électricité et se compose de deux plaques conductrices (appelées armatures ou électrodes) séparées par un matériau isolant (appelé diélectrique). Lorsqu’une tension est appliquée entre les deux plaques, des charges électriques opposées s’accumulent sur chacune d’elles et créent un champ électrique.  

Il existe plusieurs types de condensateurs, qui diffèrent par leur composition et leur fonctionnement. Observez les différents types avec leurs symboles.  
![Différents types de condensateurs, selon leur composition et leur fonctionnement](/componentOpen/types_of_capacitors.png)

**Fonctionnement :**  
*Charge :* lorsqu’une tension est appliquée, des électrons s’accumulent sur une plaque, qui se charge négativement, tandis que l’autre plaque perd des électrons et se charge positivement.  
*Décharge :* lorsque la tension est supprimée, le condensateur peut restituer l’énergie stockée.  

## Caractéristiques principales :
*Capacité (C) :* mesurée en farads (F), elle indique la quantité de charge que le condensateur peut stocker pour une tension donnée. Elle dépend de la surface des plaques, de la distance qui les sépare et de la nature du diélectrique.  
*Tension nominale :* tension maximale que le condensateur peut supporter sans risque de claquage (rupture du diélectrique).  

**Applications :**  
- **Filtrage :** dans les alimentations, pour lisser la tension.  
- **Stockage d’énergie :** dans les circuits électroniques, pour fournir une puissance instantanée.  
- **Couplage et découplage :** pour bloquer le courant continu (DC) tout en laissant passer le courant alternatif (AC).  
- **Temporisation :** dans les circuits de temporisation (comme les oscillateurs).  

## Types

## Polarisés :

### **Condensateur électrolytique (chimique)**
![Condensateur électrolytique, un condensateur polarisé qui utilise un électrolyte](/componentOpen/electrolytic_cap.png)

Un condensateur électrolytique est un condensateur polarisé dont l’une des électrodes est un électrolyte (liquide ou solide), ce qui permet d’obtenir une forte capacité dans un petit volume. C’est l’un des condensateurs les plus utilisés en électronique, surtout dans les circuits qui demandent de grandes valeurs. Il offre une capacité élevée (du microfarad (µF) au farad (F)), mais sa tension nominale est limitée.  

*Applications :*  
 *Filtrage d’alimentation :* pour lisser la tension continue après le redressement (par exemple C1).
 ![Schéma de filtrage d’alimentation : lissage de la tension continue après le redressement](/componentOpen/diodebridge.png)
 *Couplage AC (liaison) :* dans les circuits audio, pour bloquer la composante continue tout en laissant passer le signal alternatif.  
 *Stockage d’énergie :* dans les circuits qui demandent une forte capacité.  

**Attention :**  
*Inversion de polarité :* inverser la polarité peut gravement endommager le condensateur, provoquer une fuite d’électrolyte, voire une explosion.  
*Durée de vie :* les condensateurs électrolytiques ont une durée de vie limitée, surtout à haute température.  

---  

## Non polarisés :  

### **1. Condensateur céramique**

  - Le diélectrique est en céramique, un matériau non conducteur.  
  - Il est généralement petit et bon marché.

**Caractéristiques :**

  - *Non polarisé :* se branche dans n’importe quel sens.  
  - *Faible capacité :* généralement du picofarad (pF) au microfarad (µF).  
  - *Bon comportement en haute fréquence :* excellent grâce à sa faible inductance.  
  - *Stabilité thermique :* très bonne pour la classe 1 (C0G/NP0), plus faible pour la classe 2 (X7R, Y5V).

**Applications :**  
  - Découplage dans les circuits numériques.  
  - Filtrage haute fréquence.  
  - Circuits RF (radiofréquence).  

*Inconvénients :*
  - Faible capacité par rapport aux condensateurs électrolytiques.  
  - En classe 2, la capacité baisse avec la tension continue appliquée, et l’effet piézoélectrique peut créer du bruit.  

---  

### **2. Condensateur à film plastique**

*Description :*
   Le diélectrique est un film plastique (polyester, polypropylène, polycarbonate, etc.).  
   Les électrodes sont souvent constituées de métal déposé sur le film.  

*Caractéristiques :*  
  - Non polarisé : utilisable dans les circuits AC ou DC.  
  - Capacité moyenne : du nanofarad (nF) au microfarad (µF).  
  - Faibles pertes : excellente stabilité et faible dissipation d’énergie.  
  - Longue durée de vie : très fiable et durable.  

**Applications :**  
  - Filtrage audio (haute qualité sonore).  
  - Couplage et découplage dans les circuits analogiques.  
  - Circuits de puissance (polypropylène pour la haute tension).  

**Inconvénients :**  
  - Plus encombrant qu’un condensateur céramique de capacité comparable.  
  - Plus cher qu’un condensateur céramique.  

---  

### **3. Condensateur variable**  
- **Description :**  
  - Sa capacité est réglable, manuellement ou électroniquement.  
  - Il se compose souvent de plaques métalliques mobiles (rotor) et de plaques fixes (stator) séparées par un diélectrique (air, céramique, etc.).  
- **Caractéristiques :**  
  - Capacité réglable : elle varie selon la position des plaques.  
  - Plage de capacité : généralement de quelques picofarads (pF) à quelques centaines de pF.  
  - Non polarisé : utilisable dans les circuits AC ou DC.  
- **Applications :**  
  - Accord de fréquence dans les radios (anciens postes à galène ou à transistors).  
  - Circuits d’accord RF en électronique.  
- **Inconvénients :**  
  - Mécaniquement fragile (modèles manuels).  
  - Capacité limitée par rapport aux autres types.  

---  

### **Décodage de la valeur**

**Condensateurs céramiques :**
 ![Décodage de la valeur d’un condensateur céramique](/componentOpen/capacitor_decodage.png)
Pour décoder la valeur → utilisez un **calculateur**.

### *Voir les autres composants :*
- [Résistance](/component/resistance)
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
