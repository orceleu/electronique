"use client";

import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Ne555Calculator() {
  const [frequency, setFrequency] = useState("");
  const [resistance, setResistance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [color, setColor] = useState("#0B0303");
  const route = useRouter();
  const handleCompute = () => {
    if (!frequency && !resistance && !capacitance) {
      alert("Veuillez remplir au moins deux champs.");
      return;
    }

    setColor("#F60202");

    if (!frequency) {
      computeFrequency();
    } else if (!resistance) {
      computeResistance();
    } else if (!capacitance) {
      computeCapacitance();
    }
  };

  const computeFrequency = () => {
    try {
      const R = parseFloat(resistance);
      const C = parseFloat(capacitance);
      if (R && C) {
        setFrequency((1 / (1.1 * R * C)).toString());
      }
    } catch (e) {}
  };

  const computeResistance = () => {
    try {
      const F = parseFloat(frequency);
      const C = parseFloat(capacitance);
      if (F && C) {
        setResistance((1 / (1.1 * C * F)).toString());
      }
    } catch (e) {}
  };

  const computeCapacitance = () => {
    try {
      const F = parseFloat(frequency);
      const R = parseFloat(resistance);
      if (F && R) {
        setCapacitance((1 / (1.1 * R * F)).toString());
      }
    } catch (e) {}
  };

  const handleClear = () => {
    setColor("#0B0303");
    setFrequency("");
    setResistance("");
    setCapacitance("");
  };

  return (
    <>
      {" "}
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Ne 555.
        </pre>
      </div>
      <div className="p-4 max-w-md mx-auto bg-gray-100 mt-[100px] shadow-md rounded-md">
        <h2 className="text-xl text-center font-bold mb-4">NE555 Calculator</h2>
        <p className="my-2 text-center text-gray-700">
          (Leave one field empty to compute it&apos;s value)
        </p>
        <div className="w-full flex  items-center gap-2">
          <Input
            type="number"
            placeholder="Frequency (Hz)"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full mb-2"
            style={{ color }}
          />
          <p>HZ</p>
        </div>
        <div className="w-full flex  items-center gap-2">
          <Input
            type="number"
            placeholder="Resistor (Ω)"
            value={resistance}
            onChange={(e) => setResistance(e.target.value)}
            className="w-full  mb-2 "
            style={{ color }}
          />
          <p>Ω</p>
        </div>
        <div className="w-full flex  items-center gap-2">
          <Input
            type="number"
            placeholder="Capacitor (F)"
            value={capacitance}
            onChange={(e) => setCapacitance(e.target.value)}
            className=" w-full mb-4 "
            style={{ color }}
          />
          <p>F</p>
        </div>

        <Button
          onClick={handleCompute}
          className="bg-gray-600 text-white p-2 rounded w-full mb-2"
        >
          Compute
        </Button>
        <Button
          onClick={handleClear}
          className="bg-red-500 text-white p-2 rounded w-full"
        >
          Reset
        </Button>
      </div>{" "}
    </>
  );
}
