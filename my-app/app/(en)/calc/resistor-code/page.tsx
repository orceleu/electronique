import { Separator } from "@/components/ui/separator";
import React from "react";
import Calculation from "./Calculation";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

const ResistorColorNumber = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Calculation />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default ResistorColorNumber;
