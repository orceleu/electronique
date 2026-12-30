import React from "react";
import LedResistorCalculator from "./Calculation";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function LedResistorCalc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <LedResistorCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
