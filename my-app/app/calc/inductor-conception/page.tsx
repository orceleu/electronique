import React from "react";
import InductorConception from "./Calculation";
import TopBar from "@/app/component/TopBar";
import Footer from "@/app/clientComponent/footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: "Circuitskills - Inductor Design Tool: Engineering Calculator & Tools",
  description: "Design an inductor based on core and winding specs.",
  keywords: ["Inductor", "inductance", "lw", "inductor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/inductor-conception`,
  },

  openGraph: {
    description: "Design an inductor based on core and winding specs.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}/calc/inductor-conception`,
    images: [
      {
        url: "/calculator_inducteur.png",
      },
    ],
  },
};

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
