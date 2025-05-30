"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { appName } from "@/app/constKey/constKey";
import serieparrcapImg from "@/public/condensateur_serie_parralelle.png";
import serieparrcapFormula from "@/public/formulaScreen/serieparallelcap.png";
import Image from "next/image";
const unitMultipliers = {
  pF: 1e-12,
  nF: 1e-9,
  uF: 1e-6,
  F: 1,
};

export default function Condensator() {
  const [mode, setMode] = useState<"serie" | "parallele">("serie");
  const [values, setValues] = useState<
    { value: number; unit: keyof typeof unitMultipliers }[]
  >(Array(9).fill({ value: 0, unit: "uF" }));
  const [result, setResult] = useState<number | null>(null);
  const [resultUnit, setResultUnit] =
    useState<keyof typeof unitMultipliers>("uF");
  const route = useRouter();
  useEffect(() => {
    const convertedValues = values.map(
      ({ value, unit }) => value * unitMultipliers[unit]
    );
    setResult(
      mode === "serie"
        ? computeSerie(convertedValues)
        : computeParr(convertedValues)
    );
  }, [values, mode]);

  function handleChange(index: number, value: string) {
    const newValues = [...values];
    newValues[index] = { ...newValues[index], value: parseFloat(value) || 0 };
    setValues(newValues);
  }

  function handleUnitChange(index: number, unit: keyof typeof unitMultipliers) {
    const newValues = [...values];
    newValues[index] = { ...newValues[index], unit };
    setValues(newValues);
  }

  function computeParr(capacitors: number[]): number {
    return capacitors.reduce((acc, c) => acc + c, 0);
  }

  function computeSerie(capacitors: number[]): number {
    const validCapacitors = capacitors.filter((c) => c > 0);
    if (validCapacitors.length === 0) return 0;
    return 1 / validCapacitors.reduce((acc, c) => acc + 1 / c, 0);
  }

  function reset() {
    setValues(Array(9).fill({ value: 0, unit: "uF" }));
    setResult(null);
  }

  function convertResult(): string {
    if (result === null) return "-";
    return `${result / unitMultipliers[resultUnit]} `;
  }

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Capacitor equivalence calculation.
        </pre>
      </div>
      <div className="p-6 max-w-md mx-auto bg-gray-100 mt-[100px] rounded-md shadow-md">
        <h1 className="text-xl text-center font-bold mb-4">
          Capacitor eq calculation.
        </h1>
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setMode("serie")}
            className={`px-4 py-2 rounded ${
              mode === "serie" ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
          >
            Serie
          </button>
          <button
            onClick={() => setMode("parallele")}
            className={`px-4 py-2 rounded ${
              mode === "parallele" ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
          >
            Parallel
          </button>
        </div>{" "}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {values.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                type="number"
                value={entry.value || ""}
                onChange={(e) => handleChange(index, e.target.value)}
                className="border p-2 rounded w-full"
                placeholder={`C${index + 1}`}
              />
              <select
                value={entry.unit}
                onChange={(e) =>
                  handleUnitChange(
                    index,
                    e.target.value as keyof typeof unitMultipliers
                  )
                }
                className="border p-2 rounded"
              >
                <option value="pF">pF</option>
                <option value="nF">nF</option>
                <option value="uF">µF</option>
                <option value="F">F</option>
              </select>
            </div>
          ))}
        </div>
        <Button
          onClick={reset}
          className="bg-red-500 text-white px-4 py-2 w-full"
        >
          Reset
        </Button>{" "}
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              <pre className="whitespace-pre-wrap font-bold text-center">
                {convertResult()}
              </pre>
              <select
                value={resultUnit}
                onChange={(e) =>
                  setResultUnit(e.target.value as keyof typeof unitMultipliers)
                }
                className="border p-2 rounded mt-2"
              >
                <option value="pF">pF</option>
                <option value="nF">nF</option>
                <option value="uF">µF</option>
                <option value="F">F</option>
              </select>{" "}
            </div>
          </div>
        </div>
        <Image
          src={serieparrcapFormula}
          alt="serie parallel capacitor formula"
          className="rounded-md my-3"
        />
        <Image
          src={serieparrcapImg}
          alt="serie parallel capacitor"
          className="rounded-md my-3"
        />
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
