title: Transformateur : fonctionnement, élévateur et abaisseur
description: Les bases du transformateur électrique : induction électromagnétique et changement de la tension alternative, avec sécurité et bon rendement.
image: /component_transfo.png

# Transformateur  

Un transformateur est un appareil électrique passif qui transfère l’énergie électrique d’un circuit à courant alternatif (AC) vers un ou plusieurs autres circuits, en augmentant (**élévateur**) ou en diminuant (**abaisseur**) la tension. Il repose sur le principe de l’**induction électromagnétique**.  

---

## **L’essentiel sur les transformateurs**  

### **Fonctionnement de base :**  
1. **Bobine primaire :** lorsqu’un courant alternatif traverse la bobine primaire (l’enroulement relié à la source), il crée un champ magnétique alternatif dans le noyau du transformateur.  
2. **Noyau :** généralement en fer doux feuilleté, il concentre et guide ce champ magnétique.  
3. **Bobine secondaire :** le champ magnétique alternatif qui parcourt le noyau induit une tension alternative dans la bobine secondaire (l’enroulement relié à la charge).  
4. **Transformation de la tension :** le rapport entre le nombre de spires de la bobine primaire (**N₁**) et celui de la bobine secondaire (**N₂**) détermine le changement de tension :  
   - **Transformateur élévateur :** si le secondaire a **plus de spires** que le primaire, la tension de sortie est **plus élevée** que la tension d’entrée.  
   - **Transformateur abaisseur :** si le secondaire a **moins de spires** que le primaire, la tension de sortie est **plus basse** que la tension d’entrée.  

### **Caractéristiques principales :**  
✔ **Fonctionne uniquement en alternatif :** l’induction exige un **champ magnétique variable**. Le courant continu (DC) produit un champ magnétique constant et **ne peut donc pas induire de tension** dans la bobine secondaire.  
✔ **Appareil passif :** il **ne produit pas** d’énergie électrique, il la **transfère et la transforme**.  
✔ **Aucun contact électrique direct :** l’énergie est transférée par le champ magnétique, ce qui assure une **isolation galvanique** entre le primaire et le secondaire.  
✔ **Conservation de la puissance (idéalement) :** la puissance d’entrée (tension × courant) est égale à la puissance de sortie (en négligeant les pertes). Ainsi, si la tension augmente, le courant diminue, et inversement.  

### **Applications courantes :**  
- **Distribution d’électricité :** indispensable pour transporter l’électricité sur de longues distances à **haute tension** (afin de réduire les pertes), puis l’abaisser à un niveau sûr pour les usages domestiques et industriels.  
- **Alimentation d’appareils électroniques :** beaucoup d’appareils utilisent un transformateur pour abaisser la tension du secteur (par exemple 230 V ou 120 V) à la tension requise par leurs circuits internes (par exemple 12 V, 5 V).  
- **Isolation galvanique :** sépare électriquement deux circuits pour éviter les chocs électriques ou les boucles de masse.  
- **Adaptation d’impédance :** dans les circuits audio et de communication, les transformateurs adaptent l’impédance entre les étages pour **maximiser le transfert du signal**.  

---

### **Types de transformateurs**  
| Type | Fonction | Exemple d’utilisation |  
|------|----------|------------|  
| **Élévateur** | Augmente la tension | Centrales électriques → transport haute tension |  
| **Abaisseur** | Diminue la tension | Postes électriques → habitations (230 V/120 V) |  
| **D’isolement** | Assure une séparation électrique | Matériel médical, instruments de laboratoire |  
| **Autotransformateur** | Un seul enroulement avec prises | Réglage de tension dans les équipements industriels |  

### **Rendement et pertes**  
Les transformateurs ont un très bon rendement (généralement **95–99%**), mais des pertes existent :  
- **Pertes cuivre** (échauffement I²R dans les enroulements)  
- **Pertes fer** (courants de Foucault et hystérésis dans le noyau)  
- **Flux de fuite** (champ magnétique qui ne traverse pas les deux bobines)  

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Bobine (inductance)](/component/inductor)
- [Optocoupleur](/component/optoCoupler)
- [Régulateur](/component/regulator)
- [Diode](/component/diode)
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
