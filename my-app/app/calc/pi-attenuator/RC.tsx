import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import RCImg from "@/public/proCalc/calc_rc_f_low_high.png";
import { useAuth } from "@/app/auth/context/AuthContext";
const unitOptions = [
  { value: "Ω", label: "Ω (Ohms)" },
  { value: "kΩ", label: "kΩ (kiloOhms)" },
  { value: "MΩ", label: "MΩ (megaOhms)" },
  { value: "F", label: "F (Farads)" },
  { value: "mF", label: "mF (milliFarads)" },
  { value: "µF", label: "µF (microFarads)" },
  { value: "nF", label: "nF (nanoFarads)" },
  { value: "pF", label: "pF (picoFarads)" },
];

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const RC = () => {
  const [resistance, setResistance] = useState<string>("");
  const [capacitance, setCapacitance] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");
  const [resistanceUnit, setResistanceUnit] = useState<string>("kΩ");
  const [capacitanceUnit, setCapacitanceUnit] = useState<string>("µF");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("Hz");
  const { isPro } = useAuth();

  const calculateFrequency = () => {
    if (!resistance || !capacitance) return null;

    const R = parseFloat(resistance) * getResistanceMultiplier(resistanceUnit);
    const C =
      parseFloat(capacitance) * getCapacitanceMultiplier(capacitanceUnit);

    if (R <= 0 || C <= 0) return null;

    const f = 1 / (2 * Math.PI * R * C);
    return convertFrequency(f);
  };

  const calculateResistance = () => {
    if (!frequency || !capacitance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const C =
      parseFloat(capacitance) * getCapacitanceMultiplier(capacitanceUnit);

    if (f <= 0 || C <= 0) return null;

    const R = 1 / (2 * Math.PI * f * C);
    return convertResistance(R);
  };

  const calculateCapacitance = () => {
    if (!frequency || !resistance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const R = parseFloat(resistance) * getResistanceMultiplier(resistanceUnit);

    if (f <= 0 || R <= 0) return null;

    const C = 1 / (2 * Math.PI * f * R);
    return convertCapacitance(C);
  };

  const getResistanceMultiplier = (unit: string): number => {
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

  const getCapacitanceMultiplier = (unit: string): number => {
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

  const getFrequencyMultiplier = (unit: string): number => {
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

  const convertFrequency = (f: number): string => {
    if (f >= 1e6) return `${(f / 1e6).toFixed(6)} MHz`;
    if (f >= 1e3) return `${(f / 1e3).toFixed(6)} kHz`;
    return `${f.toFixed(6)} Hz`;
  };

  const convertResistance = (R: number): string => {
    if (R >= 1e6) return `${(R / 1e6).toFixed(6)} MΩ`;
    if (R >= 1e3) return `${(R / 1e3).toFixed(6)} kΩ`;
    return `${R.toFixed(6)} Ω`;
  };

  const convertCapacitance = (C: number): string => {
    if (C >= 1) return `${C.toFixed(6)} F`;
    if (C >= 1e-3) return `${(C / 1e-3).toFixed(6)} mF`;
    if (C >= 1e-6) return `${(C / 1e-6).toFixed(6)} µF`;
    if (C >= 1e-9) return `${(C / 1e-9).toFixed(6)} nF`;
    return `${(C / 1e-12).toFixed(6)} pF`;
  };

  const getResult = () => {
    if (!resistance && capacitance && frequency) {
      const result = calculateResistance();
      return result
        ? `Resistance required: ${result}`
        : "Please enter valid values";
    } else if (!capacitance && resistance && frequency) {
      const result = calculateCapacitance();
      return result
        ? `required capacitance: ${result}`
        : "Please enter valid values";
    } else if (!frequency && resistance && capacitance) {
      const result = calculateFrequency();
      return result
        ? `Cutoff frequency: ${result}`
        : "Please enter valid values";
    }
    return "-";
  };

  return (
    <div className="p-2 bg-gray-100 rounded-sm">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Resistor (R)
        </label>
        <div className="flex gap-3">
          <Input
            type="number"
            value={resistance}
            onChange={(e) => setResistance(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Leave blank to calculate"
          />
          <select
            value={resistanceUnit}
            onChange={(e) => setResistanceUnit(e.target.value)}
            className="p-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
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

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Capacitance (C)
        </label>
        <div className="flex gap-3">
          <Input
            type="number"
            value={capacitance}
            onChange={(e) => setCapacitance(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Leave blank to calculate"
          />
          <select
            value={capacitanceUnit}
            onChange={(e) => setCapacitanceUnit(e.target.value)}
            className="p-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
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

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          -3dB cuttoff Frequency (Fc)
        </label>
        <div className="flex gap-3">
          <Input
            type="number"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Leave blank to calculate"
          />
          <select
            value={frequencyUnit}
            onChange={(e) => setFrequencyUnit(e.target.value)}
            className="p-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {frequencyUnitOptions.map((unit) => (
              <option key={unit.value} value={unit.value}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="my-4 p-4 bg-white border rounded-md text-center">
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <pre className="text-center text-lg font-bold">
              {isPro ? (
                getResult()
              ) : (
                <span className="text-gray-500">
                  Upgrade to PRO to see results
                </span>
              )}
            </pre>
          </div>
        </div>
        {isPro && (
          <>
            <p>Formula: Fc = 1/(2πRC))</p>
            <p>C = 1 /(2πFC)</p>
            <p>R = 1 /(2πFR)</p>
          </>
        )}
      </div>

      <Image src={RCImg} alt="" className="rounded-sm mx-auto" />
    </div>
  );
};

export default RC;
