import { useI18n } from "@/app/i18n/client";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
const SPEED_OF_LIGHT = 299_792_458; // m/s

const units = {
  frequency: [
    { label: "Hz", factor: 1 },
    { label: "kHz", factor: 1e3 },
    { label: "MHz", factor: 1e6 },
    { label: "GHz", factor: 1e9 },
  ],
  wavelength: [
    { label: "km", factor: 1000 },
    { label: "hm", factor: 100 },
    { label: "dam", factor: 10 },
    { label: "m", factor: 1 },
    { label: "dm", factor: 0.1 },
    { label: "cm", factor: 0.01 },
    { label: "mm", factor: 0.001 },
    { label: "um", factor: 0.000001 },
    { label: "nm", factor: 0.000000001 },
  ],
};
function Frequency() {
  const { t } = useI18n();
  const [frequency, setFrequency] = useState<number | "">("");
  const [freqUnit, setFreqUnit] = useState(units.frequency[0]);
  const [waveUnit, setWaveUnit] = useState(units.wavelength[0]);
  const [result, setResult] = useState<number | "">("");

  useEffect(() => {
    if (frequency !== "") {
      setResult(
        SPEED_OF_LIGHT / (frequency * freqUnit.factor) / waveUnit.factor,
      );
    }
  }, [frequency, freqUnit, waveUnit]);

  const handleFrequencyChange = (value: string) => {
    const freq = parseFloat(value);
    setFrequency(isNaN(freq) ? "" : freq);
  };

  return (
    <div className="w-full mx-auto p-6 bg-gray-100  rounded-sm">
      <h2 className="text-xl font-semibold mb-4">{t("Wavelength")}</h2>

      <div className="mb-4">
        <label className="block font-medium">{t("Frequency:")}</label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            value={frequency}
            onChange={(e) => handleFrequencyChange(e.target.value)}
            placeholder={t("Enter frequency")}
            className="border p-2 rounded w-full"
          />
          <select
            value={freqUnit.label}
            onChange={(e) =>
              setFreqUnit(
                units.frequency.find((u) => u.label === e.target.value)!,
              )
            }
            className="border p-2 rounded"
          >
            {units.frequency.map((u) => (
              <option key={u.label} value={u.label}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="my-4 p-4 bg-white border rounded-md text-center">
        <pre className="whitespace-pre-wrap font-bold text-center">
          {t("Result: {result} {label}", {
            result: result || "-",
            label: waveUnit.label,
          })}
        </pre>{" "}
        <select
          value={waveUnit.label}
          onChange={(e) =>
            setWaveUnit(
              units.wavelength.find((u) => u.label === e.target.value)!,
            )
          }
          className="border p-2 rounded"
        >
          {units.wavelength.map((u) => (
            <option key={u.label} value={u.label}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Frequency;
