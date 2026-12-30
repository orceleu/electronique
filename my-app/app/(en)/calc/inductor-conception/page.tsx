import React from "react";
import InductorConception from "./Calculation";
import TopBar from "@/app/(en)/component/TopBar";
import Footer from "@/app/clientComponent/footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function InductorConc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <InductorConception />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
