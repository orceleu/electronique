"use client";
import { useState, useEffect } from "react";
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

export default function FrequencyConverter() {
  const [frequency, setFrequency] = useState<number | "">("");
  const [wavelength, setWavelength] = useState<number | "">("");
  const [freqUnit, setFreqUnit] = useState(units.frequency[0]);
  const [waveUnit, setWaveUnit] = useState(units.wavelength[0]);
  const [result, setResult] = useState<number | "">("");

  useEffect(() => {
    if (frequency !== "") {
      setResult(
        SPEED_OF_LIGHT / (frequency * freqUnit.factor) / waveUnit.factor
      );
    }
  }, [frequency, freqUnit, waveUnit]);

  useEffect(() => {
    if (wavelength !== "") {
      setResult(
        SPEED_OF_LIGHT / (wavelength * waveUnit.factor) / freqUnit.factor
      );
    }
  }, [wavelength, freqUnit, waveUnit]);

  const handleFrequencyChange = (value: string) => {
    const freq = parseFloat(value);
    setFrequency(isNaN(freq) ? "" : freq);
  };

  const handleWavelengthChange = (value: string) => {
    const wave = parseFloat(value);
    setWavelength(isNaN(wave) ? "" : wave);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-semibold mb-4">
        Convertisseur de Fréquence & Longueur d'Onde
      </h2>

      <div className="mb-4">
        <label className="block font-medium">Fréquence</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={frequency}
            onChange={(e) => handleFrequencyChange(e.target.value)}
            placeholder="Entrez la fréquence"
            className="border p-2 rounded w-full"
          />
          <select
            value={freqUnit.label}
            onChange={(e) =>
              setFreqUnit(
                units.frequency.find((u) => u.label === e.target.value)!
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

      <div className="mb-4">
        <label className="block font-medium">Longueur d'Onde</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={wavelength}
            onChange={(e) => handleWavelengthChange(e.target.value)}
            placeholder="Entrez la longueur d'onde"
            className="border p-2 rounded w-full"
          />
          <select
            value={waveUnit.label}
            onChange={(e) =>
              setWaveUnit(
                units.wavelength.find((u) => u.label === e.target.value)!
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
      <div className="my-4 p-4 bg-white border rounded-md text-center">
        <pre className="whitespace-pre-wrap font-bold text-center">
          Result: {result || "-"} {wavelength ? freqUnit.label : waveUnit.label}
        </pre>
      </div>
    </div>
  );
}
