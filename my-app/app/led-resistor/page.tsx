"use client";
import { useState } from "react";

export default function LedResistorCalculator() {
  const [tensionAppliquer, setTensionAppliquer] = useState(0);
  const [nbrdeLed, setNbrdeLed] = useState(1);
  const [intensiteMa, setIntensiteMa] = useState(10);
  const [VTypeDeLed, setVTypeDeLed] = useState(1.8);
  const [checkTypeMontage, setCheckTypeMontage] = useState(true);
  const [result, setResult] = useState("-");

  const handleCompute = () => {
    if (tensionAppliquer <= 0) {
      setResult("Tension d'entrée invalide");
      return;
    }

    if (checkTypeMontage) {
      setResult(resultatFinalDeLed());
    } else {
      setResult(resultaFinaleLedParallele());
    }
  };

  const resultatFinalDeLed = () => {
    const voltsFinal = tensionAppliquer - nbrdeLed * VTypeDeLed;
    if (voltsFinal < 0) return "Tension de(s) LED(s) sup. à l'entrée";
    const resutlOhm = voltsFinal / (intensiteMa * 0.001);
    const nbreWatts = resutlOhm * (intensiteMa * 0.001 * (intensiteMa * 0.001));
    return `Série...\nRésistance: ~${resutlOhm.toFixed(
      2
    )} ohm\nDissipation de puissance: ~${nbreWatts.toFixed(4)} W`;
  };

  const resultaFinaleLedParallele = () => {
    const voltFinal = tensionAppliquer - VTypeDeLed;
    if (voltFinal < 0) return "Tension trop basse";
    const intensiteFinal = nbrdeLed * (intensiteMa * 0.001);
    const calculFinalLedPar = voltFinal / intensiteFinal;
    const nbredeWatts =
      calculFinalLedPar * (intensiteMa * 0.001 * (intensiteMa * 0.001));
    return `Parallèle...\nRésistance: ~${calculFinalLedPar.toFixed(
      2
    )} ohms\nDissipation de puissance: ~${nbredeWatts.toFixed(4)} W`;
  };

  return (
    <div className="p-4 w-full max-w-md mx-auto bg-white shadow-lg rounded-xl">
      <h2 className="text-xl font-bold mb-4">Calculateur de résistance LED</h2>
      <div className="space-y-2">
        <input
          type="number"
          placeholder="Tension appliquée (V)"
          value={tensionAppliquer}
          onChange={(e) => setTensionAppliquer(parseFloat(e.target.value) || 0)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Nombre de LED"
          value={nbrdeLed}
          onChange={(e) => setNbrdeLed(parseFloat(e.target.value) || 1)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Intensité (mA)"
          value={intensiteMa}
          onChange={(e) => setIntensiteMa(parseFloat(e.target.value) || 10)}
          className="w-full p-2 border rounded"
        />
        <select
          value={VTypeDeLed}
          onChange={(e) => setVTypeDeLed(parseFloat(e.target.value))}
          className="w-full p-2 border rounded"
        >
          <option value={1.8}>LED Rouge (1.8V)</option>
          <option value={3.6}>LED Bleue (3.6V)</option>
          <option value={3.5}>LED Verte (3.5V)</option>
          <option value={2.2}>LED Jaune (2.2V)</option>
          <option value={4.0}>LED Blanche (4.0V)</option>
          <option value={3.3}>LED 1W Blanche (3.3V)</option>
        </select>
        <div className="flex space-x-4">
          <label>
            <input
              type="radio"
              checked={checkTypeMontage}
              onChange={() => setCheckTypeMontage(true)}
            />
            Série
          </label>
          <label>
            <input
              type="radio"
              checked={!checkTypeMontage}
              onChange={() => setCheckTypeMontage(false)}
            />
            Parallèle
          </label>
        </div>
        <button
          onClick={handleCompute}
          className="w-full p-2 bg-blue-500 text-white rounded"
        >
          Calculer
        </button>
        <button
          onClick={() => {
            setTensionAppliquer(0);
            setNbrdeLed(1);
            setIntensiteMa(10);
            setResult("-");
          }}
          className="w-full p-2 bg-gray-500 text-white rounded"
        >
          Réinitialiser
        </button>
      </div>
      <div className="mt-4 p-2 border rounded text-center font-semibold">
        {result}
      </div>
    </div>
  );
}
