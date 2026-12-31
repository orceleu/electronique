"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import resonancelc from "@/public/resonance_lc.png";
import Image from "next/image";
import {
  appName,
  calc_h_3_title,
  calc_wrapper,
  h_2,
  h_3,
  paragraph_bar,
  textUpgrade,
  textUpgradeSimple,
} from "@/app/constKey/constKey";
import { useAuth } from "@/app/auth/context/AuthContext";
import {
  grid_container,
  h_1,
  paragraph,
  text_container,
} from "@/app/constKey/constKey";
import React from "react";

export default function Containt() {
  const { t } = useI18n();
  const [frequency, setFrequency] = useState("");
  const [inductance, setInductance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [result, setResult] = useState("-");
  const [frequencyUnit, setFrequencyUnit] = useState(1); // Hz, kHz, MHz, GHz
  const [capacitanceUnit, setCapacitanceUnit] = useState(1e-6); // pF, nF, uF, mF
  const [inductanceUnit, setInductanceUnit] = useState(1e-6); // pH, nH, uH, mH, H
  const [resultUnit, setResultUnit] = useState(1); // pico, nano, micro, milli, 1, Kilo, Mega, Giga
  const [resultUnitText, setResultUnitText] = useState("");
  const route = useRouter();

  const units = {
    frequency: [
      { value: 1, label: "Hz" },
      { value: 1000, label: "KHz" },
      { value: 1e6, label: "MHz" },
      { value: 1e9, label: "GHz" },
    ],
    capacitance: [
      { value: 1e-12, label: "pF" },
      { value: 1e-9, label: "nF" },
      { value: 1e-6, label: "uF" },
      { value: 1e-3, label: "mF" },
    ],
    inductance: [
      { value: 1e-12, label: "pH" },
      { value: 1e-9, label: "nH" },
      { value: 1e-6, label: "uH" },
      { value: 1e-3, label: "mH" },
      { value: 1, label: "H" },
    ],
    result: [
      { value: 1e-12, label: t("pico") },
      { value: 1e-9, label: t("nano") },
      { value: 1e-6, label: t("micro") },
      { value: 1e-3, label: t("milli") },
      { value: 1, label: "1" },
      { value: 1e3, label: t("Kilo") },
      { value: 1e6, label: t("Mega") },
      { value: 1e9, label: t("Giga") },
    ],
  };

  const compute = () => {
    const f = parseFloat(frequency) * frequencyUnit || 0;
    const l = parseFloat(inductance) * inductanceUnit || 0;
    const c = parseFloat(capacitance) * capacitanceUnit || 0;

    if (f === 0 && l > 0 && c > 0) {
      const res = 1 / (2 * Math.PI * Math.sqrt(l * c)) / resultUnit;
      setResult(`${res} ${resultUnitText}HZ`);
    } else if (c === 0 && f > 0 && l > 0) {
      const res = 1 / (2 * Math.PI * f * (2 * Math.PI * f) * l) / resultUnit;
      setResult(`${res} ${resultUnitText}farad`);
    } else if (l === 0 && f > 0 && c > 0) {
      const res = 1 / (2 * Math.PI * f * (2 * Math.PI * f) * c) / resultUnit;
      setResult(`${res} ${resultUnitText}Henry`);
    } else if (f === 0 && l === 0 && c === 0) {
      setResult("-");
    } else if (f === 0 || l === 0 || c === 0) {
      setResult(t("Incomplete"));
    }
  };

  const clear = () => {
    setFrequency("");
    setInductance("");
    setCapacitance("");
    setResult("-");
  };

  useEffect(() => {
    compute();
  }, [
    frequency,
    inductance,
    capacitance,
    frequencyUnit,
    inductanceUnit,
    capacitanceUnit,
    resultUnit,
  ]);

  return (
    <div>
      <br />
      <br />
      <br />
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>{t("LC Resonance Calculator")}</h1>
          <p className={paragraph}>
            {rich(
              t(
                "Discover how <0>inductance (L)</0> and <1>capacitance (C)</1> work together to create the perfect resonant frequency for your circuit. This LC resonance calculator helps you instantly find one value when you know the other two, whether it's the resonant frequency, the inductance, or the capacitance.",
              ),
              [(c) => <strong>{c}</strong>, (c) => <strong>{c}</strong>],
            )}
          </p>
          <p className={paragraph_bar}>
            {rich(
              t(
                "Simply leave the unknown field empty, enter the two known values, and the tool will automatically apply the resonance formula: <0>f = 1/(2π√(L×C))</0>",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
          <h2 className={h_2}>{t("You can use it to:")}</h2>

          <p className={paragraph_bar}>
            {rich(
              t(
                "<0>Calculate the resonant frequency (f)</0> based on L and C. <1>Find the required inductance (L)</1> for a given frequency and capacitance. <2>Determine the needed capacitance (C)</2> for a given frequency and inductance. Perfect for designing LC filters, oscillators, or radio frequency circuits, this calculator saves time and ensures precision in your electronic projects.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>{t("LC Resonance Calculator")}</h3>

            <p className="text-center text-gray-600 my-2">
              {t("(Leave one field empty to compute its value)")}
            </p>

            <div className="my-4">
              <label
                htmlFor="frequency"
                className="block text-gray-700 font-bold mb-2"
              >
                {t("Frequency:")}
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  id="frequency"
                  value={frequency}
                  placeholder="F"
                  onChange={(e) => setFrequency(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                />
                <select
                  value={frequencyUnit}
                  onChange={(e) => setFrequencyUnit(parseFloat(e.target.value))}
                  className="border border-gray-300 rounded px-3 py-2 ml-2"
                >
                  {units.frequency.map((unit) => (
                    <option key={unit.label} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="inductance"
                className="block text-gray-700 font-bold mb-2"
              >
                {t("Inductor:")}
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  id="inductance"
                  placeholder="L"
                  value={inductance}
                  onChange={(e) => setInductance(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 w-full"
                />
                <select
                  value={inductanceUnit}
                  onChange={(e) =>
                    setInductanceUnit(parseFloat(e.target.value))
                  }
                  className="border border-gray-300 rounded px-3 py-2 ml-2"
                >
                  {units.inductance.map((unit) => (
                    <option key={unit.label} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="capacitance"
                className="block text-gray-700 font-bold mb-2"
              >
                {t("Capacitor:")}
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  id="capacitance"
                  placeholder="C"
                  value={capacitance}
                  onChange={(e) => setCapacitance(e.target.value)}
                  className="py-2 w-full"
                />
                <select
                  value={capacitanceUnit}
                  onChange={(e) =>
                    setCapacitanceUnit(parseFloat(e.target.value))
                  }
                  className="border border-gray-300 rounded px-3 py-2 ml-2"
                >
                  {units.capacitance.map((unit) => (
                    <option key={unit.label} value={unit.value}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Button
              onClick={compute}
              className="bg-gray-600 w-full text-white font-bold my-2 px-4 rounded "
            >
              {t("Compute")}
            </Button>
            <Button
              onClick={clear}
              className="bg-red-500 w-full  text-white font-bold my-2 px-4 rounded"
            >
              {t("Reset")}
            </Button>
            <div className="my-4 p-4 bg-white border rounded-md text-center">
              <div className="flex justify-center">
                <div className="flex items-center gap-2">
                  {result}
                  <select
                    value={resultUnit}
                    onChange={(e) => {
                      setResultUnit(parseFloat(e.target.value));
                      setResultUnitText(
                        units.result.find(
                          (unit) => unit.value === parseFloat(e.target.value),
                        )?.label || "",
                      );
                    }}
                    className="border border-gray-300 rounded px-3 py-2"
                  >
                    {units.result.map((unit) => (
                      <option key={unit.label} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>{" "}
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                <p>{t("Formula: F = 1/(2π√(LC))")}</p>
                <p>{t("C = 1 /((2πF)^2 × L)")}</p>
                <p>{t("L = 1 /((2πF)^2 × C)")}</p>
              </div>
            </div>

            <Image src={resonancelc} alt="" className="rounded-md my-5" />
          </div>{" "}
        </div>
      </div>
    </div>
  );
}
