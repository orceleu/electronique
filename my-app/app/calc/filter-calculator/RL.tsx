import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import RCImg from "@/public/proCalc/calc_rl_low_high_f.png";
import { useAuth } from "@/app/auth/context/AuthContext";
import { textUpgradeSimple } from "@/app/constKey/constKey";

const unitOptions = [
  { value: "Ω", label: "Ω" },
  { value: "kΩ", label: "kΩ" },
  { value: "MΩ", label: "MΩ" },
  { value: "H", label: "H" },
  { value: "mH", label: "mH" },
  { value: "µH", label: "µH" },
];

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const RL = () => {
  const [resistance, setResistance] = useState<string>("");
  const [inductance, setInductance] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");
  const [resistanceUnit, setResistanceUnit] = useState<string>("kΩ");
  const [inductanceUnit, setInductanceUnit] = useState<string>("mH");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("Hz");
  const { isPro } = useAuth();
  const calculateFrequency = () => {
    if (!resistance || !inductance) return null;

    const R = parseFloat(resistance) * getResistanceMultiplier(resistanceUnit);
    const L = parseFloat(inductance) * getInductanceMultiplier(inductanceUnit);

    if (R <= 0 || L <= 0) return null;

    const f = R / (2 * Math.PI * L);
    return convertFrequency(f);
  };

  const calculateResistance = () => {
    if (!frequency || !inductance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const L = parseFloat(inductance) * getInductanceMultiplier(inductanceUnit);

    if (f <= 0 || L <= 0) return null;

    const R = 2 * Math.PI * f * L;
    return convertResistance(R);
  };

  const calculateInductance = () => {
    if (!frequency || !resistance) return null;

    const f = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
    const R = parseFloat(resistance) * getResistanceMultiplier(resistanceUnit);

    if (f <= 0 || R <= 0) return null;

    const L = R / (2 * Math.PI * f);
    return convertInductance(L);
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

  const getInductanceMultiplier = (unit: string): number => {
    switch (unit) {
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

  const convertResistance = (R: number): string => {
    if (R >= 1e6) return `${(R / 1e6).toFixed(6)} MΩ`;
    if (R >= 1e3) return `${(R / 1e3).toFixed(6)} kΩ`;
    return `${R.toFixed(6)} Ω`;
  };

  const convertInductance = (L: number): string => {
    if (L >= 1) return `${L.toFixed(6)} H`;
    if (L >= 1e-3) return `${(L / 1e-3).toFixed(6)} mH`;
    return `${(L / 1e-6).toFixed(6)} µH`;
  };

  const getResult = () => {
    if (!resistance && inductance && frequency) {
      const result = calculateResistance();
      return result
        ? `Resistance required: ${result}`
        : "Please enter valid values";
    } else if (!inductance && resistance && frequency) {
      const result = calculateInductance();
      return result
        ? `required inductance: ${result}`
        : "Please enter valid values";
    } else if (!frequency && resistance && inductance) {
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
                <span className="text-gray-500">{textUpgradeSimple}</span>
              )}
              {isPro && (
                <>
                  <p>Formula: Fc = R/(2π × L)</p>
                  <p>L = R /(2π × Fc)</p>
                  <p>R = 2πL × Fc</p>
                </>
              )}
            </pre>
          </div>
        </div>
      </div>
      <Image
        src={RCImg}
        alt="RL filter schematic"
        className="rounded-sm mx-auto"
      />
    </div>
  );
};

export default RL;
