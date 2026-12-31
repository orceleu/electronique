title: Relais électrique : fonctionnement, types et contacts NO/NC
description: Découvrez les relais électromécaniques et statiques : comment un circuit basse tension commande sans danger des appareils de forte puissance.
image: /component_relais.png

# Relais  
Un relais est un interrupteur électromécanique ou électronique qui permet de commander un circuit de forte puissance (ou de haute tension) à l’aide d’un circuit de commande de faible puissance (ou de basse tension). Autrement dit, il sert d’intermédiaire : un petit courant en commande un beaucoup plus grand.  

Pour comprendre un relais en détail, voyons ses principes de base, ses types, son fonctionnement, ses caractéristiques principales et ses applications :  

## 1. **Principe de fonctionnement de base (relais électromécanique)**  
La plupart des relais sont électromécaniques et reposent sur l’électromagnétisme. Ils comprennent les éléments suivants :  
- **Bobine (ou électroaimant) :** enroulement de fil conducteur autour d’un noyau ferromagnétique. Lorsqu’un courant électrique la traverse, elle génère un champ magnétique.  
- **Armature (ou contact mobile) :** pièce mobile (généralement en métal ferromagnétique) attirée par le champ magnétique de la bobine.  
- **Ressort de rappel :** ressort qui maintient l’armature en position de repos lorsque la bobine n’est pas alimentée.  
- **Contacts électriques :** points où l’on raccorde le circuit commandé. On distingue :  
  - **Normalement ouvert (NO) :** ces contacts sont ouverts (circuit interrompu) lorsque la bobine n’est pas alimentée et se ferment (circuit établi) lorsque la bobine est alimentée et attire l’armature.  
  - **Normalement fermé (NC) :** ces contacts sont fermés (circuit établi) lorsque la bobine n’est pas alimentée et s’ouvrent (circuit interrompu) lorsque la bobine est alimentée et attire l’armature.  
  - **Contact commun (COM) :** borne reliée soit au contact NO, soit au contact NC, selon l’état de la bobine.  

**Déroulement du fonctionnement :**  
1. **Circuit de commande (faible puissance) :** un courant électrique de faible intensité est appliqué à la bobine du relais.  
2. **Création du champ magnétique :** le courant qui traverse la bobine crée un champ magnétique autour du noyau.  
3. **Attraction de l’armature :** le champ magnétique attire l’armature, malgré la force du ressort de rappel.  
4. **Changement d’état des contacts :** le mouvement de l’armature fait changer les contacts d’état :  
   - Les contacts normalement ouverts (NO) se ferment et laissent passer le courant dans le circuit commandé.  
   - Les contacts normalement fermés (NC) s’ouvrent et interrompent le courant dans le circuit commandé.  
5. **Retour à l’état initial :** lorsque le courant de la bobine est coupé, le champ magnétique disparaît. Le ressort de rappel ramène l’armature à sa position d’origine et les contacts reviennent à l’état de repos (NO ouvert, NC fermé).  

## 2. **Types de relais**  
Il existe une grande variété de relais, adaptés à différentes applications :  
- **Relais électromécaniques (EMR) :** le type décrit ci-dessus, où un électroaimant actionne des contacts mécaniques. Ils sont robustes et peuvent commuter de forts courants.  
- **Relais Reed :** leurs contacts sont scellés hermétiquement dans un tube de verre, sous vide ou rempli de gaz inerte. Un électroaimant externe les actionne. Ils sont rapides, ont une longue durée de vie et une faible résistance de contact, mais sont plus sensibles aux chocs et aux vibrations.  
- **Relais statiques (SSR) :** sans pièce mobile. Ils utilisent des composants semi-conducteurs (thyristors, TRIAC ou MOSFET) pour commuter le courant. Ils sont plus rapides, silencieux, durent plus longtemps et ne produisent pas d’arc électrique, mais leur chute de tension peut être plus élevée et ils chauffent.  
- **Relais temporisés :** intègrent un mécanisme (électronique, pneumatique ou thermique) qui retarde le changement d’état des contacts après l’application ou la coupure du courant de commande.  
- **Relais de puissance :** conçus pour commuter des courants et des tensions élevés. Utilisés dans l’industrie, l’automobile et l’électroménager.  
- **Relais miniatures :** petits et légers, utilisés sur les circuits imprimés pour commuter des signaux de faible à moyenne puissance.  
- **Relais de protection :** utilisés dans les réseaux électriques pour détecter les défauts (surintensité, sous-tension, etc.) et déclencher les disjoncteurs afin de protéger les équipements.  
- **Relais automobiles :** spécialement conçus pour l’environnement difficile de l’automobile (vibrations, températures extrêmes, etc.).  

### 3. **Caractéristiques principales d’un relais**  
- **Tension de la bobine :** tension nécessaire pour alimenter la bobine et activer le relais. Les valeurs courantes sont 5 V, 12 V, 24 V DC et 24 V, 110 V, 230 V AC.  
- **Courant de la bobine :** courant consommé par la bobine à la tension de commande spécifiée.  
- **Résistance de la bobine :** résistance électrique de l’enroulement de la bobine.  
- **Pouvoir des contacts (tension) :** tension maximale que les contacts peuvent commuter en toute sécurité.  
- **Pouvoir des contacts (courant) :** courant maximal que les contacts peuvent commuter en toute sécurité. Notez que le pouvoir de commutation peut varier selon le type de charge (résistive, inductive, capacitive).  
- **Configuration des contacts :** indique le nombre et le type de contacts (NO, NC, COM). Les notations courantes sont :  
  - **SPST (Single Pole Single Throw) :** un seul jeu de contacts, normalement ouvert (SPST-NO) ou normalement fermé (SPST-NC).  
  - **SPDT (Single Pole Double Throw) :** un contact commun qui peut se relier à l’un de deux autres contacts (un NO et un NC).  
  - **DPST (Double Pole Single Throw) :** deux jeux de contacts actionnés simultanément, chacun NO ou NC.  
  - **DPDT (Double Pole Double Throw) :** deux jeux de contacts SPDT actionnés simultanément.  
- **Temps d’enclenchement :** temps nécessaire aux contacts pour changer d’état après la mise sous tension de la bobine.  
- **Temps de relâchement :** temps nécessaire aux contacts pour revenir à l’état de repos après la coupure du courant de la bobine.  
- **Durée de vie (mécanique et électrique) :** nombre de cycles de commutation que le relais peut effectuer mécaniquement (à vide) et électriquement (sous une charge spécifiée) avant défaillance.  
- **Rigidité diélectrique :** tension maximale que le relais peut supporter entre ses différents circuits (bobine et contacts) sans claquage électrique.  
- **Résistance de contact :** résistance électrique entre les contacts fermés, qui doit être aussi faible que possible pour réduire les pertes.  

### 4. **Applications des relais**  
Les relais sont utilisés dans de très nombreuses applications, notamment :  
- **Automatisation industrielle :** commande de moteurs, de vannes, de convoyeurs et d’autres équipements industriels.  
- **Automobile :** commutation des phares, du démarreur, du klaxon, etc.  
- **Électroménager :** commande des résistances chauffantes, des moteurs de réfrigérateurs, de lave-linge, etc.  
- **Télécommunications :** aiguillage de signaux, commutation de circuits.  
- **Systèmes de sécurité :** déclenchement d’alarmes, verrouillage de portes.  
- **Alimentations :** commutation de circuits, protection contre les surcharges.  
- **Interfaces de puissance :** permettent à des circuits logiques de faible puissance (microcontrôleurs, etc.) de commander des appareils de forte puissance.  
- **Protection électrique :** détection et isolement des défauts dans les réseaux électriques.  

### **Avantages des relais**  
- **Isolation galvanique :** séparation électrique entre le circuit de commande et le circuit commandé, qui protège contre les pics de tension et les problèmes de masse.  
- **Grand pouvoir de commutation :** les relais électromécaniques peuvent commuter des courants et des tensions élevés.  
- **Facilité d’utilisation :** relativement simples à comprendre et à intégrer dans un circuit.  
- **Souplesse de configuration :** différentes configurations de contacts disponibles selon les besoins.  
- **Coût relativement faible (pour les relais électromécaniques de base).**  

### **Inconvénients des relais**  
- **Vitesse de commutation limitée (relais électromécaniques) :** les pièces mobiles ont une inertie mécanique.  
- **Usure mécanique (relais électromécaniques) :** les contacts s’usent avec le temps, ce qui limite la durée de vie.  
- **Bruit audible (relais électromécaniques) :** le mouvement de l’armature produit un clic.  
- **Arc électrique (relais électromécaniques commutant des charges inductives) :** nécessite des circuits d’extinction d’arc.  
- **Consommation de la bobine :** la bobine a besoin d’un courant permanent pour maintenir le relais activé.  

### **Conclusion**  
Le relais est un composant essentiel de nombreux systèmes électriques et électroniques : il offre un moyen fiable et polyvalent de commander des circuits de forte puissance avec des signaux de faible puissance. Le choix du type de relais dépend des exigences de l’application en matière de courant, de tension, de vitesse, de durée de vie et d’environnement.  

---  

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
- [Fusible](/component/fuse)
- [Micro à électret](/component/electret-micro)
- [Quartz](/component/quartz)
- [NE555 (timer)](/component/NE555)
- [TL494 (contrôleur PWM)](/component/tl494)
- [TDA2822 (ampli audio)](/component/tda2822)
- [LM386 (ampli audio)](/component/lm386)
- [TDA3886 (ampli audio)](/component/tda3886)
- [74HCxx (circuits logiques)](/component/serie74hcxx)
