import React from "react";
import InductanceCalculator from "./Calculation";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <InductanceCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
