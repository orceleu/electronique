"use client";
import { useI18n } from "@/app/i18n/client";
import { msg, rich } from "@/app/i18n/translate";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { appName, textUpgradeSimple } from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const frequencyUnitOptions = [
  { value: "Hz", label: "Hz" },
  { value: "kHz", label: "kHz" },
  { value: "MHz", label: "MHz" },
];

const inductanceUnitOptions = [
  { value: "H", label: msg("Henry (H)") },
  { value: "mH", label: msg("milliHenry (mH)") },
  { value: "µH", label: msg("microHenry (µH)") },
  { value: "nH", label: msg("nanoHenry (nH)") },
];

const FlybackCalculator = () => {
  const { t } = useI18n();
  // Paramètres d'entrée
  const [vin, setVin] = useState<string>("24");
  const [vout, setVout] = useState<string>("12");
  const [vrect, setVrect] = useState<string>("0.7");
  const [n, setN] = useState<string>("2");
  const [iout, setIout] = useState<string>("1");
  const [fs, setFs] = useState<string>("100000");
  const [fsUnit, setFsUnit] = useState<string>("kHz");
  const [inductanceUnit, setInductanceUnit] = useState<string>("µH");

  // Résultats calculés
  const [dutyCycle, setDutyCycle] = useState<number>(0);
  const [isPeak, setIsPeak] = useState<number>(0);
  const [ls, setLs] = useState<number>(0);
  const [ipPeak, setIpPeak] = useState<number>(0);
  const [lp, setLp] = useState<number>(0);
  const route = useRouter();
  // Conversion des unités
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
      case "nH":
        return 0.000000001;
      default:
        return 1;
    }
  };

  const formatInductance = (value: number): string => {
    const multiplier = getInductanceMultiplier(inductanceUnit);
    return (value / multiplier).toFixed(4) + ` ${inductanceUnit}`;
  };

  const formatFrequency = (value: number): string => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(4)} MHz`;
    if (value >= 1000) return `${(value / 1000).toFixed(4)} kHz`;
    return `${value.toFixed(2)} Hz`;
  };

  // Calcul des paramètres
  const calculateParameters = () => {
    const vinNum = parseFloat(vin);
    const voutNum = parseFloat(vout);
    const vrectNum = parseFloat(vrect);
    const nNum = parseFloat(n); // N = Np/Ns
    const ioutNum = parseFloat(iout);
    const fsNum = parseFloat(fs) * getFrequencyMultiplier(fsUnit);

    // Calcul du duty cycle (formule modifiée)
    const numerator = (voutNum + vrectNum) * nNum;
    const denominator = (voutNum + vrectNum) * nNum + vinNum;
    const d = numerator / denominator;
    setDutyCycle(d);

    // Calcul du courant de pointe secondaire (formule identique)
    const is_pk = (2 * ioutNum) / (1 - d);
    setIsPeak(is_pk);

    // Calcul de l'inductance secondaire (formule modifiée)
    const ls_val =
      ((voutNum + vrectNum) * Math.pow(1 - d, 2)) / (2 * ioutNum * fsNum);
    setLs(ls_val);

    // Calcul du courant de pointe primaire (formule identique)
    const ip_pk = is_pk / nNum;
    setIpPeak(ip_pk);

    // Calcul de l'inductance primaire (formule identique)
    const lp_val = ls_val * Math.pow(nNum, 2);
    setLp(lp_val);
  };

  useEffect(() => {
    calculateParameters();
  }, [vin, vout, vrect, n, iout, fs, fsUnit]);

  return (
    <>
      <br />
      <br />
      <br />
      <div className="p-4 bg-gray-100 rounded-md shadow-md max-w-2xl mx-auto">
        <h1 className="text-xl font-bold mb-4 text-center">
          {t("Flyback Converter Calculator")}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Colonne de gauche */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Input voltage (Vin)")}
              </label>
              <div className="flex">
                <Input
                  type="number"
                  value={vin}
                  onChange={(e) => setVin(e.target.value)}
                />
                <span className="ml-2 flex items-center">V</span>
              </div>{" "}
              <p className="text-[9px] my-1">
                {t("DC input voltage source powering the flyback converter.")}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Output voltage (Vout)")}
              </label>
              <div className="flex">
                <Input
                  type="number"
                  value={vout}
                  onChange={(e) => setVout(e.target.value)}
                />
                <span className="ml-2 flex items-center">V</span>
              </div>
              <p className="text-[9px] my-1">
                {t("The output voltage measured at the end of the circuit.")}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Rectifier voltage (Vrect)")}
              </label>
              <div className="flex">
                <Input
                  type="number"
                  value={vrect}
                  onChange={(e) => setVrect(e.target.value)}
                  step="0.1"
                />
                <span className="ml-2 flex items-center">V</span>
              </div>
              <p className="text-[9px] my-1">
                {t(
                  "Voltage rectified by D1 , contributing to charging the output capacitor and powering the load.",
                )}
              </p>
            </div>
          </div>

          {/* Colonne de droite */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Turns ratio (N)")}
              </label>
              <Input
                type="number"
                value={n}
                onChange={(e) => setN(e.target.value)}
                step="0.1"
              />
            </div>
            <p className="text-[9px]">
              {t(
                "Ratio between the number of turns in the primary winding Np and the number of turns in the secondary winding Ns.",
              )}{" "}
            </p>

            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Output current (Iout)")}
              </label>
              <div className="flex">
                <Input
                  type="number"
                  value={iout}
                  onChange={(e) => setIout(e.target.value)}
                  step="0.1"
                />
                <span className="ml-2 flex items-center">A</span>
              </div>
              <p className="text-[9px] my-1">
                {t("The current delivered to the load.")}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                {t("Switching frequency (fs)")}
              </label>
              <div className="flex">
                <Input
                  type="number"
                  value={fs}
                  onChange={(e) => setFs(e.target.value)}
                />
                <select
                  value={fsUnit}
                  onChange={(e) => setFsUnit(e.target.value)}
                  className="ml-2 p-2 border rounded-md"
                >
                  {frequencyUnitOptions.map((unit) => (
                    <option key={unit.value} value={unit.value}>
                      {t(unit.label)}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[9px] my-1">
                {t(
                  "The rate at which the switching device Q1 alternates between on and off.",
                )}
              </p>
            </div>
          </div>
        </div>
        {/* Sélecteur d'unités pour l'inductance */}
        <div className="mt-4">
          <label className="block text-sm font-medium mb-1">
            {t("Inductance unit")}
          </label>
          <select
            value={inductanceUnit}
            onChange={(e) => setInductanceUnit(e.target.value)}
            className="p-2 border rounded-md w-full"
          >
            {inductanceUnitOptions.map((unit) => (
              <option key={unit.value} value={unit.value}>
                {t(unit.label)}
              </option>
            ))}
          </select>
        </div>
        {/* Résultats */}
        <div className="mt-6 space-y-3">
          <div className="p-3 bg-blue-50 rounded-md">
            <p className="font-medium">
              {rich(
                t("Duty cycle (D): <0>{2}%</0>", {
                  2: (dutyCycle * 100).toFixed(2),
                }),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>
            <p className="text-[9px] my-1">
              {t(
                "The fraction of time the power switch stays on during one complete switching period.",
              )}
            </p>
          </div>

          <div className="p-3 bg-blue-50 rounded-md">
            <p className="font-medium">
              {rich(
                t("Switching frequency (fs)<0>{fsUnit}</0>", {
                  fsUnit: formatFrequency(
                    parseFloat(fs) * getFrequencyMultiplier(fsUnit),
                  ),
                }),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>
          </div>

          <div className="p-3 bg-green-50 rounded-md">
            <p className="font-medium">
              {rich(
                t(
                  "Peak current on the secondary side (Is,Peak): <0>{4} A</0>",
                  { 4: isPeak.toFixed(4) },
                ),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>
            <p className="text-[9px] my-1">
              {t(
                "The maximum current flowing through the secondary winding of the transformer and into D1 during the energy transfer phase.",
              )}
            </p>
          </div>

          <div className="p-3 bg-green-50 rounded-md">
            <p className="font-medium">
              {rich(
                t("Inductance on the secondary side (Ls): <0>{ls}</0>", {
                  ls: formatInductance(ls),
                }),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>
            <p className="text-[9px] my-1">
              {t("The inductance of the transformer's secondary winding.")}
            </p>
          </div>

          <div className="p-3 bg-purple-50 rounded-md">
            <p className="font-medium">
              {rich(
                t("Peak current on the primary side (Ip,Peak): <0>{4} A</0>", {
                  4: ipPeak.toFixed(4),
                }),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>

            <p className="text-[9px] my-1">
              {" "}
              {t(
                "The maximum current flowing through the primary winding of the transformer and Q1 during the switch-on phase of each switching cycle.",
              )}
            </p>
          </div>

          <div className="p-3 bg-purple-50 rounded-md">
            <p className="font-medium">
              {rich(
                t("Inductance on the primary side (Lp): <0>{lp}</0>", {
                  lp: formatInductance(lp),
                }),
                [(c) => <span className="font-bold">{c}</span>],
              )}
            </p>
            <p className="text-[9px] my-1">
              {" "}
              {t("The inductance of the transformer's primary winding.")}{" "}
            </p>
          </div>
        </div>

        {/* Formules */}
      </div>
      <br />
      <br />
      <br />
    </>
  );
};

export default FlybackCalculator;
/*
<div className="mt-6 p-3 bg-gray-50 rounded-md">
        <h3 className="font-medium mb-2">Formules utilisées :</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li>N = Np/Ns (Rapport de transformation)</li>
          <li>D = (Vout + Vrect)·N / [(Vout + Vrect)·N + Vin]</li>
          <li>Is,Peak = (2 / (1 - D))·Iout</li>
          <li>Ls = (Vout + Vrect)·(1 - D)² / (2·Iout·fs)</li>
          <li>Ip,Peak = Is,Peak / N</li>
          <li>Lp = Ls·N²</li>
        </ul>
      </div>

*/
