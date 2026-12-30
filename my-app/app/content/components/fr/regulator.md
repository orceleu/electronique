title: Régulateur de tension linéaire : 78XX, LM317 et LDO
description: Tout savoir sur les régulateurs de tension linéaires : comment ils gardent une sortie stable malgré les variations de l’entrée ou du courant de charge.
image: /component_all_regulator.png

# Régulateur linéaire  

Un régulateur linéaire est un circuit électronique qui maintient une tension de sortie constante malgré les variations de la tension d’entrée, du courant de charge ou de la température. Il dissipe la tension excédentaire sous forme de chaleur ; on le dit « linéaire » parce que son transistor de puissance travaille dans sa zone linéaire, comme une résistance variable, et non en commutation.  

En bref, c’est un composant qui reçoit une tension d’entrée variable et fournit une tension de sortie stable et prédéterminée.  
![Types de régulateurs linéaires](/componentOpen/types_of_regulators.png)

## **Schéma d’un régulateur de tension réglable avec le LM317 :**  

![Schéma d’un régulateur linéaire](/componentOpen/schematics_regulator.png)
![Schéma d’un régulateur 7805](/componentOpen/7805_schematic.png)

### **Points clés :**  

- **Tension de sortie constante :** c’est sa fonction première. L’appareil alimenté reçoit ainsi la tension stable nécessaire à son bon fonctionnement.  
- **Dissipation de chaleur :** la tension excédentaire (la différence entre la tension d’entrée et la tension de sortie) multipliée par le courant de charge est dissipée en chaleur. C’est la principale limite des régulateurs linéaires : leur rendement s’en trouve réduit et un dissipateur thermique est souvent nécessaire.  
- **Simplicité et faible bruit :** les régulateurs linéaires sont généralement simples à mettre en œuvre et fournissent une tension de sortie avec très peu de bruit électronique.  

### **Exemples de régulateurs linéaires courants :**  

1. **LDO (Low Dropout Regulator, régulateur à faible chute de tension) :**  
   - Type de régulateur linéaire optimisé pour fonctionner avec une faible différence de tension entre l’entrée et la sortie (la « tension de dropout »).  
   - Plus efficace que les régulateurs linéaires standard lorsque la tension d’entrée est à peine supérieure à la tension de sortie voulue.  
   - Très utilisé dans les applications sur pile ou batterie.  

2. **LM317 :**  
   - Régulateur de tension linéaire réglable.  
   - Sa tension de sortie se règle avec deux résistances externes.  
   - Capable de fournir une large gamme de tensions de sortie et un courant de sortie raisonnable.  

3. **Série 78xx :**  
   - Régulateurs de tension linéaires positifs fixes.  
   - Le « xx » indique la tension de sortie fixe (par exemple, le 7805 fournit +5 V et le 7812 fournit +12 V).  
   - Simples à utiliser et faciles à trouver pour obtenir des tensions positives régulées.  
   - La **série 79xx**, complémentaire, fournit des tensions négatives régulées (par exemple le 7905 pour -5 V).  

---

### *Voir les autres composants :*
- [Résistance](/component/resistance)
- [Condensateur](/component/capacitor)
- [Transistor](/component/transistor)
- [Thyristor](/component/thyristor)
- [Bobine (inductance)](/component/inductor)
- [Optocoupleur](/component/optoCoupler)
- [Diode](/component/diode)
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
