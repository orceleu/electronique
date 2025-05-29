import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/app/auth/context/AuthContext";
import Image from "next/image";
import boost from "@/public/proCalc/main_boost_converter.png";
import { textUpgradeSimple } from "@/app/constKey/constKey";
const unitOptions = [
  { value: "V", label: "V" },
  { value: "mV", label: "mV" },
];

const currentOptions = [
  { value: "A", label: "A" },
  { value: "mA", label: "mA" },
];

const frequencyOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const inductanceOptions = [
  { value: "H", label: "H" },
  { value: "mH", label: "mH" },
  { value: "µH", label: "µH" },
];

const Boost = () => {
  const [vin, setVin] = useState<string>("");
  const [vout, setVout] = useState<string>("");
  const [fsw, setFsw] = useState<string>("");
  const [iripple, setIripple] = useState<string>("");
  const [dutyCycle, setDutyCycle] = useState<number | null>(null);
  const [inductance, setInductance] = useState<number | null>(null);

  const [vinUnit, setVinUnit] = useState<string>("V");
  const [voutUnit, setVoutUnit] = useState<string>("V");
  const [fswUnit, setFswUnit] = useState<string>("kHz");
  const [irippleUnit, setIrippleUnit] = useState<string>("A");
  const [inductanceUnit, setInductanceUnit] = useState<string>("µH");
  const { isPro } = useAuth();
  // Conversion des unités
  const getVoltageMultiplier = (unit: string): number => {
    switch (unit) {
      case "V":
        return 1;
      case "mV":
        return 0.001;
      default:
        return 1;
    }
  };

  const getCurrentMultiplier = (unit: string): number => {
    switch (unit) {
      case "A":
        return 1;
      case "mA":
        return 0.001;
      default:
        return 1;
    }
  };

  const getFrequencyMultiplier = (unit: string): number => {
    switch (unit) {
      case "Hz":
        return 1;
      case "kHz":
        return 1000;
      case "MHz":
        return 1000000;
      default:
        return 1;
    }
  };

  const getInductanceMultiplier = (unit: string): number => {
    switch (unit) {
      case "H":
        return 1;
      case "mH":
        return 0.001;
      case "µH":
        return 0.000001;
      default:
        return 1;
    }
  };

  // Calcul des paramètres
  useEffect(() => {
    if (vin && vout && fsw && iripple) {
      const vinValue = parseFloat(vin) * getVoltageMultiplier(vinUnit);
      const voutValue = parseFloat(vout) * getVoltageMultiplier(voutUnit);
      const fswValue = parseFloat(fsw) * getFrequencyMultiplier(fswUnit);
      const irippleValue =
        parseFloat(iripple) * getCurrentMultiplier(irippleUnit);

      if (vinValue < voutValue) {
        // Calcul du duty cycle (D = 1 - Vin/Vout)
        const dc = 1 - vinValue / voutValue;
        setDutyCycle(dc);

        // Calcul de l'inductance (L = Vin.D / (fsw.Iripple))
        const L = (vinValue * dc) / (fswValue * irippleValue);
        setInductance(L);
      } else {
        setDutyCycle(null);
        setInductance(null);
      }
    } else {
      setDutyCycle(null);
      setInductance(null);
    }
  }, [vin, vout, fsw, iripple, vinUnit, voutUnit, fswUnit, irippleUnit]);

  const convertInductance = (value: number): string => {
    if (value >= 1) return `${value.toFixed(6)} H`;
    if (value >= 0.001) return `${(value / 0.001).toFixed(6)} mH`;
    return `${(value / 0.000001).toFixed(6)} µH`;
  };

  return (
    <div className="p-4 bg-gray-100 rounded-md shadow-md">
      <h2 className="text-xl font-bold mb-4">Boost Converter Calculator</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input Voltage */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Input Voltage (Vin)
          </label>
          <div className="flex">
            <Input
              type="number"
              value={vin}
              onChange={(e) => setVin(e.target.value)}
              placeholder="Vin"
            />
            <select
              value={vinUnit}
              onChange={(e) => setVinUnit(e.target.value)}
              className="ml-2 p-2 border rounded-md"
            >
              {unitOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[9px]">
            This is the maximum value of the input voltage.
          </p>
        </div>

        {/* Output Voltage */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Output Voltage (Vout)
          </label>
          <div className="flex">
            <Input
              type="number"
              value={vout}
              onChange={(e) => setVout(e.target.value)}
              placeholder="Vout"
            />
            <select
              value={voutUnit}
              onChange={(e) => setVoutUnit(e.target.value)}
              className="ml-2 p-2 border rounded-md"
            >
              {unitOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[9px]">
            The output voltage measured at the end of the circuit.
          </p>
        </div>

        {/* Switching Frequency */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Switching Frequency (fsw)
          </label>
          <div className="flex">
            <Input
              type="number"
              value={fsw}
              onChange={(e) => setFsw(e.target.value)}
              placeholder="fsw"
            />
            <select
              value={fswUnit}
              onChange={(e) => setFswUnit(e.target.value)}
              className="ml-2 p-2 border rounded-md"
            >
              {frequencyOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[9px]">
            This is the rate of the power switch in the boost converter.
          </p>
        </div>

        {/* Ripple Current */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Ripple Current (Iripple)
          </label>
          <div className="flex">
            <Input
              type="number"
              value={iripple}
              onChange={(e) => setIripple(e.target.value)}
              placeholder="Iripple"
            />
            <select
              value={irippleUnit}
              onChange={(e) => setIrippleUnit(e.target.value)}
              className="ml-2 p-2 border rounded-md"
            >
              {currentOptions.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>{" "}
          <p className="text-[9px]">
            It is important to work with a ripple current value of 10%-30% of
            maximum inductor current.
          </p>
        </div>
      </div>

      {/* Results */}
      {isPro ? (
        <div className="mt-6 space-y-2">
          <div className="p-3 bg-gray-50 rounded-md">
            <p className="font-medium">
              Duty Cycle:{" "}
              <span className="font-bold">
                {dutyCycle ? `${(dutyCycle * 100).toFixed(2)}%` : "-"}
              </span>
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-md">
            <p className="font-medium">
              Inductance (L2):{" "}
              <span className="font-bold">
                {inductance ? convertInductance(inductance) : "-"}
              </span>
            </p>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p>Formula: L = Vin × D / (fsw × Iripple)</p>
            <p>Where D = 1 - (Vin / Vout)</p>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 text-center my-5">{textUpgradeSimple}</p>
      )}

      <Image src={boost} alt="boost converter" />
    </div>
  );
};

export default Boost;
/*

<div className="mt-4 text-sm text-gray-600">
        <p>Formule: L = Vin × D / (fsw × Iripple)</p>
        <p>Où D = 1 - (Vin / Vout)</p>
      </div>
*/
