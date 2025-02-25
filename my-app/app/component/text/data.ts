import resistance from "@/public/component_resistance.png";
import resistancesymbole1 from "@/public/symbole_resistance.png";
import resistancesymbole2 from "@/public/symbole_resistance2.png";

import capacitor from "@/public/component_condensateur.png";
import capacitorsymbol1 from "@/public/symbol_capacitor.png";
import capacitorsymbol2 from "@/public/symbole_capacitror2.png";
import resistor4bandTable from "@/public/Resistor_4_band_Table.png";
import resistor456bandTable from "@/public/resistor_4_5_6_bands.png";

import { StaticImageData } from "next/image";

interface BodyComponentType {
  pathCalc: string;
  nameCalc: string;
  image: StaticImageData;
  havingSymbol: boolean;
  symbol1: StaticImageData;
  symbol2: StaticImageData;
  title: string;
  description: string;
  title1: string;
  description1: string;
  title2: string;
  description2: string;
  title3: string;
  description3: string;
  title4: string;
  description4: string;
  title5: string;
  description5: string;
  title6: string;
  description6: string;
  title7: string;
  description7: string;
  title8: string;
  description8: string;
  title9: string;
  description9: string;
  title10: string;
  description10: string;
  learningImg1: StaticImageData | string;
  learningImg2: StaticImageData | string;
}

const bdcomp: BodyComponentType[] = [
  {
    pathCalc: "/calc/resistor-code",
    nameCalc: "resistor calculation",
    image: resistance,
    havingSymbol: true,
    symbol1: resistancesymbole1,
    symbol2: resistancesymbole2,
    title: "Resistance.",
    description: `Une résistance est l'une des composantes de base utilisées en électronique. C'est un dispositif passif conçu pour avoir
   une résistance électrique spécifique à travers laquelle un courant électrique peut circuler.
   La résistance est mesurée en ohms (symbole : Ω) et elle est généralement représentée par un symbole graphique en 
  forme de rectangle.`,
    title1: "Role",
    description1: `Les résistances sont utilisées dans les circuits électroniques pour **limiter** le courant électrique, diviser la tension,
  fournir une charge de charge, stabiliser les tensions et réaliser diverses fonctions. Elles sont fabriquées en utilisant 
  différents matériaux résistifs tels que le carbone, le métal ou les composites.`,

    title2: "Type",
    description2: `La valeur de la résistance est déterminée par sa composition, sa longueur, sa section transversale, ainsi que par le 
  matériau utilisé. Les résistances ont des valeurs spécifiques qui peuvent être **fixes** ou **variables**. Les résistances fixes
   ont une valeur fixe qui ne peut pas être modifiée, tandis que les résistances variables (potentiomètres) permettent
   d'ajuster manuellement la valeur de la résistance dans une plage donnée.`,

    title3: "Les résistances à 5 et 6 bandes – Série E48 a E192 et Précision",
    description3:
      "Les résistances à 5 ou 6 bandes sont des résistances de précision, utilisées dans des applications nécessitant une grande exactitude et une faible tolérance.",
    title4: "1. Les Résistances à 5 et 6 Bandes",
    description4: `Les résistances à 5 bandes offrent une précision plus élevée que celles à 4 bandes. Elles suivent généralement la série E24, E48, E96 ou E192, qui définit des valeurs normalisées selon une progression logarithmique.

5 bandes : Trois bandes pour la valeur, une pour le multiplicateur, une pour la tolérance.
6 bandes : Comme les résistances à 5 bandes, mais avec une bande supplémentaire indiquant le coefficient de température (TCR, en ppm/°C).`,
    title5: "Les Séries de Résistances Normalisées (E6 à E192)",
    description5: `Les résistances utilisées en électronique suivent des valeurs normalisées, regroupées en séries E, définies par la norme IEC 60063. Ces séries garantissent que les résistances sont fabriquées selon des valeurs précises et réparties logarithmiquement pour couvrir une large gamme de besoins.`,
    title6: "1. Principe des Séries E",
    description6: `Chaque série E est caractérisée par :

Un nombre de valeurs normalisées par décennie (plage de 1 à 10, ensuite multipliée par des puissances de 10).
Une tolérance associée (plus la série a de valeurs, plus la tolérance est faible).
Une progression géométrique : chaque valeur est espacée pour que la tolérance assure un recouvrement minimal entre deux valeurs adjacentes.`,
    title7: "2. Liste des Séries E et Leurs Caractéristiques",
    description7: `
`,
    title8: "3. Valeurs Normalisées pour Chaque Série",
    description8: `Série E6 (±20%)
1.0 – 1.5 – 2.2 – 3.3 – 4.7 – 6.8

Série E12 (±10%)
1.0 – 1.2 – 1.5 – 1.8 – 2.2 – 2.7 – 3.3 – 3.9 – 4.7 – 5.6 – 6.8 – 8.2

Série E24 (±5%)
Ajoute des valeurs intermédiaires à E12 :
1.0 – 1.1 – 1.2 – 1.3 – 1.5 – 1.6 – 1.8 – 2.0 – 2.2 – 2.4 – 2.7 – 3.0 – 3.3 – 3.6 – 3.9 – 4.3 – 4.7 – 5.1 – 5.6 – 6.2 – 6.8 – 7.5 – 8.2 – 9.1

Série E48 (±2%)
Ajoute encore plus de valeurs précises à la série E24.

Exemple :
1.00 – 1.05 – 1.10 – 1.15 – 1.21 – 1.27 – 1.33 – 1.40 – 1.47 – 1.54 – 1.62 – 1.69
(... suite des 48 valeurs par décennie)

Série E96 (±1%)
Valeurs encore plus rapprochées pour des applications nécessitant de la précision.

Exemple :
1.00 – 1.02 – 1.05 – 1.07 – 1.10 – 1.13 – 1.15 – 1.18 – 1.21 – 1.24 – 1.27 – 1.30
(... jusqu'à 96 valeurs par décennie)

Série E192 (±0.5%, ±0.25%, ±0.1%)
Pour des applications extrêmement précises en instrumentation, capteurs, etc.

Exemple :
1.00 – 1.01 – 1.02 – 1.04 – 1.05 – 1.06 – 1.07 – 1.08 – 1.10 – 1.11 – 1.12 – 1.13
(... jusqu'à 192 valeurs par décennie)

`,
    title9: "4. Comment Utiliser Ces Séries ?",
    description9: `🔹 E6 à E24 : Utilisées pour la majorité des circuits électroniques standards.
🔹 E48 à E96 : Utilisées en électronique de précision (instruments de mesure, régulateurs, filtres).
🔹 E192 : Réservées aux appareils de haute précision (métrologie, médical, aérospatial).

Exemple Pratique :
Si un circuit demande 4.6 kΩ, mais que cette valeur n’existe pas dans la série E12, on peut choisir :

E12 (±10%) : 4.7 kΩ (le plus proche).
E24 (±5%) : 4.64 kΩ (plus précis).
E48 ou plus : 4.60 kΩ (exact).`,
    title10:
      "voici un tableau de code couler des resistance 4,5,6 bandes ci- dessous",
    description10: "",
    learningImg1: resistor4bandTable,
    learningImg2: resistor456bandTable,
  },

  {
    pathCalc: "/calc/serie-parr-eq-capacitor",
    nameCalc: "capacitor calculation",
    image: capacitor,
    havingSymbol: true,
    symbol1: capacitorsymbol1,
    symbol2: capacitorsymbol2,
    title: "Capacitor.",
    description:
      "Lorem ipsum dolor sit **amet** consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",
    title1: "fonctionnement.",
    description1:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",

    title2: "code couleur.",
    description2:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",

    title3: "",
    description3: "",
    title4: "",
    description4: "",
    title5: "",
    description5: "",
    title6: "",
    description6: "",
    title7: "",
    description7: "",
    title8: "",
    description8: "",
    title9: "",
    description9: "",
    title10: "",
    description10: "",
    learningImg1: "",
    learningImg2: "",
  },
];

export { bdcomp };
