import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";
import React from "react";
import RcTimeConstantCalculator from "./containt";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <RcTimeConstantCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
