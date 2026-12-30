"use client";
import { useI18n } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useEffect, useState } from "react";
import chutetension from "@/public/chute_de_tension.png";
import { useRouter } from "next/navigation";
import {
  calc_h_3_title,
  calc_wrapper,
  grid_container,
  h_1,
  h_2,
  h_3,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";

const resistivityValues: Record<string, number> = {
  Silver: 0.0000000159,
  Copper: 0.0000000168,
  Gold: 0.0000000172,
  Aluminium: 0.0000000244,
  Calcium: 0.0000000282,
  Tungsten: 0.0000000336,
  Zinc: 0.000000056,
  Nickel: 0.000000059,
  Lithium: 0.0000000699,
  Iron: 0.0000000928,
  Platine: 0.0000001,
  Tin: 0.000000106,
};

const lengthConversions: Record<string, number> = {
  cm: 0.01,
  dm: 0.1,
  m: 1.0,
  dam: 10.0,
  hm: 100.0,
  km: 1000.0,
};

const sectionConversions: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  dm: 0.1,
};

// AWG → diamètre en mm
const awgDiameters: Record<number, number> = {};
for (let n = 0; n <= 40; n++) {
  awgDiameters[n] = 0.127 * Math.pow(92, (36 - n) / 39);
}

export default function VoltageDropCalculator() {
  const { t } = useI18n();
  const [material, setMaterial] = useState("Silver");
  const [lengthUnit, setLengthUnit] = useState("m");
  const [sectionUnit, setSectionUnit] = useState("mm"); // mm ou mm2
  const [length, setLength] = useState("");
  const [diameterInput, setDiameterInput] = useState("");

  // Current input
  const [currentType, setCurrentType] = useState<"A" | "W">("A");
  const [current, setCurrent] = useState(""); // en A ou W selon type
  const [inputVoltage, setInputVoltage] = useState("230"); // tension si W

  // Autres paramètres
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [mode, setMode] = useState<"AC" | "DC">("DC");

  // Résultats
  const [voltageDrop, setVoltageDrop] = useState<number | null>(null);
  const [powerLost, setPowerLost] = useState<number | null>(null);
  const [percentLoss, setPercentLoss] = useState<number | null>(null);
  const [resistanceTotal, setResistanceTotal] = useState<number | null>(null);

  const route = useRouter();

  const computeVoltageDrop = () => {
    if (!length || !diameterInput || !current) return;

    const resistivity = resistivityValues[material];
    let convertedLength = parseFloat(length) * lengthConversions[lengthUnit];
    if (isRoundTrip) convertedLength *= 2;

    // Calcul du courant
    let currentValue = parseFloat(current);
    let voltageInputValue = parseFloat(inputVoltage) || 230;

    if (currentType === "W") {
      currentValue = parseFloat(current) / voltageInputValue;
    }

    // Diamètre / Section
    let diameterMM = parseFloat(diameterInput);
    if (sectionUnit === "mm2") {
      diameterMM = Math.sqrt((4 * parseFloat(diameterInput)) / Math.PI);
    }

    const radius = (diameterMM * 0.001) / 2; // mm → m
    const area = Math.PI * radius * radius;
    const resistance = resistivity * (convertedLength / area);

    // Calcul tension perdue
    let result = 0;
    if (mode === "DC") result = resistance * currentValue;
    else result = 2 * resistance * currentValue; // AC monophasé

    setVoltageDrop(result);
    setResistanceTotal(resistance);

    // Power lost
    const power = result * currentValue;
    setPowerLost(power);

    // % perte
    const percent = (result / voltageInputValue) * 100;
    setPercentLoss(percent);
  };

  useEffect(() => {
    computeVoltageDrop();
  }, [
    lengthUnit,
    material,
    sectionUnit,
    isRoundTrip,
    mode,
    currentType,
    inputVoltage,
  ]);

  return (
    <div className={grid_container}>
      <div className={text_container}>
        <h1 className={h_1}>{t("Voltage Drop Calculator")}</h1>
        <p className={paragraph}>
          {t(
            "This voltage drop calculator is a simple tool that helps you determine what voltage is lost when electric current moves through a wire.",
          )}
        </p>

        <p className={paragraph_bar}>
          {t(
            "Whether you're designing a low-voltage system, sizing a cable for a power installation, or checking if your wiring is efficient, this tool gives you quick and accurate results.",
          )}
        </p>

        <h2 className={h_2}>
          {t(
            "Our cable voltage drop calculator works by taking four essential parameters:",
          )}
        </h2>

        <p className={paragraph}>
          {t(
            "The material of the conductor (copper or aluminum), The wire length, The wire diameter or cross-section, And the current (intensity) flowing through the cable. With these inputs, the tool instantly calculates the voltage drop, helping you choose the right cable for safe and efficient performance.",
          )}
        </p>
        <p className={paragraph}>
          {t(
            "For electronics projects, it can even be used as a voltage drop resistor calculator, giving you a clear idea of how much tension is lost due to resistance.",
          )}
        </p>

        <p className={paragraph}>
          {t(
            "Accurate voltage drop estimation is crucial to avoid overheating, energy waste, and malfunctioning equipment. This calculator simplifies the process and ensures your electrical installations remain reliable and compliant.",
          )}
        </p>
      </div>
      <div>
        <div className={calc_wrapper}>
          <h3 className={calc_h_3_title}>{t("Voltage Drop Calculator")}</h3>

          {/* Material */}
          <label className="block">
            {t("Conductor material:")}
            <select
              className="w-full p-2 border rounded"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              {Object.keys(resistivityValues).map((mat) => (
                <option key={mat} value={mat}>
                  {t(mat)}
                </option>
              ))}
            </select>
          </label>

          {/* Length */}
          <label className="block mt-2">
            {t("Length")} ({lengthUnit}):
            <Input
              type="number"
              className="w-full p-2 border rounded"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <select
              className="w-full p-2 border rounded mt-1"
              value={lengthUnit}
              onChange={(e) => setLengthUnit(e.target.value)}
            >
              {Object.keys(lengthConversions).map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>

          {/* Diameter / Section */}
          <label className="block mt-2">
            {t("Diameter / Section:")}
            <div className="flex gap-2 mt-1">
              <Input
                type="number"
                className="w-full p-2 border rounded"
                value={diameterInput}
                onChange={(e) => setDiameterInput(e.target.value)}
              />

              <select
                className="p-2 border rounded"
                value={sectionUnit}
                onChange={(e) => setSectionUnit(e.target.value)}
              >
                <option value="mm">{t("mm (diameter)")}</option>
                <option value="mm2">{t("mm² (section)")}</option>
              </select>

              <select
                className="p-2 border rounded"
                onChange={(e) => {
                  if (e.target.value !== "") {
                    const awg = Number(e.target.value);
                    const mm = awgDiameters[awg];
                    setDiameterInput(mm.toFixed(3));
                  }
                }}
              >
                <option value="">AWG</option>
                {Object.keys(awgDiameters).map((awg) => (
                  <option key={awg} value={awg}>
                    {awg}
                  </option>
                ))}
              </select>
            </div>
          </label>

          {/* Load */}
          <label className="block mt-2">
            {t("Load:")}
            <div className="flex gap-2 mt-1">
              <Input
                type="number"
                className="w-full p-2 border rounded"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
              />
              <select
                className="p-2 border rounded"
                value={currentType}
                onChange={(e) => setCurrentType(e.target.value as "A" | "W")}
              >
                <option value="A">A</option>
                <option value="W">W</option>
              </select>

              {currentType === "W" && (
                <Input
                  type="number"
                  className="w-full p-2 border rounded"
                  value={inputVoltage}
                  onChange={(e) => setInputVoltage(e.target.value)}
                  placeholder={t("DC Voltage (V)")}
                />
              )}
            </div>
          </label>

          {/* AC / DC */}
          <label className="block mt-2">
            {t("Current type:")}
            <select
              className="w-full p-2 border rounded"
              value={mode}
              onChange={(e) => setMode(e.target.value as "AC" | "DC")}
            >
              <option value="DC">{t("DC")}</option>
              <option value="AC">{t("AC")}</option>
            </select>
          </label>

          {/* Round trip */}
          <label className=" mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={isRoundTrip}
              onChange={(e) => setIsRoundTrip(e.target.checked)}
            />
            {t("Round trip (go & return)")}
          </label>

          <Button
            onClick={computeVoltageDrop}
            className="w-full mt-4 p-2 bg-gray-600 text-white rounded"
          >
            {t("Compute")}
          </Button>

          <Button
            onClick={() => {
              setCurrent("");
              setVoltageDrop(null);
              setLength("");
              setDiameterInput("");
              setPowerLost(null);
              setPercentLoss(null);
              setIsRoundTrip(false);
              setMode("DC");
              setCurrentType("A");
              setInputVoltage("230");
              setResistanceTotal(null);
            }}
            className="w-full mt-4 p-2 bg-red-500 text-white rounded"
          >
            {t("Reset")}
          </Button>

          {/* Results */}
          <div className="my-4 p-4 bg-white border rounded-md text-center">
            <div className="font-bold">
              {t("Voltage drop: {3} V", {
                3: voltageDrop ? voltageDrop.toFixed(3) : "-",
              })}
            </div>

            <div className="font-bold mt-2">
              {t("Resistance: {4} Ω", {
                4: resistanceTotal ? resistanceTotal.toFixed(4) : "-",
              })}
            </div>

            <div className="font-bold mt-2">
              {t("Power lost: {kW}", {
                kW: powerLost
                  ? powerLost < 1000
                    ? powerLost.toFixed(2) + " W"
                    : (powerLost / 1000).toFixed(3) + " kW"
                  : "-",
              })}
            </div>
          </div>

          <div className="flex justify-center my-5">
            <Image src={chutetension} alt="" className="rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}
