"use client";
import { useState } from "react";
import FourBandsColor from "./FourBandsColor";
import FiveBandsColor from "./FiveBandsColor";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { appName } from "@/app/constKey/constKey";
import SixBandsColor from "./SixBandsColor";

const ResistorColorNumber = () => {
  const [selectedBand, setSelectedBand] = useState<number>(0);
  const route = useRouter();
  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <FourBandsColor />;
      case 1:
        return <FiveBandsColor />;
      case 2:
        return <SixBandsColor />;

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
          {appName}: Resistor value from color.
        </pre>
      </div>
      <div className="container mx-auto p-3">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Resistor value from color .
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
        <p className="text-gray-500">LEGEND::</p>
        <ul className="text-sm text-gray-400">
          <li>1st - Resistor 1 band</li>
          <li>2nd - Resistor 2 band</li>
          <li>3rd - Resistor 3 band</li>
          <li>Multip - Multiplier</li>
          <li>Tol - Tolerance</li>
          <li>temp - Temperature coefficient per Degree Celcius</li>
          <li>ppm - Part per million</li>
        </ul>
      </div>{" "}
    </>
  );
};

export default ResistorColorNumber;
