"use client";

import { useState } from "react";

const frequencyUnits = ["Hz", "KHz", "MHz", "GHz"];
const lcUnits = ["pH", "nH", "uH", "mH", "H"];
const cUnits = ["pF", "nF", "uF", "mF", "F"];

export default function LcImpedance() {
  const [isInductor, setIsInductor] = useState(true);
  const [frequency, setFrequency] = useState("");
  const [componentValue, setComponentValue] = useState("");
  const [impedance, setImpedance] = useState("-");
  const [selectedFreqUnit, setSelectedFreqUnit] = useState(1);
  const [selectedLcUnit, setSelectedLcUnit] = useState(1);

  const convertFreqMultiplier = [1, 1e3, 1e6, 1e9];
  const convertLcMultiplier = [1e-12, 1e-9, 1e-6, 1e-3, 1];

  const computeImpedance = () => {
    if (!frequency || !componentValue) return;

    try {
      const f = parseFloat(frequency) * selectedFreqUnit;
      const lc = parseFloat(componentValue) * selectedLcUnit;
      const omega = 2 * Math.PI * f;

      setImpedance(
        isInductor
          ? `${(lc * omega).toFixed(2)} Ohm(s)`
          : `${(1 / (lc * omega)).toFixed(2)} Ohm(s)`
      );
    } catch (e) {
      console.error("Invalid input", e);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-lg font-bold mb-4">LC Impedance Calculator</h1>

      <div className="flex gap-4 mb-4">
        <button
          className={`px-4 py-2 rounded ${
            isInductor ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setIsInductor(true)}
        >
          Inductor (L)
        </button>
        <button
          className={`px-4 py-2 rounded ${
            !isInductor ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setIsInductor(false)}
        >
          Capacitor (C)
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Frequency</label>
        <div className="flex gap-2">
          <input
            type="number"
            className="border p-2 w-full rounded"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          />
          <select
            className="border p-2 rounded"
            onChange={(e) =>
              setSelectedFreqUnit(
                convertFreqMultiplier[parseInt(e.target.value)]
              )
            }
          >
            {frequencyUnits.map((unit, index) => (
              <option key={unit} value={index}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">
          {isInductor ? "Inductance (L)" : "Capacitance (C)"}
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            className="border p-2 w-full rounded"
            value={componentValue}
            onChange={(e) => setComponentValue(e.target.value)}
          />
          <select
            className="border p-2 rounded"
            onChange={(e) =>
              setSelectedLcUnit(convertLcMultiplier[parseInt(e.target.value)])
            }
          >
            {(isInductor ? lcUnits : cUnits).map((unit, index) => (
              <option key={unit} value={index}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        className="w-full bg-blue-600 text-white p-2 rounded mb-2"
        onClick={computeImpedance}
      >
        Compute
      </button>
      <button
        className="w-full bg-gray-300 p-2 rounded"
        onClick={() => {
          setFrequency("");
          setComponentValue("");
          setImpedance("-");
        }}
      >
        Clear
      </button>

      <div className="mt-4 text-lg font-semibold text-center">
        Impedance: {impedance}
      </div>
    </div>
  );
}
