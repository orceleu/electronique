"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { textUpgradeSimple } from "@/app/constKey/constKey";

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
  { value: "GHz", label: "GHz" },
];

const lengthUnitOptions = [
  { value: "m", label: "m" },
  { value: "cm", label: "cm" },
  { value: "mm", label: "mm" },
  { value: "km", label: "km" },
  { value: "ft", label: "ft" },
  { value: "in", label: "in" },
];

const DipoleCalculator = () => {
  const { t } = useI18n();
  const [frequency, setFrequency] = useState<string>("");
  const [wavelength, setWavelength] = useState<string>("");
  const [conductorDiameter, setConductorDiameter] = useState<string>("2");
  const [useAdjustmentFactor, setUseAdjustmentFactor] =
    useState<boolean>(false);
  const [frequencyUnit, setFrequencyUnit] = useState<string>("MHz");
  const [lengthUnit, setLengthUnit] = useState<string>("m");
  // Vitesse de la lumière en m/s
  const speedOfLight = 299792458;

  // Calcul des valeurs dérivées
  const calculateValues = () => {
    if (frequency && !wavelength) {
      const freqInHz =
        parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit);
      const calculatedWavelength = speedOfLight / freqInHz;
      setWavelength(calculatedWavelength.toFixed(6));
    } else if (!frequency && wavelength) {
      const waveInMeters = parseFloat(wavelength);
      const calculatedFrequency = speedOfLight / waveInMeters;
      // Trouver la meilleure unité pour afficher
      const bestUnit = getBestFrequencyUnit(calculatedFrequency);
      setFrequency(
        (calculatedFrequency / getFrequencyMultiplier(bestUnit)).toFixed(6),
      );
      setFrequencyUnit(bestUnit);
    }
  };

  const getFrequencyMultiplier = (unit: string): number => {
    switch (unit) {
      case "Hz":
        return 1;
      case "kHz":
        return 1000;
      case "MHz":
        return 1000000;
      case "GHz":
        return 1000000000;
      default:
        return 1;
    }
  };

  const getLengthMultiplier = (unit: string): number => {
    switch (unit) {
      case "m":
        return 1;
      case "cm":
        return 100;
      case "mm":
        return 1000;
      case "km":
        return 0.001;
      case "ft":
        return 3.28084;
      case "in":
        return 39.3701;
      default:
        return 1;
    }
  };

  const getBestFrequencyUnit = (freqInHz: number): string => {
    if (freqInHz >= 1000000000) return "GHz";
    if (freqInHz >= 1000000) return "MHz";
    if (freqInHz >= 1000) return "kHz";
    return "Hz";
  };

  // Calcul du facteur d'ajustement K
  const calculateAdjustmentFactor = (): number => {
    if (!wavelength || !conductorDiameter) return 1;

    const halfWavelength = parseFloat(wavelength) * 0.5;
    const diameter = parseFloat(conductorDiameter);
    const R = halfWavelength / diameter;

    // Formule simplifiée pour K
    const k =
      0.9787 - 11.86497 / Math.pow(1 + Math.pow(R / 0.000449, 1.7925), 0.3);
    return k;
  };

  useEffect(() => {
    calculateValues();
  }, [frequency, wavelength, frequencyUnit]);

  // Calcul des longueurs d'antenne
  const getAntennaLength = (fraction: number): string => {
    if (!wavelength) return "-";

    const waveInMeters = parseFloat(wavelength);
    let length = waveInMeters * fraction;

    if (useAdjustmentFactor && fraction === 0.5) {
      const k = calculateAdjustmentFactor();
      length =
        (0.5 * k * speedOfLight) /
        (parseFloat(frequency) * getFrequencyMultiplier(frequencyUnit));
    }

    const convertedLength = length * getLengthMultiplier(lengthUnit);
    return convertedLength.toFixed(6);
  };

  const halfWaveLength = getAntennaLength(0.5);
  const quarterWaveLength = getAntennaLength(0.25);
  const adjustmentFactor = calculateAdjustmentFactor();

  return (
    <>
      <br />
      <br />
      <br />
      <div className="p-4 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4 text-center">
          {t("Dipole Calculator")}
        </h1>

        <div className="space-y-4">
          {/* Fréquence */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("Frequency")}
            </label>
            <div className="flex">
              <Input
                type="number"
                value={frequency}
                onChange={(e) => {
                  setFrequency(e.target.value);
                  if (e.target.value) setWavelength("");
                }}
                placeholder={t("Leave blank to calculate")}
              />
              <select
                value={frequencyUnit}
                onChange={(e) => setFrequencyUnit(e.target.value)}
                className="ml-2 p-2 border rounded-md"
              >
                {frequencyUnitOptions.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Longueur d'onde */}
          <div>
            <label className="block text-sm font-medium mb-1">
              {t("Wavelength")}
            </label>
            <div className="flex">
              <Input
                type="number"
                value={wavelength}
                onChange={(e) => {
                  setWavelength(e.target.value);
                  if (e.target.value) setFrequency("");
                }}
                placeholder={t("Leave blank to calculate")}
              />
              <select
                value={lengthUnit}
                onChange={(e) => setLengthUnit(e.target.value)}
                className="ml-2 p-2 border rounded-md"
              >
                {lengthUnitOptions.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Options avancées */}
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={useAdjustmentFactor}
                onChange={(e) => setUseAdjustmentFactor(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm font-medium">
                {t("Adjustment factor")}
              </span>
            </label>

            {useAdjustmentFactor && (
              <div className="mt-2">
                <label className="block text-sm font-medium mb-1">
                  {t("Dipole conductor diameter (mm)")}
                </label>
                <Input
                  type="number"
                  value={conductorDiameter}
                  onChange={(e) => setConductorDiameter(e.target.value)}
                  step="0.1"
                  min="0.1"
                />
                <p className="text-[9px]">
                  {t(
                    "The factor that depends on the wavelength and the diameter of the dipole",
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Résultats */}

          <div className="mt-6 space-y-2">
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium">
                {rich(
                  t("Wavelength <0>{lengthUnit}</0>", {
                    lengthUnit: wavelength
                      ? `${(
                          parseFloat(wavelength) *
                          getLengthMultiplier(lengthUnit)
                        ).toFixed(6)} ${lengthUnit}`
                      : "-",
                  }),
                  [(c) => <span className="font-bold">{c}</span>],
                )}
              </p>
            </div>
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium">
                {rich(
                  t("Frequency: <0>{frequencyUnit}</0>", {
                    frequencyUnit: frequency
                      ? `${frequency} ${frequencyUnit}`
                      : "-",
                  }),
                  [(c) => <span className="font-bold">{c}</span>],
                )}
              </p>
            </div>
            {useAdjustmentFactor && (
              <div className="p-3 bg-purple-50 rounded-md">
                <p className="font-medium">
                  {rich(
                    t("Adjustment factor (K): <0>{6}</0>", {
                      6: adjustmentFactor.toFixed(6),
                    }),
                    [(c) => <span className="font-bold">{c}</span>],
                  )}
                </p>
              </div>
            )}
            <div className="p-3 bg-blue-50 rounded-md">
              <p className="font-medium">
                {rich(
                  t("1/2 wavelength: <0>{halfWaveLength} {lengthUnit}</0>", {
                    halfWaveLength,
                    lengthUnit,
                  }),
                  [(c) => <span className="font-bold">{c}</span>],
                )}
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-md">
              <p className="font-medium">
                {rich(
                  t("1/4 wavelength: <0>{quarterWaveLength} {lengthUnit}</0>", {
                    quarterWaveLength,
                    lengthUnit,
                  }),
                  [(c) => <span className="font-bold">{c}</span>],
                )}
              </p>
            </div>
          </div>
        </div>
      </div>{" "}
      <br />
      <br />
      <br />
    </>
  );
};

export default DipoleCalculator;
/*

          <div className="mt-4 text-sm text-gray-600">
            <p>Formules:</p>
            <ul className="list-disc pl-5">
              <li>λ = c / f</li>
              <li>f = c / λ</li>
              {useAdjustmentFactor ? (
                <li>1/2 onde = 0.5 × k × c / f (avec facteur d'ajustement)</li>
              ) : (
                <li>1/2 onde = λ × 0.5</li>
              )}
              <li>1/4 onde = λ × 0.25</li>
              {useAdjustmentFactor && (
                <li>
                  k = 0.9787 − [(11.86497 / (1 + (R/0.000449)<sup>1.7925</sup>)
                  <sup>0.3</sup>)]
                </li>
              )}
            </ul>
            <p className="mt-2">Où c = vitesse de la lumière (299792458 m/s)</p>
            {useAdjustmentFactor && (
              <p className="mt-1">
                Où R = ½ longueur d'onde / diamètre du conducteur
              </p>
            )}
          </div>

*/
