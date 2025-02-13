"use client";
import { useState, useEffect } from "react";

export default function Condensator() {
  const [mode, setMode] = useState<"serie" | "parallele">("serie");
  const [values, setValues] = useState<number[]>(Array(9).fill(0));
  const [result, setResult] = useState<number | null>(null);

  useEffect(() => {
    setResult(mode === "serie" ? computeSerie(values) : computeParr(values));
  }, [values, mode]);

  function handleChange(index: number, value: string) {
    const newValues = [...values];
    newValues[index] = parseFloat(value) || 0;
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
    setValues(Array(9).fill(0));
    setResult(null);
  }

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-lg shadow-lg">
      <h1 className="text-xl font-bold mb-4">Calculateur de Condensateurs</h1>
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
          onClick={() => setMode("parallele")}
          className={`px-4 py-2 rounded ${
            mode === "parallele" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Parallèle
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {values.map((value, index) => (
          <input
            key={index}
            type="number"
            value={value || ""}
            onChange={(e) => handleChange(index, e.target.value)}
            className="border p-2 rounded"
            placeholder={`C${index + 1}`}
          />
        ))}
      </div>
      <div className="text-lg font-semibold mb-4">
        Résultat : {result !== null ? `${result.toFixed(6)} F` : "-"}
      </div>
      <button
        onClick={reset}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Réinitialiser
      </button>
    </div>
  );
}
