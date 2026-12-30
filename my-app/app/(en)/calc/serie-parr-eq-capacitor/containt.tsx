"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  appName,
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import serieparrcapImg from "@/public/condensateur_serie_parralelle.png";
import Image from "next/image";
const unitMultipliers = {
  pF: 1e-12,
  nF: 1e-9,
  uF: 1e-6,
  F: 1,
};

export default function Condensator() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"serie" | "parallele">("serie");
  const [values, setValues] = useState<
    { value: number; unit: keyof typeof unitMultipliers }[]
  >(Array(9).fill({ value: 0, unit: "uF" }));
  const [result, setResult] = useState<number | null>(null);
  const [resultUnit, setResultUnit] =
    useState<keyof typeof unitMultipliers>("uF");
  const route = useRouter();
  useEffect(() => {
    const convertedValues = values.map(
      ({ value, unit }) => value * unitMultipliers[unit],
    );
    setResult(
      mode === "serie"
        ? computeSerie(convertedValues)
        : computeParr(convertedValues),
    );
  }, [values, mode]);

  function handleChange(index: number, value: string) {
    const newValues = [...values];
    newValues[index] = { ...newValues[index], value: parseFloat(value) || 0 };
    setValues(newValues);
  }

  function handleUnitChange(index: number, unit: keyof typeof unitMultipliers) {
    const newValues = [...values];
    newValues[index] = { ...newValues[index], unit };
    setValues(newValues);
  }

  function computeParr(capacitors: number[]): number {
    return capacitors.reduce((acc, c) => acc + c, 0);
  }

  function computeSerie(capacitors: number[]): number {
    const validCapacitors = capacitors.filter((c) => c > 0);
    if (validCapacitors.length === 0) return 0;
    return 1 / validCapacitors.reduce((acc, c) => acc + 1 / c, 0);
  }

  function reset() {
    setValues(Array(9).fill({ value: 0, unit: "uF" }));
    setResult(null);
  }

  function convertResult(): string {
    if (result === null) return "-";
    return `${result / unitMultipliers[resultUnit]} `;
  }

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>
            {t("Series and Parallel Capacitor Calculator")}
          </h1>
          <p className={paragraph}>
            {rich(
              t(
                "Easily calculate the <0>equivalent capacitance</0> for both <1>series</1> and <2>parallel</2> capacitor networks with our intuitive capacitor <3>equivalent calculator</3>. Simply enter your capacitor values and instantly <4>find the total capacitance</4> whether you're working with <5>series</5> or <6>parallel capacitor configurations</6>. This tool helps engineers, technicians, and students quickly determine combined capacitance with precision — perfect for filter design, energy storage, decoupling, and educational use.",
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

          <h2 className={h_2}>{t("Series Capacitors")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {rich(
              t(
                "When capacitors are connected <0>in series</0>, the total capacitance is found using the reciprocal sum:",
              ),
              [(c) => <strong>{c}</strong>],
            )}{" "}
            <strong>
              1 / C<sub>{t("total")}</sub> = 1 / C₁ + 1 / C₂ + 1 / C₃ + … + 1 /
              Cₙ
            </strong>
            .{" "}
            {rich(
              t(
                "A series connection <0>reduces the overall capacitance</0>. It is commonly used to reach higher voltage ratings or values not available as a single capacitor. The voltage divides across the capacitors inversely to their capacitances, which is useful in coupling networks and timing circuits.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>

          <h2 className={h_2}>{t("Parallel Capacitors")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {rich(
              t(
                "In a <0>parallel capacitor circuit</0>, the total capacitance is the sum of each capacitor:",
              ),
              [(c) => <strong>{c}</strong>],
            )}{" "}
            <strong>
              C<sub>{t("total")}</sub> = C₁ + C₂ + C₃ + … + Cₙ
            </strong>
            .{" "}
            {rich(
              t(
                "A parallel arrangement <0>increases the overall capacitance</0>, improving charge storage and lowering impedance at higher frequencies. It is ideal for power-supply decoupling, smoothing and better ripple filtering.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
        </div>

        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>{t("Equivalent Capacitance Calculator")}</h3>
            <div className="flex gap-4 mb-4">
              <button
                onClick={() => setMode("serie")}
                className={`px-4 py-2 rounded ${
                  mode === "serie" ? "bg-emerald-600 text-white" : "bg-gray-200"
                }`}
              >
                {t("Series")}
              </button>
              <button
                onClick={() => setMode("parallele")}
                className={`px-4 py-2 rounded ${
                  mode === "parallele"
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {t("Parallel")}
              </button>
            </div>{" "}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {values.map((entry, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="number"
                    value={entry.value || ""}
                    onChange={(e) => handleChange(index, e.target.value)}
                    className="border p-2 rounded w-full"
                    placeholder={`C${index + 1}`}
                  />
                  <select
                    value={entry.unit}
                    onChange={(e) =>
                      handleUnitChange(
                        index,
                        e.target.value as keyof typeof unitMultipliers,
                      )
                    }
                    className="border p-2 rounded"
                  >
                    <option value="pF">pF</option>
                    <option value="nF">nF</option>
                    <option value="uF">µF</option>
                    <option value="F">F</option>
                  </select>
                </div>
              ))}
            </div>
            <Button
              onClick={reset}
              className="bg-red-500 text-white px-4 py-2 w-full"
            >
              {t("Reset")}
            </Button>{" "}
            <div className="my-4 p-4 bg-white border rounded-md text-center">
              <div className="flex justify-center">
                <div className="flex items-center gap-2">
                  <pre className="whitespace-pre-wrap font-bold text-center">
                    {convertResult()}
                  </pre>
                  <select
                    value={resultUnit}
                    onChange={(e) =>
                      setResultUnit(
                        e.target.value as keyof typeof unitMultipliers,
                      )
                    }
                    className="border p-2 rounded mt-2"
                  >
                    <option value="pF">pF</option>
                    <option value="nF">nF</option>
                    <option value="uF">µF</option>
                    <option value="F">F</option>
                  </select>{" "}
                </div>
              </div>
            </div>
            <Image
              src={serieparrcapImg}
              alt={t("Capacitors in series and parallel")}
              className="rounded-md my-3"
            />
          </div>
        </div>
      </div>
    </>
  );
}
