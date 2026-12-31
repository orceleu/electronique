"use client";
import { useI18n } from "@/app/i18n/client";
import { useState } from "react";
import WaveLengh from "./WaveLengh";
import Frequency from "./Frequency";

export default function FrequencyConverter() {
  const { t } = useI18n();
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <Frequency />;
      case 1:
        return <WaveLengh />;

      default:
        return null;
    }
  };

  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <div className="container mx-auto p-3">
        <h1 className="text-2xl font-bold mb-4 text-center">
          {t("Frequency Converter")}
        </h1>
        <select
          className="border p-2 rounded"
          value={selectedBand}
          onChange={(e) => setSelectedBand(Number(e.target.value))}
        >
          <option value={0}>{t("Frequency")}</option>
          <option value={1}>{t("Wavelength")}</option>
        </select>
        <div className="flex justify-center w-full">
          <div className="mt-4 w-full max-w-[1000px] border p-1 rounded-md shadow md">
            {renderSelectedComponent()}
          </div>
        </div>
      </div>{" "}
    </>
  );
}
