title: Quartz en électronique : rôle, fonctionnement, oscillateur
description: Découvrez comment le quartz exploite la piézoélectricité pour fournir un signal d’horloge précis et stable aux microcontrôleurs et aux montres.
image: /component_all_quartz.png

# Quartz

Un quartz (ou cristal de quartz) est un composant électronique passif essentiel, surtout utilisé pour générer des signaux d’horloge précis et stables dans une large gamme d’appareils électroniques. Il exploite la piézoélectricité, une propriété physique des cristaux de quartz naturels ou synthétiques.

### 1. Qu’est-ce que le quartz (le matériau) ?
- **Composition chimique :** le quartz est une forme cristalline du dioxyde de silicium (SiO₂), un composé chimique formé d’un atome de silicium pour deux atomes d’oxygène. C’est l’un des minéraux les plus abondants sur Terre.
- **Structure cristalline :** à température ambiante, le quartz a une structure cristalline trigonale, sans centre de symétrie, qui explique ses propriétés piézoélectriques.
- **Piézoélectricité :** c’est la propriété clé du quartz pour l’électronique. Découverte par les frères Curie en 1880, la piézoélectricité est la capacité de certains matériaux à générer une tension électrique sous l’effet d’une contrainte mécanique (effet piézoélectrique direct) et, inversement, à se déformer mécaniquement sous l’effet d’une tension électrique (effet piézoélectrique inverse).

### 2. Fonctionnement d’un résonateur à quartz (oscillateur à quartz)
En électronique, un « quartz » désigne généralement un résonateur à quartz ou un oscillateur à quartz. Il se compose d’une fine lame de quartz, taillée et polie avec précision selon des dimensions et une orientation définies par rapport à ses axes cristallographiques. Des électrodes métalliques (souvent en or ou en argent) sont déposées sur les faces opposées de cette lame.

## Le fonctionnement associe résonance mécanique et piézoélectricité :
1. **Application d’une tension alternative :** lorsqu’une tension alternative est appliquée aux électrodes du quartz, le cristal se déforme mécaniquement par effet piézoélectrique inverse.
2. **Résonance mécanique :** la lame de quartz possède des fréquences naturelles de vibration mécanique qui dépendent de ses dimensions, de sa forme et de la façon dont elle a été taillée (la « coupe » du cristal). Si la fréquence de la tension appliquée correspond à l’une de ces fréquences de résonance mécanique, le cristal vibre avec une amplitude maximale.
3. **Génération d’une tension alternative :** la vibration mécanique du cristal génère à son tour une tension alternative entre les électrodes, par effet piézoélectrique direct. Cette tension a la même fréquence que la vibration mécanique.
4. **Résonance électrique :** à la fréquence de résonance mécanique, le quartz présente une impédance électrique très faible (résonance série) ou très élevée (résonance parallèle) et se comporte comme un circuit RLC (résistance-inductance-capacité) à très haut facteur de qualité (Q). Ce facteur Q élevé signifie que la résonance est très pointue et la bande passante très étroite, ce qui permet de générer des fréquences très stables et précises.

### 3. Caractéristiques principales d’un résonateur à quartz
- **Fréquence de résonance (f₀) :** fréquence à laquelle le cristal vibre le plus facilement, déterminée par ses dimensions et sa coupe. Les fréquences courantes vont de quelques kilohertz (kHz) à plusieurs centaines de mégahertz (MHz).
- **Tolérance en fréquence :** écart entre la fréquence de résonance réelle du cristal et sa valeur nominale, généralement exprimé en parties par million (ppm) ou en pourcentage (%). Les tolérances typiques vont de ±10 ppm à ±100 ppm.
- **Stabilité en température :** variation de la fréquence de résonance avec la température, exprimée en ppm/°C. Les différentes coupes de quartz (AT, BT, etc.) offrent des stabilités différentes. La coupe AT est la plus utilisée pour sa bonne stabilité autour de la température ambiante.
- **Facteur de qualité (Q) :** mesure de la finesse de la résonance. Les quartz ont des facteurs Q extrêmement élevés (de 10 000 à plusieurs centaines de milliers), d’où une excellente stabilité en fréquence.
- **Résistance série équivalente (ESR) :** résistance interne effective du cristal à sa fréquence de résonance. Une ESR faible est souhaitable, car elle réduit les pertes d’énergie dans le circuit oscillateur.
- **Capacité de charge (CL) :** capacité externe, spécifiée par le fabricant du quartz, pour laquelle la fréquence de résonance est garantie. Le circuit oscillateur doit présenter cette capacité au quartz pour obtenir la fréquence nominale.
- **Mode de fonctionnement (série ou parallèle) :** un quartz peut être utilisé en résonance série (impédance minimale et fréquence légèrement plus basse) ou en résonance parallèle (impédance maximale et fréquence légèrement plus haute). Le circuit oscillateur est conçu pour l’un de ces modes ; la fiche technique du quartz précise le mode et la capacité de charge correspondante.
- **Vieillissement :** lente variation de la fréquence de résonance au fil du temps, généralement exprimée en ppm par an.

### 4. Applications du quartz
Les résonateurs à quartz sont omniprésents en électronique grâce à leur grande précision et à leur stabilité en fréquence. Leurs applications comprennent :
- **Oscillateurs d’horloge :** sources de signaux d’horloge précis pour les microcontrôleurs, microprocesseurs, ordinateurs, montres, horloges et autres circuits numériques. L’horloge cadence toutes les opérations du circuit.
- **Références de fréquence :** références stables pour les émetteurs/récepteurs radio, les systèmes de communication, les instruments de mesure et les équipements de télécommunication.
- **Filtres à quartz :** utilisés en traitement du signal pour créer des filtres très sélectifs à bande étroite, surtout en radiofréquence (RF).
- **Capteurs :** la piézoélectricité du quartz est aussi exploitée dans certains capteurs pour mesurer la pression, la force, l’accélération et d’autres grandeurs physiques. Par exemple, les capteurs de pression à quartz utilisent la variation de la fréquence de résonance du cristal sous contrainte mécanique.
- **Minuteries et chronomètres :** la stabilité en fréquence du quartz permet de réaliser des minuteries et des chronomètres très précis.

### 5. Avantages des résonateurs à quartz
- **Grande précision et stabilité en fréquence :** leur facteur Q élevé assure une excellente stabilité par rapport aux circuits LC ou RC.
- **Faible sensibilité aux variations de tension et de température (pour certaines coupes) :** la température influe légèrement sur la fréquence, mais certaines coupes sont conçues pour réduire cet effet dans une plage de température donnée.
- **Coût relativement faible :** pour de nombreuses applications courantes, les quartz sont économiques.
- **Petite taille :** disponibles en boîtiers compacts adaptés aux circuits imprimés modernes.
- **Fiabilité et longévité :** leur durée de vie est longue lorsqu’ils sont utilisés dans les limites spécifiées.

### 6. Inconvénients des résonateurs à quartz
- **Sensibilité aux chocs mécaniques et aux vibrations :** des chocs importants peuvent endommager le cristal ou modifier sa fréquence de résonance.
- **Plage de fréquences limitée :** la fabrication de quartz pour des fréquences très basses ou très hautes peut être plus complexe et plus coûteuse.
- **Besoin d’un circuit oscillateur actif :** un quartz seul ne génère pas d’oscillation. Il doit être intégré à un circuit oscillateur actif (généralement avec un inverseur CMOS ou un transistor) pour produire un signal d’horloge.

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
- [NE555 (timer)](/component/NE555)
- [TL494 (contrôleur PWM)](/component/tl494)
- [TDA2822 (ampli audio)](/component/tda2822)
- [LM386 (ampli audio)](/component/lm386)
- [TDA3886 (ampli audio)](/component/tda3886)
- [74HCxx (circuits logiques)](/component/serie74hcxx)
