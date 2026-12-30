import React from "react";
import Containt from "./containt";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Containt />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
