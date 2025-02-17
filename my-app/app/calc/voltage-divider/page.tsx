"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import voltageDivider from "@/public/diviseur_de_tension.png";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
export default function VoltageDivider() {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vin, setVin] = useState("");
  const [vout, setVout] = useState("");
  const [color, setColor] = useState("#0B0303");
  const route = useRouter();
  const computeValues = () => {
    try {
      const r1Value = parseFloat(r1);
      const r2Value = parseFloat(r2);
      const vinValue = parseFloat(vin);
      const voutValue = parseFloat(vout);

      if (
        isNaN(voutValue) &&
        !isNaN(r1Value) &&
        !isNaN(r2Value) &&
        !isNaN(vinValue)
      ) {
        setVout((vinValue * (r2Value / (r1Value + r2Value))).toFixed(2));
      } else if (
        isNaN(vinValue) &&
        !isNaN(r1Value) &&
        !isNaN(r2Value) &&
        !isNaN(voutValue)
      ) {
        setVin((voutValue * ((r1Value + r2Value) / r2Value)).toFixed(2));
      } else if (
        isNaN(r1Value) &&
        !isNaN(voutValue) &&
        !isNaN(r2Value) &&
        !isNaN(vinValue)
      ) {
        setR1((r2Value * (vinValue / voutValue - 1)).toFixed(2));
      } else if (
        isNaN(r2Value) &&
        !isNaN(voutValue) &&
        !isNaN(r1Value) &&
        !isNaN(vinValue)
      ) {
        setR2((r1Value * (voutValue / (vinValue - voutValue))).toFixed(2));
      }
    } catch (e) {}
  };

  const clearFields = () => {
    setColor("#0B0303");
    setR1("");
    setR2("");
    setVin("");
    setVout("");
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          Electrolab: Voltage divider.
        </pre>
      </div>
      <div className="max-w-md mx-auto p-4 mt-[100px] bg-gray-100 shadow-md rounded-lg">
        <h2 className="text-xl text-center font-bold mb-4">Voltage divider.</h2>
        <p className="my-3 text-center text-gray-600">
          (leave two field empty to compute it&apos;s value)
        </p>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Résistance R1 (Ω)"
            value={r1}
            onChange={(e) => {
              setR1(e.target.value);
            }}
            className="w-full p-2 border mb-2"
            style={{ color }}
          />
          <p>R1(Ω)</p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Résistance R2 (Ω)"
            value={r2}
            onChange={(e) => {
              setR2(e.target.value);
            }}
            className="w-full p-2 border mb-2"
            style={{ color }}
          />
          <p>R2(Ω)</p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Input voltage Vin (V)"
            value={vin}
            onChange={(e) => {
              setVin(e.target.value);
            }}
            className="w-full p-2 border mb-2"
            style={{ color }}
          />{" "}
          <p>Vin</p>
        </div>

        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Tension Vout (V)"
            value={vout}
            onChange={(e) => {
              setVout(e.target.value);
            }}
            className="w-full p-2 border mb-2"
            style={{ color }}
          />
          <p>Vout</p>
        </div>
        <Button
          className="w-full"
          onClick={() => {
            computeValues();
          }}
        >
          compute
        </Button>
        <Button
          onClick={clearFields}
          className="w-full mt-4 px-4 py-2 bg-red-500 text-white rounded"
        >
          reset
        </Button>
        <div className="flex justify-center my-5">
          <Image src={voltageDivider} alt="" className="rounded-md" />
        </div>
      </div>{" "}
      <br />
      <br />
      <br />
    </>
  );
}
