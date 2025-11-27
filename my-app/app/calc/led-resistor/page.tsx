import React from "react";
import LedResistorCalculator from "./Calculation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: "LED resistor calculator",
  description:
    "this tool instantly finds the perfect resistor value to achieve the ideal brightness and protect your LEDs. ",
  keywords: ["LED", "LED resistance", "Resistance", "Resistor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/led-resistor`,
  },

  openGraph: {
    description: "Find the right resistor for your LED safely.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/led-resistor`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function LedResistorCalc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <LedResistorCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
