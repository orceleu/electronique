"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import inductorC from "@/public/conception_inductance_air.png";
import Image from "next/image";
import { appName } from "@/app/constKey/constKey";
const InductorConception: React.FC = () => {
  const [length, setLength] = useState("");
  const [turns, setTurns] = useState("");
  const [diameter, setDiameter] = useState("");
  const [result, setResult] = useState("");
  const [lengthUnit, setLengthUnit] = useState(1); // cm, dm, m, dam, hm, km
  const [diameterUnit, setDiameterUnit] = useState(0.001); // mm, cm, dm, m
  const [permeability, setPermeability] = useState(1); // Air, Solenoidal, Toroidal
  const [inductanceUnit, setInductanceUnit] = useState(1e-6); // uH, nH, mH, H
  const [inductanceUnitLabel, setInductanceUnitLabel] = useState("uH");
  const route = useRouter();
  const units = {
    inductance: [
      { value: 1e-6, label: "uH" },
      { value: 1e-9, label: "nH" },
      { value: 1e-3, label: "mH" },
      { value: 1, label: "H" },
    ],
    length: [
      { value: 0.01, label: "cm" },
      { value: 0.1, label: "dm" },
      { value: 1, label: "m" },
      { value: 10, label: "dam" },
      { value: 100, label: "hm" },
      { value: 1000, label: "km" },
    ],
    diameter: [
      { value: 0.001, label: "mm" },
      { value: 0.01, label: "cm" },
      { value: 0.1, label: "dm" },
      { value: 1, label: "m" },
    ],
  };

  const computeInductor = () => {
    const l = parseFloat(length) * lengthUnit || 0;
    const n = parseFloat(turns) || 0;
    const d = parseFloat(diameter) * diameterUnit || 0;

    try {
      const area = 0.785 * (d * d);
      const resultValue =
        0.0000001 * ((4 * Math.PI * (n * n) * area) / l) * permeability;
      setResult(
        `${(resultValue / inductanceUnit).toFixed(2)} ${inductanceUnitLabel}`
      ); // Apply inductance unit conversion here
    } catch (e) {
      // Handle potential errors (e.g., invalid input)
      console.error("Error calculating inductance:", e);
      setResult("Error"); // Or a more user-friendly message
    }
  };

  const clear = () => {
    setLength("");
    setTurns("");
    setDiameter("");
    setResult("-");
  };

  useEffect(() => {
    computeInductor();
  }, [length, turns, diameter, lengthUnit, diameterUnit, permeability]);

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Inductor Conception.
        </pre>
      </div>
      <div className="p-4 w-full max-w-md mx-auto mt-[100px] bg-gray-100 shadow-md rounded-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Inductor Conception.
        </h2>

        <div className="mb-4">
          <label
            htmlFor="length"
            className="block text-gray-700 font-bold mb-2"
          >
            Lenght:
          </label>
          <div className="flex w-full">
            <Input
              type="number"
              id="length"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full"
            />
            <select
              value={lengthUnit}
              onChange={(e) => setLengthUnit(parseFloat(e.target.value))}
              className="border border-gray-300 rounded px-3 py-2 ml-2"
            >
              {units.length.map((unit) => (
                <option key={unit.label} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4 w-full">
          <label htmlFor="turns" className="block text-gray-700 font-bold mb-2">
            Turns:
          </label>
          <Input
            type="number"
            id="turns"
            value={turns}
            onChange={(e) => setTurns(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="diameter"
            className="block text-gray-700 font-bold mb-2"
          >
            Diameter:
          </label>
          <div className="flex w-full">
            <Input
              type="number"
              id="diameter"
              value={diameter}
              onChange={(e) => setDiameter(e.target.value)}
              className="w-full"
            />
            <select
              value={diameterUnit}
              onChange={(e) => setDiameterUnit(parseFloat(e.target.value))}
              className="border border-gray-300 rounded px-3 py-2 ml-2"
            >
              {units.diameter.map((unit) => (
                <option key={unit.label} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4 w-full">
          <label className="block text-gray-700 font-bold mb-2">
            Permeability:
          </label>
          <div className="flex">
            {" "}
            {/* Added a div for flexbox layout */}
            <label className="mr-2">
              {" "}
              {/* Added margin for spacing */}
              <Input
                type="radio"
                value={1}
                checked={permeability === 1}
                onChange={() => setPermeability(1)}
                className="mr-2" // Added margin for spacing
              />
              Air
            </label>
            <label className="mr-2">
              {" "}
              {/* Added margin for spacing */}
              <Input
                type="radio"
                value={330}
                checked={permeability === 330}
                onChange={() => setPermeability(330)}
                className="mr-2" // Added margin for spacing
              />
              Solenoidal
            </label>
            <label>
              <Input
                type="radio"
                value={500}
                checked={permeability === 500}
                onChange={() => setPermeability(500)}
                className="mr-2" // Added margin for spacing
              />
              Toroidal
            </label>
          </div>
        </div>
        <div className="grid gap-3 w-full">
          <Button
            onClick={computeInductor}
            className="bg-gray-600  text-white font-bold py-2 px-4 rounded "
          >
            Compute
          </Button>
          <Button
            onClick={clear}
            className="bg-red-500  text-white font-bold py-2 px-4 rounded"
          >
            Reset
          </Button>
        </div>

        <div className="p-2 my-4 border rounded-md bg-white ">
          <pre className="whitespace-pre-wrap font-bold text-center">
            Result: {result}
          </pre>

          <div className="flex justify-center w-full">
            <div className="my-2 ">
              <label
                htmlFor="inductance"
                className="block text-gray-700 font-bold mb-2"
              >
                Unit:
              </label>
              <select
                value={inductanceUnit}
                onChange={(e) => {
                  setInductanceUnit(parseFloat(e.target.value));
                  setInductanceUnitLabel(
                    units.inductance.find(
                      (unit) => unit.value === parseFloat(e.target.value)
                    )?.label || ""
                  );
                  computeInductor();
                }}
                className="border border-gray-300 rounded px-3 py-2"
              >
                {units.inductance.map((unit) => (
                  <option key={unit.label} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>{" "}
          </div>
        </div>

        <Image src={inductorC} alt="" className="rounded-md" />
      </div>

      <br />
      <br />
      <br />
    </>
  );
};

export default InductorConception;
