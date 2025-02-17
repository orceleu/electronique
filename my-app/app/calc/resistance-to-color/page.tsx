"use client";
import { useState } from "react";

const colorMap: Record<string, { color: string; name: string }> = {
  "0": { color: "#0B0303", name: "Black" },
  "1": { color: "#4C1A0B", name: "Brown" },
  "2": { color: "#F60202", name: "Red" },
  "3": { color: "#FF5722", name: "Orange" },
  "4": { color: "#FFC107", name: "Yellow" },
  "5": { color: "#0CF115", name: "Green" },
  "6": { color: "#0228FA", name: "Blue" },
  "7": { color: "#D703FB", name: "Purple" },
  "8": { color: "#9C9A9A", name: "Gray" },
  "9": { color: "#FDFBFB", name: "White" },
};

const unitMultipliers: any = { Ω: 1, KΩ: 1000, MΩ: 1000000 };
const toleranceColors: any = {
  "±20%": "#E2E6E5",
  "±10%": "#8A8989",
  "±5%": "#B18603",
};

export default function ResistorCalculatorColor() {
  const [resistance, setResistance] = useState("");
  const [unit, setUnit] = useState("Ω");
  const [tolerance, setTolerance] = useState("±20%");
  const [bands, setBands] = useState<string[]>([
    "#FFFFFF",
    "#FFFFFF",
    "#FFFFFF",
    "#FFFFFF",
  ]);

  const computeColors = () => {
    if (!resistance) return;

    const resistanceValue = parseFloat(resistance) * unitMultipliers[unit];
    const digits = resistanceValue.toString().replace(/\D/g, "");
    if (digits.length < 2) return;

    const band1 = colorMap[digits[0]]?.color || "#FFFFFF";
    const band2 = colorMap[digits[1]]?.color || "#FFFFFF";
    const band3 =
      Object.values(colorMap)[Math.min(digits.length - 2, 9)]?.color ||
      "#FFFFFF";
    const band4 = toleranceColors[tolerance] || "#FFFFFF";

    setBands([band1, band2, band3, band4]);
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg w-96">
      <input
        type="text"
        value={resistance}
        onChange={(e) => setResistance(e.target.value)}
        placeholder="Enter resistance"
        className="p-2 border rounded w-full"
      />
      <select
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
        className="mt-2 p-2 border rounded w-full"
      >
        {Object.keys(unitMultipliers).map((u) => (
          <option key={u} value={u}>
            {u}
          </option>
        ))}
      </select>
      <select
        value={tolerance}
        onChange={(e) => setTolerance(e.target.value)}
        className="mt-2 p-2 border rounded w-full"
      >
        {Object.keys(toleranceColors).map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <button
        onClick={computeColors}
        className="mt-4 p-2 bg-blue-500 text-white rounded w-full"
      >
        Compute
      </button>
      <div className="mt-4 flex space-x-2">
        {bands.map((color, index) => (
          <div
            key={index}
            className="w-8 h-16 rounded"
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>
    </div>
  );
}
