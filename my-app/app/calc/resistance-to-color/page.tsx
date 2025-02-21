"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { appName } from "@/app/constKey/constKey";
import FourBandsNumber from "./FourBandsNumber";
import FiveBandsNumber from "./FiveBandsNumber";
import SixBandsNumber from "./SixBandsNumber";

const ResistorNumberColor = () => {
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const route = useRouter();
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <FourBandsNumber />;
      case 1:
        return <FiveBandsNumber />;
      case 2:
        return <SixBandsNumber />;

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
      <div className=" flex w-full justify-start fixed top-0 shadow-md bg-white">
        <Button variant="ghost" className="m-2" onClick={() => route.back()}>
          <ArrowLeftIcon />
        </Button>
        <pre className="my-auto mx-auto text-gray-700 font-bold text-center">
          {appName}: Resistance color code.
        </pre>
      </div>
      <div className="container mx-auto p-3">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Resistor Number to color Calculator.
        </h1>
        <select
          className="border p-2 rounded"
          value={selectedBand}
          onChange={(e) => setSelectedBand(Number(e.target.value))}
        >
          <option value={0}>3/4 Bands</option>
          <option value={1}>5 Bands</option>
          <option value={2}>6 Bands</option>
        </select>
        <div className="mt-4 border p-1 rounded-md shadow md">
          {renderSelectedComponent()}
        </div>
      </div>{" "}
    </>
  );
};

export default ResistorNumberColor;
