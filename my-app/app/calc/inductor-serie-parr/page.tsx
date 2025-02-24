"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const InductanceCalculator = () => {
  const [mode, setMode] = useState<"serie" | "parallel">("serie");
  const [inductances, setInductances] = useState(Array(9).fill(""));
  const [result, setResult] = useState<number | null>(null);
  const route = useRouter();
  const handleChange = (index: number, value: string) => {
    const newValues = [...inductances];
    newValues[index] = value;
    setInductances(newValues);
  };

  const computeSerie = (values: number[]) =>
    values.reduce((acc, val) => acc + val, 0);

  const computeParallel = (values: number[]) => {
    const validValues = values.filter((val) => val !== 0);
    return validValues.length === 0
      ? 0
      : 1 / validValues.reduce((acc, val) => acc + 1 / val, 0);
  };

  const calculate = () => {
    const parsedValues = inductances.map((val) => parseFloat(val) || 0);
    setResult(
      mode === "serie"
        ? computeSerie(parsedValues)
        : computeParallel(parsedValues)
    );
  };

  const reset = () => {
    setInductances(Array(9).fill(""));
    setResult(null);
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Inductor serie/parallel Calculator.
        </pre>
      </div>
      <br />
      <br />
      <br />
      <div className="p-6 bg-white shadow-lg rounded-lg max-w-md mx-auto">
        <h2 className="text-lg font-bold mb-4 text-center">
          Inductor serie/parallel Calculator.
        </h2>
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setMode("serie")}
            className={`px-4 py-2 rounded ${
              mode === "serie" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Série
          </button>
          <button
            onClick={() => setMode("parallel")}
            className={`px-4 py-2 rounded ${
              mode === "parallel" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            Parallèle
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {inductances.map((val, index) => (
            <input
              key={index}
              type="number"
              value={val}
              onChange={(e) => handleChange(index, e.target.value)}
              className="border p-2 rounded text-center w-full"
              placeholder={`L${index + 1}`}
            />
          ))}
        </div>
        <button
          onClick={calculate}
          className="mt-4 w-full bg-green-500 text-white py-2 rounded"
        >
          Calculer
        </button>
        <button
          onClick={reset}
          className="mt-2 w-full bg-red-500 text-white py-2 rounded"
        >
          Réinitialiser
        </button>

        <p className="mt-4 text-lg font-bold">
          Résultat: {result?.toFixed(4) || "-"} H
        </p>
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default InductanceCalculator;
