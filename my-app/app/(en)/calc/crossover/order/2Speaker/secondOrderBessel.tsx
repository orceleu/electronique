import { useI18n } from "@/app/i18n/client";
import { useState } from "react";
import Head from "next/head";

type Unit = "milli" | "base" | "kilo" | "mega";

const unitFactors = {
  milli: 1e-3,
  base: 1,
  kilo: 1e3,
  mega: 1e6,
};

const frequencyUnitFactors = {
  milli: 1e-3,
  base: 1,
  kilo: 1e3,
  mega: 1e6,
};

const SecondOrderBessel = () => {
  const { t } = useI18n();
  const [wooferImpedance, setWooferImpedance] = useState<number | "">("");
  const [wooferUnit, setWooferUnit] = useState<Unit>("base");
  const [tweeterImpedance, setTweeterImpedance] = useState<number | "">("");
  const [tweeterUnit, setTweeterUnit] = useState<Unit>("base");
  const [crossoverFrequency, setCrossoverFrequency] = useState<number | "">("");
  const [frequencyUnit, setFrequencyUnit] = useState<Unit>("base");

  // Résultats pour le filtre passe-haut (Tweeter)
  const [C1, setC1] = useState<number | null>(null);
  const [L1, setL1] = useState<number | null>(null);

  // Résultats pour le filtre passe-bas (Woofer)
  const [C2, setC2] = useState<number | null>(null);
  const [L2, setL2] = useState<number | null>(null);

  const [error, setError] = useState<string | null>(null);

  const calculate = () => {
    setError(null);

    if (
      wooferImpedance === "" ||
      tweeterImpedance === "" ||
      crossoverFrequency === ""
    ) {
      setError(t("Please fill in all the fields."));
      return;
    }

    const Z_w = Number(wooferImpedance) * unitFactors[wooferUnit];
    const Z_t = Number(tweeterImpedance) * unitFactors[tweeterUnit];
    const f_c =
      Number(crossoverFrequency) * frequencyUnitFactors[frequencyUnit];

    if (Z_w <= 0 || Z_t <= 0 || f_c <= 0) {
      setError(t("Values must be positive."));
      return;
    }

    const twoPiFc = 2 * Math.PI * f_c;

    // Formules pour un filtre passe-haut (Tweeter) de 2nd ordre Bessel
    // C1 est en série, L1 est en parallèle
    const c1Value = 1 / (1.3617 * twoPiFc * Z_t);
    const l1Value = Z_t / (0.5401 * twoPiFc);

    // Formules pour un filtre passe-bas (Woofer) de 2nd ordre Bessel
    // L2 est en série, C2 est en parallèle
    const l2Value = (1.3617 * Z_w) / twoPiFc;
    const c2Value = 1 / (0.5401 * twoPiFc * Z_w);

    setC1(c1Value);
    setL1(l1Value);
    setC2(c2Value);
    setL2(l2Value);
  };

  const formatResult = (value: number | null, unit: "F" | "H") => {
    if (value === null) return "N/A";
    if (unit === "F") {
      if (value < 1e-9) {
        return `${(value * 1e12).toFixed(2)} pF`;
      }
      if (value < 1e-6) {
        return `${(value * 1e9).toFixed(2)} nF`;
      }
      if (value < 1e-3) {
        return `${(value * 1e6).toFixed(2)} µF`;
      }
      return `${(value * 1e3).toFixed(2)} mF`;
    }
    if (unit === "H") {
      if (value < 1e-6) {
        return `${(value * 1e9).toFixed(2)} nH`;
      }
      if (value < 1e-3) {
        return `${(value * 1e6).toFixed(2)} µH`;
      }
      return `${(value * 1e3).toFixed(2)} mH`;
    }
    return value.toString();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Head>
        <title>{t("2nd Order Bessel Crossover Calculator")}</title>
      </Head>
      <div className="w-full max-w-xl bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          {t("Crossover Filter Calculator (2nd order Bessel)")}
        </h2>

        <div className="mb-4">
          <label
            htmlFor="wooferImpedance"
            className="block text-gray-700 font-semibold mb-2"
          >
            {t("Woofer Impedance (Z_w)")}
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              id="wooferImpedance"
              value={wooferImpedance}
              onChange={(e) => setWooferImpedance(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={wooferUnit}
              onChange={(e) => setWooferUnit(e.target.value as Unit)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="milli">{t("milliOhm")}</option>
              <option value="base">{t("Ohm")}</option>
              <option value="kilo">{t("kOhm")}</option>
              <option value="mega">{t("MOhm")}</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label
            htmlFor="tweeterImpedance"
            className="block text-gray-700 font-semibold mb-2"
          >
            {t("Tweeter Impedance (Z_t)")}
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              id="tweeterImpedance"
              value={tweeterImpedance}
              onChange={(e) => setTweeterImpedance(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={tweeterUnit}
              onChange={(e) => setTweeterUnit(e.target.value as Unit)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="milli">{t("milliOhm")}</option>
              <option value="base">{t("Ohm")}</option>
              <option value="kilo">{t("kOhm")}</option>
              <option value="mega">{t("MOhm")}</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label
            htmlFor="crossoverFrequency"
            className="block text-gray-700 font-semibold mb-2"
          >
            {t("Crossover Frequency (f_c)")}
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              id="crossoverFrequency"
              value={crossoverFrequency}
              onChange={(e) => setCrossoverFrequency(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={frequencyUnit}
              onChange={(e) => setFrequencyUnit(e.target.value as Unit)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="milli">{t("milliHz")}</option>
              <option value="base">Hz</option>
              <option value="kilo">kHz</option>
              <option value="mega">MHz</option>
            </select>
          </div>
        </div>

        {error && (
          <div
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
            role="alert"
          >
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <button
          onClick={calculate}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300 mb-6"
        >
          {t("Compute")}
        </button>

        {C1 !== null && L1 !== null && C2 !== null && L2 !== null && (
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {t("Results (2nd order Bessel)")}
            </h2>
            <div className="space-y-3">
              <p className="text-lg text-gray-700">
                <span className="font-semibold text-blue-600">
                  {t("C1 (Tweeter):")}
                </span>{" "}
                <span className="font-bold">{formatResult(C1, "F")}</span>
              </p>
              <p className="text-lg text-gray-700">
                <span className="font-semibold text-blue-600">
                  {t("L1 (Tweeter):")}
                </span>{" "}
                <span className="font-bold">{formatResult(L1, "H")}</span>
              </p>
              <p className="text-lg text-gray-700">
                <span className="font-semibold text-blue-600">
                  {t("C2 (Woofer):")}
                </span>{" "}
                <span className="font-bold">{formatResult(C2, "F")}</span>
              </p>
              <p className="text-lg text-gray-700">
                <span className="font-semibold text-blue-600">
                  {t("L2 (Woofer):")}
                </span>{" "}
                <span className="font-bold">{formatResult(L2, "H")}</span>
              </p>
            </div>
            <p className="text-sm text-gray-500 mt-4 italic">
              {t("Note: Values are rounded for better readability.")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecondOrderBessel;
