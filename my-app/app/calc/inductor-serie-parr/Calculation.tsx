"use client";
import { appName } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
const units = ["nH", "uH", "mH", "H"];
const InductanceCalculator = () => {
  const [values, setValues] = useState(Array(9).fill(""));
  const [unitsSelected, setUnitsSelected] = useState(Array(9).fill("uH"));
  const [isSerie, setIsSerie] = useState(true);
  const [result, setResult] = useState<number | null>(null);
  const [convertResult, setConvertResult] = useState("");
  const route = useRouter();
  const handleChange = (index: number, value: string) => {
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);
  };

  const handleUnitChange = (index: number, unit: string) => {
    const newUnits = [...unitsSelected];
    newUnits[index] = unit;
    setUnitsSelected(newUnits);
  };

  const convertToOhms = (value: number, unit: string) => {
    switch (unit) {
      case "nH":
        return value * 1e-9;
      case "uH":
        return value * 1e-6;
      case "mH":
        return value * 1e-3;
      case "H":
        return value * 1;
      default:
        return value;
    }
  };
  const convertresToH = (value: number, unit: string) => {
    switch (unit) {
      case "nH":
        return value / 1e-9;
      case "uH":
        return value / 1e-6;
      case "mH":
        return value / 1e-3;
      case "H":
        return value / 1;
      default:
        return value;
    }
  };

  const computeSerie = (resistances: number[]) => {
    return resistances.reduce((acc, r) => acc + r, 0);
  };

  const computeParr = (resistances: number[]) => {
    const nonZeroResistances = resistances.filter((r) => r !== 0);
    if (nonZeroResistances.length === 0) return 0;
    return 1 / nonZeroResistances.reduce((acc, r) => acc + 1 / r, 0);
  };

  const compute = () => {
    const resistances = values.map((v, i) =>
      convertToOhms(parseFloat(v) || 0, unitsSelected[i])
    );
    setResult(isSerie ? computeSerie(resistances) : computeParr(resistances));
  };

  const clear = () => {
    setValues(Array(9).fill(""));
    setResult(null);
  };

  useEffect(() => {
    compute();
  }, [isSerie, values, unitsSelected]);

  return (
    <>
      {" "}
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Inductor serie/parallel Calculator.
        </pre>
      </div>
      <div className="p-4 max-w-md mx-auto bg-gray-100 rounded-xl mt-[100px] shadow-md space-y-4">
        <h2 className="text-xl font-semibold text-center">
          Inductor Calculator.
        </h2>

        <div className="flex space-x-4">
          <button
            className={`px-4 py-2 border rounded ${
              isSerie ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsSerie(true)}
          >
            Serie
          </button>
          <button
            className={`px-4 py-2 border rounded ${
              !isSerie ? "bg-emerald-600 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsSerie(false)}
          >
            Parallel
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {values.map((value, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                type="number"
                value={value}
                onChange={(e) => handleChange(index, e.target.value)}
                className="p-2 border rounded w-full"
                placeholder={`L${index + 1}`}
              />
              <select
                value={unitsSelected[index]}
                onChange={(e) => handleUnitChange(index, e.target.value)}
                className="p-2 border rounded"
              >
                {units.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <Button
          onClick={clear}
          className="w-full bg-red-500 text-white py-2 rounded"
        >
          Reset
        </Button>
        {result !== null && (
          <div className="my-4 p-4 bg-white border rounded-md text-center">
            <div className="flex justify-center">
              <div className="flex items-center gap-2">
                <pre className="text-center text-lg font-bold">
                  {convertresToH(result, convertResult)}
                </pre>
                <select
                  value={convertResult}
                  onChange={(e) => {
                    setConvertResult(e.target.value);
                  }}
                  className="p-2 border rounded"
                >
                  {units.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>{" "}
              </div>
            </div>{" "}
          </div>
        )}
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default InductanceCalculator;
