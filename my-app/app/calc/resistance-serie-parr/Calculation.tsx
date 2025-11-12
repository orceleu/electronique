"use client";
import {
  appName,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import resistanceserieimg from "@/public/resistance_serie_parralelle.png";
import resistanceserieparrFormula from "@/public/formulaScreen/serieparallelresistor.png";
import Image from "next/image";
import AutoPromotion from "@/app/clientComponent/autoPromotion";
const units = ["Ω", "kΩ", "MΩ"];

const ResistanceCalculator = () => {
  const [values, setValues] = useState(Array(9).fill(""));
  const [unitsSelected, setUnitsSelected] = useState(Array(9).fill("Ω"));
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
      case "kΩ":
        return value * 1_000;
      case "MΩ":
        return value * 1_000_000;
      default:
        return value;
    }
  };
  const convertresToOhm = (value: number, unit: string) => {
    switch (unit) {
      case "kΩ":
        return value / 1_000;
      case "MΩ":
        return value / 1_000_000;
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
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>Series and Parallel Resistor Calculator</h1>
          <p className={paragraph}>
            Easily calculate the <strong>resistor equivalent</strong> for both{" "}
            <strong>series </strong>and <strong>parallel</strong> circuits with
            our intuitive resistor <strong>equivalent calculator</strong> .
            Simply enter your resistor values, and instantly{" "}
            <strong>find the resistor equivalent</strong> circuit whether
            you&apos;re working on <strong> series</strong> or{" "}
            <strong>resistor equivalent in parallel configurations</strong>.
            This tool helps engineers, technicians, and students quickly
            determine the total resistance with precision; perfect for circuit
            design, troubleshooting, and educational use.
          </p>

          <h2 className={h_2}>Series Resistors</h2>
          <p className={paragraph_bar}>
            When resistors are connected <strong>in series</strong> , their
            total resistance equals the sum of all resistor values:
            <strong>
              R<sub>total</sub> = R₁ + R₂ + R₃ + … + Rₙ
            </strong>
            A resistor series circuit increases total resistance and reduces
            current flow. This configuration is commonly used{" "}
            <strong> voltage dividers</strong> in and{" "}
            <strong>current-limiting </strong>applications.
          </p>
          <AutoPromotion />
          <h2 className={h_2}>Parallel Resistors</h2>
          <p className={paragraph_bar}>
            In a <strong>resistor parallel circuit</strong>, the total or
            resistor equivalent in parallel is always less than the smallest
            resistor. It&apos;s calculated using the reciprocal formula:{" "}
            <strong>
              {" "}
              1 / R<sub>total</sub> = 1 / R₁ + 1 / R₂ + 1 / R₃ + … + 1 / Rₙ{" "}
            </strong>
            A resistor equivalent circuit in parallel allows more current to
            flow, making it ideal for load sharing and power distribution
            designs.
          </p>
          <AutoPromotion />
        </div>

        <div className="p-4 max-w-md mx-auto bg-gray-100 rounded-xl max-h-[800px] mt-[100px] shadow-md space-y-4">
          <h2 className="text-xl font-semibold text-center">
            Resistor Calculator.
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
                  placeholder={`R${index + 1}`}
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
                    {convertresToOhm(result, convertResult)}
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
              </div>
            </div>
          )}

          <Image
            src={resistanceserieparrFormula}
            alt="resistor serie parallel"
            className="rounded-md my-3"
          />

          <Image
            src={resistanceserieimg}
            alt="resistor serie parallel"
            className="rounded-md my-3"
          />
        </div>
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default ResistanceCalculator;
