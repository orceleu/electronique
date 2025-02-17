"use client";
import { useState } from "react";
import FourBandsColor from "./FourBandsColor";
//import FiveBandsColor from "@/components/FiveBandsColor";
//import SixBandsColor from "@/components/SixBandsColor";

const ResistorColorNumber = () => {
  const [selectedBand, setSelectedBand] = useState<number>(0);

  const renderSelectedComponent = () => {
    switch (selectedBand) {
      case 0:
        return <FourBandsColor />;

      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-3">
      <h1 className="text-2xl font-bold mb-4">
        Resistor Color to Number Calculator
      </h1>
      <select
        className="border p-2 rounded"
        value={selectedBand}
        onChange={(e) => setSelectedBand(Number(e.target.value))}
      >
        <option value={0}>4 Bands</option>
        <option value={1}>5 Bands</option>
        <option value={2}>6 Bands</option>
      </select>
      <div className="mt-4 border p-1 rounded-md shadow md">
        {renderSelectedComponent()}
      </div>
    </div>
  );
};

export default ResistorColorNumber;
