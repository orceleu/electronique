import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import React from "react";
import Condensator from "./containt";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export default function Page() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Condensator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
