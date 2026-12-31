"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import tempRcimg from "@/public/temp_rc.png";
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
  const { t } = useI18n();
  const [resistance, setResistance] = useState("");
  const [capacitance, setCapacitance] = useState("");
  const [voltage, setVoltage] = useState("");
  const [resistanceUnit, setResistanceUnit] = useState("Ω");
  const [capacitanceUnit, setCapacitanceUnit] = useState("pF");
  const [result, setResult] = useState<string | null>(null);
  const calculateTimeConstant = () => {
    try {
      const R = parseFloat(resistance) * UNIT_CONVERSIONS[resistanceUnit];
      const C =
        parseFloat(capacitance) * CAPACITOR_CONVERSIONS[capacitanceUnit];
      const V = parseFloat(voltage);

      if (isNaN(R) || isNaN(C) || isNaN(V)) {
        setResult(t("Invalid input"));
        return;
      }

      const timeConstant = R * C;
      const energy = 0.5 * C * V * V;
      setResult(
        `T: ${timeConstant.toFixed(6)} s\nEnergy: ${energy.toFixed(6)} Joules`,
      );
    } catch (error) {
      setResult(t("Error"));
    }
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>{t("RC Time Constant Calculator")}</h1>
          <p className={paragraph}>
            {rich(
              t(
                "Use our <0>RC Time Constant Calculator</0> to quickly determine the time constant <1>τ = R × C</1> of any resistor–capacitor circuit. Enter your resistance and capacitance values, and the tool will instantly compute the <2>time constant</2> as well as the <3>energy stored in the capacitor</3> using the formula <4>J = ½ × C × V²</4>. Perfect for timing circuits, filters, charge/discharge analysis, and general electronics design.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("RC Time Constant")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The <0>RC time constant</0> represents how long a capacitor takes to charge to about 63% of its final value. It is calculated as: <1>τ = R × C</1>. A larger value means slower charge and discharge behavior, making RC circuits essential in <2>filters, delays, and smoothing applications</2>.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("Energy Stored in a Capacitor")}</h2>
          <p className={paragraph_bar}>
            {rich(
              t(
                "The calculator also computes the <0>stored energy</0> in joules. A capacitor holds electrical energy according to: <1>J = ½ × C × V²</1>. This value is crucial for <2>power electronics, timing systems, and safety analysis</2>, helping you ensure proper component selection and circuit performance.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>
              {t("RC Time Constant Calculator")}
            </h3>
            <div className="mb-2">
              <label>{t("Resistor:")}</label>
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
              <label>{t("Capacitor:")}</label>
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
              <label>{t("Voltage (V):")}</label>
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
              {t("Compute")}
            </Button>
            {result && (
              <div className="mt-4 p-4 bg-white border rounded-md text-center">
                <pre className="whitespace-pre-wrap font-bold text-center">
                  {result}
                </pre>
              </div>
            )}{" "}
            <Image
              src={tempRcimg}
              alt={t(
                "The RC time constant represents how long a capacitor takes to charge to about 63% of its final value, or to lose about 63% of its charge.",
              )}
              className="my-3 rounded-md"
            />
          </div>
        </div>
      </div>
    </>
  );
}
