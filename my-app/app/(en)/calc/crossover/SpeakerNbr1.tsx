"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import zobel from "@/public/proCalc/zobel.png";
import lpad from "@/public/proCalc/L_pad.png";

import { useAuth } from "@/app/auth/context/AuthContext";
import { textUpgradeSimple } from "@/app/constKey/constKey";
import { Input } from "@/components/ui/input";
// Placeholder for useAuth and textUpgradeSimple as they are not available

// Type for the Zobel calculation result
type ZobelResult = {
  Rz: number; // in Ohms
  Cz: number; // in Farads
  Cz_uF: number; // in microFarads for better readability
};

// Function to calculate the Zobel with the updated formula
const calculateZobel = (
  speakerResistance: number, // Rs in Ohms
  speakerInductance: number, // Ls in Henry
): ZobelResult => {
  const Rz = 1.25 * speakerResistance;
  const Cz = speakerInductance / (Rz * Rz);
  const Cz_uF = Cz * 1e6;
  return {
    Rz,
    Cz,
    Cz_uF,
  };
};

// Type for the L-Pad calculation result (placeholder)
type LPadResult = {
  Rs1: number;
  Rs2: number;
};

// Placeholder function for L-Pad calculation
const calculateLPad = (
  speakerImpedance: number,
  attenuation: number,
): LPadResult => {
  const rs1 = speakerImpedance * (Math.pow(10, attenuation / 20) - 1);
  const rs2 = speakerImpedance / (1 - Math.pow(10, -attenuation / 20));
  return {
    Rs1: rs1,
    Rs2: rs2,
  };
};

// Main component, renamed to App for self-containment
const App = () => {
  const { t } = useI18n();
  // State for the selected calculation type
  const [calculationType, setCalculationType] = useState<"zobel" | "l_pad">(
    "zobel",
  );

  // States for Zobel calculator
  const [resistanceValue, setResistanceValue] = useState<string>("");
  const [resistanceUnit, setResistanceUnit] = useState<"ohms" | "kohms">(
    "ohms",
  );
  const [inductanceValue, setInductanceValue] = useState<string>("");
  const [inductanceUnit, setInductanceUnit] = useState<"mH" | "H">("mH");
  const [zobelResult, setZobelResult] = useState<ZobelResult | null>(null);

  // States for L-Pad calculator
  const [lpadImpedance, setLpadImpedance] = useState<string>("");
  const [lpadAttenuation, setLpadAttenuation] = useState<string>("");
  const [lpadResult, setLpadResult] = useState<LPadResult | null>(null);

  const [error, setError] = useState<string | null>(null);
  const { isPro } = useAuth();

  useEffect(() => {
    setError(null);

    if (calculationType === "zobel") {
      setZobelResult(null);
      if (resistanceValue === "" || inductanceValue === "") {
        return;
      }
      let rs = parseFloat(resistanceValue);
      let ls = parseFloat(inductanceValue);

      if (resistanceUnit === "kohms") {
        rs = rs * 1000;
      }
      if (inductanceUnit === "mH") {
        ls = ls / 1000;
      }

      if (isNaN(rs) || isNaN(ls) || rs <= 0 || ls <= 0) {
        setError(t("Please enter valid values"));
        return;
      }
      const calculationResult = calculateZobel(rs, ls);
      setZobelResult(calculationResult);
    } else if (calculationType === "l_pad") {
      setLpadResult(null);
      if (lpadImpedance === "" || lpadAttenuation === "") {
        return;
      }

      let impedance = parseFloat(lpadImpedance);
      let attenuation = parseFloat(lpadAttenuation);

      if (
        isNaN(impedance) ||
        isNaN(attenuation) ||
        impedance <= 0 ||
        attenuation < 0
      ) {
        setError(t("Please enter valid values"));
        return;
      }
      const calculationResult = calculateLPad(impedance, attenuation);
      setLpadResult(calculationResult);
    }
  }, [
    calculationType,
    resistanceValue,
    resistanceUnit,
    inductanceValue,
    inductanceUnit,
    lpadImpedance,
    lpadAttenuation,
  ]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-2 md:p-8 rounded-md w-full md:max-w-md">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          {t("Network Calculator")}
        </h2>
        {/* Radio buttons for selection */}
        <div className="flex justify-center gap-4 mb-8">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="calculatorType"
              value="zobel"
              checked={calculationType === "zobel"}
              onChange={() => setCalculationType("zobel")}
              className="form-radio text-emerald-600 h-4 w-4"
            />
            <span className="text-gray-700 font-medium">{t("Zobel")}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="calculatorType"
              value="l_pad"
              checked={calculationType === "l_pad"}
              onChange={() => setCalculationType("l_pad")}
              className="form-radio text-emerald-600 h-4 w-4"
            />
            <span className="text-gray-700 font-medium">{t("L-Pad")}</span>
          </label>
        </div>

        {/* --- UI for Zobel Network --- */}
        {calculationType === "zobel" && (
          <>
            <p className="text-center text-gray-600 mb-8">
              {t(
                "Calculate the resistance and capacitance for your speaker's Zobel circuit.",
              )}
            </p>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="resistance"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("Speaker Resistance (Rs)")}
                </label>
                <div className="flex items-center rounded-lg gap-2 overflow-hidden">
                  <Input
                    type="number"
                    id="resistance"
                    value={resistanceValue}
                    onChange={(e) => setResistanceValue(e.target.value)}
                    required
                    className="block w-full px-4 py-2 "
                    placeholder={t("Ex: 8")}
                  />
                  <select
                    value={resistanceUnit}
                    onChange={(e) =>
                      setResistanceUnit(e.target.value as "ohms" | "kohms")
                    }
                    className="p-2 border border-gray-300 rounded-r-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm"
                  >
                    <option value="ohms">{t("Ohms (Ω)")}</option>
                    <option value="kohms">{t("kOhms (kΩ)")}</option>
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="inductance"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("Speaker Inductance (Ls)")}
                </label>
                <div className="flex items-center rounded-lg gap-2 overflow-hidden">
                  <Input
                    type="number"
                    id="inductance"
                    value={inductanceValue}
                    onChange={(e) => setInductanceValue(e.target.value)}
                    required
                    className="block w-full"
                    placeholder={t("Ex: 0.5")}
                  />
                  <select
                    value={inductanceUnit}
                    onChange={(e) =>
                      setInductanceUnit(e.target.value as "mH" | "H")
                    }
                    className="p-2 border border-gray-300 rounded-r-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm"
                  >
                    <option value="mH">mH</option>
                    <option value="H">H</option>
                  </select>
                </div>
              </div>
            </div>
            {error && (
              <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
            )}
            {isPro ? (
              <>
                {zobelResult && (
                  <div className="my-4 p-4 bg-white border rounded-md text-center">
                    <h2 className="text-xl font-semibold text-emerald-600">
                      {t("Results")}
                    </h2>
                    <p className="mt-4 text-gray-700">
                      {rich(
                        t("<0>Zobel Resistance (Rz)</0> = <1>{2}</1> Ohms", {
                          2: zobelResult.Rz.toFixed(2),
                        }),
                        [
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                        ],
                      )}
                    </p>
                    <p className="mt-2 text-gray-700">
                      <span className="font-bold text-emerald-600">
                        {t("Zobel Capacitance (Cz)")}
                      </span>{" "}
                      ={" "}
                      <span className="font-bold text-emerald-600">
                        {zobelResult.Cz_uF.toFixed(2)}
                      </span>{" "}
                      µF
                      <span className="text-xs text-gray-500 ml-2">
                        {t("(or {2} F)", {
                          2: zobelResult.Cz.toExponential(2),
                        })}
                      </span>
                    </p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-gray-500 text-center">{textUpgradeSimple}</p>
            )}
            <Image
              src={zobel}
              alt={t("Zobel network")}
              className="rounded-sm mx-auto my-3"
            />
          </>
        )}

        {/* --- UI for L-Pad Network --- */}
        {calculationType === "l_pad" && (
          <>
            <p className="text-center text-gray-600 mb-8">
              {t(
                "Calculate the resistances for a passive L-Pad to attenuate your speaker.",
              )}
            </p>
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="lpadImpedance"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("Speaker Impedance (Ω)")}
                </label>
                <Input
                  type="number"
                  id="lpadImpedance"
                  value={lpadImpedance}
                  onChange={(e) => setLpadImpedance(e.target.value)}
                  required
                  className="block w-full px-4 py-2"
                  placeholder={t("Ex: 8")}
                />
              </div>
              <div>
                <label
                  htmlFor="lpadAttenuation"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("Desired Attenuation (dB)")}
                </label>
                <Input
                  type="number"
                  id="lpadAttenuation"
                  value={lpadAttenuation}
                  onChange={(e) => setLpadAttenuation(e.target.value)}
                  required
                  className="block w-full px-4 py-2 "
                  placeholder={t("Ex: 3")}
                />
              </div>
            </div>
            {error && (
              <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
            )}
            {isPro ? (
              <>
                {lpadResult && (
                  <div className="my-4 p-4 bg-white border rounded-md text-center">
                    <h2 className="text-xl font-semibold text-emerald-600">
                      {t("Results")}
                    </h2>
                    <p className="mt-4 text-gray-700">
                      {rich(
                        t("<0>Resistance 1 (Rs1)</0> = <1>{2}</1> Ohms", {
                          2: lpadResult.Rs1.toFixed(2),
                        }),
                        [
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                        ],
                      )}
                    </p>
                    <p className="mt-2 text-gray-700">
                      {rich(
                        t("<0>Resistance 2 (Rs2)</0> = <1>{2}</1> Ohms", {
                          2: lpadResult.Rs2.toFixed(2),
                        }),
                        [
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                          (c) => (
                            <span className="font-bold text-emerald-600">
                              {c}
                            </span>
                          ),
                        ],
                      )}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-gray-500 text-center">{textUpgradeSimple}</p>
            )}
            <Image
              src={lpad}
              alt={t("L-Pad network")}
              className="rounded-sm mx-auto my-3"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
