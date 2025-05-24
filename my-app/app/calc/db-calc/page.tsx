"use client";

import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const DecibelCalculator = () => {
  const [gain, setGain] = useState("");
  const [mode, setMode] = useState("voltage");
  const [result, setResult] = useState("-");
  const route = useRouter();
  useEffect(() => {
    if (gain) {
      calculateDecibel();
    }
  }, [mode]);

  const calculateDecibel = () => {
    try {
      const gainValue = parseFloat(gain);
      if (isNaN(gainValue) || gainValue <= 0) {
        setResult("Invalid input");
        return;
      }
      const decibel =
        mode === "voltage"
          ? 20 * Math.log10(gainValue)
          : 10 * Math.log10(gainValue);
      setResult(`${decibel.toFixed(2)} decibel`);
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Decibel Calculator.
        </pre>
      </div>
      <br />
      <br />
      <br />
      <div className="p-4 max-w-md mx-auto bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-center">
          Decibel Calculator.
        </h2>

        <Input
          type="number"
          value={gain}
          onChange={(e) => setGain(e.target.value)}
          placeholder="Enter gain"
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        >
          <option value="voltage">Voltage Gain</option>
          <option value="power">Power Gain</option>
        </select>
        <Button
          onClick={calculateDecibel}
          className="w-full p-2 bg-gray-600 text-white rounded mb-2"
        >
          Compute
        </Button>
        <Button
          onClick={() => {
            setGain("");
            setResult("-");
          }}
          className="w-full p-2 bg-red-500 text-white rounded"
        >
          Reset
        </Button>

        <div className="my-4 p-4 bg-white border rounded-md text-center">
          <div className="flex justify-center">
            <div className="flex items-center gap-2">
              <pre className="text-center text-lg font-bold">{result}</pre>
            </div>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />
    </>
  );
};

export default DecibelCalculator;
