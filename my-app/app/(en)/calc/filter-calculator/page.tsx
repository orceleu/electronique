import React from "react";
import FilterSelector from "./Calculation";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function Calc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <FilterSelector />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
