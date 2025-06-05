import { useAuth } from "@/app/auth/context/AuthContext";
import { textUpgradeSimple } from "@/app/constKey/constKey";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

const unitOptions = [
  { value: "Ω", label: "Ω" },
  { value: "kΩ", label: "kΩ" },
  { value: "MΩ", label: "MΩ" },
  { value: "F", label: "F" },
  { value: "mF", label: "mF" },
  { value: "µF", label: "µF" },
  { value: "nF", label: "nF" },
  { value: "pF", label: "pF" },
];

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const ActiveLowPassFilter = () => {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [c, setC] = useState("");
  const [gain, setGain] = useState("");
  const [frequency, setFrequency] = useState("");
  const [r1Unit, setR1Unit] = useState("kΩ");
  const [r2Unit, setR2Unit] = useState("kΩ");
  const [cUnit, setCUnit] = useState("µF");
  const [frequencyUnit, setFrequencyUnit] = useState("Hz");
  const { isPro } = useAuth();

  const getResistanceMultiplier = (unit: string) => {
    switch (unit) {
      case "Ω":
        return 1;
      case "kΩ":
        return 1e3;
      case "MΩ":
        return 1e6;
      default:
        return 1;
    }
  };

  const getCapacitanceMultiplier = (unit: string) => {
    switch (unit) {
      case "F":
        return 1;
      case "mF":
        return 1e-3;
      case "µF":
        return 1e-6;
      case "nF":
        return 1e-9;
      case "pF":
        return 1e-12;
      default:
        return 1;
    }
  };

  const getFrequencyMultiplier = (unit: string) => {
    switch (unit) {
      case "Hz":
        return 1;
      case "kHz":
        return 1e3;
      case "MHz":
        return 1e6;
      default:
        return 1;
    }
  };

  const calculateCutoffFrequency = () => {
    if (r1 && c) {
      const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit);
      const C = parseFloat(c) * getCapacitanceMultiplier(cUnit);
      return 1 / (2 * Math.PI * R1 * C);
    }
    return null;
  };

  const calculateMissingComponents = () => {
    const fc = frequency
      ? parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit)
      : null;

    if (fc && fc > 0) {
      if (!r1 && c && gain) {
        const C = parseFloat(c) * getCapacitanceMultiplier(cUnit);
        const G = parseFloat(gain);
        const R1 = 1 / (2 * Math.PI * fc * C);
        const R2 = (G - 1) * R1;
        return {
          r1: `${(R1 / getResistanceMultiplier(r1Unit)).toFixed(2)} ${r1Unit}`,
          r2: `${(R2 / getResistanceMultiplier(r2Unit)).toFixed(2)} ${r2Unit}`,
        };
      }
      if (!c && r1 && gain) {
        const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit);
        const G = parseFloat(gain);
        const C = 1 / (2 * Math.PI * fc * R1);
        const R2 = (G - 1) * R1;
        return {
          c: `${(C / getCapacitanceMultiplier(cUnit)).toFixed(6)} ${cUnit}`,
          r2: `${(R2 / getResistanceMultiplier(r2Unit)).toFixed(2)} ${r2Unit}`,
        };
      }
      if (!gain && r1 && r2 && c) {
        const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit);
        const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit);
        const G = 1 + R2 / R1;
        return { gain: G.toFixed(2) };
      }
    }
    return null;
  };

  const result = calculateMissingComponents();
  const calculatedFc = calculateCutoffFrequency();

  return (
    <div className="p-4 bg-gray-100 rounded-md">
      <h2 className="text-lg font-semibold mb-4">Active Low-Pass Filter</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">R1</label>
          <div className="flex">
            <Input
              type="number"
              value={r1}
              onChange={(e) => setR1(e.target.value)}
            />
            <select value={r1Unit} onChange={(e) => setR1Unit(e.target.value)}>
              {unitOptions
                .filter((u) => u.value.includes("Ω"))
                .map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">R2</label>
          <div className="flex">
            <Input
              type="number"
              value={r2}
              onChange={(e) => setR2(e.target.value)}
            />
            <select value={r2Unit} onChange={(e) => setR2Unit(e.target.value)}>
              {unitOptions
                .filter((u) => u.value.includes("Ω"))
                .map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">C</label>
          <div className="flex">
            <Input
              type="number"
              value={c}
              onChange={(e) => setC(e.target.value)}
            />
            <select value={cUnit} onChange={(e) => setCUnit(e.target.value)}>
              {unitOptions
                .filter((u) => u.value.includes("F"))
                .map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Gain</label>
          <Input
            type="number"
            value={gain}
            onChange={(e) => setGain(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Cutoff Frequency
          </label>
          <div className="flex">
            <Input
              type="number"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            />
            <select
              value={frequencyUnit}
              onChange={(e) => setFrequencyUnit(e.target.value)}
            >
              {frequencyUnitOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {isPro ? (
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              <pre className="text-center text-lg font-bold">
                {result && (
                  <div>
                    {result.r1 && <p>Calculated R1: {result.r1}</p>}
                    {result.r2 && <p>Calculated R2: {result.r2}</p>}
                    {result.c && <p>Calculated C: {result.c}</p>}
                    {result.gain && <p>Calculated Gain: {result.gain}</p>}
                  </div>
                )}
                {calculatedFc && (
                  <p>
                    Cutoff Frequency:{" "}
                    {(
                      calculatedFc / getFrequencyMultiplier(frequencyUnit)
                    ).toFixed(2)}{" "}
                    {frequencyUnit}
                  </p>
                )}
              </pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              <pre className="text-center text-lg font-bold">
                <span className="text-gray-500">{textUpgradeSimple}</span>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveLowPassFilter;
