import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@radix-ui/react-separator";
import React from "react";
import TransformerCalculator from "./Calculation";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <TransformerCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
