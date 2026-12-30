import { Separator } from "@/components/ui/separator";
import React from "react";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import VoltageDivider from "./containt";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <VoltageDivider />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
