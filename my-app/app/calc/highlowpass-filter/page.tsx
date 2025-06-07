"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import schematicsLowpassFilter from "@/public/filte_passe_haut_passe_bas.png";
import { appName } from "@/app/constKey/constKey";
const HighLowPassFilter: React.FC = () => {
  const [inputVoltage, setInputVoltage] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [resistance, setResistance] = useState("");
  const [frequency, setFrequency] = useState("");
  const [result, setResult] = useState("");
  const [capacitanceUnit, setCapacitanceUnit] = useState(1e-6); // pF, nF, uF, mF
  const [isHighPass, setIsHighPass] = useState(true); // True for high-pass, false for low-pass
  const route = useRouter();
  const units = {
    capacitance: [
      { value: 1e-12, label: "pF" },
      { value: 1e-9, label: "nF" },
      { value: 1e-6, label: "uF" },
      { value: 1e-3, label: "mF" },
    ],
  };

  const cutoffFrequency = (r: number, c: number): number => {
    return 1.0 / (2 * Math.PI * r * c * capacitanceUnit);
  };

  const decibel = (vin: number, vout: number): number => {
    return 10 * Math.log10(vin / vout);
  };

  const calculateResistance = (f: number, c: number): number => {
    return 1 / (2 * Math.PI * f * c * capacitanceUnit);
  };

  const calculateCapacitance = (f: number, r: number): number => {
    return 1 / (2 * Math.PI * f * r);
  };

  const calculateOutputVoltage = (
    frequency: number,
    inputVoltage: number,
    r: number,
    c: number
  ): number => {
    const omega = 2.0 * Math.PI * frequency;
    const impedance = 1.0 / (omega * c * capacitanceUnit);
    const gain = impedance / (impedance + r);

    return isHighPass
      ? inputVoltage * gain
      : inputVoltage - inputVoltage * gain;
  };

  const calculateOutputVoltageAlternative = (
    frequency: number,
    inputVoltage: number,
    r: number,
    c: number
  ): number => {
    const denominator = Math.sqrt(
      1 + Math.pow(2 * Math.PI * frequency * r * c * capacitanceUnit, 2)
    );
    return isHighPass
      ? inputVoltage / denominator
      : inputVoltage - inputVoltage / denominator;
  };

  const computeResult = () => {
    const v = parseFloat(inputVoltage) || 0;
    const c = parseFloat(capacitance) || 0;
    const r = parseFloat(resistance) || 0;
    const f = parseFloat(frequency) || 0;

    try {
      if (c && f && v && r) {
        const outputVoltage = calculateOutputVoltage(f, v, r, c);
        setResult(
          `Output Voltage: ${outputVoltage} V\n${decibel(v, outputVoltage)} dB`
        );
      } else if (v && c && r) {
        const fc = cutoffFrequency(r, c);
        const outputVoltageAtFc = calculateOutputVoltage(fc, v, r, c);
        setResult(
          `Cutoff Frequency: ${fc} Hz\n${decibel(
            v,
            outputVoltageAtFc
          )} dB\n${outputVoltageAtFc} V`
        );
      } else if (r && f) {
        setResult(`Capacitance: ${calculateCapacitance(f, r)} F`);
      } else if (c && f) {
        setResult(`Resistance: ${calculateResistance(f, c)} Ω`);
      }
    } catch (error) {
      console.error("Calculation Error:", error);
      setResult("Calculation Error");
    }
  };

  const clear = () => {
    setInputVoltage("");
    setCapacitance("");
    setResistance("");
    setFrequency("");
    setResult("");
  };

  useEffect(() => {
    computeResult();
  }, [
    inputVoltage,
    capacitance,
    resistance,
    frequency,
    capacitanceUnit,
    isHighPass,
  ]);

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: High/Low Pass Filter Calculator.
        </pre>
      </div>
      <div className="p-4 w-full max-w-md mx-auto mt-[100px] bg-gray-100 shadow-md rounded-xl">
        <h2 className="text-2xl font-bold mb-4">
          High/Low Pass Filter Calculator
        </h2>
        <p className="text-gray-500 font-bold text-center">
          Leave one field empty to calculate it's value
        </p>

        <div className="mb-4 w-full mt-10">
          <label
            htmlFor="inputVoltage"
            className="block text-gray-700 font-bold mb-2"
          >
            Input Voltage (V):
          </label>
          <Input
            type="number"
            id="inputVoltage"
            value={inputVoltage}
            onChange={(e) => setInputVoltage(e.target.value)}
            className=" w-full"
          />
        </div>

        <div className="mb-4 w-full">
          <label
            htmlFor="capacitance"
            className="block text-gray-700 font-bold mb-2"
          >
            Capacitance:
          </label>
          <div className="flex w-full">
            <Input
              type="number"
              id="capacitance"
              value={capacitance}
              onChange={(e) => setCapacitance(e.target.value)}
              className="w-full"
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

        <div className="mb-4 w-full">
          <label
            htmlFor="resistance"
            className="block text-gray-700 font-bold mb-2"
          >
            Resistance (Ω):
          </label>
          <Input
            type="number"
            id="resistance"
            value={resistance}
            onChange={(e) => setResistance(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="frequency"
            className="block text-gray-700 font-bold mb-2"
          >
            Frequency (Hz):
          </label>
          <Input
            type="number"
            id="frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">
            Filter Type:
          </label>
          <div className="flex">
            <label className="mr-4">
              <input
                type="radio"
                checked={isHighPass}
                onChange={() => setIsHighPass(true)}
                className="mr-2"
              />
              Low-Pass
            </label>
            <label>
              <input
                type="radio"
                checked={!isHighPass}
                onChange={() => setIsHighPass(false)}
                className="mr-2"
              />
              High-Pass
            </label>
          </div>
        </div>

        <div className="grid gap-3">
          <Button
            onClick={computeResult}
            className="bg-gray-600  text-white font-bold py-2 px-4 rounded mr-2"
          >
            Compute
          </Button>
          <Button
            onClick={clear}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
          >
            Clear
          </Button>
        </div>

        <div className="p-2 border rounded-md bg-white my-10">
          <pre className="whitespace-pre-wrap font-bold text-center">
            {result || "-"}
          </pre>
        </div>

        <Image
          src={schematicsLowpassFilter}
          alt=""
          className="rounded-md mt-10"
        />
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default HighLowPassFilter;
