"use client";

import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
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
  const { t } = useI18n();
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
        <h1 className={h_1}>{t("Power Factor Calculator")}</h1>

        <p className={paragraph}>
          {rich(
            t(
              "Use our <0>Power Factor Calculator</0> to quickly determine all key AC power parameters, including <1>true power (P)</1>, <2>reactive power (Q)</2>, <3>apparent power (S)</3>, <4>power factor (PF)</4>, and <5>phase angle (φ)</5>. Enter any three known values and the tool will instantly compute the missing ones using the fundamental AC power equations: <6>S² = P² + Q²</6>, <7>PF = P / S</7>, and <8>PF = cos φ</8>. This calculator is ideal for <9>electrical engineering</9>, <10>industrial power systems</10>, <11>motor loads</11>, <12>transformers</12>, and <13>energy efficiency optimization</13>.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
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

        <h2 className={h_2}>{t("What Is Power Factor?")}</h2>
        <p className={paragraph_bar}>
          {rich(
            t(
              "<0>Power factor</0> is a key measure of how efficiently electrical power is converted into useful work. It represents the ratio between <1>true power (P)</1> and <2>apparent power (S)</2>:<3/><4/><5>PF = P / S</5><6/><7/>A power factor of <8>1</8> means all supplied power is used effectively, while a <9>low power factor</9> indicates wasted energy due to reactive loads such as motors, inductors, or transformers. Improving power factor reduces <10>system losses</10>, <11>electricity bills</11>, and boosts <12>overall system efficiency</12>.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>

        <h2 className={h_2}>
          {t("True Power, Reactive Power, and Apparent Power")}
        </h2>
        <p className={paragraph_bar}>
          {rich(
            t(
              "In AC circuits, electrical power is divided into three components:<0/><1/>• <2>True Power (P)</2> — measured in watts (W), it represents the real work performed. • <3>Reactive Power (Q)</3> — measured in VAR, it represents energy exchanged between source and reactive components. • <4>Apparent Power (S)</4> — measured in VA, it is the vector sum of P and Q.<5/><6/>Their relationship forms the well-known <7>power triangle</7>:<8/><9/><10>S² = P² + Q²</10><11/><12/>This equation allows the calculator to compute any unknown value automatically. Understanding these quantities is essential for <13>AC design</13>, <14>motor control</14>, <15>UPS systems</15>, <16>grid installations</16>, and <17>power-quality diagnostics</17>.",
            ),
            [
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>

        <Image src={acPowertriangle} alt={t("AC power triangle")} />

        <h2 className={h_2}>{t("Power Factor and Phase Angle")}</h2>
        <p className={paragraph_bar}>
          {rich(
            t(
              "The phase angle <0>φ</0> between voltage and current determines how much power is actually used. It is directly linked to the <1>power factor</1> through the cosine function:<2/><3/><4>PF = cos φ</4><5/><6/>A larger angle means more reactive behavior, reducing power factor. By computing φ, P, Q, S, and PF, this calculator gives you full insight into your AC system’s performance. It is ideal for <7>industrial audits</7>, <8>energy saving</8>, <9>motor sizing</9>, <10>transformer loading</10>, and <11>electrical safety analysis</11>.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              () => <br />,
              () => <br />,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>
      </div>

      <div>
        <div className={calc_wrapper}>
          <h3 className={calc_h_3_title}>{t("Power Factor Calculator")}</h3>

          <p className="my-3 text-center text-gray-600">
            {t("(Leave two fields empty to compute them)")}
          </p>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder={t("True Power P (W)")}
              value={P}
              onChange={(e) => setP(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>P (W)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder={t("Reactive Power Q (VAR)")}
              value={Q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>{t("Q (VAR)")}</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder={t("Apparent Power S (VA)")}
              value={S}
              onChange={(e) => setS(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>{t("S (VA)")}</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder={t("Phase Angle φ (deg)")}
              value={phi}
              onChange={(e) => setPhi(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>φ (°)</p>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder={t("Power Factor")}
              value={pf}
              onChange={(e) => setPf(e.target.value)}
              className="w-full p-2 border mb-2"
            />
            <p>{t("PF")}</p>
          </div>

          <Button
            className="w-full bg-gray-600 text-white px-4 py-2"
            onClick={computeValues}
          >
            {t("Compute")}
          </Button>

          <Button
            onClick={clearFields}
            className="w-full mt-4 px-4 py-2 bg-red-500 text-white"
          >
            {t("Reset")}
          </Button>
        </div>
      </div>
    </div>
  );
}
