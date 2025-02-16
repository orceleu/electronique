"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const CeramicCapacitorCalculator: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [tolerance, setTolerance] = useState("C"); // Default tolerance
  const route = useRouter();
  const tolerances = [
    { value: "C", label: "+-0.25pF" },
    { value: "J", label: "+-5%" },
    { value: "K", label: "+-10%" },
    { value: "M", label: "+-20%" },
    { value: "D", label: "+-0.5pF" },
    { value: "Z", label: "-20 +80%" },
    { value: "F", label: "+-1%" },
    { value: "G", label: "+-2%" },
  ];

  const computeCapacitor = () => {
    const enteredValue = parseInt(inputValue, 10) || 0; // Parse as integer

    if (enteredValue < 100) {
      setResult(
        `${enteredValue} pF ${
          tolerances.find((t) => t.value === tolerance)?.label || ""
        }`
      );
      return;
    }

    const valueString = enteredValue.toString();
    const prefix = parseInt(valueString.slice(0, 2), 10);
    const multiplierDigit = valueString[2];

    if (
      multiplierDigit === "7" ||
      multiplierDigit === "8" ||
      multiplierDigit === "9"
    ) {
      setResult("Invalid multiplier digit (7, 8, or 9).");
      return;
    }

    let multiplier = 1;
    switch (multiplierDigit) {
      case "0":
        multiplier = 1;
        break;
      case "1":
        multiplier = 10;
        break;
      case "2":
        multiplier = 100;
        break;
      case "3":
        multiplier = 1000;
        break;
      case "4":
        multiplier = 10000;
        break;
      case "5":
        multiplier = 100000;
        break;
      case "6":
        multiplier = 1000000;
        break;
    }

    let calculatedValue = prefix * multiplier;
    let unit = "pF";

    if (calculatedValue >= 1000) {
      calculatedValue /= 1000;
      unit = "nF";
    }

    setResult(
      `${calculatedValue} ${unit} ${
        tolerances.find((t) => t.value === tolerance)?.label || ""
      }`
    );
  };

  const clear = () => {
    setInputValue("");
    setResult("");
  };

  useEffect(() => {
    computeCapacitor(); // Compute on mount and tolerance change
  }, [tolerance]);

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          Electrolab: Ceramic Capacitor Calculator.
        </pre>
      </div>

      <div className="p-4 w-full max-w-md mx-auto mt-[100px] bg-gray-100 shadow-md rounded-xl">
        <h2 className="text-2xl font-bold mb-4">
          Ceramic Capacitor Calculator.
        </h2>

        <div className="flex items-center gap-3 mb-4 w-full ">
          <label
            htmlFor="inputValue"
            className="block text-gray-700 font-bold mb-2"
          >
            Value:
          </label>
          <Input
            type="number"
            id="inputValue"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full"
          />

          <div>
            <label
              htmlFor="tolerance"
              className="block text-gray-700 font-bold "
            >
              Tolerance:
            </label>
            <select
              id="tolerance"
              value={tolerance}
              onChange={(e) => setTolerance(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2"
            >
              {tolerances.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.value}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex">
          <Button
            onClick={computeCapacitor}
            className="bg-gray-600  text-white font-bold py-2 px-4 rounded mr-2"
          >
            Compute
          </Button>
          <Button
            onClick={clear}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Clear
          </Button>
        </div>

        {result && (
          <div className="p-2 border rounded-md bg-white my-10">
            <pre className="whitespace-pre-wrap font-bold text-center">
              Result: {result}
            </pre>
          </div>
        )}
      </div>
    </>
  );
};

export default CeramicCapacitorCalculator;
