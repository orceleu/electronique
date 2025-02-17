"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import resistivityimg from "@/public/resistivite.png";
import Image from "next/image";
const materials = [
  { name: "Argent", resistivity: 0.0000000159 },
  { name: "Cuivre", resistivity: 0.0000000168 },
  { name: "Or", resistivity: 0.0000000172 },
  { name: "Aluminium", resistivity: 0.0000000244 },
  { name: "Calcium", resistivity: 0.0000000282 },
  { name: "Tungstene", resistivity: 0.0000000336 },
  { name: "Zinc", resistivity: 0.000000056 },
  { name: "Nickel", resistivity: 0.000000059 },
  { name: "Lithium", resistivity: 0.0000000699 },
  { name: "Fer", resistivity: 0.0000000928 },
  { name: "Platine", resistivity: 0.0000001 },
  { name: "Etain", resistivity: 0.000000106 },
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
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Resistitvity calculation.
        </pre>
      </div>
      <div className="p-6 max-w-md mx-auto bg-gray-100 mt-[100px] rounded-md shadow-md space-y-4">
        <h2 className="text-xl font-semibold text-center">
          Resistivity calculator.
        </h2>
        <div>
          <label className="block font-medium">Matériau :</label>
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
              onChange={(e) => setSectionUnitIndex(parseInt(e.target.value))}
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
          className="w-full bg-gray-600 text-white py-2 "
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
        {result && (
          <div className="mt-4 p-4 bg-white border rounded-md text-center">
            <pre className="text-center text-lg font-bold">
              Resistance: {result}
            </pre>
          </div>
        )}

        <Image src={resistivityimg} alt="" className="rounded-md my-3" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
