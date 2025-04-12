const resistor = `# Concept of Resistance
Resistance is the opposition of a circuit to the flow of electric current. It limits the current flow: the higher the resistance, the more difficult it is for the current (measured in amperes, A) to circulate. This principle is perfectly illustrated by Ohm's Law (V = R × I). The concept can be understood as follows: the greater the resistance (R), the higher the voltage (V) required to allow a given current (I) to flow.
  ![Image simple](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
In simple terms, a resistor is an electronic component that limits the flow of electric current.
In the circuit below, it can be observed that the higher the resistance, the harder it is for the current to pass through, resulting in lower brightness. Without the resistor, the LED would simply burn out.

 ![Image simple](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Note: Resistors do not have polarity.**
There are various types of resistors, which differ in their shape and functionality. Observe the different types along with their corresponding symbols:
 ![Image simple](/componentOpen/resistance_type_img.png) 
## Fixed Resistor.
A fixed resistor is a passive electronic component whose electrical resistance value is constant and cannot be modified. It is designed to provide a precise opposition to the flow of electric current in a circuit, thereby limiting the flow of electrons according to Ohm's Law (V = R × I). Fixed resistors are commonly used to control current, divide voltages, or protect other electronic components.
Main Characteristics:
- *1. Fixed Value:* The resistance is determined during its manufacturing and does not change.  
- *2. Precision:* It is often marked by a color code or a numerical value indicating its resistance in ohms (Ω).  

- *3. Applications:* Used in almost all electronic circuits, from household appliances to industrial systems.  
Fixed resistors come in several types, each with specific characteristics suited to particular applications. 
**Here are the main types:**  
- *3, 4, 5, 6 bands*  
- *Ceramic*  
- *SMD (Surface Mount Device), etc.*  

The E6, E12, E24, E48, E96, and E192 resistor series are part of the standardized value series defined by the IEC 60063 standard. These series correspond to standardized resistance values, distributed logarithmically to cover a range of values with a given precision. Here is a detailed explanation of each series:  
### E6 Series.  
- *Precision:* ±20%  
- *Number of values per decade:*^ 6  
- *Values:* 1.0, 1.5, 2.2, 3.3, 4.7, 6.8  
- *Use:* General applications where high precision is not required.  

### E12 Series.  
- *Precision:* ±10%  
- *Number of values per decade:* 12  
- *Values:* 1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2  
- *Use:* Common circuits where moderate precision is sufficient.  

### E24 Series.  
- *Precision:* ±5%.  
- *Number of values per decade:* 24  
### E48 Series.  
- *Precision:* ±2%.  
### E96 Series  
- *Precision:* ±1%.  
### E192 Series  
- *Precision:* ±0.5%, ±0.25%, or better  

 **4. Resistor Color Code Table:**  
*you can compute values easily with our calculator.*

 [Go to color code calculator(find color code).](https://electronique.vercel.app/calc/resistance-to-color)

 or

 [Go to color code calculator(find value).](https://electronique.vercel.app/calc/resistor-code)
  ![Image simple](/Resistor_4_band_Table.png)

 ![Image simple](/resistor_4_5_6_bands.png)
 
### Ceramic and Wirewound Resistors: 
Ceramic and wirewound resistors are capable of dissipating more heat. For decoding their value, the resistance is usually printed directly on them.



### SMD Resistors:
An SMD (Surface Mount Device) resistor is an electronic component designed to be mounted directly onto the surface of a printed circuit board (PCB), without requiring through-holes. SMD resistors are widely used in modern electronics due to their small size, ease of automated assembly, and performance.  



### *Formulas for Series and Parallel Connections:*
- **Series Connection:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Parallel Connection:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...
 




## Variable Resistors:

These include:  

**Potentiometers:**
A potentiometer is an electronic component used to adjust electrical resistance variably. It is often used to control parameters such as audio volume, screen brightness, or motor speed.  

**Thermistors:**
Thermistors are electronic components whose resistance varies with temperature. They are used to measure, control, or compensate for temperature variations in various systems.  

**Photoresistors (LDRs):** 
Photoresistors, also called LDRs (Light Dependent Resistors) or photoconductive cells, are electronic components whose resistance varies with light intensity. They are commonly used to detect light and are often integrated into automatic lighting control systems.  


**MOV (Metal Oxide Varistors):**
MOVs (Metal Oxide Varistors) are electronic components used to protect circuits against transient voltage surges. They act as "lightning rods" for electronic equipment, absorbing voltage spikes and preventing damage to sensitive components. Below is a detailed explanation of their operation, characteristics, and applications.  

*Operation:*
An MOV is a nonlinear component whose resistance varies depending on the applied voltage:  
- *Under normal conditions:* The MOV has a very high resistance and allows only negligible current to pass.  
- *During a voltage surge:* When the voltage exceeds a certain threshold (called the breakdown voltage), the resistance of the MOV drops sharply, allowing current to pass and dissipate the surge energy.  

Once the surge is dissipated, the MOV returns to its initial state, provided the surge did not exceed its capacity limits.

### *See other component:*
- [Capacitor.](https://electronique.vercel.app/component/capacitor)
- [Transistor.](https://electronique.vercel.app/component/transistor)
- [Diode.](https://electronique.vercel.app/component/diode)`;
const transistor = ``;
const capacitor = `Un condensateur est un composant électronique passif utilisé pour stocker de l'énergie électrique dans un champ électrique. C’est un reservoir d’electricite ,Il est constitué de deux plaques conductrices (appelées armatures) séparées par un matériau isolant (appelé diélectrique). Lorsqu'une tension est appliquée entre les deux armatures, des charges électriques opposées s'accumulent sur chacune d'elles, créant ainsi un champ électrique.
Il existe diverses variétés de condensateur, qui diffèrent selon leur composition et leur fonctionnement. Observez les différents types ainsi que leurs symboles correspondants.
 
Fonctionnement :
•	Charge : Lorsqu'une tension est appliquée, les électrons s'accumulent sur une armature, créant une charge négative, tandis que l'autre armature perd des électrons, créant une charge positive.
•	Décharge : Lorsque la tension est supprimée, le condensateur peut restituer l'énergie stockée.
Caractéristiques principales :
•	Capacité (C) : Mesurée en farads (F), elle indique la quantité de charge que le condensateur peut stocker pour une tension donnée. La capacité dépend de la surface des armatures, de la distance entre elles et de la nature du diélectrique.
•	Tension de service : La tension maximale que le condensateur peut supporter sans risque de claquage (défaillance du diélectrique).
Applications :
•	Filtrage : Dans les alimentations électriques pour lisser la tension.
•	Stockage d'énergie : Dans les circuits électroniques pour fournir une puissance instantanée.
•	Couplage et découplage : Pour bloquer le courant continu tout en laissant passer le courant alternatif.
•	Timing : Dans les circuits de temporisation (comme les oscillateurs).
                                Types:
Polarisé:
Electrolytique
 
Un condensateur électrolytique est un type de condensateur polarisé qui utilise un électrolyte (liquide ou solide) comme l'une de ses armatures pour obtenir une capacité élevée dans un volume réduit. C'est l'un des condensateurs les plus couramment utilisés en électronique, notamment dans les circuits où des valeurs de capacité importantes sont nécessaires. Ils offrent des capacités élevées (de l'ordre du microfarad (µF) au farad (F)) mais ont une tension de service limitée.
Applications :
•	Filtrage dans les alimentations : Pour lisser la tension continue après redressement. C1.
 

•	Couplage en courant continu : Dans les circuits audio pour bloquer le courant continu tout en laissant passer le signal alternatif.
•	Stockage d'énergie : Dans les circuits nécessitant des capacités élevées.
Attention :
•	Inversion de polarité : Une inversion de polarité peut endommager gravement le condensateur, provoquer une fuite d'électrolyte ou même une explosion.
•	Durée de vie : Les condensateurs électrolytiques ont une durée de vie limitée, surtout s'ils sont exposés à des températures élevées.

Non polariser

1. Condensateur céramique
•	Description :
o	Le diélectrique est en céramique, un matériau non conducteur.
o	Ils sont généralement de petite taille et peu coûteux.
•	Caractéristiques :
o	Non polarisés : Peuvent être branchés dans n'importe quel sens.
o	Faible capacité : Typiquement de l'ordre du picofarad (pF) au microfarad (µF).
o	Fréquence élevée : Excellents pour les hautes fréquences grâce à leur faible inductance.
o	Stabilité thermique : Performances relativement stables sur une plage de températures.
•	Applications :
o	Découplage dans les circuits numériques.
o	Filtrage haute fréquence.
o	Circuits RF (radiofréquence).
•	Inconvénients :
o	Faible capacité par rapport aux électrolytiques.
o	Sensibles aux variations de tension (effet piézoélectrique).

________________________________________
2. Condensateur à film
•	Description :
o	Le diélectrique est un film plastique (polyester, polypropylène, polycarbonate, etc.).
o	Les armatures sont souvent en métal déposé sur le film.
•	Caractéristiques :
o	Non polarisés : Peuvent être utilisés dans les circuits AC ou DC.
o	Capacité moyenne : De l'ordre du nanofarad (nF) au microfarad (µF).
o	Faibles pertes : Excellente stabilité et faible dissipation d'énergie.
o	Longue durée de vie : Très fiables et durables.
•	Applications :
o	Filtrage audio (qualité sonore élevée).
o	Couplage et découplage dans les circuits analogiques.
o	Circuits de puissance (polypropylène pour les hautes tensions).
•	Inconvénients :
o	Plus volumineux que les condensateurs céramiques pour des capacités similaires.
o	Coût plus élevé que les céramiques.
________________________________________
3. Condensateur variable
•	Description :
o	Ce sont des condensateurs dont la capacité peut être ajustée manuellement ou électroniquement.
o	Ils sont souvent constitués de plaques métalliques mobiles (rotor) et fixes (stator) séparées par un diélectrique (air, céramique, etc.).
•	Caractéristiques :
o	Capacité ajustable : La capacité varie en fonction de la position des plaques.
o	Plage de capacité : Typiquement de quelques picofarads (pF) à quelques centaines de pF.
o	Non polarisés : Peuvent être utilisés en AC ou DC.
•	Applications :
o	Réglage de fréquence dans les radios (anciens postes à galène ou transistors).
o	Circuits d'accord (tuning) en électronique RF.
•	Inconvénients :
o	Fragiles mécaniquement (pour les modèles manuels).
o	Capacité limitée par rapport aux autres types.
Décodage
 
Céramique :
Decodage de valeur-> calculator



`;
const diode = ` `;
const thyristor = ` `;
const inductor = ` `;
const optocoupler = ` `;
const regulator = ` `;
const halleffectsensor = ` `;
const diac = ` `;
const transformer = ` `;
const ceramicresonator = ` `;
const relay = ` `;
const fuse = ` `;
const microelectret = ` `;
const quartz = ` `;
const ne555 = ` `;
const tl494 = ` `;
const tda2822 = ` `;
const lm386 = ` `;
const tda3886 = ` `;
export {
  resistor,
  transistor,
  capacitor,
  diode,
  thyristor,
  inductor,
  optocoupler,
  regulator,
};
