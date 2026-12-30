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
import Image from "next/image";
import { useState } from "react";
import ledimg from "@/public/led_resistance.png";
import ledResistorFormula from "@/public/formulaScreen/ledResistor.png";
export default function LedResistorCalculator() {
  const { t } = useI18n();
  const [tensionAppliquer, setTensionAppliquer] = useState(12);
  const [nbrdeLed, setNbrdeLed] = useState(1);
  const [intensiteMa, setIntensiteMa] = useState(10);
  const [VTypeDeLed, setVTypeDeLed] = useState(1.8);
  const [checkTypeMontage, setCheckTypeMontage] = useState(true);
  const [result, setResult] = useState("-");
  const handleCompute = () => {
    if (
      tensionAppliquer !== null &&
      nbrdeLed !== null &&
      intensiteMa !== null
    ) {
      if (tensionAppliquer <= 0) {
        setResult(t("Invalid input"));
        return;
      }

      if (checkTypeMontage) {
        setResult(resultatFinalDeLed());
      } else {
        setResult(resultaFinaleLedParallele());
      }
    }
  };

  const resultatFinalDeLed = () => {
    const voltsFinal = tensionAppliquer - nbrdeLed * VTypeDeLed;
    if (voltsFinal < 0) return "LED voltage > to input!";
    const resutlOhm = voltsFinal / (intensiteMa * 0.001);
    const nbreWatts = resutlOhm * (intensiteMa * 0.001 * (intensiteMa * 0.001));
    return `Serie...\nResistance: ~${resutlOhm.toFixed(
      2,
    )} ohm\nPower Dissipation: ~${nbreWatts.toFixed(4)} W`;
  };

  const resultaFinaleLedParallele = () => {
    const voltFinal = tensionAppliquer - VTypeDeLed;
    if (voltFinal < 0) return t("Too low voltage!");
    const intensiteFinal = nbrdeLed * (intensiteMa * 0.001);
    const calculFinalLedPar = voltFinal / intensiteFinal;
    const nbredeWatts =
      calculFinalLedPar * (intensiteMa * 0.001 * (intensiteMa * 0.001));
    return `Parallel...\nResistance: ~${calculFinalLedPar.toFixed(
      2,
    )} ohms\nPower Dissipation: ~${nbredeWatts.toFixed(4)} W`;
  };

  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>
            {t("LED Resistor Calculator: Series and Parallel LEDs.")}
          </h1>
          <p className={paragraph}>
            {rich(
              t(
                "Design your LED circuits safely and precisely with our <0>LED resistor calculator</0>. Whether you're connecting your LEDs in <1>series</1> or in <2>parallel</2>, this tool instantly finds the perfect resistor value to achieve the ideal brightness and protect your LEDs.",
              ),
              [
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
                (c) => <strong>{c}</strong>,
              ],
            )}
          </p>
          <h2 className={h_2}>{t("Just enter your parameters:")}</h2>
          <p className={paragraph_bar}>
            <strong>{t("Supply voltage (V)")}</strong> ,
            <strong>{t("Number of LEDs")}</strong>,{" "}
            <strong>{t("LED current (mA)")}</strong>,{" "}
            <strong>
              {t("LED type or color (red, green, blue, white, etc.)")}
            </strong>{" "}
          </p>
          <p className={paragraph_bar}>
            {t(
              "The calculator automatically applies Ohm's Law and adjusts based on the forward voltage typical for each LED color. You'll instantly get the resistor value, power dissipation, and total circuit voltage making LED design easier than ever.",
            )}
          </p>
        </div>
        <div>
          <div className={calc_wrapper}>
            <h3 className={calc_h_3_title}>{t("LED Resistor Calculator")}</h3>

            <div className="space-y-2">
              <div className="flex items-center gap-2 w-full">
                {" "}
                <Input
                  type="number"
                  placeholder={t("Supply voltage (V)")}
                  value={tensionAppliquer}
                  onChange={(e) =>
                    setTensionAppliquer(parseFloat(e.target.value))
                  }
                  className="w-full "
                />
                <p>V</p>
              </div>
              <div className="flex items-center gap-2 w-full">
                <Input
                  type="number"
                  placeholder={t("Number of LEDs")}
                  value={nbrdeLed}
                  onChange={(e) => setNbrdeLed(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p>{t("LED")}</p>
              </div>
              <div className="flex items-center gap-2 w-full">
                <Input
                  type="number"
                  placeholder={t("LED current (mA)")}
                  value={intensiteMa}
                  onChange={(e) => setIntensiteMa(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p>{t("mA")}</p>
              </div>

              <select
                value={VTypeDeLed}
                onChange={(e) => setVTypeDeLed(parseFloat(e.target.value))}
                className="w-full border rounded p-2"
              >
                <option value={1.8}>{t("Red LED (1.8 V)")}</option>
                <option value={3.6}>{t("Blue LED (3.6 V)")}</option>
                <option value={3.5}>{t("Green LED (3.5 V)")}</option>
                <option value={2.2}>{t("Yellow LED (2.2 V)")}</option>
                <option value={4.0}>{t("White LED (4.0 V)")}</option>
                <option value={3.3}>{t("White LED 1 W (3.3 V)")}</option>
              </select>
              <div className="flex space-x-4">
                <label>
                  <input
                    type="radio"
                    checked={checkTypeMontage}
                    onChange={() => setCheckTypeMontage(true)}
                  />
                  {t("Series")}
                </label>
                <label>
                  <input
                    type="radio"
                    checked={!checkTypeMontage}
                    onChange={() => setCheckTypeMontage(false)}
                  />
                  {t("Parallel")}
                </label>
              </div>
              <Button
                onClick={handleCompute}
                className="w-full p-2 bg-gray-600 text-white rounded"
              >
                {t("Compute")}
              </Button>
              <Button
                onClick={() => {
                  setTensionAppliquer(0);
                  setNbrdeLed(1);
                  setIntensiteMa(10);
                  setResult("-");
                }}
                className="w-full p-2 bg-red-500 text-white rounded"
              >
                {t("Reset")}
              </Button>
            </div>

            {result && (
              <div className="mt-4 p-4 bg-white border rounded-md text-center">
                <pre className="whitespace-pre-wrap font-bold text-center">
                  {result}
                </pre>
              </div>
            )}
            <Image
              src={ledResistorFormula}
              alt={t("LED resistor formula")}
              className="my-3 rounded-md"
            />
            <Image
              src={ledimg}
              alt={t("LED resistor")}
              className="my-3 rounded-md"
            />
          </div>{" "}
        </div>
      </div>
    </>
  );
}
