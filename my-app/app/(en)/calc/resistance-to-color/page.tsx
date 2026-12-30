import React from "react";
import ResistorNumberColor from "./CalculationFragment";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import { Separator } from "@/components/ui/separator";

const ResistorNumberCol = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <ResistorNumberColor />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default ResistorNumberCol;
