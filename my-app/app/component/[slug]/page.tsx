import BodyComponent from "../BodyComponent";
import HeadImg from "../HeadImg";
import resistance from "@/public/component_resistance.png";
import capacitor from "@/public/component_condensateur.png";
import symbolCapacitor from "@/public/symbol_capacitor.png";
import { StaticImageData } from "next/image";
import TopBar from "../TopBar";
import SymbolImg from "../SymbolImg";
interface BodyComponentType {
  pathCalc: string;
  nameCalc: string;
  image: StaticImageData;
  havingSymbol: boolean;
  symbol: StaticImageData;
  title: string;
  description: string;
  title1: string;
  description1: string;
  title2: string;
  description2: string;
}

const bdcomp: BodyComponentType[] = [
  {
    pathCalc: "/calc/resistor-code",
    nameCalc: "resistor calculation",

    image: resistance,
    havingSymbol: true,
    symbol: resistance,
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
  },

  {
    pathCalc: "/calc/serie-parr-eq-capacitor",
    nameCalc: "capacitor calculation",
    image: capacitor,
    havingSymbol: true,
    symbol: symbolCapacitor,
    title: "Capacitor.",
    description:
      "Lorem ipsum dolor sit **amet** consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",
    title1: "fonctionnement.",
    description1:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",

    title2: "code couleur.",
    description2:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus rem voluptate, recusandae deserunt quasi repellendus voluptatem consectetur ad error explicabo omnis ea assumenda temporibus vero repudiandae. Dicta vitae beatae nemo.",
  },
];
export default async function ElectronicsComponent({
  params,
}: {
  params: { slug: string };
}) {
  let selectedDoc = 0;

  const selectDoc = (selected: string) => {
    switch (selected) {
      case "resistance":
        selectedDoc = 0;
        break;
      case "capacitor":
        selectedDoc = 1;
        break;

      default:
        break;
    }
  };
  const getSlug = async (params: any) => {
    const { slug } = await params;
    selectDoc(slug);
    return slug;
  };
  await getSlug(params);

  return (
    <div>
      <br />
      <br />

      <TopBar
        path={bdcomp[selectedDoc]?.pathCalc}
        name={bdcomp[selectedDoc]?.nameCalc}
      />
      <div className="grid gap-2 p-5">
        <HeadImg img={bdcomp[selectedDoc]?.image} />
        <SymbolImg
          img1={bdcomp[selectedDoc]?.symbol}
          img2={bdcomp[selectedDoc]?.symbol}
          img3={bdcomp[selectedDoc]?.symbol}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title}
          description={bdcomp[selectedDoc]?.description}
        />{" "}
        <BodyComponent
          title={bdcomp[selectedDoc]?.title1}
          description={bdcomp[selectedDoc]?.description1}
        />
        <BodyComponent
          title={bdcomp[selectedDoc]?.title2}
          description={bdcomp[selectedDoc]?.description2}
        />
      </div>
      <br />
      <br />
    </div>
  );
}
