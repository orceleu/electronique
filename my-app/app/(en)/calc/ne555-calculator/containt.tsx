"use client";

import { useI18n } from "@/app/i18n/client";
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
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import monostable from "@/public/proCalc/ne555_mono.png";
import monostableformula from "@/public/formulaScreen/ne555mono.png";
import astable from "@/public/proCalc/ne555astable.png";
import astableformula from "@/public/formulaScreen/ne555astable.png";
import periodformula from "@/public/formulaScreen/period.png";
import dutyformula from "@/public/formulaScreen/ne555duty.png";
import capacitorformula from "@/public/formulaScreen/ne555capacitance.png";
import r1formula from "@/public/formulaScreen/nee55r1.png";
import r2formula from "@/public/formulaScreen/ne555r2.png";
import monoformula from "@/public/formulaScreen/monostabe.png";
import monofc from "@/public/formulaScreen/monofc.png";
import monofr from "@/public/formulaScreen/monofr.png";

import ne555f from "@/public/formulaScreen/ne555_frequency.png";
type Mode = "astable" | "monostable";

const R_FACTORS = { Ω: 1, kΩ: 1e3 };
const C_FACTORS = { F: 1, μF: 1e-6, nF: 1e-9, pF: 1e-12 };
const F_FACTORS = { Hz: 1, kHz: 1e3 };

const toBaseUnit = (
  value: number,
  unit:
    | keyof typeof R_FACTORS
    | keyof typeof C_FACTORS
    | keyof typeof F_FACTORS,
  type: "R" | "C" | "F",
): number => {
  if (type === "R") return value * R_FACTORS[unit as keyof typeof R_FACTORS];
  if (type === "C") return value * C_FACTORS[unit as keyof typeof C_FACTORS];
  if (type === "F") return value * F_FACTORS[unit as keyof typeof F_FACTORS];
  return value;
};

const fromBaseUnit = (
  value: number,
  unit:
    | keyof typeof R_FACTORS
    | keyof typeof C_FACTORS
    | keyof typeof F_FACTORS,
  type: "R" | "C" | "F",
): number => {
  if (type === "R") return value / R_FACTORS[unit as keyof typeof R_FACTORS];
  if (type === "C") return value / C_FACTORS[unit as keyof typeof C_FACTORS];
  if (type === "F") return value / F_FACTORS[unit as keyof typeof F_FACTORS];
  return value;
};

export default function Ne555Calculator() {
  const { t } = useI18n();
  const [r1Raw, setR1Raw] = useState<string>("");
  const [r2Raw, setR2Raw] = useState<string>("");
  const [cRaw, setCRaw] = useState<string>("");
  const [fRaw, setFRaw] = useState<string>("");

  const [rUnit, setRUnit] = useState<keyof typeof R_FACTORS>("kΩ");
  const [cUnit, setCUnit] = useState<keyof typeof C_FACTORS>("μF");
  const [fUnit, setFUnit] = useState<keyof typeof F_FACTORS>("Hz");

  const [mode, setMode] = useState<Mode>("astable");

  const [period, setPeriod] = useState<number | null>(null);
  const [dutyCycle, setDutyCycle] = useState<number | null>(null);
  const [resultValue, setResultValue] = useState<number | null>(null);
  const [resultType, setResultType] = useState<"R" | "C" | "F" | null>(null);

  const r1Base = r1Raw === "" ? NaN : toBaseUnit(parseFloat(r1Raw), rUnit, "R");
  const r2Base = r2Raw === "" ? NaN : toBaseUnit(parseFloat(r2Raw), rUnit, "R");
  const cBase = cRaw === "" ? NaN : toBaseUnit(parseFloat(cRaw), cUnit, "C");
  const fBase = fRaw === "" ? NaN : toBaseUnit(parseFloat(fRaw), fUnit, "F");

  const emptyFields = useMemo(() => {
    let count = 0;
    if (mode === "astable") {
      if (r1Raw === "") count++;
      if (r2Raw === "") count++;
      if (cRaw === "") count++;
      if (fRaw === "") count++;
    } else {
      if (r1Raw === "") count++;
      if (cRaw === "") count++;
      if (fRaw === "") count++;
    }
    return count;
  }, [r1Raw, r2Raw, cRaw, fRaw, mode]);

  useEffect(() => {
    setPeriod(null);
    setDutyCycle(null);
    setResultValue(null);
    setResultType(null);

    if (emptyFields === 1) {
      if (mode === "astable") {
        const ln2 = Math.log(2);
        if (fRaw === "") {
          if (!isNaN(r1Base) && !isNaN(r2Base) && !isNaN(cBase) && cBase > 0) {
            const totalR = r1Base + 2 * r2Base;
            const f = 1 / (ln2 * cBase * totalR);
            setResultValue(f);
            setResultType("F");

            setPeriod(1 / f);
            setDutyCycle(((r1Base + r2Base) / (r1Base + 2 * r2Base)) * 100);
          }
        } else if (cRaw === "") {
          if (!isNaN(fBase) && !isNaN(r1Base) && !isNaN(r2Base) && fBase > 0) {
            const c = 1 / (fBase * ln2 * (r1Base + 2 * r2Base));
            setResultValue(c);
            setResultType("C");

            setPeriod(1 / fBase);
            setDutyCycle(((r1Base + r2Base) / (r1Base + 2 * r2Base)) * 100);
          }
        } else if (r1Raw === "" && r2Raw !== "") {
          if (!isNaN(fBase) && !isNaN(r2Base) && !isNaN(cBase) && fBase > 0) {
            const totalR = 1 / (fBase * ln2 * cBase);
            const r1 = totalR - 2 * r2Base;
            if (r1 > 0) {
              setResultValue(r1);
              setResultType("R");
              setPeriod(1 / fBase);
              setDutyCycle(((r1 + r2Base) / (r1 + 2 * r2Base)) * 100);
            }
          }
        } else if (r2Raw === "" && r1Raw !== "") {
          if (!isNaN(fBase) && !isNaN(r1Base) && !isNaN(cBase) && fBase > 0) {
            const totalR = 1 / (fBase * ln2 * cBase);
            const r2 = (totalR - r1Base) / 2;
            if (r2 > 0) {
              setResultValue(r2);
              setResultType("R");
              setPeriod(1 / fBase);
              setDutyCycle(((r1Base + r2) / (r1Base + 2 * r2)) * 100);
            }
          }
        }
      } else if (mode === "monostable") {
        if (fRaw === "") {
          if (!isNaN(r1Base) && !isNaN(cBase) && cBase > 0) {
            const T = 1.1 * r1Base * cBase;
            setResultValue(T);
            setResultType("F");
          }
        } else if (cRaw === "") {
          if (!isNaN(fBase) && !isNaN(r1Base)) {
            const c = fBase / (1.1 * r1Base);
            setResultValue(c);
            setResultType("C");
          }
        } else if (r1Raw === "") {
          if (!isNaN(fBase) && !isNaN(cBase)) {
            const r = fBase / (1.1 * cBase);
            setResultValue(r);
            setResultType("R");
          }
        }
      }
    }
  }, [r1Raw, r2Raw, cRaw, fRaw, mode, emptyFields, rUnit, cUnit, fUnit]);

  const handleClear = () => {
    setR1Raw("");
    setR2Raw("");
    setCRaw("");
    setFRaw("");
    setResultValue(null);
    setPeriod(null);
    setDutyCycle(null);
    setResultType(null);
  };

  const showR2 = mode === "astable";
  const frequencyLabel = mode === "astable" ? "Frequency (f)" : "Time (T)";

  const formatTimeResult = (seconds: number) => {
    if (seconds >= 1) return `${seconds.toPrecision(4)} s`;
    if (seconds >= 1e-3) return `${(seconds * 1e3).toPrecision(4)} ms`;
    if (seconds >= 1e-6) return `${(seconds * 1e6).toPrecision(4)} µs`;
    return `${seconds.toPrecision(4)} s`;
  };

  return (
    <div className={grid_container}>
      <div className={text_container}>
        <h1 className={h_1}>{t("NE555 Timer Calculator")}</h1>

        <p className={paragraph}>
          {t(
            "Use CircuitSkill's 555 Timer Calculator to determine the output frequency or pulse duration of your 555 timer circuit, based on your chosen resistor and capacitor values. This tool accurately computes the characteristics of the square wave output for both Monostable (One-Shot) and Astable (Free-Running) configurations. In Monostable mode, also known as One-Shot mode, the 555 timer generates a single output pulse in response to a trigger signal. The duration of this pulse depends directly on the selected resistance and capacitance values. In Astable mode, also known as Free-Running mode, the 555 timer produces a continuous square wave output. Both the frequency and the high/low time periods of the waveform are calculated from the resistor and capacitor values, allowing you to design oscillators, clock signals, or PWM generators with precision.",
          )}
        </p>

        <p className={paragraph_bar}>
          {t(
            "The NE555 timer can operate up to ~500 kHz, but practically, stable and predictable frequencies are usually in the 100–200 kHz range.",
          )}{" "}
        </p>
        <h2 className={h_2}>{t("Astable Mode (free-running oscillator)")}</h2>

        <h3 className={h_3}>{t("Direct formulas:")}</h3>

        <Image src={ne555f} alt={t("NE555 timer frequency formula")} />
        <h4>{t("(since ln(2) ≈ 0.693)")}</h4>
        <h4 className="my-3">{t("Or")}</h4>
        <Image src={astableformula} alt={t("NE555 timer frequency formula")} />
        <h3 className={h_3}>{t("Period:")}</h3>
        <Image src={periodformula} alt={t("Period")} />
        <h3 className={h_3}>{t("Duty Cycle:")}</h3>
        <Image src={dutyformula} alt={t("Duty cycle")} />

        <h3 className={h_3}>{t("Inverse formulas (for missing values):")}</h3>
        <Image src={capacitorformula} alt={t("Duty cycle")} />
        <Image src={r1formula} alt={t("Duty cycle")} />
        <Image src={r2formula} alt={t("Duty cycle")} />
        <h2 className={h_2}>{t("Monostable Mode (one-shot)")}</h2>
        <h3 className={h_3}>{t("Direct formula:")}</h3>
        <Image src={monoformula} alt={t("Duty cycle")} />
        <h3 className={h_3}>{t("Inverse formulas:")}</h3>
        <Image src={monofc} alt={t("Duty cycle")} />
        <Image src={monofr} alt={t("Duty cycle")} />
      </div>
      <div>
        <div className={calc_wrapper}>
          <h3 className={calc_h_3_title}>{t("NE555 Timer Calculator")}</h3>

          <p className="my-2 text-center text-sm text-gray-700">
            {t("(Leave one field empty to compute its value)")}
          </p>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("Operating Mode:")}
            </label>
            <select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value as Mode);
                handleClear();
              }}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="astable">{t("Astable (Oscillator)")}</option>
              <option value="monostable">{t("Monostable (Timer)")}</option>
            </select>
          </div>

          {/* INPUTS */}
          <div className="space-y-3">
            {/* F / T */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder={frequencyLabel}
                value={fRaw}
                onChange={(e) => setFRaw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
              <select
                value={fUnit}
                onChange={(e) =>
                  setFUnit(e.target.value as keyof typeof F_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px]"
                disabled={mode === "monostable"}
              >
                <option value="Hz">Hz</option>
                <option value="kHz">kHz</option>
              </select>
            </div>

            {/* R1 */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder={mode === "astable" ? "Resistor R1" : "Resistor R"}
                value={r1Raw}
                onChange={(e) => setR1Raw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
              <select
                value={rUnit}
                onChange={(e) =>
                  setRUnit(e.target.value as keyof typeof R_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px]"
              >
                <option value="Ω">Ω</option>
                <option value="kΩ">kΩ</option>
              </select>
            </div>

            {/* R2 */}
            {showR2 && (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder={t("Resistor R2")}
                  value={r2Raw}
                  onChange={(e) => setR2Raw(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
                <select
                  value={rUnit}
                  onChange={(e) =>
                    setRUnit(e.target.value as keyof typeof R_FACTORS)
                  }
                  className="p-2 border border-gray-300 rounded-md min-w-[90px]"
                >
                  <option value="Ω">Ω</option>
                  <option value="kΩ">kΩ</option>
                </select>
              </div>
            )}

            {/* C */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder={t("Capacitor C")}
                value={cRaw}
                onChange={(e) => setCRaw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
              <select
                value={cUnit}
                onChange={(e) =>
                  setCUnit(e.target.value as keyof typeof C_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px]"
              >
                <option value="F">F</option>
                <option value="μF">μF</option>
                <option value="nF">nF</option>
                <option value="pF">pF</option>
              </select>
            </div>
          </div>

          <hr className="my-5 border-gray-300" />
          <h3 className="text-lg font-semibold mb-3 text-gray-700">
            {t("Results")}
          </h3>

          {/* Result missing */}
          {resultValue !== null && resultType && (
            <div className="flex items-center justify-between bg-white p-3 rounded-md shadow-sm mb-3">
              <span className="font-medium text-gray-600">
                {t("Missing value ({resultType}):", { resultType })}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-bold text-emerald-600">
                  {fromBaseUnit(
                    resultValue,
                    resultType === "R"
                      ? rUnit
                      : resultType === "C"
                        ? cUnit
                        : fUnit,
                    resultType,
                  ).toPrecision(4)}
                </span>
                <select
                  value={
                    resultType === "R"
                      ? rUnit
                      : resultType === "C"
                        ? cUnit
                        : fUnit
                  }
                  onChange={(e) => {
                    if (resultType === "R")
                      setRUnit(e.target.value as keyof typeof R_FACTORS);
                    else if (resultType === "C")
                      setCUnit(e.target.value as keyof typeof C_FACTORS);
                    else setFUnit(e.target.value as keyof typeof F_FACTORS);
                  }}
                  className="border border-gray-300 rounded-md p-1 text-sm"
                >
                  {resultType === "R" &&
                    Object.keys(R_FACTORS).map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  {resultType === "C" &&
                    Object.keys(C_FACTORS).map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  {resultType === "F" &&
                    Object.keys(F_FACTORS).map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                </select>
              </div>
            </div>
          )}

          {period && (
            <div className="flex justify-between p-2 bg-white rounded-md shadow-sm">
              <span className="text-gray-600 font-medium">
                {t("Period (T):")}
              </span>
              <span className="text-emerald-600 font-bold">
                {formatTimeResult(period)}
              </span>
            </div>
          )}

          {dutyCycle && (
            <div className="flex justify-between p-2 bg-white rounded-md shadow-sm mt-2">
              <span className="text-gray-600 font-medium">
                {t("Duty Cycle:")}
              </span>
              <span className="text-emerald-600 font-bold">
                {dutyCycle.toFixed(2)} %
              </span>
            </div>
          )}

          <button
            onClick={handleClear}
            className="mt-6 bg-red-500 hover:bg-red-600 text-white p-2 rounded w-full font-semibold"
          >
            {t("Reset All Fields")}
          </button>

          {mode === "monostable" ? (
            <div className="relative mt-4">
              <Image src={monostableformula} alt={t("Monostable formula")} />
              <Image
                src={monostable}
                alt={t("Monostable schematic")}
                className="w-full"
              />
            </div>
          ) : (
            <div className="relative mt-4">
              <Image src={astableformula} alt={t("Astable formula")} />
              <Image
                src={astable}
                alt={t("Astable schematic")}
                className="w-full"
              />
            </div>
          )}
        </div>{" "}
      </div>
    </div>
  );
}
