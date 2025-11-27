"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import Image from "next/image";
import acPowertriangle from "@/public/formulaScreen/Power_Triangle_01.png";
export default function PowerFactorCalculator() {
  const [P, setP] = useState("");
  const [Q, setQ] = useState("");
  const [S, setS] = useState("");
  const [phi, setPhi] = useState("");
  const [pf, setPf] = useState("");

  const parse = (v: string) => (v === "" ? undefined : parseFloat(v));

  const computeValues = () => {
    let Pn = parse(P);
    let Qn = parse(Q);
    let Sn = parse(S);
    let phin = parse(phi);
    let pfn = parse(pf);

    // 1. Compute S if P and Q provided
    if (!Sn && Pn !== undefined && Qn !== undefined) {
      Sn = Math.sqrt(Pn * Pn + Qn * Qn);
    }

    // 2. Compute P if S and Q provided
    if (!Pn && Sn !== undefined && Qn !== undefined) {
      Pn = Math.sqrt(Sn * Sn - Qn * Qn);
    }

    // 3. Compute Q if P and S provided
    if (!Qn && Sn !== undefined && Pn !== undefined) {
      Qn = Math.sqrt(Sn * Sn - Pn * Pn);
    }

    // 4. Compute Power Factor from P & S
    if (!pfn && Pn !== undefined && Sn !== undefined) {
      pfn = Pn / Sn;
    }

    // 5. Compute S and P from PF + angle
    if (!phin && pfn !== undefined) {
      phin = Math.acos(pfn) * (180 / Math.PI);
    }

    // 6. Compute PF from angle
    if (!pfn && phin !== undefined) {
      pfn = Math.cos((phin * Math.PI) / 180);
    }

    // 7. Compute S from P and PF
    if (!Sn && Pn !== undefined && pfn !== undefined) {
      Sn = Pn / pfn;
    }

    setP(Pn?.toString() || "");
    setQ(Qn?.toString() || "");
    setS(Sn?.toString() || "");
    setPhi(phin?.toString() || "");
    setPf(pfn?.toString() || "");
  };

  const clearFields = () => {
    setP("");
    setQ("");
    setS("");
    setPhi("");
    setPf("");
  };

  return (
    <div className={grid_container}>
      <div className={text_container}>
        <h1 className={h_1}>Power Factor Calculator</h1>

        <p className={paragraph}>
          Use our <strong>Power Factor Calculator</strong> to quickly determine
          all key AC power parameters, including
          <strong> true power (P)</strong>, <strong>reactive power (Q)</strong>,
          <strong> apparent power (S)</strong>,{" "}
          <strong>power factor (PF)</strong>, and
          <strong>phase angle (φ)</strong>. Enter any three known values and the
          tool will instantly compute the missing ones using the fundamental AC
          power equations:
          <strong> S² = P² + Q²</strong>, <strong>PF = P / S</strong>, and{" "}
          <strong>PF = cos φ</strong>. This calculator is ideal for{" "}
          <strong>electrical engineering</strong>,
          <strong>industrial power systems</strong>,{" "}
          <strong>motor loads</strong>,<strong>transformers</strong>, and{" "}
          <strong>energy efficiency optimization</strong>.
        </p>

        <h2 className={h_2}>What Is Power Factor?</h2>
        <p className={paragraph_bar}>
          <strong>Power factor</strong> is a key measure of how efficiently
          electrical power is converted into useful work. It represents the
          ratio between <strong>true power (P)</strong> and{" "}
          <strong>apparent power (S)</strong>:
          <br />
          <br />
          <strong>PF = P / S</strong>
          <br />
          <br />A power factor of <strong>1</strong> means all supplied power is
          used effectively, while a<strong>low power factor</strong> indicates
          wasted energy due to reactive loads such as motors, inductors, or
          transformers. Improving power factor reduces
          <strong>system losses</strong>, <strong>electricity bills</strong>,
          and boosts
          <strong>overall system efficiency</strong>.
        </p>

        <h2 className={h_2}>True Power, Reactive Power, and Apparent Power</h2>
        <p className={paragraph_bar}>
          In AC circuits, electrical power is divided into three components:
          <br />
          <br />• <strong>True Power (P)</strong> — measured in watts (W), it
          represents the real work performed. •{" "}
          <strong>Reactive Power (Q)</strong> — measured in VAR, it represents
          energy exchanged between source and reactive components. •{" "}
          <strong>Apparent Power (S)</strong> — measured in VA, it is the vector
          sum of P and Q.
          <br />
          <br />
          Their relationship forms the well-known{" "}
          <strong>power triangle</strong>:
          <br />
          <br />
          <strong>S² = P² + Q²</strong>
          <br />
          <br />
          This equation allows the calculator to compute any unknown value
          automatically. Understanding these quantities is essential for{" "}
          <strong>AC design</strong>,<strong>motor control</strong>,{" "}
          <strong>UPS systems</strong>,<strong>grid installations</strong>, and{" "}
          <strong>power-quality diagnostics</strong>.
        </p>

        <Image src={acPowertriangle} alt="AC power triangle" />

        <h2 className={h_2}>Power Factor and Phase Angle</h2>
        <p className={paragraph_bar}>
          The phase angle <strong>φ</strong> between voltage and current
          determines how much power is actually used. It is directly linked to
          the <strong>power factor</strong> through the cosine function:
          <br />
          <br />
          <strong>PF = cos φ</strong>
          <br />
          <br />A larger angle means more reactive behavior, reducing power
          factor. By computing φ, P, Q, S, and PF, this calculator gives you
          full insight into your AC system’s performance. It is ideal for{" "}
          <strong>industrial audits</strong>, <strong>energy saving</strong>,
          <strong>motor sizing</strong>, <strong>transformer loading</strong>,
          and
          <strong>electrical safety analysis</strong>.
        </p>
      </div>

      <div>
        <div className={calc_wrapper}>
          <h3 className={calc_h_3_title}>Power Factor Calculator</h3>

          <p className="my-3 text-center text-gray-600">
            (Leave two fields empty to compute them)
          </p>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="True Power P (W)"
              value={P}
              onChange={(e) => setP(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>P (W)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Reactive Power Q (VAR)"
              value={Q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>Q (VAR)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Apparent Power S (VA)"
              value={S}
              onChange={(e) => setS(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>S (VA)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Phase Angle φ (deg)"
              value={phi}
              onChange={(e) => setPhi(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>φ (°)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Power Factor"
              value={pf}
              onChange={(e) => setPf(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>PF</p>
          </div>

          <Button
            className="w-full bg-gray-600 text-white px-4 py-2"
            onClick={computeValues}
          >
            compute
          </Button>

          <Button
            onClick={clearFields}
            className="w-full mt-4 px-4 py-2 bg-red-500 text-white"
          >
            reset
          </Button>
        </div>
      </div>
    </div>
  );
}
