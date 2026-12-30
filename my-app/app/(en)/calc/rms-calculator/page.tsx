"use client";
import { useI18n } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import rmscalc from "@/public/calculator_tension_rms.png";
import Image from "next/image";
export default function RmsCalculator() {
  const { t } = useI18n();
  const [voltage, setVoltage] = useState("");
  const [unit, setUnit] = useState("V");
  const [mode, setMode] = useState("Ueff"); // "Ueff" or "Umax"
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const convertToVolts = (value: number, unit: string) => {
    switch (unit) {
      case "mV":
        return value / 1000;
      case "kV":
        return value * 1000;
      default:
        return value;
    }
  };

  const compute = () => {
    const numericVoltage = parseFloat(voltage);
    if (isNaN(numericVoltage) || numericVoltage <= 0) {
      setResult(t("Error"));
      return;
    }

    const voltageInVolts = convertToVolts(numericVoltage, unit);
    const computedValue =
      mode === "Ueff"
        ? voltageInVolts / Math.sqrt(2)
        : voltageInVolts * Math.sqrt(2);
    setResult(`${computedValue.toFixed(2)} V`);
  };

  const clearAll = () => {
    setVoltage("");
    setResult(null);
  };

  return (
    <>
      <div className="p-6 max-w-md mx-auto mt-[100px] bg-gray-100 rounded-lg shadow-md space-y-4">
        <h1 className="text-xl font-semibold text-center">
          {t("RMS Calculator")}
        </h1>
        <Input
          type="number"
          placeholder="V"
          value={voltage}
          onChange={(e) => {
            setVoltage(e.target.value);
          }}
          className="w-full p-2 border rounded"
        />

        <div className="flex gap-4">
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="mV">mV</option>
            <option value="V">V</option>
            <option value="kV">kV</option>
          </select>
        </div>

        <div className="flex gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="mode"
              value="Ueff"
              checked={mode === "Ueff"}
              onChange={() => {
                setMode("Ueff");
              }}
            />
            <span>{t("Ueff")}</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="mode"
              value="Umax"
              checked={mode === "Umax"}
              onChange={() => {
                setMode("Umax");
              }}
            />
            <span>{t("Umax")}</span>
          </label>
        </div>
        <Button onClick={compute} className="w-full p-2 bg-gray-600 ">
          {t("Compute")}
        </Button>
        <Button onClick={clearAll} className="w-full p-2 bg-red-500">
          {t("Reset")}
        </Button>

        {result && (
          <div className="mt-4 p-4 bg-white border rounded-md text-center">
            <pre className="whitespace-pre-wrap font-bold text-center">
              {result}
            </pre>
          </div>
        )}
        <div className="flex justify-center">
          <Image src={rmscalc} alt="" className="rounded-md" />
        </div>
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
