"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import {
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import resistanceserieimg from "@/public/resistance_serie_parralelle.png";
import Image from "next/image";
const units = ["Ω", "kΩ", "MΩ"];

const ResistanceCalculator = () => {
  const { t } = useI18n();
  const [values, setValues] = useState(Array(9).fill(""));
  const [unitsSelected, setUnitsSelected] = useState(Array(9).fill("Ω"));
  const [isSerie, setIsSerie] = useState(true);
  const [result, setResult] = useState<number | null>(null);
  const [convertResult, setConvertResult] = useState("");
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
      convertToOhms(parseFloat(v) || 0, unitsSelected[i]),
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
          <h1 className={h_1}>
            {t("Series and Parallel Resistor Calculator")}
          </h1>
          <p className={paragraph}>
            {rich(
              t(
                "Easily calculate the <0>resistor equivalent</0> for both <1>series</1> and <2>parallel</2> circuits with our intuitive resistor <3>equivalent calculator</3>. Simply enter your resistor values, and instantly <4>find the resistor equivalent</4> circuit whether you're working on <5>series</5> or <6>resistor equivalent in parallel configurations</6>. This tool helps engineers, technicians, and students quickly determine the total resistance with precision; perfect for circuit design, troubleshooting, and educational use.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("Series Resistors")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {rich(
              t(
                "When resistors are connected <0>in series</0>, their total resistance equals the sum of all resistor values:",
              ),
              [(c) => <strong>{c}</strong>],
            )}{" "}
            <strong>
              R<sub>{t("total")}</sub> = R₁ + R₂ + R₃ + … + Rₙ
            </strong>
            .{" "}
            {rich(
              t(
                "A series circuit increases the total resistance and reduces the current. It is commonly used in <0>voltage dividers</0> and <0>current-limiting</0> applications.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
          <h2 className={h_2}>{t("Parallel Resistors")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {rich(
              t(
                "In a <0>parallel resistor circuit</0>, the equivalent resistance is always less than the smallest resistor. It is calculated with the reciprocal formula:",
              ),
              [(c) => <strong>{c}</strong>],
            )}{" "}
            <strong>
              1 / R<sub>{t("total")}</sub> = 1 / R₁ + 1 / R₂ + 1 / R₃ + … + 1 /
              Rₙ
            </strong>
            .{" "}
            {t(
              "A parallel circuit lets more current flow, which makes it ideal for load sharing and power distribution.",
            )}
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>
              {t("Equivalent Resistance Calculator")}
            </h3>

            <div className="flex space-x-4 my-5">
              <button
                className={`px-4 py-2 border rounded ${
                  isSerie ? "bg-emerald-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => setIsSerie(true)}
              >
                {t("Series")}
              </button>
              <button
                className={`px-4 py-2 border rounded ${
                  !isSerie ? "bg-emerald-600 text-white" : "bg-gray-200"
                }`}
                onClick={() => setIsSerie(false)}
              >
                {t("Parallel")}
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
              className="w-full bg-red-500 text-white py-2 my-8 rounded"
            >
              {t("Reset")}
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
              src={resistanceserieimg}
              alt={t("Resistors in series and parallel")}
              className="rounded-md my-3"
            />
          </div>{" "}
        </div>
      </div>
    </>
  );
};

export default ResistanceCalculator;
