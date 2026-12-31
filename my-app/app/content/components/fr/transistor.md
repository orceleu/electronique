title: Transistor : fonctionnement, BJT, FET, MOSFET, NPN et PNP
description: Les bases du transistor : BJT, FET, jonctions NPN et PNP, et comment ces composants amplifient ou commutent les signaux électriques.
image: /component_all_transistor.png

# Transistor  

Le transistor est un composant électronique fondamental qui joue un rôle clé dans l’amplification et la commutation des signaux électriques. On le trouve dans de très nombreux appareils électroniques : ordinateurs, téléviseurs, téléphones portables, radios, etc. (un processeur peut en contenir des milliards, à l’échelle du nanomètre). Il existe deux grands types de transistors : le **transistor bipolaire à jonction (BJT)** et le **transistor à effet de champ (FET)**. Le transistor bipolaire se compose de trois couches de matériaux semi-conducteurs : type N (négatif), type P (positif) et de nouveau type N (négatif), ou l’inverse, ce qui forme deux jonctions PN.  

Reportez-vous aux images et aux symboles ci-dessous :  

---

   ![Types de transistors et leurs symboles](/componentOpen/transistors_types.png)

## **Bipolaire (BJT - Bipolar Junction Transistor)**  
Un transistor bipolaire est un composant électronique à trois bornes (émetteur, base, collecteur) constitué de trois couches semi-conductrices dopées (NPN ou PNP). Il fonctionne comme un interrupteur ou un amplificateur de courant : un petit courant appliqué à la **base** commande un courant plus important entre l’**émetteur** et le **collecteur**. Il en existe deux grands types, **NPN** et **PNP**, qui diffèrent par la polarité des tensions et le sens du courant.  

### **La notion de gain**  
Le gain désigne la capacité du transistor à amplifier un signal électrique, en courant, en tension ou en puissance. C’est un paramètre fondamental qui mesure son efficacité à augmenter l’amplitude (hauteur/tension) d’un signal.  

On distingue surtout deux types de gain pour un transistor bipolaire, généralement utilisé en **émetteur commun**, le montage le plus classique pour l’amplification :  

1. **Gain en courant (β ou hFE)**  
   - C’est le rapport entre le **courant de collecteur (Ic)**, courant de sortie, et le **courant de base (Ib)**, courant d’entrée.  
   - Il indique combien de fois le transistor amplifie le courant injecté dans sa base pour produire un courant plus important au collecteur.  
   - La valeur typique de β se situe entre **50 et 300** pour les transistors petits signaux, mais elle peut être différente pour les transistors de puissance ou des montages particuliers comme les paires Darlington.  
   - **Formule :** β = Ic / Ib  

2. **Gain en tension (Av)**  
   - Dans un circuit amplificateur à transistor bipolaire, c’est le rapport entre la **tension de sortie (au collecteur)** et la **tension d’entrée (à la base)**.  
   - Sa valeur dépend de la configuration du circuit (résistances utilisées, etc.) et des caractéristiques du transistor.  

En résumé, le **gain** d’un transistor bipolaire est un facteur qui indique par combien le signal d’entrée est multiplié pour obtenir le signal de sortie. Un gain élevé signifie une plus grande amplification. Ce paramètre est essentiel pour déterminer les performances d’un circuit amplificateur à transistor bipolaire. Il est important de noter que le gain d’un transistor n’est pas constant : il peut varier selon le courant de collecteur, la tension collecteur-émetteur, la température et la fréquence du signal.  

---  

![Comparaison des transistors FET et BJT](/componentOpen/fet_vs_bjt.png)

## **À effet de champ (FET - Field-Effect Transistor)**  
Un transistor à effet de champ est un composant électronique à trois bornes (**source, drain, grille**) dans lequel le courant entre la source et le drain est commandé par un **champ électrique** appliqué à la grille. Contrairement aux transistors bipolaires, commandés en courant, les FET sont **commandés en tension**, ce qui leur donne une impédance d’entrée très élevée. Il en existe deux grands types : le **JFET (FET à jonction)** et le **MOSFET (FET métal-oxyde-semi-conducteur)**, chacun avec des sous-catégories (canal N ou canal P, à enrichissement ou à appauvrissement pour les MOSFET). En bref, c’est un interrupteur ou un amplificateur commandé en tension.  

### **1. JFET (transistor à effet de champ à jonction)**  
Un JFET est un transistor à effet de champ dans lequel la conduction entre la source et le drain est commandée par une tension appliquée à la grille.  

**Points clés :**  
- **Fonctionnement par champ électrique :** contrairement aux transistors bipolaires commandés en courant, le JFET utilise un champ électrique pour moduler la largeur d’un canal conducteur entre la source et le drain.  
- **Jonction PN :** la grille forme une jonction PN avec le canal conducteur. Une tension inverse appliquée à cette jonction crée une zone de déplétion qui rétrécit le canal et réduit le courant entre la source et le drain.  
- **Commande en tension :** une petite variation de la tension de grille peut provoquer une grande variation du courant drain-source.  
- **Haute impédance d’entrée :** comme la jonction PN est polarisée en inverse, le JFET présente une impédance d’entrée très élevée sur la grille : il ne prélève qu’un courant minime au circuit de commande.  
- **Deux types :** JFET à canal N et à canal P, selon le type de semi-conducteur utilisé pour le canal conducteur.  
- **Applications :** amplificateurs, interrupteurs et circuits à haute impédance d’entrée.  

### **2. MOSFET (FET métal-oxyde-semi-conducteur)**  
Le MOSFET est un autre type de transistor à effet de champ, qui diffère du JFET par la façon dont la grille commande le courant.  

**Points clés :**  
- **Grille isolée :** ce qui définit un MOSFET, c’est que sa grille est isolée du canal conducteur par une fine couche d’oxyde (généralement du dioxyde de silicium, SiO₂). Cette structure lui donne son nom de « métal-oxyde-semi-conducteur ».  
- **Commande par champ électrique (sans courant de grille) :** une tension appliquée à la grille crée un champ électrique à travers l’oxyde. Ce champ attire (ou repousse) des porteurs de charge (électrons ou trous) dans le canal situé dessous, ce qui module sa conductivité et donc le courant entre la source et le drain. Grâce à l’isolation de la grille, le courant de grille est pratiquement nul.  
- **Deux modes de fonctionnement :**  
  - **À enrichissement :** aucun canal n’existe à tension de grille nulle. Une tension de grille appropriée crée un canal conducteur. C’est le type le plus courant en commutation.  
  - **À appauvrissement :** un canal existe déjà à tension de grille nulle. Une tension de grille appropriée (de polarité opposée) réduit la conductivité du canal en repoussant les porteurs de charge.  
- **Deux types de canal :** comme les JFET, les MOSFET existent en **canal N (NMOS)** et en **canal P (PMOS)**, selon les porteurs de charge majoritaires dans le canal.  
- **Impédance d’entrée extrêmement élevée :** l’isolation de la grille par l’oxyde donne aux MOSFET une impédance d’entrée encore plus élevée que celle des JFET, généralement de l’ordre de plusieurs gigaohms.  
- **Applications :** les MOSFET sont omniprésents en électronique numérique (microprocesseurs, mémoires), dans les alimentations, l’amplification et la commutation de puissance.  

### **FET de puissance RF (LDMOS - Laterally Diffused MOSFET)**  
Un LDMOS est un **MOSFET RF de forte puissance** spécialisé, à **structure latérale**, qui supporte mieux la tension.  

**Points clés :**  
- **Structure latérale :** contrairement aux MOSFET de puissance classiques à structure verticale, les LDMOS ont une structure planaire (latérale). Elle optimise la répartition du champ électrique et améliore la tenue en tension.  
- **Double diffusion :** le canal est formé par deux étapes de diffusion d’impuretés, ce qui permet de contrôler précisément sa longueur et son dopage, et d’optimiser les performances RF et la tension de claquage.  
- **Principales applications :** amplificateurs de puissance RF pour les stations de base cellulaires, les radars, la radiodiffusion et la télédiffusion, le chauffage industriel RF/micro-ondes et certaines applications audio de forte puissance.  

## **Hybride (IGBT - Insulated Gate Bipolar Transistor)**  
L’IGBT est un transistor hybride qui associe un **MOSFET (entrée)** et un **transistor bipolaire (sortie)**. Il est commandé par la tension grille-émetteur (comme un MOSFET), mais présente les caractéristiques de conduction (entre collecteur et émetteur) d’un transistor bipolaire.  

**Avantages :**  
- Faible puissance de commande de grille (comme un MOSFET).  
- Pertes en conduction plus faibles (à taille de puce égale) que celles des MOSFET haute tension.  
- Supporte des tensions beaucoup plus élevées que les MOSFET.  

**Applications :**  
- Électronique de puissance (onduleurs, variateurs de moteurs, véhicules électriques).  

---  

### **Tableau récapitulatif**  

| **Type**       | **Commande** | **Caractéristiques principales**     | **Applications**                     |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Courant (base)   | Gain en courant élevé, commutation rapide | Amplificateurs, circuits analogiques |  
| **JFET**       | Tension (grille)  | Haute impédance d’entrée, conception simple | Amplis faible bruit, commutateurs analogiques |  
| **MOSFET**     | Tension (grille)  | Impédance d’entrée ultra-élevée, miniaturisable | Logique numérique, électronique de puissance |  
| **LDMOS**      | Tension (grille)  | Optimisé pour la RF et la forte puissance | Stations de base cellulaires, radars |  
| **IGBT**       | Tension (grille)  | Haut rendement en puissance          | Variateurs de moteurs, onduleurs, véhicules électriques |  

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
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
