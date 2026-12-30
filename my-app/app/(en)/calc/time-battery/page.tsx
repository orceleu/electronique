"use client";
import { useI18n } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import timebatt from "@/public/calculator_batterytime.png";
const BatteryTimeCalculator: React.FC = () => {
  const { t } = useI18n();
  const [batteryCapacity, setBatteryCapacity] = useState("");
  const [currentConsumption, setCurrentConsumption] = useState("");
  const [dischargePercentage, setDischargePercentage] = useState("");
  const [result, setResult] = useState("");
  const computeTime = () => {
    const bc = parseFloat(batteryCapacity) || 0;
    const cc = parseFloat(currentConsumption) || 0;
    const dp = parseFloat(dischargePercentage) || 0;

    if (bc === 0 || cc === 0 || dp === 0) {
      setResult(t("Please fill in all the fields.")); // More user-friendly message
      return;
    }

    try {
      const realCapacity = ((100 - dp) * bc) / 100;
      const minutes = (realCapacity / cc) * 60;

      const hours = Math.floor(minutes / 60); // Use Math.floor for integer hours
      const remainingMinutes = Math.round(minutes % 60); // Use Math.round for minutes

      setResult(`${hours} h ${remainingMinutes} min`);
    } catch (e) {
      console.error("Calculation error:", e); // Log the error for debugging
      setResult(t("Calculation error. Please check your inputs.")); // User-friendly message
    }
  };

  const clear = () => {
    setBatteryCapacity("");
    setCurrentConsumption("");
    setDischargePercentage("");
    setResult("");
  };

  return (
    <>
      <div className="p-4 w-full max-w-md mx-auto mt-[100px] bg-gray-100 shadow-md rounded-xl">
        <h1 className="text-2xl font-bold mb-4">
          {t("Battery Time Calculator")}
        </h1>

        <div className="mb-4">
          <label
            htmlFor="batteryCapacity"
            className="block text-gray-700 font-bold mb-2"
          >
            {t("Battery Capacity (Ah):")}
          </label>
          <Input
            type="number"
            id="batteryCapacity"
            value={batteryCapacity}
            onChange={(e) => setBatteryCapacity(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="currentConsumption"
            className="block text-gray-700 font-bold mb-2"
          >
            {t("Current Consumption (A):")}
          </label>
          <Input
            type="number"
            id="currentConsumption"
            value={currentConsumption}
            onChange={(e) => setCurrentConsumption(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="dischargePercentage"
            className="block text-gray-700 font-bold mb-2"
          >
            {t("Discharge Percentage (%):")}
          </label>
          <Input
            type="number"
            id="dischargePercentage"
            value={dischargePercentage}
            onChange={(e) => setDischargePercentage(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex">
          <Button
            onClick={computeTime}
            className="bg-gray-600  text-white font-bold py-2 px-4 rounded mr-2"
          >
            {t("Compute")}
          </Button>
          <Button
            onClick={clear}
            className="bg-red-500  text-white font-bold py-2 px-4 rounded"
          >
            {t("Clear")}
          </Button>
        </div>

        {result && (
          <div className="p-2 border rounded-md bg-white my-10">
            <pre className="whitespace-pre-wrap font-bold text-center">
              {result}
            </pre>
          </div>
        )}
        <div className="flex justify-center">
          <Image src={timebatt} alt="" className="rounded-md my-3" />
        </div>
      </div>

      <br />
      <br />
      <br />
    </>
  );
};

export default BatteryTimeCalculator;
