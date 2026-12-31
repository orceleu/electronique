title: Série 74HCxx : portes logiques, brochage et fonctions
description: Guide de la famille 74HCxx (CMOS rapide) : fonctions logiques, portes NAND, inverseurs et registres à décalage pour vos circuits numériques.
image: /74hcxx.png

# 74HCXX

La « série 74HCxx » désigne une famille populaire de circuits intégrés logiques numériques en technologie CMOS rapide (High-speed CMOS, Complementary Metal-Oxide-Semiconductor). Elle appartient à la grande série 7400, qui regroupe plusieurs technologies logiques (TTL, LS, HCT, etc.). Le « xx » représente un numéro qui identifie la fonction logique du circuit (par exemple, le 74HC00 contient quatre portes NAND à 2 entrées, le 74HC04 six inverseurs, le 74HC32 quatre portes OR à 2 entrées, etc.).

### Circuits 74HCxx courants

| Référence | Fonction |
|-----------|----------|
| 74HC00 | Quatre portes NAND à 2 entrées |
| 74HC02 | Quatre portes NOR à 2 entrées |
| 74HC04 | Six inverseurs (portes NOT) |
| 74HC08 | Quatre portes AND à 2 entrées |
| 74HC32 | Quatre portes OR à 2 entrées |
| 74HC74 | Double bascule D avec preset et clear |
| 74HC138 | Décodeur/démultiplexeur 3 vers 8 lignes |
| 74HC139 | Double décodeur/démultiplexeur 2 vers 4 lignes |
| 74HC151 | Multiplexeur 8 vers 1 |
| 74HC153 | Double multiplexeur 4 vers 1 |
| 74HC164 | Registre à décalage 8 bits, entrée série/sortie parallèle |
| 74HC165 | Registre à décalage 8 bits, entrée parallèle/sortie série |
| 74HC573 | Huit verrous (latch) D transparents (3 états) |
| 74HC574 | Huit bascules D (3 états) |
| 74HC595 | Registre à décalage 8 bits avec registre de sortie (3 états) |

Ce tableau présente les circuits les plus fréquents de la série 74HCxx. Beaucoup d’autres existent dans cette famille et offrent une grande variété de fonctions logiques pour les différents besoins de l’électronique numérique.

### Caractéristiques détaillées de la série 74HCxx

## 1. Technologie CMOS rapide (HCMOS)

| Caractéristique | Description |
|---------------|-------------|
| Faible consommation | La consommation statique (lorsque les entrées ne changent pas d’état) est très faible, ce qui les rend idéaux pour les applications sur pile |
| Vitesse de commutation élevée | « HC » signifie High-speed CMOS : vitesse comparable à celle des TTL 74LS, avec les avantages de consommation du CMOS |
| Large plage d’alimentation | Généralement de 2 V à 6 V, ce qui offre plus de souplesse que le TTL |
| Forte immunité au bruit | Meilleure que celle du TTL, car les seuils d’entrée sont proportionnels à la tension d’alimentation |
| Haute impédance d’entrée | Très élevée, elle permet de relier de nombreuses entrées à une seule sortie (sortance élevée) |
| Sensibilité aux ESD | Plus sensibles aux décharges électrostatiques que le TTL : à manipuler avec précaution |

## 2. Compatibilité et fonctions logiques

| Élément | Description |
|---------|-------------|
| Fonctions logiques standard | Portes de base (AND, NAND, OR, NOR, XOR, NOT), bascules, compteurs, registres à décalage, multiplexeurs, décodeurs, buffers et transceivers de bus |
| Compatibilité de brochage | Conçus pour être compatibles broche à broche avec de nombreux circuits TTL 74LS (il faut toutefois tenir compte des différences de niveaux de tension) |
| Variantes HCT | La série 74HCTxx a des seuils d’entrée compatibles TTL tout en gardant des niveaux de sortie CMOS |

## 3. Caractéristiques électriques typiques

| Paramètre | Valeur |
|-----------|-------|
| Tension d’alimentation (VCC) | 2 V à 6 V (performances spécifiées à 2 V, 4.5 V et 6 V) |
| Courant d’alimentation statique (ICC) | Très faible, généralement quelques microampères (µA) |
| Niveaux de tension d’entrée (VIL max) | De 0.5 V (VCC = 2 V) à 1.8 V (VCC = 6 V) |
| Niveaux de tension d’entrée (VIH min) | De 1.5 V (VCC = 2 V) à 4.2 V (VCC = 6 V) |
| Niveaux de tension de sortie (VOL max) | Très proche de 0 V à faible courant de sortie |
| Niveaux de tension de sortie (VOH min) | Très proche de VCC à faible courant de sortie |
| Courant de sortie (IOH/IOL) | Capacité modérée à fournir ou absorber du courant (quelques mA) |
| Temps de propagation (tpd) | Généralement quelques nanosecondes (ns) |

### 4. Applications courantes
Les circuits 74HCxx sont utilisés dans de très nombreuses applications d’électronique numérique, notamment :
- Logique de commande et d’interface
- Systèmes numériques à microcontrôleur
- Automatisation et robotique
- Instrumentation électronique
- Systèmes embarqués
- Projets électroniques amateurs et éducatifs
- « Glue logic », pour relier les éléments d’un système numérique

### Résumé
La série 74HCxx est une famille de circuits logiques CMOS rapides qui offre une faible consommation, une bonne vitesse de commutation, une large plage de tension d’alimentation et une compatibilité avec de nombreuses fonctions logiques TTL. Elle constitue une solution polyvalente pour diverses applications numériques.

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
