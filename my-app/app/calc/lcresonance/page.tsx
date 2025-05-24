"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import resonancelc from "@/public/resonance_lc.png";
import Image from "next/image";
import { appName, textUpgrade } from "@/app/constKey/constKey";
import { useAuth } from "@/app/auth/context/AuthContext";
const LCResonanceCalculator: React.FC = () => {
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
  const { isPro } = useAuth();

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
      { value: 1e-12, label: "pico" },
      { value: 1e-9, label: "nano" },
      { value: 1e-6, label: "micro" },
      { value: 1e-3, label: "milli" },
      { value: 1, label: "1" },
      { value: 1e3, label: "Kilo" },
      { value: 1e6, label: "Mega" },
      { value: 1e9, label: "Giga" },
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
      setResult("incomplete");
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
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: LC Resonance Calculator.
        </pre>
      </div>
      <div className="p-4 w-full max-w-md mx-auto mt-[100px] bg-gray-100 shadow-md rounded-xl">
        <h2 className="text-2xl text-center font-bold mb-4">
          LC Resonance Calculator.
        </h2>
        <p className="text-center text-gray-600 my-2">
          (Leave one field empty to calculate it&apos;s value)
        </p>

        <div className="my-4">
          <label
            htmlFor="frequency"
            className="block text-gray-700 font-bold mb-2"
          >
            Frequency:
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
            Inductor:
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
              onChange={(e) => setInductanceUnit(parseFloat(e.target.value))}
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
            Capacitor:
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
              onChange={(e) => setCapacitanceUnit(parseFloat(e.target.value))}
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
          Compute
        </Button>
        <Button
          onClick={clear}
          className="bg-red-500 w-full  text-white font-bold my-2 px-4 rounded"
        >
          Reset
        </Button>
        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              {isPro ? (
                result
              ) : (
                <span className="text-gray-500">
                  Upgrade to PRO to see results
                </span>
              )}
              <select
                value={resultUnit}
                onChange={(e) => {
                  setResultUnit(parseFloat(e.target.value));
                  setResultUnitText(
                    units.result.find(
                      (unit) => unit.value === parseFloat(e.target.value)
                    )?.label || ""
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
          {isPro && (
            <div className="mt-4 text-sm text-gray-600">
              <p>Formula: F = 1/(2π√(LC))</p>
              <p>C = 1 /((2πF)^2 × L)</p>
              <p>L = 1 /((2πF)^2 × C)</p>
            </div>
          )}
        </div>

        <Image src={resonancelc} alt="" className="rounded-md my-5" />
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default LCResonanceCalculator;
