"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useEffect, useState } from "react";
import chutetension from "@/public/chute_de_tension.png";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { appName } from "@/app/constKey/constKey";
const resistivityValues: Record<string, number> = {
  Silver: 0.0000000159,
  Copper: 0.0000000168,
  Gold: 0.0000000172,
  Aluminium: 0.0000000244,
  Calcium: 0.0000000282,
  Tungsten: 0.0000000336,
  Zinc: 0.000000056,
  Nickel: 0.000000059,
  Lithium: 0.0000000699,
  Iron: 0.0000000928,
  Platine: 0.0000001,
  Tin: 0.000000106,
};

const lengthConversions: Record<string, number> = {
  cm: 0.01,
  dm: 0.1,
  m: 1.0,
  dam: 10.0,
  hm: 100.0,
  km: 1000.0,
};

const sectionConversions: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  dm: 0.1,
};

export default function VoltageDropCalculator() {
  const [material, setMaterial] = useState("Cuivre");
  const [lengthUnit, setLengthUnit] = useState("m");
  const [sectionUnit, setSectionUnit] = useState("mm");
  const [length, setLength] = useState("");
  const [section, setSection] = useState("");
  const [current, setCurrent] = useState("");
  const [voltageDrop, setVoltageDrop] = useState<number | null>(null);
  const route = useRouter();
  const computeVoltageDrop = () => {
    if (!length || !section || !current) return;

    const resistivity = resistivityValues[material];
    const convertedLength = parseFloat(length) * lengthConversions[lengthUnit];
    const convertedSection =
      parseFloat(section) * sectionConversions[sectionUnit];
    const currentValue = parseFloat(current);
    const s = 0.785 * (convertedSection * convertedSection);
    const result = resistivity * (convertedLength / s) * currentValue;

    setVoltageDrop(result);
  };

  useEffect(() => {
    computeVoltageDrop();
  }, [lengthUnit, sectionUnit, material]);
  return (
    <>
      {" "}
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Drop voltage calculator.
        </pre>
      </div>
      <div className="p-4 max-w-md mx-auto bg-gray-100  mt-[100px] shadow-md rounded-xl">
        <h2 className="text-xl font-bold mb-4 text-center underline">
          Drop voltage calculator.
        </h2>

        <label className="block">
          conductor material:
          <select
            className="w-full p-2 border rounded"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          >
            {Object.keys(resistivityValues).map((mat) => (
              <option key={mat} value={mat}>
                {mat}
              </option>
            ))}
          </select>
        </label>
        <label className="block mt-2">
          Lengh: ({lengthUnit}):
          <Input
            type="number"
            className="w-full p-2 border rounded"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />{" "}
          <select
            className="w-full p-2 border rounded mt-1"
            value={lengthUnit}
            onChange={(e) => setLengthUnit(e.target.value)}
          >
            {Object.keys(lengthConversions).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </label>

        <label className="block mt-2">
          Diameter: ({sectionUnit}):
          <Input
            type="number"
            className="w-full p-2 border rounded"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />
        </label>
        <select
          className="w-full p-2 border rounded mt-1"
          value={sectionUnit}
          onChange={(e) => setSectionUnit(e.target.value)}
        >
          {Object.keys(sectionConversions).map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
        <label className="block mt-2">
          Current (A):
          <Input
            type="number"
            className="w-full p-2 border rounded"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
        </label>
        <Button
          onClick={computeVoltageDrop}
          className="w-full mt-4 p-2 bg-gray-600 text-white rounded"
        >
          Compute
        </Button>
        <Button
          onClick={() => {
            setCurrent("");
            setVoltageDrop(null);
            setLength("");
            setSection("");
          }}
          className="w-full mt-4 p-2 bg-red-500 text-white rounded"
        >
          Reset
        </Button>
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <pre className="whitespace-pre-wrap font-bold text-center">
            {voltageDrop || "-"} Volt(s)
          </pre>
        </div>
        <div className="flex justify-center my-5">
          <Image src={chutetension} alt="" className="rounded-md" />
        </div>
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
