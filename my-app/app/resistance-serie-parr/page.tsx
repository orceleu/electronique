"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const ResistanceCalculator = () => {
  const [values, setValues] = useState(Array(9).fill(""));
  const [isSerie, setIsSerie] = useState(true);
  const [result, setResult] = useState<number | null>(null);

  const handleChange = (index: number, value: string) => {
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);
  };

  const computeSerie = (resistances: number[]) => {
    return resistances.reduce((acc, r) => acc + r, 0);
  };

  const computeParr = (resistances: number[]) => {
    const nonZeroResistances = resistances.filter((r) => r !== 0);
    if (nonZeroResistances.length === 0) return 0;
    return 1 / nonZeroResistances.reduce((acc, r) => acc + 1 / r, 0);
  };

  const compute = () => {
    const resistances = values.map((v) => parseFloat(v) || 0);
    setResult(isSerie ? computeSerie(resistances) : computeParr(resistances));
  };

  const clear = () => {
    setValues(Array(9).fill(""));
    setResult(null);
  };

  return (
    <>
      <div className="p-4 max-w-md mx-auto bg-gray-100 rounded-xl mt-[100px] shadow-md space-y-4">
        <h2 className="text-xl font-semibold text-center">
          Resistance calculator.
        </h2>
        <div className="flex space-x-4">
          <button
            className={`px-4 py-2 border rounded ${
              isSerie ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsSerie(true)}
          >
            Serie
          </button>
          <button
            className={`px-4 py-2 border rounded ${
              !isSerie ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsSerie(false)}
          >
            Parallel
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {values.map((value, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                key={index + 1}
                type="number"
                value={value}
                onChange={(e) => handleChange(index, e.target.value)}
                className="p-2 border rounded"
                placeholder={`R${index + 1}`}
              />
            </div>
          ))}
        </div>
        <Button
          onClick={compute}
          className="w-full bg-gray-600 text-white py-2 "
        >
          Compute
        </Button>
        <Button
          onClick={clear}
          className="w-full bg-red-500 text-white py-2 rounded"
        >
          Reset
        </Button>

        {result && (
          <div className="mt-4 p-4 bg-white rounded-md text-center">
            <pre className="text-center text-lg font-bold">
              Result: {result.toFixed(2)} Ω
            </pre>
          </div>
        )}
      </div>{" "}
    </>
  );
};
export default ResistanceCalculator;
