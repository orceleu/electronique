"use client";
import { useState } from "react";

const DeltaToStar = () => {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [r3, setR3] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const computeR = () => {
    const valR1 = parseFloat(r1);
    const valR2 = parseFloat(r2);
    const valR3 = parseFloat(r3);

    if (isNaN(valR1) || isNaN(valR2) || isNaN(valR3)) {
      alert("Please enter valid numbers for all resistances.");
      return;
    }

    const denominator = valR1 + valR2 + valR3;
    const resR1 = (valR1 * valR3) / denominator;
    const resR2 = (valR1 * valR2) / denominator;
    const resR3 = (valR3 * valR2) / denominator;

    setResult(
      `R1: ${resR1.toFixed(2)} ohm(s)\nR2: ${resR2.toFixed(
        2
      )} ohm(s)\nR3: ${resR3.toFixed(2)} ohm(s)`
    );
  };

  const clearFields = () => {
    setR1("");
    setR2("");
    setR3("");
    setResult(null);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
      <h2 className="text-xl font-bold text-center mb-4">
        Delta to Star Conversion
      </h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Enter R1"
          value={r1}
          onChange={(e) => setR1(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="text"
          placeholder="Enter R2"
          value={r2}
          onChange={(e) => setR2(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="text"
          placeholder="Enter R3"
          value={r3}
          onChange={(e) => setR3(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <button
          onClick={computeR}
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          Compute
        </button>
        <button
          onClick={clearFields}
          className="w-full bg-gray-400 text-white p-2 rounded-md hover:bg-gray-500"
        >
          Clear
        </button>
        {result && (
          <div className="mt-4 p-4 bg-gray-100 rounded-md text-center">
            <pre className="whitespace-pre-wrap text-lg font-semibold">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeltaToStar;
