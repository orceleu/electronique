"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function VoltageDivider() {
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vin, setVin] = useState("");
  const [vout, setVout] = useState("");
  const [color, setColor] = useState("#0B0303");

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
        setR1((r2Value * ((vinValue - voutValue) / voutValue)).toFixed(2));
      } else if (
        isNaN(r2Value) &&
        !isNaN(voutValue) &&
        !isNaN(r1Value) &&
        !isNaN(vinValue)
      ) {
        setR2((r1Value * ((vinValue - voutValue) / voutValue)).toFixed(2));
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
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">Diviseur de Tension</h2>
      <input
        type="text"
        placeholder="Résistance R1 (Ω)"
        value={r1}
        onChange={(e) => {
          setR1(e.target.value);
        }}
        className="w-full p-2 border mb-2"
        style={{ color }}
      />
      <input
        type="text"
        placeholder="Résistance R2 (Ω)"
        value={r2}
        onChange={(e) => {
          setR2(e.target.value);
        }}
        className="w-full p-2 border mb-2"
        style={{ color }}
      />
      <input
        type="text"
        placeholder="Tension Vin (V)"
        value={vin}
        onChange={(e) => {
          setVin(e.target.value);
        }}
        className="w-full p-2 border mb-2"
        style={{ color }}
      />
      <input
        type="text"
        placeholder="Tension Vout (V)"
        value={vout}
        onChange={(e) => {
          setVout(e.target.value);
        }}
        className="w-full p-2 border mb-2"
        style={{ color }}
      />
      <Button
        onClick={() => {
          computeValues();
        }}
      >
        compute
      </Button>
      <button
        onClick={clearFields}
        className="w-full mt-4 px-4 py-2 bg-gray-500 text-white rounded"
      >
        Effacer
      </button>
    </div>
  );
}
