import { useAuth } from "@/app/auth/context/AuthContext";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import LCimg from "@/public/proCalc/calc_lc_bandPassF.png";
import Image from "next/image";
const unitOptions = [
  { value: "H", label: "H" },
  { value: "mH", label: "mH" },
  { value: "µH", label: "µH" },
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

const LCBandPass = () => {
  // États pour les composants High-Pass
  const [hpL, setHpL] = useState<string>("");
  const [hpC, setHpC] = useState<string>("");
  const [hpFc, setHpFc] = useState<string>("");

  // États pour les composants Low-Pass
  const [lpL, setLpL] = useState<string>("");
  const [lpC, setLpC] = useState<string>("");
  const [lpFc, setLpFc] = useState<string>("");

  // États pour les unités
  const [hpLUnit, setHpLUnit] = useState<string>("µH");
  const [hpCUnit, setHpCUnit] = useState<string>("µF");
  const [lpLUnit, setLpLUnit] = useState<string>("µH");
  const [lpCUnit, setLpCUnit] = useState<string>("µF");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("kHz");
  const { isPro } = useAuth();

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

  // Calculs pour la section High-Pass
  const calculateHpFrequency = (): string | null => {
    if (!hpL || !hpC) return null;

    const L = parseFloat(hpL) * getInductanceMultiplier(hpLUnit);
    const C = parseFloat(hpC) * getCapacitanceMultiplier(hpCUnit);

    if (L <= 0 || C <= 0) return null;

    const fc = 1 / (2 * Math.PI * Math.sqrt(L * C));
    return convertFrequency(fc);
  };

  const calculateHpInductance = (): string | null => {
    if (!hpFc || !hpC) return null;

    const fc = parseFloat(hpFc) * getFrequencyMultiplier(frequencyUnit);
    const C = parseFloat(hpC) * getCapacitanceMultiplier(hpCUnit);

    if (fc <= 0 || C <= 0) return null;

    const L = 1 / (Math.pow(2 * Math.PI * fc, 2) * C);
    return convertInductance(L);
  };

  const calculateHpCapacitance = (): string | null => {
    if (!hpFc || !hpL) return null;

    const fc = parseFloat(hpFc) * getFrequencyMultiplier(frequencyUnit);
    const L = parseFloat(hpL) * getInductanceMultiplier(hpLUnit);

    if (fc <= 0 || L <= 0) return null;

    const C = 1 / (Math.pow(2 * Math.PI * fc, 2) * L);
    return convertCapacitance(C);
  };

  // Calculs pour la section Low-Pass
  const calculateLpFrequency = (): string | null => {
    if (!lpL || !lpC) return null;

    const L = parseFloat(lpL) * getInductanceMultiplier(lpLUnit);
    const C = parseFloat(lpC) * getCapacitanceMultiplier(lpCUnit);

    if (L <= 0 || C <= 0) return null;

    const fc = 1 / (2 * Math.PI * Math.sqrt(L * C));
    return convertFrequency(fc);
  };

  const calculateLpInductance = (): string | null => {
    if (!lpFc || !lpC) return null;

    const fc = parseFloat(lpFc) * getFrequencyMultiplier(frequencyUnit);
    const C = parseFloat(lpC) * getCapacitanceMultiplier(lpCUnit);

    if (fc <= 0 || C <= 0) return null;

    const L = 1 / (Math.pow(2 * Math.PI * fc, 2) * C);
    return convertInductance(L);
  };

  const calculateLpCapacitance = (): string | null => {
    if (!lpFc || !lpL) return null;

    const fc = parseFloat(lpFc) * getFrequencyMultiplier(frequencyUnit);
    const L = parseFloat(lpL) * getInductanceMultiplier(lpLUnit);

    if (fc <= 0 || L <= 0) return null;

    const C = 1 / (Math.pow(2 * Math.PI * fc, 2) * L);
    return convertCapacitance(C);
  };

  // Calcul de la bande passante
  const calculateBandwidth = (): string | null => {
    const hpFcValue = hpFc
      ? parseFloat(hpFc) * getFrequencyMultiplier(frequencyUnit)
      : null;
    const lpFcValue = lpFc
      ? parseFloat(lpFc) * getFrequencyMultiplier(frequencyUnit)
      : null;

    if (hpFcValue && lpFcValue && hpFcValue < lpFcValue) {
      const bw = lpFcValue - hpFcValue;
      return convertFrequency(bw);
    }
    return null;
  };

  // Gestion des résultats
  const getHpResult = () => {
    if (!hpFc && hpL && hpC) {
      const result = calculateHpFrequency();
      return result ? `Fc High-Pass: ${result}` : "Valeurs invalides";
    } else if (!hpL && hpFc && hpC) {
      const result = calculateHpInductance();
      return result ? `L High-Pass: ${result}` : "Valeurs invalides";
    } else if (!hpC && hpFc && hpL) {
      const result = calculateHpCapacitance();
      return result ? `C High-Pass: ${result}` : "Valeurs invalides";
    }
    return "Laissez un champ vide pour calculer";
  };

  const getLpResult = () => {
    if (!lpFc && lpL && lpC) {
      const result = calculateLpFrequency();
      return result ? `Fc Low-Pass: ${result}` : "Valeurs invalides";
    } else if (!lpL && lpFc && lpC) {
      const result = calculateLpInductance();
      return result ? `L Low-Pass: ${result}` : "Valeurs invalides";
    } else if (!lpC && lpFc && lpL) {
      const result = calculateLpCapacitance();
      return result ? `C Low-Pass: ${result}` : "Valeurs invalides";
    }
    return "Laissez un champ vide pour calculer";
  };

  return (
    <div className="space-y-8">
      <h2 className="text-xl font-bold text-center">
        Filtre Passe-Bande LC (High-Pass + Low-Pass)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section High-Pass */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-blue-600">
            Section High-Pass(L1 C1)
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Inductance (L1)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={hpL}
                  onChange={(e) => setHpL(e.target.value)}
                  placeholder="L"
                />
                <select
                  value={hpLUnit}
                  onChange={(e) => setHpLUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacité (C2)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={hpC}
                  onChange={(e) => setHpC(e.target.value)}
                  placeholder="C"
                />
                <select
                  value={hpCUnit}
                  onChange={(e) => setHpCUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fréquence de coupure (Fc1)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={hpFc}
                  onChange={(e) => setHpFc(e.target.value)}
                  placeholder="Fc"
                />
                <select
                  value={frequencyUnit}
                  onChange={(e) => setFrequencyUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
                >
                  {frequencyUnitOptions.map((unit) => (
                    <option key={unit.value} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isPro ? (
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="text-blue-800 text-sm">{getHpResult()}</p>
              </div>
            ) : (
              <p className="text-gray-500 text-center">-</p>
            )}
          </div>
        </div>

        {/* Section Low-Pass */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-green-600">
            Section Low-Pass(L2 C2)
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Inductance (L2)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={lpL}
                  onChange={(e) => setLpL(e.target.value)}
                  placeholder="L"
                />
                <select
                  value={lpLUnit}
                  onChange={(e) => setLpLUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacité (C2)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={lpC}
                  onChange={(e) => setLpC(e.target.value)}
                  placeholder="C"
                />
                <select
                  value={lpCUnit}
                  onChange={(e) => setLpCUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fréquence de coupure (Fc2)
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={lpFc}
                  onChange={(e) => setLpFc(e.target.value)}
                  placeholder="Fc"
                />
                <select
                  value={frequencyUnit}
                  onChange={(e) => setFrequencyUnit(e.target.value)}
                  className="p-2 border border-gray-300 rounded-r-md focus:ring-blue-500 focus:border-blue-500"
                >
                  {frequencyUnitOptions.map((unit) => (
                    <option key={unit.value} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isPro ? (
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="text-blue-800 text-sm">{getLpResult()}</p>
              </div>
            ) : (
              <p className="text-gray-500 text-center">-</p>
            )}
          </div>
        </div>
      </div>

      {/* Résultat global */}
      <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 className="text-lg font-semibold mb-2 text-purple-700">
          Caractéristiques du filtre passe-bande
        </h3>
        <div>
          {isPro ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">
                  Fréquence de coupure basse (High-Pass):
                </p>
                <p className="font-medium">
                  {hpFc ? `${hpFc} ${frequencyUnit}` : "Non calculée"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  Fréquence de coupure haute (Low-Pass):
                </p>
                <p className="font-medium">
                  {lpFc ? `${lpFc} ${frequencyUnit}` : "Non calculée"}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600">Bande passante:</p>
                <p className="font-medium">
                  {calculateBandwidth() ||
                    "Calcul impossible (vérifiez les fréquences)"}
                </p>
              </div>
            </div>
          ) : (
            <span className="text-gray-500">Upgrade to PRO to see results</span>
          )}
        </div>

        {hpFc && lpFc && parseFloat(hpFc) >= parseFloat(lpFc) && (
          <p className="mt-2 text-sm text-red-600">
            Attention: La fréquence High-Pass doit être inférieure à la
            fréquence Low-Pass
          </p>
        )}
      </div>

      <div className="mt-4 p-3 bg-yellow-50 rounded-md border border-yellow-200">
        <h4 className="text-sm font-medium text-yellow-800 mb-1">Note:</h4>
        <p className="text-xs text-yellow-700">
          Ce filtre passe-bande est constitué d'une cascade High-Pass suivie
          d'un Low-Pass. La fréquence de coupure du High-Pass doit être
          inférieure à celle du Low-Pass. Laissez un champ vide dans chaque
          section pour calculer sa valeur.
        </p>
      </div>
      <Image
        src={LCimg}
        alt="LC Band-Pass Filter Diagram"
        className="rounded-sm mx-auto"
      />
    </div>
  );
};

export default LCBandPass;
