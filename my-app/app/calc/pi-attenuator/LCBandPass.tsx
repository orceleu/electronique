import { useState } from "react";

const unitOptions = [
  { value: "H", label: "H (Henrys)" },
  { value: "mH", label: "mH (milliHenrys)" },
  { value: "µH", label: "µH (microHenrys)" },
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

const LCBandPass = () => {
  const [config, setConfig] = useState<"pi" | "t">("pi");

  // États pour les composants
  const [l1, setL1] = useState<string>("");
  const [l2, setL2] = useState<string>("");
  const [c1, setC1] = useState<string>("");
  const [c2, setC2] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");

  // États pour les unités
  const [l1Unit, setL1Unit] = useState<string>("µH");
  const [l2Unit, setL2Unit] = useState<string>("µH");
  const [c1Unit, setC1Unit] = useState<string>("nF");
  const [c2Unit, setC2Unit] = useState<string>("nF");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("kHz");

  // Conversion des unités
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

  // Fonctions de conversion pour l'affichage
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

  const convertFrequency = (f: number): string => {
    if (f >= 1e6) return `${(f / 1e6).toFixed(6)} MHz`;
    if (f >= 1e3) return `${(f / 1e3).toFixed(6)} kHz`;
    return `${f.toFixed(6)} Hz`;
  };

  // Calcul de la fréquence centrale pour configuration PI
  const calculatePiCenterFrequency = (): string | null => {
    if (!l1 || !c1) return null;

    const L1 = parseFloat(l1) * getInductanceMultiplier(l1Unit);
    const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit);

    if (L1 <= 0 || C1 <= 0) return null;

    const fc = 1 / (2 * Math.PI * Math.sqrt(L1 * C1));
    return convertFrequency(fc);
  };

  // Calcul de la fréquence centrale pour configuration T
  const calculateTCenterFrequency = (): string | null => {
    if (!l2 || !c2) return null;

    const L2 = parseFloat(l2) * getInductanceMultiplier(l2Unit);
    const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit);

    if (L2 <= 0 || C2 <= 0) return null;

    const fc = 1 / (2 * Math.PI * Math.sqrt(L2 * C2));
    return convertFrequency(fc);
  };

  const calculateCenterFrequency = (): string | null => {
    return config === "pi"
      ? calculatePiCenterFrequency()
      : calculateTCenterFrequency();
  };

  // Calcul des composants manquants
  const calculateMissingComponents = () => {
    if (frequency) {
      const fc = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);

      if (fc <= 0) return null;

      if (config === "pi" && !l1 && c1) {
        const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit);
        const L1 = 1 / (Math.pow(2 * Math.PI * fc, 2) * C1);
        return { l1: convertInductance(L1) };
      }
      // Ajouter d'autres cas similaires pour les autres composants...
    }
    return null;
  };

  const getResult = () => {
    const missing = calculateMissingComponents();
    const fc = calculateCenterFrequency();

    let result = "";

    if (missing?.l1) {
      result = `L1 nécessaire: ${missing.l1}`;
    }
    // Ajouter d'autres cas pour les composants manquants...
    else if (fc) {
      result = `Fréquence centrale (${config === "pi" ? "PI" : "T"}): ${fc}`;
    } else {
      result = "Laissez un champ vide pour calculer sa valeur";
    }

    return result;
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Filtre Passe-Bande LC</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Configuration
        </label>
        <select
          value={config}
          onChange={(e) => setConfig(e.target.value as "pi" | "t")}
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="pi">Configuration PI (L1C1L2)</option>
          <option value="t">Configuration T (C1L1C2)</option>
        </select>
      </div>

      {config === "pi" ? (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="col-span-1">
            <h3 className="font-medium mb-2">Branche Série (L1)</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Inductance L1
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={l1}
                  onChange={(e) => setL1(e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="L1"
                />
                <select
                  value={l1Unit}
                  onChange={(e) => setL1Unit(e.target.value)}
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
          </div>
          <div className="col-span-1">
            <h3 className="font-medium mb-2">Branche Parallèle (C1)</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Condensateur C1
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={c1}
                  onChange={(e) => setC1(e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="C1"
                />
                <select
                  value={c1Unit}
                  onChange={(e) => setC1Unit(e.target.value)}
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
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="col-span-1">
            <h3 className="font-medium mb-2">Branche Parallèle (L2)</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Inductance L2
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={l2}
                  onChange={(e) => setL2(e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="L2"
                />
                <select
                  value={l2Unit}
                  onChange={(e) => setL2Unit(e.target.value)}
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
          </div>
          <div className="col-span-1">
            <h3 className="font-medium mb-2">Branche Série (C2)</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Condensateur C2
              </label>
              <div className="flex">
                <input
                  type="number"
                  value={c2}
                  onChange={(e) => setC2(e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="C2"
                />
                <select
                  value={c2Unit}
                  onChange={(e) => setC2Unit(e.target.value)}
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
          </div>
        </div>
      )}

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Fréquence centrale
        </label>
        <div className="flex">
          <input
            type="number"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Fréquence"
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

      <div className="p-4 bg-blue-50 rounded-md">
        <p className="text-blue-800 font-medium">{getResult()}</p>
      </div>
    </div>
  );
};

export default LCBandPass;
