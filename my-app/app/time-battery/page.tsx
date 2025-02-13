"use client";
import { useState } from "react";

const BatteryTimeCalculator: React.FC = () => {
  const [batteryCapacity, setBatteryCapacity] = useState("");
  const [currentConsumption, setCurrentConsumption] = useState("");
  const [dischargePercentage, setDischargePercentage] = useState("");
  const [result, setResult] = useState("");

  const computeTime = () => {
    const bc = parseFloat(batteryCapacity) || 0;
    const cc = parseFloat(currentConsumption) || 0;
    const dp = parseFloat(dischargePercentage) || 0;

    if (bc === 0 || cc === 0 || dp === 0) {
      setResult("Please fill in all fields."); // More user-friendly message
      return;
    }

    try {
      const realCapacity = ((100 - dp) * bc) / 100;
      const minutes = (realCapacity / cc) * 60;

      const hours = Math.floor(minutes / 60); // Use Math.floor for integer hours
      const remainingMinutes = Math.round(minutes % 60); // Use Math.round for minutes

      setResult(`${hours} h ${remainingMinutes} min`);
    } catch (e) {
      console.error("Calculation error:", e); // Log the error for debugging
      setResult("Calculation error. Please check your inputs."); // User-friendly message
    }
  };

  const clear = () => {
    setBatteryCapacity("");
    setCurrentConsumption("");
    setDischargePercentage("");
    setResult("");
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Battery Time Calculator</h2>

      <div className="mb-4">
        <label
          htmlFor="batteryCapacity"
          className="block text-gray-700 font-bold mb-2"
        >
          Battery Capacity (Ah):
        </label>
        <input
          type="number"
          id="batteryCapacity"
          value={batteryCapacity}
          onChange={(e) => setBatteryCapacity(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-32"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="currentConsumption"
          className="block text-gray-700 font-bold mb-2"
        >
          Current Consumption (A):
        </label>
        <input
          type="number"
          id="currentConsumption"
          value={currentConsumption}
          onChange={(e) => setCurrentConsumption(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-32"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="dischargePercentage"
          className="block text-gray-700 font-bold mb-2"
        >
          Discharge Percentage (%):
        </label>
        <input
          type="number"
          id="dischargePercentage"
          value={dischargePercentage}
          onChange={(e) => setDischargePercentage(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-32"
        />
      </div>

      <div className="flex">
        <button
          onClick={computeTime}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2"
        >
          Compute
        </button>
        <button
          onClick={clear}
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          Clear
        </button>
      </div>

      <div className="mt-4">
        <pre className="text-lg font-bold">Result: {result}</pre>
      </div>
    </div>
  );
};

export default BatteryTimeCalculator;
