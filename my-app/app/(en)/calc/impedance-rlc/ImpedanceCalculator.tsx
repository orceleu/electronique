"use client";

import { useI18n } from "@/app/i18n/client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import React from "react";
import impedancerlcimg from "@/public/impedance_r_l_c.png";

export default function ImpedanceCalculator() {
  const { t } = useI18n();
  const [circuitType, setCircuitType] = useState("rl");
  const [resistance, setResistance] = useState(1000);
  const [resistanceUnit, setResistanceUnit] = useState("Ω");
  const [inductance, setInductance] = useState(0.001);
  const [inductanceUnit, setInductanceUnit] = useState("H");
  const [capacitance, setCapacitance] = useState(0.000001);
  const [capacitanceUnit, setCapacitanceUnit] = useState("F");
  const [frequency, setFrequency] = useState(1000);
  const [frequencyUnit, setFrequencyUnit] = useState("Hz");
  const route = useRouter();
  const unitConversions: any = {
    Ω: 1,
    kΩ: 1000,
    MΩ: 1e6,
    H: 1,
    mH: 1e-3,
    µH: 1e-6,
    F: 1,
    mF: 1e-3,
    µF: 1e-6,
    nF: 1e-9,
    Hz: 1,
    kHz: 1e3,
    MHz: 1e6,
  };

  const convertValue = (value: any, unit: any) => value * unitConversions[unit];

  const calculateImpedance = () => {
    const R = convertValue(resistance, resistanceUnit);
    const L = convertValue(inductance, inductanceUnit);
    const C = convertValue(capacitance, capacitanceUnit);
    const f = convertValue(frequency, frequencyUnit);
    const omega = 2 * Math.PI * f;
    let impedance = 0;

    if (circuitType === "rl") {
      impedance = Math.sqrt(R ** 2 + (omega * L) ** 2);
    } else if (circuitType === "rc") {
      impedance = Math.sqrt(R ** 2 + (1 / (omega * C)) ** 2);
    }
    return impedance.toFixed(2);
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {t("{appName}: RL/C reactance calculation.", { appName })}
        </pre>
      </div>
      <div className="max-w-md mx-auto p-4 rounded-md mt-[100px] shadow-md bg-gray-100">
        <h1 className="text-xl font-bold text-center mb-4">
          {t("Impedance Calculator")}
        </h1>
        <div className="mb-4">
          <label className="block font-semibold">{t("Circuit type:")}</label>
          <select
            className="border p-2 w-full"
            value={circuitType}
            onChange={(e) => setCircuitType(e.target.value)}
          >
            <option value="rl">{t("RL (Resistance - Inductance)")}</option>
            <option value="rc">{t("RC (Resistance - Capacitance)")}</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block font-semibold">{t("Resistance:")}</label>
          <div className="flex">
            <Input
              type="number"
              className=" p-2 w-full"
              value={resistance}
              onChange={(e) => setResistance(parseFloat(e.target.value))}
            />
            <select
              className="border p-2"
              value={resistanceUnit}
              onChange={(e) => setResistanceUnit(e.target.value)}
            >
              <option>Ω</option>
              <option>kΩ</option>
              <option>MΩ</option>
            </select>
          </div>
        </div>
        {circuitType === "rl" && (
          <div className="mb-4">
            <label className="block font-semibold">{t("Inductor:")}</label>
            <div className="flex">
              <Input
                type="number"
                className=" p-2 w-full"
                value={inductance}
                onChange={(e) => setInductance(parseFloat(e.target.value))}
              />
              <select
                className="border p-2"
                value={inductanceUnit}
                onChange={(e) => setInductanceUnit(e.target.value)}
              >
                <option>H</option>
                <option>mH</option>
                <option>µH</option>
              </select>
            </div>
          </div>
        )}
        {circuitType === "rc" && (
          <div className="mb-4">
            <label className="block font-semibold">{t("Capacitor:")}</label>
            <div className="flex">
              <Input
                type="number"
                className="border p-2 w-full"
                value={capacitance}
                onChange={(e) => setCapacitance(parseFloat(e.target.value))}
              />
              <select
                className="border p-2"
                value={capacitanceUnit}
                onChange={(e) => setCapacitanceUnit(e.target.value)}
              >
                <option>F</option>
                <option>mF</option>
                <option>µF</option>
                <option>nF</option>
              </select>
            </div>
          </div>
        )}
        <div className="mb-4">
          <label className="block font-semibold">{t("Frequency:")}</label>
          <div className="flex">
            <Input
              type="number"
              className="border p-2 w-full"
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
            />
            <select
              className="border p-2"
              value={frequencyUnit}
              onChange={(e) => setFrequencyUnit(e.target.value)}
            >
              <option>Hz</option>
              <option>kHz</option>
              <option>MHz</option>
            </select>
          </div>
        </div>
        <div className="p-2 border rounded-md bg-white my-10">
          <pre className="whitespace-pre-wrap font-bold text-center">
            {t("Impedance: {calculateImpedance} Ω", {
              calculateImpedance: calculateImpedance(),
            })}
          </pre>
        </div>

        <Image src={impedancerlcimg} alt="" className="my-3 rounded-md" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
