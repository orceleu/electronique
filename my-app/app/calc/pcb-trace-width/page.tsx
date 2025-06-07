"use client";
import { useAuth } from "@/app/auth/context/AuthContext";
import { appName, textUpgradeSimple } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";

const PcbTraceCalculator: React.FC = () => {
  const [current, setCurrent] = useState<number | "">(""); // Amps
  const [temperatureRise, setTemperatureRise] = useState<number | "">(""); // Celsius
  const [traceLength, setTraceLength] = useState<number | "">(""); // mm
  const [copperThickness, setCopperThickness] = useState<number | "">(""); // µm (1 oz/ft² is ~35 µm)
  const [internalLayer, setInternalLayer] = useState<boolean>(false); // True for internal, false for external

  const [traceWidth, setTraceWidth] = useState<number | null>(null);
  const [voltageDrop, setVoltageDrop] = useState<number | null>(null);
  const [resistance, setResistance] = useState<number | null>(null);
  const [powerLoss, setPowerLoss] = useState<number | null>(null);
  const route = useRouter();
  const { isPro } = useAuth();
  const allInputsFilled =
    current !== "" &&
    temperatureRise !== "" &&
    traceLength !== "" &&
    copperThickness !== "";

  useEffect(() => {
    if (allInputsFilled) {
      calculateTraceProperties();
    } else {
      // Set results to null so they display as '-'
      setTraceWidth(null);
      setVoltageDrop(null);
      setResistance(null);
      setPowerLoss(null);
    }
  }, [
    current,
    temperatureRise,
    traceLength,
    copperThickness,
    internalLayer,
    allInputsFilled,
  ]);

  const calculateTraceProperties = () => {
    // Ensure all inputs are valid numbers before proceeding
    if (
      typeof current !== "number" ||
      typeof temperatureRise !== "number" ||
      typeof traceLength !== "number" ||
      typeof copperThickness !== "number" ||
      current <= 0 ||
      temperatureRise <= 0 ||
      traceLength <= 0 ||
      copperThickness <= 0
    ) {
      setTraceWidth(null);
      setVoltageDrop(null);
      setResistance(null);
      setPowerLoss(null);
      return;
    }

    // Constants for IPC-2221 (modified for easier calculation)
    const k_ipc = internalLayer ? 0.024 : 0.048;

    // Convert copper thickness to oz/ft² for IPC-2221 formula
    const H_oz = copperThickness / 35; // Copper thickness in oz/ft²

    // Using the simplified IPC-2221 derived formula for calculating width:
    // W = (I / (k * dT^0.44 * H_oz^0.725))^(1/0.725)
    const W_mils_numerator = current;
    const W_mils_denominator =
      k_ipc * Math.pow(temperatureRise, 0.44) * Math.pow(H_oz, 0.725);
    const W_mils = Math.pow(W_mils_numerator / W_mils_denominator, 1 / 0.725);
    const calculatedTraceWidth = W_mils * 0.0254; // Convert mils to mm

    setTraceWidth(calculatedTraceWidth);

    // Calculate Resistance, Voltage Drop, and Power Loss
    // Resistivity of copper at 20°C (Ohm-m)
    const rho_copper_20C = 1.68e-8;
    // Temperature coefficient of copper (per °C)
    const alpha_copper = 0.0039;

    // Average operating temperature (assuming 20°C ambient + temperature rise/2)
    const operatingTemperature = 20 + temperatureRise / 2;
    // Resistivity at operating temperature
    const rho_copper_operating =
      rho_copper_20C * (1 + alpha_copper * (operatingTemperature - 20));

    // Convert trace length to meters
    const L_meters = traceLength / 1000;
    // Convert trace width to meters
    const W_meters = calculatedTraceWidth / 1000;
    // Convert copper thickness to meters
    const H_meters = copperThickness / 1e6;

    // Cross-sectional area (m²)
    const crossSectionalArea = W_meters * H_meters;

    if (crossSectionalArea === 0) {
      setResistance(null);
      setVoltageDrop(null);
      setPowerLoss(null);
      return;
    }

    const calculatedResistance =
      (rho_copper_operating * L_meters) / crossSectionalArea;
    const calculatedVoltageDrop = current * calculatedResistance;
    const calculatedPowerLoss = current * current * calculatedResistance;

    setResistance(calculatedResistance);
    setVoltageDrop(calculatedVoltageDrop);
    setPowerLoss(calculatedPowerLoss);
  };

  return (
    <>
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}:PCB Trace Width Calculator
        </pre>
      </div>
      <div className="container mx-auto p-4">
        <br />
        <br />
        <br />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow-md">
          {/* Input Section */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Input Parameters</h2>

            {!allInputsFilled && (
              <p className="text-emerald-600 text-lg font-semibold mb-4 text-center">
                Please fill in all inputs to calculate!
              </p>
            )}

            <div className="mb-4">
              <label
                htmlFor="current"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Current (Amperes):
              </label>
              <input
                type="number"
                id="current"
                value={current}
                onChange={(e) =>
                  setCurrent(
                    e.target.value === "" ? "" : parseFloat(e.target.value)
                  )
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                min="0.01"
                step="0.01"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="temperatureRise"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Max Temperature Rise (°C):
              </label>
              <input
                type="number"
                id="temperatureRise"
                value={temperatureRise}
                onChange={(e) =>
                  setTemperatureRise(
                    e.target.value === "" ? "" : parseFloat(e.target.value)
                  )
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                min="1"
                step="1"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="traceLength"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Trace Length (mm):
              </label>
              <input
                type="number"
                id="traceLength"
                value={traceLength}
                onChange={(e) =>
                  setTraceLength(
                    e.target.value === "" ? "" : parseFloat(e.target.value)
                  )
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                min="1"
                step="1"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="copperThickness"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Copper Thickness (µm - e.g., 35 for 1 oz/ft²):
              </label>
              <input
                type="number"
                id="copperThickness"
                value={copperThickness}
                onChange={(e) =>
                  setCopperThickness(
                    e.target.value === "" ? "" : parseFloat(e.target.value)
                  )
                }
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                min="1"
                step="1"
              />
              <p className="text-gray-600 text-xs italic mt-1">
                Common values are 18µm (0.5oz), 35µm (1oz), 70µm (2oz), 105µm
                (3oz).
              </p>
            </div>

            <div className="mb-6">
              <label
                htmlFor="internalLayer"
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                Internal Layer:
              </label>
              <input
                type="checkbox"
                id="internalLayer"
                checked={internalLayer}
                onChange={(e) => setInternalLayer(e.target.checked)}
                className="mr-2 leading-tight"
              />
              <span className="text-sm">
                Check if the trace is on an internal PCB layer.
              </span>
            </div>
          </div>

          {/* Results Section */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Results</h2>
            {isPro ? (
              <div>
                <div className="bg-gray-100 p-4 rounded-md mb-4">
                  <p className="text-lg font-bold text-gray-800">
                    Estimated Trace Width:
                    <span className="text-blue-600 ml-2">
                      {traceWidth !== null
                        ? `${traceWidth.toFixed(3)} mm (${(
                            traceWidth / 0.0254
                          ).toFixed(2)} mils)`
                        : "-"}
                    </span>
                  </p>
                  {traceWidth !== null && (
                    <p className="text-gray-600 text-sm mt-1">
                      (Based on IPC-2221 and copper thickness)
                    </p>
                  )}
                </div>

                <div className="bg-gray-100 p-4 rounded-md mb-4">
                  <p className="text-lg font-bold text-gray-800">
                    Trace Resistance:
                    <span className="text-blue-600 ml-2">
                      {resistance !== null
                        ? `${resistance.toExponential(3)} Ω`
                        : "-"}
                    </span>
                  </p>
                </div>

                <div className="bg-gray-100 p-4 rounded-md mb-4">
                  <p className="text-lg font-bold text-gray-800">
                    Voltage Drop:
                    <span className="text-blue-600 ml-2">
                      {voltageDrop !== null
                        ? `${voltageDrop.toFixed(4)} V`
                        : "-"}
                    </span>
                  </p>
                </div>

                <div className="bg-gray-100 p-4 rounded-md mb-4">
                  <p className="text-lg font-bold text-gray-800">
                    Power Loss:
                    <span className="text-blue-600 ml-2">
                      {powerLoss !== null ? `${powerLoss.toFixed(4)} W` : "-"}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <pre className="text-center text-lg font-bold">
                <span className="text-gray-500">{textUpgradeSimple}</span>
              </pre>
            )}

            <div className="mt-8 text-sm text-gray-600">
              <h3 className="font-semibold mb-2">Calculation Notes:</h3>
              <ul className="list-disc list-inside">
                <li>
                  The trace width calculation is based on approximate formulas
                  derived from the IPC-2221 standard for allowable current and
                  temperature rise.
                </li>
                <li>
                  Copper resistivity is adjusted based on the estimated
                  operating temperature.
                </li>
                <li>
                  These calculations are estimations. For critical applications,
                  more in-depth simulations and testing are recommended.
                </li>
                <li>
                  1 oz/ft² of copper is approximately 35 micrometers (µm).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>{" "}
    </>
  );
};

export default PcbTraceCalculator;
