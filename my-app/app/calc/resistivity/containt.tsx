"use client";
import {
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import resistivityimg from "@/public/resistivite.png";
import Image from "next/image";
import AutoPromotion from "@/app/clientComponent/autoPromotion";
const materials = [
  { name: "Silver", resistivity: 0.0000000159 },
  { name: "Copper", resistivity: 0.0000000168 },
  { name: "Gold", resistivity: 0.0000000172 },
  { name: "Aluminium", resistivity: 0.0000000244 },
  { name: "Calcium", resistivity: 0.0000000282 },
  { name: "Tungsten", resistivity: 0.0000000336 },
  { name: "Zinc", resistivity: 0.000000056 },
  { name: "Nickel", resistivity: 0.000000059 },
  { name: "Lithium", resistivity: 0.0000000699 },
  { name: "Iron", resistivity: 0.0000000928 },
  { name: "Platinum", resistivity: 0.0000001 },
  { name: "Tin", resistivity: 0.000000106 },
];

const lengthUnits = ["cm", "dm", "m", "dam", "hm", "km"];
const sectionUnits = ["mm", "cm", "dm"];
const lengthConversions = [0.01, 0.1, 1, 10, 100, 1000];
const sectionConversions = [0.001, 0.01, 0.1];

export default function ResistivityCalculator() {
  const [materialIndex, setMaterialIndex] = useState(1);
  const [length, setLength] = useState("");
  const [section, setSection] = useState("");
  const [lengthUnitIndex, setLengthUnitIndex] = useState(2);
  const [sectionUnitIndex, setSectionUnitIndex] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const computeResistivity = () => {
    if (!length || !section) return;
    try {
      const resistivity = materials[materialIndex].resistivity;
      const convertedLength =
        parseFloat(length) * lengthConversions[lengthUnitIndex];
      const convertedSection =
        parseFloat(section) * sectionConversions[sectionUnitIndex];
      const s = 0.785 * Math.pow(convertedSection, 2);
      const resistance = resistivity * (convertedLength / s);
      setResult(`${resistance.toFixed(6)} Ω`);
    } catch (e) {
      setResult(`error:${e}`);
    }
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>Resistivity Calculator</h1>
          <p className={paragraph}>
            Use our <strong>Resistivity Calculator</strong> to determine the
            electrical resistivity of various materials quickly and accurately.
            Enter the <strong>material type</strong>, <strong>length</strong>,
            and <strong>diameter</strong> of the conductor, and the tool will
            calculate its <strong>resistance</strong> or intrinsic{" "}
            <strong>resistivity</strong>. Perfect for electrical engineers,
            students, and hobbyists working on wiring, circuit design, or
            material analysis.
          </p>

          <h2 className={h_2}>How Resistivity Works</h2>
          <p className={paragraph_bar}>
            The <strong>resistivity (ρ)</strong> of a material measures how
            strongly it opposes the flow of electric current. The resistance of
            a uniform conductor is calculated using:
            <strong>R = ρ × (L / A)</strong> where <strong>L</strong> is the
            conductor length and <strong>A</strong> its cross-sectional area
            (based on diameter). Knowing resistivity helps in choosing the right
            materials for wiring, power delivery, and electronic components.
          </p>

          <h2 className={h_2}>Material Selection</h2>
          <p className={paragraph_bar}>
            Different materials have characteristic resistivities. For example,
            <strong> copper</strong> and <strong>aluminum</strong> are highly
            conductive, while <strong>nichrome</strong> and{" "}
            <strong>steel</strong> are more resistive. Our calculator
            automatically adjusts calculations based on the selected material,
            ensuring accurate results for practical applications.
          </p>

          <AutoPromotion />
        </div>

        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>Conductor resistance calculator.</h3>

            <div>
              <label className="block font-medium">Conductor material :</label>
              <select
                className="w-full p-2 border rounded"
                value={materialIndex}
                onChange={(e) => setMaterialIndex(parseInt(e.target.value))}
              >
                {materials.map((mat, index) => (
                  <option key={mat.name} value={index}>
                    {mat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium">Lengh:</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  className="flex-1 p-2 border rounded"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
                <select
                  className="p-2 border rounded"
                  value={lengthUnitIndex}
                  onChange={(e) => setLengthUnitIndex(parseInt(e.target.value))}
                >
                  {lengthUnits.map((unit, index) => (
                    <option key={unit} value={index}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block font-medium">Diameter :</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  className="flex-1 p-2 border rounded"
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                />
                <select
                  className="p-2 border rounded"
                  value={sectionUnitIndex}
                  onChange={(e) =>
                    setSectionUnitIndex(parseInt(e.target.value))
                  }
                >
                  {sectionUnits.map((unit, index) => (
                    <option key={unit} value={index}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Button
              className="w-full bg-gray-600 text-white my-8 "
              onClick={computeResistivity}
            >
              Compute
            </Button>
            <Button
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-gray-600"
              onClick={() => {
                setLength("");
                setSection("");
                setResult(null);
              }}
            >
              Reset
            </Button>
            <div className="my-4 p-4 bg-white border rounded-md text-center">
              <pre className="text-center text-lg font-bold">
                {result || "-"}
              </pre>
            </div>
            <Image src={resistivityimg} alt="" className="rounded-md my-3" />
          </div>
        </div>
      </div>
    </>
  );
}
