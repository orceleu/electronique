"use client";
import { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/app/auth/context/AuthContext";
import { textUpgradeSimple } from "@/app/constKey/constKey";
import first_order_butterworth from "@/public/proCalc/first_order_butterwoth.png";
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

const FirstOrderButterworth = () => {
  const [wooferImpedance, setWooferImpedance] = useState<number | "">("");
  const [wooferUnit, setWooferUnit] = useState<Unit>("base");
  const [tweeterImpedance, setTweeterImpedance] = useState<number | "">("");
  const [tweeterUnit, setTweeterUnit] = useState<Unit>("base");
  const [crossoverFrequency, setCrossoverFrequency] = useState<number | "">("");
  const [frequencyUnit, setFrequencyUnit] = useState<Unit>("base");
  const [C1, setC1] = useState<number | null>(null);
  const [L1, setL1] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { isPro } = useAuth();
  const calculate = () => {
    setError(null);

    if (
      wooferImpedance === "" ||
      tweeterImpedance === "" ||
      crossoverFrequency === ""
    ) {
      setC1(null);
      setL1(null);
      return;
    }

    const Z_w = Number(wooferImpedance) * unitFactors[wooferUnit];
    const Z_t = Number(tweeterImpedance) * unitFactors[tweeterUnit];
    const f_c =
      Number(crossoverFrequency) * frequencyUnitFactors[frequencyUnit];

    if (Z_w <= 0 || Z_t <= 0 || f_c <= 0) {
      setError("Values must be positive.");
      setC1(null);
      setL1(null);
      return;
    }

    const c1Value = 1 / (2 * Math.PI * f_c * Z_t);
    const l1Value = Z_w / (2 * Math.PI * f_c);

    setC1(c1Value);
    setL1(l1Value);
  };

  // Auto calculation on input change
  useEffect(() => {
    calculate();
  }, [
    wooferImpedance,
    wooferUnit,
    tweeterImpedance,
    tweeterUnit,
    crossoverFrequency,
    frequencyUnit,
  ]);

  const formatResult = (value: number | null, unit: "F" | "H") => {
    if (value === null) return "N/A";
    if (unit === "F") {
      if (value < 1e-9) return `${(value * 1e12).toFixed(2)} pF`;
      if (value < 1e-6) return `${(value * 1e9).toFixed(2)} nF`;
      if (value < 1e-3) return `${(value * 1e6).toFixed(2)} µF`;
      return `${(value * 1e3).toFixed(2)} mF`;
    }
    if (unit === "H") {
      if (value < 1e-6) return `${(value * 1e9).toFixed(2)} nH`;
      if (value < 1e-3) return `${(value * 1e6).toFixed(2)} µH`;
      return `${(value * 1e3).toFixed(2)} mH`;
    }
    return value.toString();
  };

  return (
    <div className=" bg-gray-100  p-4">
      <Head>
        <title>Crossover Filter Calculator</title>
      </Head>
      <div className="w-full max-w-xl bg-white p-8 rounded-md ">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Crossover Filter Calculator
        </h2>

        {/* Woofer Impedance */}
        <div className="mb-4">
          <label
            htmlFor="wooferImpedance"
            className="block text-gray-700 font-semibold mb-2"
          >
            Woofer Impedance (Z_w)
          </label>
          <div className="flex space-x-2">
            <Input
              type="number"
              id="wooferImpedance"
              value={wooferImpedance}
              onChange={(e) =>
                setWooferImpedance(e.target.value ? Number(e.target.value) : "")
              }
              className="w-full p-2"
            />
            <select
              value={wooferUnit}
              onChange={(e) => setWooferUnit(e.target.value as Unit)}
              className="p-2 border "
            >
              <option value="milli">milliOhm</option>
              <option value="base">Ohm</option>
              <option value="kilo">kOhm</option>
              <option value="mega">MOhm</option>
            </select>
          </div>
        </div>

        {/* Tweeter Impedance */}
        <div className="mb-4">
          <label
            htmlFor="tweeterImpedance"
            className="block text-gray-700 font-semibold mb-2"
          >
            Tweeter Impedance (Z_t)
          </label>
          <div className="flex space-x-2">
            <Input
              type="number"
              id="tweeterImpedance"
              value={tweeterImpedance}
              onChange={(e) =>
                setTweeterImpedance(
                  e.target.value ? Number(e.target.value) : "",
                )
              }
              className="w-full p-2 "
            />
            <select
              value={tweeterUnit}
              onChange={(e) => setTweeterUnit(e.target.value as Unit)}
              className="p-2 border "
            >
              <option value="milli">milliOhm</option>
              <option value="base">Ohm</option>
              <option value="kilo">kOhm</option>
              <option value="mega">MOhm</option>
            </select>
          </div>
        </div>

        {/* Crossover Frequency */}
        <div className="mb-6">
          <label
            htmlFor="crossoverFrequency"
            className="block text-gray-700 font-semibold mb-2"
          >
            Crossover Frequency (f_c)
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              id="crossoverFrequency"
              value={crossoverFrequency}
              onChange={(e) =>
                setCrossoverFrequency(
                  e.target.value ? Number(e.target.value) : "",
                )
              }
              className="w-full p-2 "
            />
            <select
              value={frequencyUnit}
              onChange={(e) => setFrequencyUnit(e.target.value as Unit)}
              className="p-2 border "
            >
              <option value="milli">milliHz</option>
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

        {isPro ? (
          <>
            {" "}
            {C1 !== null && L1 !== null && (
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Results (1st order Butterworth)
                </h2>
                <div className="space-y-3">
                  <p className="text-lg text-gray-700">
                    <span className="font-semibold text-emerald-600">
                      C1 (Tweeter):
                    </span>{" "}
                    <span className="font-bold">{formatResult(C1, "F")}</span>
                  </p>
                  <p className="text-lg text-gray-700">
                    <span className="font-semibold text-emerald-600">
                      L1 (Woofer):
                    </span>{" "}
                    <span className="font-bold">{formatResult(L1, "H")}</span>
                  </p>
                </div>
                <p className="text-sm text-gray-500 mt-4 italic">
                  Note: Values are rounded for better readability.
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="text-gray-500 text-center">{textUpgradeSimple}</p>
        )}
      </div>
      <Image src={first_order_butterworth} alt="" className="mx-auto" />
    </div>
  );
};

export default FirstOrderButterworth;
