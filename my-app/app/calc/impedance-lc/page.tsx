"use client";

import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import impedancelcimg from "@/public/impedance_l_c.png";
import Image from "next/image";
const frequencyUnits = ["Hz", "KHz", "MHz", "GHz"];
const lcUnits = ["pH", "nH", "uH", "mH", "H"];
const cUnits = ["pF", "nF", "uF", "mF", "F"];

export default function LcImpedance() {
  const [isInductor, setIsInductor] = useState(true);
  const [frequency, setFrequency] = useState("");
  const [componentValue, setComponentValue] = useState("");
  const [impedance, setImpedance] = useState("-");
  const [selectedFreqUnit, setSelectedFreqUnit] = useState(1);
  const [selectedLcUnit, setSelectedLcUnit] = useState(1);
  const route = useRouter();
  const convertFreqMultiplier = [1, 1e3, 1e6, 1e9];
  const convertLcMultiplier = [1e-12, 1e-9, 1e-6, 1e-3, 1];
  const computeImpedance = () => {
    if (!frequency || !componentValue) return;

    try {
      const f = parseFloat(frequency) * selectedFreqUnit;
      const lc = parseFloat(componentValue) * selectedLcUnit;
      const omega = 2 * Math.PI * f;

      setImpedance(
        isInductor
          ? `${(lc * omega).toFixed(6)} Ohm(s)`
          : `${(1 / (lc * omega)).toFixed(6)} Ohm(s)`
      );
    } catch (e) {
      console.error("Invalid input", e);
    }
  };
  useEffect(() => {
    computeImpedance();
  }, [isInductor, selectedFreqUnit, selectedLcUnit]);
  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md  bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: L/C reactance calculation.
        </pre>
      </div>
      <div className="max-w-md mx-auto p-6 bg-gray-100 shadow-md mt-[100px] rounded-md">
        <h1 className="text-lg font-bold mb-4 text-center ">
          LC Impedance Calculator.
        </h1>

        <div className="flex gap-4 mb-4">
          <button
            className={`px-4 py-2 rounded ${
              isInductor ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => {
              setIsInductor(true);
            }}
          >
            Inductor (L)
          </button>
          <button
            className={`px-4 py-2 rounded ${
              !isInductor ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => {
              setIsInductor(false);
            }}
          >
            Capacitor (C)
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium">Frequency</label>
          <div className="flex gap-2">
            <Input
              type="number"
              className="border p-2 w-full rounded"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            />
            <select
              className="border p-2 rounded"
              onChange={(e) =>
                setSelectedFreqUnit(
                  convertFreqMultiplier[parseInt(e.target.value)]
                )
              }
            >
              {frequencyUnits.map((unit, index) => (
                <option key={unit} value={index}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium">
            {isInductor ? "Inductance (L)" : "Capacitance (C)"}
          </label>
          <div className="flex gap-2">
            <Input
              type="number"
              className="border p-2 w-full rounded"
              value={componentValue}
              onChange={(e) => setComponentValue(e.target.value)}
            />
            <select
              className="border p-2 rounded"
              onChange={(e) =>
                setSelectedLcUnit(convertLcMultiplier[parseInt(e.target.value)])
              }
            >
              {(isInductor ? lcUnits : cUnits).map((unit, index) => (
                <option key={unit} value={index}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button
          className="w-full bg-gray-600 text-white p-2 "
          onClick={computeImpedance}
        >
          Compute
        </Button>
        <Button
          className="w-full bg-red-500 my-3"
          onClick={() => {
            setFrequency("");
            setComponentValue("");
            setImpedance("-");
          }}
        >
          Clear
        </Button>

        {impedance && (
          <div className="mt-4 p-4 bg-white border rounded-md text-center">
            <pre className="whitespace-pre-wrap font-bold text-center">
              {impedance}
            </pre>
          </div>
        )}

        <Image src={impedancelcimg} alt="" className="my-3 rounded-md" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
}
