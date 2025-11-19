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
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `${appName} - Series & Parallel Capacitor Calculator : Engineering Tools`,
  description:
    "Calculate equivalent capacitance for series or parallel capacitors. Use our fast and simple capacitor calculator to combine up to 9 capacitors for your electronics projects.",
  keywords: [
    "capacitor calculator",
    "capacitor series parallel",
    "equivalent capacitance",
    "capacitor equivalent calculator",
    "capacitor equivalent circuit",
    "capacitance calculator",
    "series capacitors",
    "parallel capacitors",
    "total capacitance",
    "electronics calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/serie-parr-eq-capacitor`,
  },

  openGraph: {
    description:
      "Combine capacitors in series or parallel and get the total capacitance instantly.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/serie-parr-eq-capacitor`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function Page() {
  return (
    <>
      <main className="p-2 md:p-[100px] bg-gray-50">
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
              <BreadcrumbPage>Capacitor-eq-calculation</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="mt-3" />
        <Condensator />
        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>
      <GetFullAccessSEO />
    </>
  );
}
