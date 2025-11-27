import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";
import React from "react";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import VoltageDivider from "./containt";

export const metadata: Metadata = {
  title: `${appName} - Voltage Divider Calculator : Engineering Tools`,
  description:
    "Use our Voltage Divider Calculator to compute Vout, Vin, R1, or R2 instantly. Fast and precise tool for electronics design, sensor interfacing, and voltage scaling.",
  keywords: [
    "voltage divider calculator",
    "voltage divider",
    "Vout calculator",
    "Vin calculator",
    "R1 R2 calculator",
    "voltage divider formula",
    "electronics voltage calculator",
    "signal conditioning",
    "level shifting calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/voltage-divider`,
  },

  openGraph: {
    description:
      "Calculate Vout, Vin, or resistor values instantly with our Voltage Divider Calculator. Perfect for circuit design and electronics applications.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/voltage-divider`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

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
