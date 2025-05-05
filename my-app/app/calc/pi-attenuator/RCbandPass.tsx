import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import RCImg from "@/public/calculateur_attenuateur_pi.png";
import { useAuth } from "@/app/auth/context/AuthContext";

const unitOptions = [
  { value: "Ω", label: "Ω " },
  { value: "kΩ", label: "kΩ " },
  { value: "MΩ", label: "MΩ " },
  { value: "F", label: "F " },
  { value: "mF", label: "mF " },
  { value: "µF", label: "µF " },
  { value: "nF", label: "nF " },
  { value: "pF", label: "pF " },
];

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const RCBandPass = () => {
  // États pour les composants
  const [r1, setR1] = useState<string>("");
  const [r2, setR2] = useState<string>("");
  const [c1, setC1] = useState<string>("");
  const [c2, setC2] = useState<string>("");
  const [frequency, setFrequency] = useState<string>("");

  // États pour les unités
  const [r1Unit, setR1Unit] = useState<string>("kΩ");
  const [r2Unit, setR2Unit] = useState<string>("kΩ");
  const [c1Unit, setC1Unit] = useState<string>("µF");
  const [c2Unit, setC2Unit] = useState<string>("µF");
  const [frequencyUnit, setFrequencyUnit] = useState<string>("Hz");
  const { isPro } = useAuth();

  // Conversion des unités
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

  // Fonctions de conversion pour l'affichage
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

  const convertFrequency = (f: number): string => {
    if (f >= 1e6) return `${(f / 1e6).toFixed(6)} MHz`;
    if (f >= 1e3) return `${(f / 1e3).toFixed(6)} kHz`;
    return `${f.toFixed(6)} Hz`;
  };

  // Calcul de la fréquence centrale
  const calculateCenterFrequency = (): string | null => {
    if (!r1 || !r2 || !c1 || !c2) return null;

    const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit);
    const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit);
    const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit);
    const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit);

    if (R1 <= 0 || R2 <= 0 || C1 <= 0 || C2 <= 0) return null;

    const fLow = 1 / (2 * Math.PI * R1 * C1);
    const fHigh = 1 / (2 * Math.PI * R2 * C2);

    if (fHigh <= fLow) {
      alert(
        "For a band-pass filter to work correctly, the high cutoff frequency must be greater than the low cutoff frequency. Otherwise, no frequencies will be allowed to pass."
      );
      return null;
    } // Filtre invalide : bande passante négative ou nulle

    const fc = 1 / (2 * Math.PI * Math.sqrt(R1 * R2 * C1 * C2));
    return `${convertFrequency(fc)}\nFhigh:${fHigh}\nFlow:${fLow}`;
  };

  // Calcul de la largeur de bande
  const calculateBandwidth = (): string | null => {
    if (!r1 || !r2 || !c1 || !c2) return null;

    const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit);
    const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit);
    const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit);
    const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit);

    if (R1 <= 0 || R2 <= 0 || C1 <= 0 || C2 <= 0) return null;
    const fLow = 1 / (2 * Math.PI * R1 * C1);
    const fHigh = 1 / (2 * Math.PI * R2 * C2);

    if (fHigh <= fLow) return null;
    // Filtre invalide : bande passante négative ou nulle
    const bw = 1 / (2 * Math.PI * R1 * C1) + 1 / (2 * Math.PI * R2 * C2);
    return convertFrequency(fHigh - fLow);
  };

  // Calcul des composants manquants
  const calculateMissingComponents = () => {
    if (frequency) {
      const fc = parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit); // Fréquence centrale en Hz

      if (fc <= 0) return null;

      // Si un seul composant est manquant, on peut le calculer en faisant des hypothèses
      // (ceci est une simplification pour l'interface utilisateur)

      // Cas où R1 est manquant
      if (!r1 && r2 && c1 && c2) {
        console.log("calculate r1");
        const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit); // Résistance R2
        const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit); // Capacité C1
        const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit); // Capacité C2

        // Formule pour calculer R1
        const R1 = 1 / (Math.pow(2 * Math.PI * fc, 2) * R2 * C1 * C2);
        const fLow = 1 / (2 * Math.PI * R1 * C1);
        const fHigh = 1 / (2 * Math.PI * R2 * C2);

        if (fHigh <= fLow) {
          alert(
            "For a band-pass filter to work correctly, the high cutoff frequency must be greater than the low cutoff frequency. Otherwise, no frequencies will be allowed to pass."
          );
          return null;
        } // Filtre invalide : bande passante négative ou nulle
        return { r1: convertResistance(R1) }; // Conversion de R1 en unité appropriée
      }

      // Cas où R2 est manquant
      else if (!r2 && r1 && c1 && c2) {
        console.log("calculate r2");
        const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit); // Résistance R1
        const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit); // Capacité C1
        const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit); // Capacité C2

        // Formule pour calculer R2
        const R2 = 1 / (Math.pow(2 * Math.PI * fc, 2) * R1 * C1 * C2);
        const fLow = 1 / (2 * Math.PI * R1 * C1);
        const fHigh = 1 / (2 * Math.PI * R2 * C2);

        if (fHigh <= fLow) {
          alert(
            "For a band-pass filter to work correctly, the high cutoff frequency must be greater than the low cutoff frequency. Otherwise, no frequencies will be allowed to pass."
          );
          return null;
        } // Filtre invalide : bande passante négative ou nulle
        return { r2: convertResistance(R2) }; // Conversion de R2 en unité appropriée
      }

      // Cas où C1 est manquant
      else if (!c1 && r2 && r1 && c2) {
        console.log("calculate c1");
        const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit); // Résistance R2
        const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit); // Résistance R1
        const C2 = parseFloat(c2) * getCapacitanceMultiplier(c2Unit); // Capacité C2

        // Formule pour calculer C1
        const C1 = 1 / (Math.pow(2 * Math.PI * fc, 2) * R2 * R1 * C2);
        console.log(C1);
        const fLow = 1 / (2 * Math.PI * R1 * C1);
        const fHigh = 1 / (2 * Math.PI * R2 * C2);

        if (fHigh <= fLow) {
          alert(
            "For a band-pass filter to work correctly, the high cutoff frequency must be greater than the low cutoff frequency. Otherwise, no frequencies will be allowed to pass."
          );
          return null;
        } // Filtre invalide : bande passante négative ou nulle
        return { c1: convertCapacitance(C1) }; // Conversion de C1 en unité appropriée
      }

      // Cas où C2 est manquant
      else if (!c2 && r2 && r1 && c1) {
        console.log("calculate c2");
        const R2 = parseFloat(r2) * getResistanceMultiplier(r2Unit); // Résistance R2
        const R1 = parseFloat(r1) * getResistanceMultiplier(r1Unit); // Résistance R1
        const C1 = parseFloat(c1) * getCapacitanceMultiplier(c1Unit); // Capacité C1

        // Formule pour calculer C2
        const C2 = 1 / (Math.pow(2 * Math.PI * fc, 2) * R2 * R1 * C1);
        console.log(C2);
        const fLow = 1 / (2 * Math.PI * R1 * C1);
        const fHigh = 1 / (2 * Math.PI * R2 * C2);

        if (fHigh <= fLow) {
          alert(
            "For a band-pass filter to work correctly, the high cutoff frequency must be greater than the low cutoff frequency. Otherwise, no frequencies will be allowed to pass."
          );
          return null;
        } // Filtre invalide : bande passante négative ou nulle
        return { c2: convertCapacitance(C2) }; // Conversion de C2 en unité appropriée
      }

      // Ajouter d'autres cas similaires pour les autres composants...
    }
    return null;
  };

  const getResult = () => {
    const missing = calculateMissingComponents();
    const fc = calculateCenterFrequency();
    const bw = calculateBandwidth();

    let result = "";

    if (missing?.r1) {
      result = `R1 required: ${missing.r1}`;
    } else if (missing?.r2) {
      result = `R2 required: ${missing.r2}`;
    } else if (missing?.c1) {
      result = `C1 required: ${missing.c1}`;
    } else if (missing?.c2) {
      result = `C2 required: ${missing.c2}`;
    }
    // Ajouter d'autres cas pour les composants manquants...
    else if (fc && bw) {
      result = `Center frequency: ${fc}\nBandwidth: ${bw}`;
    } else {
      result = "-";
    }

    return result;
  };

  return (
    <div className="p-2 bg-gray-100 rounded-sm">
      <h2 className="text-lg font-semibold mb-4">RC Band-Pass Filter</h2>
      <p className="text-sm text-gray-600 mb-4">
        Configuration: High-pass (R1C1) + Low-pass (R2C2)
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Passe-haut section */}
        <div className="col-span-1">
          <h3 className="font-medium mb-2">High-pass Section (R1C1)</h3>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resistor R1
            </label>
            <div className="flex gap-1">
              <Input
                type="number"
                value={r1}
                onChange={(e) => setR1(e.target.value)}
                placeholder="R1"
              />
              <select
                value={r1Unit}
                onChange={(e) => setR1Unit(e.target.value)}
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
              Capacitor C1
            </label>
            <div className="flex gap-1">
              <Input
                type="number"
                value={c1}
                onChange={(e) => setC1(e.target.value)}
                placeholder="C1"
              />
              <select
                value={c1Unit}
                onChange={(e) => setC1Unit(e.target.value)}
                className="p-2 border border-gray-300 rounded-r-md "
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

        {/* Passe-bas section */}
        <div className="col-span-1 ">
          <h3 className="font-medium mb-2">Low-pass section (R2C2)</h3>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resistor R2
            </label>
            <div className="flex gap-1">
              <Input
                type="number"
                value={r2}
                onChange={(e) => setR2(e.target.value)}
                placeholder="R2"
              />
              <select
                value={r2Unit}
                onChange={(e) => setR2Unit(e.target.value)}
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
              Capacitor C2
            </label>
            <div className="flex gap-1">
              <Input
                type="number"
                value={c2}
                onChange={(e) => setC2(e.target.value)}
                placeholder="C2"
              />
              <select
                value={c2Unit}
                onChange={(e) => setC2Unit(e.target.value)}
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

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Center frequency
        </label>
        <div className="flex  gap-1">
          <Input
            type="number"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            placeholder="Frequency"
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
                <>
                  <p>Update to see result</p>
                </>
              )}
            </pre>
          </div>
        </div>
      </div>
      <Image src={RCImg} alt="" className="rounded-sm mx-auto" />
    </div>
  );
};

export default RCBandPass;
