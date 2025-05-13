import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import RCImg from "@/public/calculateur_attenuateur_pi.png";
import { useAuth } from "@/app/auth/context/AuthContext";

const unitOptions = [
  { value: "F", label: "F (Farads)" },
  { value: "mF", label: "mF (milliFarads)" },
  { value: "µF", label: "µF (microFarads)" },
  { value: "nF", label: "nF (nanoFarads)" },
  { value: "pF", label: "pF (picoFarads)" },
  { value: "H", label: "H (Henrys)" },
  { value: "mH", label: "mH (milliHenrys)" },
  { value: "µH", label: "µH (microHenrys)" },
];

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const LC = () => {
  const [inductance, setInductance] = useState<string>("");
  const [capacitance, setCapacitance] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");
  const [inductanceUnit, setInductanceUnit] = useState<string>("µH");
  const [capacitanceUnit, setCapacitanceUnit] = useState<string>("µF");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("Hz");
  const { isPro } = useAuth();
  const calculateFrequency = () => {
    if (!inductance || !capacitance) return null;

    const L = parseFloat(inductance) * getUnitMultiplier(inductanceUnit, true);
    const C =
      parseFloat(capacitance) * getUnitMultiplier(capacitanceUnit, false);

    if (L <= 0 || C <= 0) return null;

    const f = 1 / (2 * Math.PI * Math.sqrt(L * C));
    return convertFrequency(f);
  };

  const calculateInductance = () => {
    if (!frequency || !capacitance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const C =
      parseFloat(capacitance) * getUnitMultiplier(capacitanceUnit, false);

    if (f <= 0 || C <= 0) return null;

    const L = 1 / (Math.pow(2 * Math.PI * f, 2) * C);
    return convertInductance(L);
  };

  const calculateCapacitance = () => {
    if (!frequency || !inductance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const L = parseFloat(inductance) * getUnitMultiplier(inductanceUnit, true);

    if (f <= 0 || L <= 0) return null;

    const C = 1 / (Math.pow(2 * Math.PI * f, 2) * L);
    return convertCapacitance(C);
  };

  const getUnitMultiplier = (unit: string, isInductance: boolean): number => {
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
      case "H":
        return 1;
      case "mH":
        return 1e-3;
      case "µH":
        return 1e-6;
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

  const convertInductance = (L: number): string => {
    if (L >= 1) return `${L.toFixed(6)} H`;
    if (L >= 1e-3) return `${(L / 1e-3).toFixed(6)} mH`;
    return `${(L / 1e-6).toFixed(6)} µH`;
  };

  const convertCapacitance = (C: number): string => {
    if (C >= 1) return `${C.toFixed(6)} F`;
    if (C >= 1e-3) return `${(C / 1e-3).toFixed(6)} mF`;
    if (C >= 1e-6) return `${(C / 1e-6).toFixed(6)} µF`;
    if (C >= 1e-9) return `${(C / 1e-9).toFixed(6)} nF`;
    return `${(C / 1e-12).toFixed(6)} pF`;
  };

  const getResult = () => {
    if (!inductance && capacitance && frequency) {
      const result = calculateInductance();
      return result
        ? `required inductance: ${result}`
        : "Please enter valid values";
    } else if (!capacitance && inductance && frequency) {
      const result = calculateCapacitance();
      return result
        ? `required capacitance: ${result}`
        : "Please enter valid values";
    } else if (!frequency && inductance && capacitance) {
      const result = calculateFrequency();
      return result
        ? `Cutoff frequency: ${result}`
        : "Please enter valid values";
    }
    return "-";
  };

  return (
    <div className="max-w-md mx-auto p-2 bg-gray-100 rounded-sm">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Inductor (L)
        </label>
        <div className="flex gap-3">
          <Input
            type="number"
            value={inductance}
            onChange={(e) => setInductance(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Leave blank to calculate"
          />
          <select
            value={inductanceUnit}
            onChange={(e) => setInductanceUnit(e.target.value)}
            className="p-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {unitOptions
              .filter((u) => u.value.includes("H"))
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
          Capacitor (C)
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
          Frequency (f)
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
          </div>{" "}
        </div>{" "}
        {isPro && (
          <>
            <p>Formula: Fc = 1/(2π√(LC))</p>
            <p>C = 1 /((2πF)^2 × L)</p>
            <p>L = 1 /((2πF)^2 × C)</p>
          </>
        )}
      </div>
      <Image src={RCImg} alt="" className="rounded-sm mx-auto" />
    </div>
  );
};

export default LC;
