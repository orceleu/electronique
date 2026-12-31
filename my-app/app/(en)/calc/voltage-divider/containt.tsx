"use client";

import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import voltageDivider from "@/public/diviseur_de_tension.png";
import { ArrowLeftIcon } from "lucide-react";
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
export default function VoltageDivider() {
  const { t } = useI18n();
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [vin, setVin] = useState("");
  const [vout, setVout] = useState("");
  const route = useRouter();
  const computeValues = () => {
    try {
      const r1Value = parseFloat(r1);
      const r2Value = parseFloat(r2);
      const vinValue = parseFloat(vin);
      const voutValue = parseFloat(vout);

      if (
        isNaN(voutValue) &&
        !isNaN(r1Value) &&
        !isNaN(r2Value) &&
        !isNaN(vinValue)
      ) {
        setVout((vinValue * (r2Value / (r1Value + r2Value))).toFixed(2));
      } else if (
        isNaN(vinValue) &&
        !isNaN(r1Value) &&
        !isNaN(r2Value) &&
        !isNaN(voutValue)
      ) {
        setVin((voutValue * ((r1Value + r2Value) / r2Value)).toFixed(2));
      } else if (
        isNaN(r1Value) &&
        !isNaN(voutValue) &&
        !isNaN(r2Value) &&
        !isNaN(vinValue)
      ) {
        setR1((r2Value * (vinValue / voutValue - 1)).toFixed(2));
      } else if (
        isNaN(r2Value) &&
        !isNaN(voutValue) &&
        !isNaN(r1Value) &&
        !isNaN(vinValue)
      ) {
        setR2((r1Value * (voutValue / (vinValue - voutValue))).toFixed(2));
      }
    } catch (e) {}
  };

  const clearFields = () => {
    setR1("");
    setR2("");
    setVin("");
    setVout("");
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>{t("Voltage Divider Calculator")}</h1>
          <p className={paragraph}>
            {rich(
              t(
                "Use our <0>Voltage Divider Calculator</0> to quickly determine the output voltage of a divider network. Simply enter the input voltage and resistor values, and the tool will <1>calculate the missing value</1>, whether you need <2>Vout</2>, <3>Vin</3>, <4>R1</4>, or <5>R2</5>. Ideal for electronics design, sensor interfacing, level shifting, and educational applications.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>

          <h2 className={h_2}>{t("How a Voltage Divider Works")}</h2>
          <p className={paragraph_bar}>
            {" "}
            {rich(
              t(
                "A <0>voltage divider</0> uses two resistors in series to produce a fraction of the input voltage. The output is taken across the second resistor and follows the classic formula:",
              ),
              [(c) => <strong>{c}</strong>],
            )}{" "}
            <strong>Vout = Vin × (R2 / (R1 + R2))</strong>.{" "}
            {rich(
              t(
                "This configuration is widely used for <0>signal conditioning, biasing circuits and voltage scaling</0>. The calculator computes the unknown value automatically, so you can design circuits faster and more accurately.",
              ),
              [(c) => <strong>{c}</strong>],
            )}
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>
              {t("Voltage Divider Calculator")}
            </h3>

            <p className="my-3 text-center text-gray-600">
              {t("(Leave one field empty to compute its value)")}
            </p>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="R2 (Ω)"
                value={r1}
                onChange={(e) => {
                  setR1(e.target.value);
                }}
                className="w-full p-2 border mb-2"
              />
              <p>R2(Ω)</p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="R1 (Ω)"
                value={r2}
                onChange={(e) => {
                  setR2(e.target.value);
                }}
                className="w-full p-2 border mb-2"
              />
              <p>R1(Ω)</p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder={t("Vin (V)")}
                value={vin}
                onChange={(e) => {
                  setVin(e.target.value);
                }}
                className="w-full p-2 border mb-2"
              />{" "}
              <p>Vin</p>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder={t("Vout (V)")}
                value={vout}
                onChange={(e) => {
                  setVout(e.target.value);
                }}
                className="w-full p-2 border mb-2"
              />
              <p>Vout</p>
            </div>
            <Button
              className="w-full bg-gray-600 text-white px-4 py-2 "
              onClick={() => {
                computeValues();
              }}
            >
              {t("Compute")}
            </Button>
            <Button
              onClick={clearFields}
              className="w-full mt-4 px-4 py-2 bg-red-500 text-white rounded"
            >
              {t("Reset")}
            </Button>
            <div className="flex justify-center my-5">
              <Image src={voltageDivider} alt="" className="rounded-md" />
            </div>
          </div>{" "}
        </div>
      </div>
    </>
  );
}
