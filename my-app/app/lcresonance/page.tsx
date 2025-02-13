"use client";
import { useState, useEffect } from "react";

const LCResonanceCalculator: React.FC = () => {
  const [frequency, setFrequency] = useState("");
  const [inductance, setInductance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [result, setResult] = useState("-");
  const [frequencyUnit, setFrequencyUnit] = useState(1); // Hz, kHz, MHz, GHz
  const [capacitanceUnit, setCapacitanceUnit] = useState(1e-6); // pF, nF, uF, mF
  const [inductanceUnit, setInductanceUnit] = useState(1e-6); // pH, nH, uH, mH, H
  const [resultUnit, setResultUnit] = useState(1); // pico, nano, micro, milli, 1, Kilo, Mega, Giga
  const [resultUnitText, setResultUnitText] = useState("");

  const units = {
    frequency: [
      { value: 1, label: "Hz" },
      { value: 1000, label: "KHz" },
      { value: 1e6, label: "MHz" },
      { value: 1e9, label: "GHz" },
    ],
    capacitance: [
      { value: 1e-12, label: "pF" },
      { value: 1e-9, label: "nF" },
      { value: 1e-6, label: "uF" },
      { value: 1e-3, label: "mF" },
    ],
    inductance: [
      { value: 1e-12, label: "pH" },
      { value: 1e-9, label: "nH" },
      { value: 1e-6, label: "uH" },
      { value: 1e-3, label: "mH" },
      { value: 1, label: "H" },
    ],
    result: [
      { value: 1e-12, label: "p" },
      { value: 1e-9, label: "n" },
      { value: 1e-6, label: "u" },
      { value: 1e-3, label: "m" },
      { value: 1, label: "" },
      { value: 1e3, label: "K" },
      { value: 1e6, label: "M" },
      { value: 1e9, label: "G" },
    ],
  };

  const compute = () => {
    const f = parseFloat(frequency) * frequencyUnit || 0;
    const l = parseFloat(inductance) * inductanceUnit || 0;
    const c = parseFloat(capacitance) * capacitanceUnit || 0;

    if (f === 0 && l > 0 && c > 0) {
      const res = 1 / (2 * Math.PI * Math.sqrt(l * c)) / resultUnit;
      setResult(`${res} ${resultUnitText}HZ`);
    } else if (c === 0 && f > 0 && l > 0) {
      const res = 1 / (2 * Math.PI * f * (2 * Math.PI * f) * l) / resultUnit;
      setResult(`${res} ${resultUnitText}farad`);
    } else if (l === 0 && f > 0 && c > 0) {
      const res = 1 / (2 * Math.PI * f * (2 * Math.PI * f) * c) / resultUnit;
      setResult(`${res} ${resultUnitText}Henry`);
    } else if (f === 0 && l === 0 && c === 0) {
      setResult("-");
    } else if (f === 0 || l === 0 || c === 0) {
      setResult("incomplete");
    }
  };

  const clear = () => {
    setFrequency("");
    setInductance("");
    setCapacitance("");
    setResult("-");
  };

  useEffect(() => {
    compute();
  }, [
    frequency,
    inductance,
    capacitance,
    frequencyUnit,
    inductanceUnit,
    capacitanceUnit,
    resultUnit,
  ]);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">LC Resonance Calculator</h2>

      <div className="mb-4">
        <label
          htmlFor="frequency"
          className="block text-gray-700 font-bold mb-2"
        >
          Frequency:
        </label>
        <div className="flex">
          <input
            type="number"
            id="frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 w-24"
          />
          <select
            value={frequencyUnit}
            onChange={(e) => setFrequencyUnit(parseFloat(e.target.value))}
            className="border border-gray-300 rounded px-3 py-2 ml-2"
          >
            {units.frequency.map((unit) => (
              <option key={unit.label} value={unit.value}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="inductance"
          className="block text-gray-700 font-bold mb-2"
        >
          Inductance:
        </label>
        <div className="flex">
          <input
            type="number"
            id="inductance"
            value={inductance}
            onChange={(e) => setInductance(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 w-24"
          />
          <select
            value={inductanceUnit}
            onChange={(e) => setInductanceUnit(parseFloat(e.target.value))}
            className="border border-gray-300 rounded px-3 py-2 ml-2"
          >
            {units.inductance.map((unit) => (
              <option key={unit.label} value={unit.value}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="capacitance"
          className="block text-gray-700 font-bold mb-2"
        >
          Capacitance:
        </label>
        <div className="flex">
          <input
            type="number"
            id="capacitance"
            value={capacitance}
            onChange={(e) => setCapacitance(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 w-24"
          />
          <select
            value={capacitanceUnit}
            onChange={(e) => setCapacitanceUnit(parseFloat(e.target.value))}
            className="border border-gray-300 rounded px-3 py-2 ml-2"
          >
            {units.capacitance.map((unit) => (
              <option key={unit.label} value={unit.value}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="resultUnit"
          className="block text-gray-700 font-bold mb-2"
        >
          Result Unit:
        </label>
        <select
          value={resultUnit}
          onChange={(e) => {
            setResultUnit(parseFloat(e.target.value));
            setResultUnitText(
              units.result.find(
                (unit) => unit.value === parseFloat(e.target.value)
              )?.label || ""
            );
          }}
          className="border border-gray-300 rounded px-3 py-2"
        >
          {units.result.map((unit) => (
            <option key={unit.label} value={unit.value}>
              {unit.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex">
        <button
          onClick={compute}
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

export default LCResonanceCalculator;
