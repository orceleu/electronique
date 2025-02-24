"use client";

import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import capacitorconcp from "@/public/calculator_condensator_concp.png";
const CapacitorCalculator = () => {
  const [surface, setSurface] = useState("");
  const [distance, setDistance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const [convertS, setConvertS] = useState(0.001);
  const [convertD, setConvertD] = useState(0.001);
  const [convertC, setConvertC] = useState(1);
  const permitivity = 8.85e-12;
  const route = useRouter();
  const surfaceOptions = [
    { label: "mm²", value: 0.001 },
    { label: "cm²", value: 0.01 },
    { label: "dm²", value: 0.1 },
    { label: "m²", value: 1.0 },
  ];

  const capacitanceOptions = [
    { label: "F", value: 1 },
    { label: "µF", value: 1e6 },
    { label: "nF", value: 1e9 },
    { label: "pF", value: 1e12 },
  ];

  const computeValue = () => {
    try {
      const s = parseFloat(surface) * convertS;
      const d = parseFloat(distance) * convertD;
      const c = parseFloat(capacitance) / convertC;

      if (!surface && distance && capacitance) {
        setSurface(((c * d) / permitivity / convertS).toString());
      } else if (surface && !distance && capacitance) {
        setDistance(((permitivity * s) / c / convertD).toString());
      } else if (surface && distance && !capacitance) {
        const cap = (permitivity * s) / d;
        setCapacitance((cap * convertC).toFixed(2));
        setResult(
          `${(cap * convertC).toFixed(2)} ${
            capacitanceOptions.find((opt) => opt.value === convertC)?.label
          }`
        );
      }
    } catch (e) {
      setResult("Error");
    }
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Capacitor Calculator..
        </pre>
      </div>
      <br />
      <br />
      <br />
      <div className="p-4 w-full max-w-md mx-auto bg-white rounded-lg shadow-md">
        <h2 className="text-lg font-bold mb-4 text-center">
          Capacitor Calculator.
        </h2>

        <p className=" text-center text-gray-500">
          (Leave one field empty to compute it&apos;s value).
        </p>

        <label className="block mb-2">Surface Area:</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-2"
          value={surface}
          onChange={(e) => setSurface(e.target.value)}
        />
        <select
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setConvertS(parseFloat(e.target.value))}
        >
          {surfaceOptions.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <label className="block mb-2">Distance:</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-2"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
        <select
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setConvertD(parseFloat(e.target.value))}
        >
          {surfaceOptions.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <label className="block mb-2">Capacitance:</label>
        <Input
          type="number"
          className="w-full p-2 border rounded mb-2"
          value={capacitance}
          onChange={(e) => setCapacitance(e.target.value)}
        />
        <select
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setConvertC(parseFloat(e.target.value))}
        >
          {capacitanceOptions.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <Button
          className="w-full bg-gray-600 text-white p-2 rounded mb-2"
          onClick={computeValue}
        >
          Compute
        </Button>
        <Button
          className="w-full bg-red-500 text-white p-2 rounded"
          onClick={() => {
            setSurface("");
            setDistance("");
            setCapacitance("");
            setResult(null);
          }}
        >
          Reset
        </Button>

        {result && (
          <p className="mt-4 font-bold text-center">Result: {result}</p>
        )}

        <div className="flex justify-center my-5">
          <Image src={capacitorconcp} alt="" className="rounded-md" />
        </div>
      </div>

      <br />
      <br />
      <br />
    </>
  );
};

export default CapacitorCalculator;
