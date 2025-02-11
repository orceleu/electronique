"use client";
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
    <div className="p-4 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-xl font-semibold text-center">
        Calculateur de Résistance
      </h2>
      <div className="flex space-x-4">
        <button
          className={`px-4 py-2 border rounded ${
            isSerie ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setIsSerie(true)}
        >
          Série
        </button>
        <button
          className={`px-4 py-2 border rounded ${
            !isSerie ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setIsSerie(false)}
        >
          Parallèle
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {values.map((value, index) => (
          <input
            key={index}
            type="number"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            className="p-2 border rounded"
            placeholder={`R${index + 1}`}
          />
        ))}
      </div>
      <button
        onClick={compute}
        className="w-full bg-green-500 text-white py-2 rounded"
      >
        Calculer
      </button>
      <button
        onClick={clear}
        className="w-full bg-red-500 text-white py-2 rounded"
      >
        Réinitialiser
      </button>
      {result !== null && (
        <p className="text-center text-lg font-bold">
          Résultat: {result.toFixed(2)} Ω
        </p>
      )}
    </div>
  );
};
export default ResistanceCalculator;
