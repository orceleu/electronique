"use client";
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
import AutoPromotion from "@/app/clientComponent/autoPromotion";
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
        setResult("Entry invalid.");
        return;
      }

      const timeConstant = R * C;
      const energy = 0.5 * C * V * V;
      setResult(
        `T: ${timeConstant.toFixed(6)} s\nEnergy: ${energy.toFixed(6)} Joules`
      );
    } catch (error) {
      setResult("Error.");
    }
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>RC Time Constant Calculator</h1>
          <p className={paragraph}>
            Use our <strong>RC Time Constant Calculator</strong> to quickly
            determine the time constant <strong>τ = R × C</strong> of any
            resistor–capacitor circuit. Enter your resistance and capacitance
            values, and the tool will instantly compute the{" "}
            <strong>time constant</strong> as well as the{" "}
            <strong>energy stored in the capacitor</strong> using the formula{" "}
            <strong>J = ½ × C × V²</strong>. Perfect for timing circuits,
            filters, charge/discharge analysis, and general electronics design.
          </p>

          <h2 className={h_2}>RC Time Constant</h2>
          <p className={paragraph_bar}>
            The <strong>RC time constant</strong> represents how long a
            capacitor takes to charge or discharge to about 63% of its final
            value. It is calculated as:
            <strong> τ = R × C</strong>. A larger value means slower charge and
            discharge behavior, making RC circuits essential in{" "}
            <strong>filters, delays, and smoothing applications</strong>.
          </p>

          <h2 className={h_2}>Energy Stored in a Capacitor</h2>
          <p className={paragraph_bar}>
            The calculator also computes the <strong>stored energy</strong> in
            joules. A capacitor holds electrical energy according to:
            <strong> J = ½ × C × V²</strong>. This value is crucial for{" "}
            <strong>
              power electronics, timing systems, and safety analysis
            </strong>
            , helping you ensure proper component selection and circuit
            performance.
          </p>

          <AutoPromotion />
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>RC time constant Calculator.</h3>
            <div className="mb-2">
              <label>Resistor:</label>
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
              <label>Capacitor:</label>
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
              <label>Voltage (V):</label>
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
              Compute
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
              alt="The RC time constant represents how long a capacitor takes to charge or discharge to about 63% of its final value."
              className="my-3 rounded-md"
            />
          </div>
        </div>
      </div>
    </>
  );
}
