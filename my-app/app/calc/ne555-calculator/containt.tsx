"use client";

import {
  appName,
  grid_container,
  h_1,
  paragraph,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import monostable from "@/public/proCalc/ne555_mono.png";
import monostableformula from "@/public/formulaScreen/ne555mono.png";

import astable from "@/public/proCalc/ne555astable.png";
import astableformula from "@/public/formulaScreen/ne555astable.png";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import AutoPromotion from "@/app/clientComponent/autoPromotion";
type Mode = "astable" | "monostable";

// Conversion factors (to base unit: Ohm, Farad, Hertz)
const R_FACTORS = { Ω: 1, kΩ: 1e3 };
const C_FACTORS = { F: 1, μF: 1e-6, nF: 1e-9 };
const F_FACTORS = { Hz: 1, kHz: 1e3 };

// --- Conversion Functions ---

/**
 * Converts the value from the selected unit to the base unit (e.g., kΩ to Ω).
 */
const toBaseUnit = (
  value: number,
  unit:
    | keyof typeof R_FACTORS
    | keyof typeof C_FACTORS
    | keyof typeof F_FACTORS,
  type: "R" | "C" | "F"
): number => {
  if (type === "R") return value * R_FACTORS[unit as keyof typeof R_FACTORS];
  if (type === "C") return value * C_FACTORS[unit as keyof typeof C_FACTORS];
  if (type === "F") return value * F_FACTORS[unit as keyof typeof F_FACTORS];
  return value;
};

/**
 * Converts the value from the base unit to the selected display unit (e.g., Ω to kΩ).
 */
const fromBaseUnit = (
  value: number,
  unit:
    | keyof typeof R_FACTORS
    | keyof typeof C_FACTORS
    | keyof typeof F_FACTORS,
  type: "R" | "C" | "F"
): number => {
  if (type === "R") return value / R_FACTORS[unit as keyof typeof R_FACTORS];
  if (type === "C") return value / C_FACTORS[unit as keyof typeof C_FACTORS];
  if (type === "F") return value / F_FACTORS[unit as keyof typeof F_FACTORS];
  return value;
};

// --- Composant Principal ---
export default function Ne555Calculator() {
  // Input states
  const [r1Raw, setR1Raw] = useState<string>("");
  const [r2Raw, setR2Raw] = useState<string>("");
  const [cRaw, setCRaw] = useState<string>("");
  const [fRaw, setFRaw] = useState<string>("");

  // Unit states
  const [rUnit, setRUnit] = useState<keyof typeof R_FACTORS>("kΩ");
  const [cUnit, setCUnit] = useState<keyof typeof C_FACTORS>("μF");
  const [fUnit, setFUnit] = useState<keyof typeof F_FACTORS>("Hz");

  // Mode state
  const [mode, setMode] = useState<Mode>("astable");

  // Result states (for display below inputs)
  const [period, setPeriod] = useState<number | null>(null);
  const [dutyCycle, setDutyCycle] = useState<number | null>(null);
  const [calculatedT, setCalculatedT] = useState<number | null>(null); // For Monostable result

  // Base numerical values (for computation)
  const r1Base = r1Raw === "" ? NaN : toBaseUnit(parseFloat(r1Raw), rUnit, "R");
  const r2Base = r2Raw === "" ? NaN : toBaseUnit(parseFloat(r2Raw), rUnit, "R");
  const cBase = cRaw === "" ? NaN : toBaseUnit(parseFloat(cRaw), cUnit, "C");
  const fBase = fRaw === "" ? NaN : toBaseUnit(parseFloat(fRaw), fUnit, "F");

  // Only for monostable mode (total resistance R)
  const rTotalMonostable = mode === "monostable" && r1Raw !== "" ? r1Base : NaN;

  // Determines how many fields are empty
  const emptyFields = useMemo(() => {
    let count = 0;
    if (mode === "astable") {
      if (r1Raw === "") count++;
      if (r2Raw === "") count++;
      if (cRaw === "") count++;
      if (fRaw === "") count++;
    } else {
      // monostable
      if (r1Raw === "") count++;
      if (cRaw === "") count++;
      if (fRaw === "") count++;
    }
    return count;
  }, [r1Raw, r2Raw, cRaw, fRaw, mode]);

  /**
   * Automatic calculation logic and results update.
   */
  useEffect(() => {
    // Reset results on any change
    setPeriod(null);
    setDutyCycle(null);
    setCalculatedT(null);

    if (emptyFields === 1) {
      // --- Astable Mode Calculation (Frequency, Period, Duty Cycle) ---
      if (mode === "astable") {
        const ln2 = Math.log(2);

        if (fRaw === "") {
          // Calculate F: R1, R2, C are known
          if (!isNaN(r1Base) && !isNaN(r2Base) && !isNaN(cBase) && cBase > 0) {
            const totalR = r1Base + 2 * r2Base;
            const f = 1 / (ln2 * cBase * totalR);
            setFRaw(fromBaseUnit(f, fUnit, "F").toPrecision(4));

            // Calculate related results (Period and Duty Cycle)
            const T = 1 / f;
            const duty = ((r1Base + r2Base) / (r1Base + 2 * r2Base)) * 100;

            setPeriod(T);
            setDutyCycle(duty);
          }
        } else if (cRaw === "") {
          // Calculate C: F, R1, R2 are known
          if (!isNaN(fBase) && !isNaN(r1Base) && !isNaN(r2Base) && fBase > 0) {
            const totalR = r1Base + 2 * r2Base;
            const c = 1 / (fBase * ln2 * totalR);
            setCRaw(fromBaseUnit(c, cUnit, "C").toPrecision(4));

            // Calculate related results
            const T = 1 / fBase;
            const duty = ((r1Base + r2Base) / (r1Base + 2 * r2Base)) * 100;

            setPeriod(T);
            setDutyCycle(duty);
          }
        }
        // ... (R1 and R2 calculation logic remains the same)
        else if (r1Raw === "" && r2Raw !== "") {
          if (
            !isNaN(fBase) &&
            !isNaN(r2Base) &&
            !isNaN(cBase) &&
            fBase > 0 &&
            cBase > 0
          ) {
            const totalR = 1 / (fBase * ln2 * cBase);
            const r1 = totalR - 2 * r2Base;
            if (r1 > 0) {
              setR1Raw(fromBaseUnit(r1, rUnit, "R").toPrecision(4));
              // Calculate related results
              const T = 1 / fBase;
              const duty = ((r1 + r2Base) / (r1 + 2 * r2Base)) * 100;
              setPeriod(T);
              setDutyCycle(duty);
            } else {
              setR1Raw("");
            }
          }
        } else if (r2Raw === "" && r1Raw !== "") {
          if (
            !isNaN(fBase) &&
            !isNaN(r1Base) &&
            !isNaN(cBase) &&
            fBase > 0 &&
            cBase > 0
          ) {
            const totalR = 1 / (fBase * ln2 * cBase);
            const twoR2 = totalR - r1Base;
            const r2 = twoR2 / 2;
            if (r2 > 0) {
              setR2Raw(fromBaseUnit(r2, rUnit, "R").toPrecision(4));
              // Calculate related results
              const T = 1 / fBase;
              const duty = ((r1Base + r2) / (r1Base + 2 * r2)) * 100;
              setPeriod(T);
              setDutyCycle(duty);
            } else {
              setR2Raw("");
            }
          }
        }
      }

      // --- Monostable Mode Calculation (Time T) ---
      else if (mode === "monostable") {
        if (fRaw === "") {
          // Calculate T (Time): R, C known
          // T = 1.1 * R * C
          if (!isNaN(rTotalMonostable) && !isNaN(cBase) && cBase > 0) {
            const T = 1.1 * rTotalMonostable * cBase;
            setFRaw(T.toPrecision(4));
            setCalculatedT(T);
          }
        } else if (cRaw === "") {
          // Calculate C: T (F), R known
          const T = fBase;
          if (
            !isNaN(T) &&
            !isNaN(rTotalMonostable) &&
            T > 0 &&
            rTotalMonostable > 0
          ) {
            const c = T / (1.1 * rTotalMonostable);
            setCRaw(fromBaseUnit(c, cUnit, "C").toPrecision(4));
            setCalculatedT(T);
          }
        } else if (r1Raw === "") {
          // Calculate R: T (F), C known
          const T = fBase;
          if (!isNaN(T) && !isNaN(cBase) && T > 0 && cBase > 0) {
            const r = T / (1.1 * cBase);
            setR1Raw(fromBaseUnit(r, rUnit, "R").toPrecision(4));
            setCalculatedT(T);
          }
        }

        // Ensure R2 is empty in monostable mode
        if (r2Raw !== "") {
          setR2Raw("");
        }
      }
    }

    // If all fields are filled, still compute and show results
    if (emptyFields === 0) {
      if (
        mode === "astable" &&
        !isNaN(r1Base) &&
        !isNaN(r2Base) &&
        !isNaN(cBase)
      ) {
        // Recalculate and display period/duty cycle based on user inputs
        const totalR = r1Base + 2 * r2Base;
        const f = 1 / (Math.log(2) * cBase * totalR);
        const T = 1 / f;
        const duty = ((r1Base + r2Base) / (r1Base + 2 * r2Base)) * 100;
        setPeriod(T);
        setDutyCycle(duty);
      } else if (mode === "monostable" && !isNaN(r1Base) && !isNaN(cBase)) {
        const T = 1.1 * r1Base * cBase;
        setCalculatedT(T);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r1Raw, r2Raw, cRaw, fRaw, rUnit, cUnit, fUnit, mode, emptyFields]);

  // Function to reset all fields
  const handleClear = () => {
    setR1Raw("");
    setR2Raw("");
    setCRaw("");
    setFRaw("");
    setPeriod(null);
    setDutyCycle(null);
    setCalculatedT(null);
  };

  // Style for computed fields (for visual feedback)
  const getComputedStyle = (raw: string) => {
    return raw === "" ? { color: "gray" } : { color: "green" };
  };

  // Dynamic label for Frequency/Time input
  const frequencyLabel = mode === "astable" ? "Frequency (f)" : "Time (T)";
  const frequencyUnitLabel = mode === "astable" ? fUnit : "s";

  // Conditional display of R2
  const showR2 = mode === "astable";

  // Helper for formatting time/period results
  const formatTimeResult = (seconds: number) => {
    if (seconds >= 1) return `${seconds.toPrecision(4)} s`;
    if (seconds >= 1e-3) return `${(seconds * 1e3).toPrecision(4)} ms`;
    if (seconds >= 1e-6) return `${(seconds * 1e6).toPrecision(4)} µs`;
    return `${seconds.toPrecision(4)} s`;
  };
  return (
    <>
      <div className={grid_container}>
        <div className={text_container}>
          <h1 className={h_1}>555 Timer Calculator.</h1>
          <p className={paragraph}>
            Use CircuitSkill&apos;s 555 Timer Calculator to determine the output
            frequency or pulse duration of your 555 timer circuit, based on your
            chosen resistor and capacitor values. This tool accurately computes
            the characteristics of the square wave output for both Monostable
            (One-Shot) and Astable (Free-Running) configurations. In Monostable
            mode, also known as One-Shot mode, the 555 timer generates a single
            output pulse in response to a trigger signal. The duration of this
            pulse depends directly on the selected resistance and capacitance
            values. In Astable mode, also known as Free-Running mode, the 555
            timer produces a continuous square wave output. Both the frequency
            and the high/low time periods of the waveform are calculated from
            the resistor and capacitor values, allowing you to design
            oscillators, clock signals, or PWM generators with precision.
          </p>
          <p className={paragraph_bar}>
            The NE555 timer can operate up to ~500 kHz, but practically, stable
            and predictable frequencies are usually in the 100–200 kHz
            range.{" "}
          </p>
          <AutoPromotion />
        </div>
        <div className="p-4 max-w-lg mx-auto bg-gray-100 mt-[100px] shadow-lg rounded-md">
          <h2 className="text-2xl text-center font-bold mb-4 text-gray-800">
            NE555 Timer Calculator
          </h2>
          <p className="my-2 text-center text-sm text-gray-700">
            (Leave one field empty to compute its value automatically)
          </p>

          {/* Mode Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Operating Mode:
            </label>
            <select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value as Mode);
                handleClear(); // Clear inputs upon mode change
              }}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="astable">Astable (Oscillator) </option>
              <option value="monostable">Monostable (Timer)</option>
            </select>
          </div>

          <hr className="my-4 border-gray-300" />

          {/* INPUTS SECTION */}
          <div className="space-y-3">
            {/* Frequency / Time */}
            <div className="w-full flex items-center gap-2">
              <input
                type="number"
                placeholder={`${frequencyLabel}`}
                value={fRaw}
                onChange={(e) => setFRaw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                style={getComputedStyle(fRaw)}
              />
              <select
                value={fUnit}
                onChange={(e) =>
                  setFUnit(e.target.value as keyof typeof F_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px] bg-white"
                disabled={mode === "monostable"}
              >
                <option value="Hz">Hz</option>
                <option value="kHz">kHz</option>
              </select>
            </div>

            {/* Resistor R1 (R in monostable) */}
            <div className="w-full flex items-center gap-2">
              <input
                type="number"
                placeholder={mode === "astable" ? "Resistor R1" : "Resistor R"}
                value={r1Raw}
                onChange={(e) => setR1Raw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                style={getComputedStyle(r1Raw)}
              />
              <select
                value={rUnit}
                onChange={(e) =>
                  setRUnit(e.target.value as keyof typeof R_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px] bg-white"
              >
                <option value="Ω">Ω</option>
                <option value="kΩ">kΩ</option>
              </select>
            </div>

            {/* Resistor R2 (Astable only) */}
            {showR2 && (
              <div className="w-full flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Resistor R2"
                  value={r2Raw}
                  onChange={(e) => setR2Raw(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  style={getComputedStyle(r2Raw)}
                />
                <select
                  value={rUnit}
                  onChange={(e) =>
                    setRUnit(e.target.value as keyof typeof R_FACTORS)
                  }
                  className="p-2 border border-gray-300 rounded-md min-w-[90px] bg-white"
                >
                  <option value="Ω">Ω</option>
                  <option value="kΩ">kΩ</option>
                </select>
              </div>
            )}

            {/* Capacitance */}
            <div className="w-full flex items-center gap-2">
              <input
                type="number"
                placeholder="Capacitor C"
                value={cRaw}
                onChange={(e) => setCRaw(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                style={getComputedStyle(cRaw)}
              />
              <select
                value={cUnit}
                onChange={(e) =>
                  setCUnit(e.target.value as keyof typeof C_FACTORS)
                }
                className="p-2 border border-gray-300 rounded-md min-w-[90px] bg-white"
              >
                <option value="F">F</option>
                <option value="μF">μF</option>
                <option value="nF">nF</option>
              </select>
            </div>
          </div>

          {/* RESULTS SECTION */}
          <hr className="my-5 border-gray-300" />
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Results</h3>

          {mode === "astable" && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2 bg-white rounded-md shadow-sm">
                <span className="font-medium text-gray-600">
                  Frequency (f):
                </span>
                <span className="font-bold text-emerald-600">
                  {fRaw ? `${fRaw} ${fUnit}` : "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white rounded-md shadow-sm">
                <span className="font-medium text-gray-600">Period (T):</span>
                <span className="font-bold text-emerald-600">
                  {period !== null ? formatTimeResult(period) : "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white rounded-md shadow-sm">
                <span className="font-medium text-gray-600">Duty Cycle:</span>
                <span className="font-bold text-emerald-600">
                  {dutyCycle !== null ? `${dutyCycle.toFixed(2)} %` : "N/A"}
                </span>
              </div>
            </div>
          )}

          {mode === "monostable" && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center p-2 bg-white rounded-md shadow-sm">
                <span className="font-medium text-gray-600">
                  Calculated Time (T):
                </span>
                <span className="font-bold text-emerald-600">
                  {calculatedT !== null ? formatTimeResult(calculatedT) : "N/A"}
                </span>
              </div>
            </div>
          )}

          {/* Reset Button */}
          <button
            onClick={handleClear}
            className="mt-6 bg-red-500 hover:bg-red-600 text-white p-2 rounded w-full transition duration-150 ease-in-out font-semibold shadow-md"
          >
            Reset All Fields
          </button>
          {mode == "monostable" ? (
            <div className="relative">
              <Image src={monostableformula} alt="monostable Ne555 formula" />
              <Image
                src={monostable}
                alt="monostable Ne555 schematics"
                className="w-full"
              />
            </div>
          ) : (
            <div className="relative">
              <Image src={astableformula} alt="monostable Ne555 formula" />
              <Image
                src={astable}
                alt="astable ne555 schematics"
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
