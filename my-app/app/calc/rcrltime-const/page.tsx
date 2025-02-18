"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import tempRcimg from "@/public/temp_rc.png";
import { appName } from "@/app/constKey/constKey";
const UNIT_CONVERSIONS: any = {
  Ω: 1,
  kΩ: 1e3,
  MΩ: 1e6,
  GΩ: 1e9,
};

const CAPACITOR_CONVERSIONS: any = {
  pF: 1e-12,
  nF: 1e-9,
  μF: 1e-6,
  mF: 1e-3,
};

export default function RcTimeConstantCalculator() {
  const [resistance, setResistance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [voltage, setVoltage] = useState("");
  const [resistanceUnit, setResistanceUnit] = useState("Ω");
  const [capacitanceUnit, setCapacitanceUnit] = useState("pF");
  const [result, setResult] = useState<string | null>(null);
  const route = useRouter();
  const calculateTimeConstant = () => {
    try {
      const R = parseFloat(resistance) * UNIT_CONVERSIONS[resistanceUnit];
      const C =
        parseFloat(capacitance) * CAPACITOR_CONVERSIONS[capacitanceUnit];
      const V = parseFloat(voltage);

      if (isNaN(R) || isNaN(C) || isNaN(V)) {
        setResult("Veuillez entrer des valeurs valides.");
        return;
      }

      const timeConstant = R * C;
      const energy = 0.5 * C * V * V;
      setResult(
        `Constante de temps: ${timeConstant.toFixed(
          6
        )} s\nÉnergie: ${energy.toFixed(6)} Joules`
      );
    } catch (error) {
      setResult("Erreur de calcul.");
    }
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: RC time.
        </pre>
      </div>
      <div className="p-4 max-w-md mx-auto bg-gray-100 rounded-md mt-[100px] shadow-md">
        <h2 className="text-xl text-center font-bold mb-4">
          RC time constant.
        </h2>
        <div className="mb-2">
          <label>Resistance:</label>
          <div className="flex gap-2">
            <Input
              type="number"
              value={resistance}
              onChange={(e) => setResistance(e.target.value)}
              className="border p-2 w-full"
              placeholder="R"
            />
            <select
              value={resistanceUnit}
              onChange={(e) => setResistanceUnit(e.target.value)}
              className="border p-2"
            >
              {Object.keys(UNIT_CONVERSIONS).map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mb-2">
          <label>Capacitance:</label>
          <div className="flex gap-2">
            <Input
              type="number"
              value={capacitance}
              onChange={(e) => setCapacitance(e.target.value)}
              className="w-full"
              placeholder="C"
            />
            <select
              value={capacitanceUnit}
              onChange={(e) => setCapacitanceUnit(e.target.value)}
              className="border p-2"
            >
              {Object.keys(CAPACITOR_CONVERSIONS).map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mb-2">
          <label>Tension (V):</label>
          <Input
            type="number"
            value={voltage}
            onChange={(e) => setVoltage(e.target.value)}
            className="w-full"
            placeholder="V"
          />
        </div>
        <Button
          onClick={calculateTimeConstant}
          className="bg-gray-600 text-white p-2 w-full rounded-md mt-2"
        >
          Calculer
        </Button>
        {result && (
          <div className="mt-4 p-4 bg-white border rounded-md text-center">
            <pre className="whitespace-pre-wrap font-bold text-center">
              {result}
            </pre>
          </div>
        )}{" "}
        <Image src={tempRcimg} alt="" className="my-3 rounded-md" />
      </div>{" "}
      <br />
      <br />
      <br />
    </>
  );
}
