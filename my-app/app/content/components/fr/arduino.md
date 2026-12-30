title: Arduino, c’est quoi ? Guide du débutant et types de cartes
description: Débutez avec les cartes Arduino : programmez facilement l’électronique, écrivez votre code et réalisez vos premiers projets à microcontrôleur.
image: /arduino/components/board.png

# Qu’est-ce qu’Arduino et comment débuter ?

Arduino est une carte à microcontrôleur qui rend la programmation de l’électronique vraiment facile. C’est une manière simple de découvrir les microcontrôleurs, et je vous la recommande vivement : vous passez directement au code et vous obtenez des résultats dès le début.

Vous pouvez l’utiliser aussi bien pour des montages simples, comme une LED qui clignote, que pour des projets avancés, comme un robot connecté à Internet. Avec Arduino, il est facile de réaliser des projets électroniques vraiment sympas sans apprendre beaucoup de théorie. Et c’est amusant !

La carte possède plusieurs entrées et sorties, commandées par des instructions simples que vous écrivez dans un programme sur votre ordinateur.

![Carte Arduino](/arduino/components/board.png)

## À quoi sert Arduino ?

Arduino est une carte équipée d’un microcontrôleur qui se programme facilement depuis l’IDE Arduino.

Un microcontrôleur est une petite puce dotée de plusieurs broches d’entrée et de sortie. Vous pouvez par exemple écrire un code qui met une sortie à l’état HIGH (haut) ou LOW (bas). Si vous reliez une LED (diode électroluminescente) à cette sortie, elle s’allume ou s’éteint selon que la sortie est à HIGH ou à LOW.

C’est vraiment génial, car vous pouvez ainsi commander des objets du monde réel avec du code !

Et vous n’êtes pas limité aux LED qui clignotent. Vous pouvez fabriquer votre propre télécommande, brancher un radar pour détecter votre respiration, ou réaliser à peu près tout ce que vous pouvez imaginer.

La différence entre un Arduino et un microcontrôleur seul, c’est que la carte Arduino comporte des composants supplémentaires qui permettent de la brancher directement sur le port USB de votre ordinateur. Elle est aussi accompagnée d’un logiciel qui rend l’écriture et le téléversement du code très faciles.

Par exemple, vous pouvez construire un oscilloscope avec seulement 7 lignes de code.

Arduino est conçu pour être très simple à utiliser, même sans formation technique. Mais comme il permet de réaliser rapidement et facilement un prototype qui fonctionne, c’est aussi un outil très utile pour les professionnels.

## Les bases d’Arduino

Pour programmer votre Arduino, vous devez écrire du code C++ dans l’IDE Arduino, puis le compiler et le téléverser sur la carte.

Voici la structure de base du code que vous écrivez et téléversez sur votre Arduino :

![Structure de base d’un code Arduino](/arduino/components/codesimple.png)

La fonction setup() s’exécute une seule fois, à chaque mise sous tension de votre Arduino. C’est là que vous préparez tout ce dont votre programme a besoin, par exemple quelles broches sont des entrées et lesquelles sont des sorties.

La fonction loop() démarre une fois la fonction setup() terminée et se répète en boucle jusqu’à ce que vous coupiez l’alimentation de votre Arduino.

![Code Arduino dans l’IDE](/arduino/components/ide.png)

## *Entrées et sorties*

Les entrées et les sorties sont des broches de l’Arduino qui servent soit à lui transmettre des informations (entrée), soit à agir sur l’extérieur (sortie).

Par exemple, si vous reliez une LED à une sortie, vous pouvez l’allumer et l’éteindre avec la commande digitalWrite() dans votre programme :

![Code Arduino qui configure et commande une sortie](/arduino/components/initializeide.png)

![LED reliée à une carte Arduino](/arduino/components/board2.png)

Vous pouvez aussi brancher d’autres éléments : un buzzer pour produire un son, ou un moteur pour mettre quelque chose en mouvement. L’Arduino peut donc « agir » dans le monde réel.

Les entrées servent à recueillir des informations sur ce qui se passe dans le monde réel. Par exemple, vous pouvez savoir si un bouton est appuyé ou non avec la commande digitalRead(). Vous pouvez aussi mesurer la température de la pièce en branchant un capteur de température et en utilisant la commande analogRead().

En combinant les entrées et les sorties avec quelques instructions logiques de base, vous pouvez automatiser des actions. Par exemple, un faisceau laser détecte le passage d’une personne à la porte et déclenche un « ding-dong » pour prévenir le vendeur qu’un client vient d’entrer.

## Présentation des cartes Arduino

![Principaux types de cartes Arduino](/arduino/components/component_type_arduino.png)

Il existe de nombreuses cartes Arduino. Au moment où ces lignes sont écrites, la boutique officielle d’Arduino en propose 52. Pour débuter, je recommande en général la carte UNO ou la Leonardo. Elles sont à peu près équivalentes, mais la Leonardo offre quelques fonctions USB en plus.

Si vous avez des besoins particuliers (beaucoup d’entrées/sorties, Wi-Fi, plus de puissance de calcul, petit format), voici un aperçu des principaux types de cartes Arduino :

### **Arduino UNO**

C’est la carte Arduino « classique », celle avec laquelle la plupart des gens débutent. Son format est pratique et vous pouvez facilement la relier à une breadboard (plaque d’essai) avec des fils de connexion pour y brancher des composants.

Elle possède 14 broches d’entrée/sortie numériques (dont 6 utilisables en sorties PWM), 6 entrées analogiques, une connexion USB et une prise d’alimentation.

Elle est basée sur le microcontrôleur ATmega328P, qui n’intègre pas la communication USB. Elle utilise donc un second processeur pour la conversion USB-série, qui relie le microcontrôleur au port USB de l’ordinateur.

![Carte Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

L’Arduino Leonardo ressemble à l’UNO et s’en rapproche à bien des égards. Mais comme elle est basée sur l’ATmega32u4, elle a l’avantage d’intégrer la communication USB. Elle peut ainsi émuler des périphériques d’ordinateur comme une souris ou un clavier, ce qui la rend particulièrement utile pour les projets qui interagissent directement avec un ordinateur.

### **Arduino Micro**

La carte Micro est en gros une version réduite de la Leonardo. Si vous avez besoin d’une carte avec fonctions USB qui prend peu de place, elle est faite pour vous. Sa petite taille la rend idéale pour les projets compacts.

### **Arduino Nano**

*La carte Nano est en gros une version réduite de la carte UNO.*

Comme la Micro, elle est conçue pour s’enficher dans une breadboard : ses deux rangées de broches respectent l’espacement standard des plaques d’essai. Il est ainsi facile de réaliser des prototypes sans soudure et avec très peu de fils.

### **Arduino Mega**

Si vous voulez plus de broches d’entrée et de sortie, choisissez une Arduino Mega. Elle est basée sur le microcontrôleur ATmega2560 et conçue pour les projets qui exigent plus de lignes d’E/S, plus de mémoire programme et plus de RAM.

Elle possède 54 broches d’entrée/sortie numériques (dont 15 utilisables en sorties PWM), 16 entrées analogiques, 4 UART (ports série matériels), une connexion USB et une prise d’alimentation.

La Mega convient très bien aux projets complexes qui utilisent plusieurs capteurs, de grandes quantités de données, ou les deux : robotique, grandes installations de LED ou enregistrement détaillé de données, par exemple.

### **Arduino Due**

L’Arduino Due est basée sur un processeur ARM 32 bits. Elle a le même nombre de broches d’entrée/sortie numériques que l’Arduino Mega, mais elle est beaucoup plus puissante.

Elle possède 54 broches d’entrée/sortie numériques (dont 12 utilisables en sorties PWM), 12 entrées analogiques, 4 UART (ports série matériels), un oscillateur à quartz de 84 MHz, une connexion compatible USB OTG, 2 DAC (convertisseurs numérique-analogique), 2 TWI, une prise d’alimentation, un connecteur SPI et un connecteur JTAG.

La Due est parfaite pour les applications plus exigeantes qui demandent un traitement rapide, des calculs complexes ou des mesures analogiques de haute précision.

### **Arduino Giga**

L’Arduino GIGA R1 WiFi est une carte récente, à peu près de la même taille que la Mega et la Due, mais avec des fonctions supplémentaires.

Elle dispose du Wi-Fi et du Bluetooth : vous pouvez donc la connecter facilement à d’autres appareils ou à Internet.

Elle possède aussi deux microcontrôleurs au lieu d’un. L’un fonctionne à 480 MHz, l’autre à 240 MHz, et ils peuvent communiquer entre eux. Vous pourriez donc utiliser deux langages de programmation, Arduino et MicroPython, en même temps.

Elle offre également quelques types de connecteurs supplémentaires qui facilitent la réalisation de votre projet : un connecteur USB-A, une prise jack 3.5 mm (comme celle d’un casque), un connecteur USB-C, un connecteur JTAG et un connecteur pour caméra.

### **Arduino MKR**

La famille MKR est un ensemble de cartes et de modules que l’on peut combiner pour créer des projets sympas sans câblage supplémentaire. Chaque carte (sauf la MKR Zero) intègre un module radio qui lui permet de se connecter en Wi-Fi, Bluetooth, LoRa, Sigfox ou NB-IoT.

### **Arduino Portenta**

L’Arduino Portenta est une carte conçue pour les tâches lourdes.

Elle est parfaite pour les applications industrielles, les calculs complexes et la commande de robots. La carte principale, la Portenta H7, possède un processeur à deux cœurs qui gère très bien les tâches exigeantes.

Elle dispose du Wi-Fi et du Bluetooth, et certaines versions peuvent même se connecter aux réseaux mobiles.

### Autres tutoriels Arduino

- [Les bases de la programmation Arduino](/component/arduino)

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
- [TDA3886 (ampli audio)](/component/tda3886)
- [LM386 (ampli audio)](/component/lm386)
