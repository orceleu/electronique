import TopBar from "@/app/component/TopBar";
import React from "react";
import LedResistorCalculator from "./Calculation";
import Footer from "@/app/clientComponent/footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title:
    "Circuitskills - LED resistor calculator: Engineering Calculator & Tools",
  description:
    "Find the right resistor for your LED safely. Just enter Number of LED , Input voltage, LED voltage ,and LED current Find the right resistor for your LED ",
  keywords: ["LED", "LED resistance", "Resistance", "Resistor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/led-resistor`,
  },

  openGraph: {
    description: "Find the right resistor for your LED safely.",
    siteName: "Circuitskills",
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
    <>
      <TopBar title="LED resistor calculator." />
      <main className="p-5 md:p-[100px] bg-gray-50">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>LED-resistor-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <LedResistorCalculator />
        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>
      <GetFullAccessSEO />
      <Footer />
    </>
  );
}
