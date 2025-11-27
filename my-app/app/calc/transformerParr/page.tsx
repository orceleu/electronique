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
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
export const metadata: Metadata = {
  title: `${appName} - Ideal Transformer Calculator : Engineering Tools`,
  description:
    "Calculate primary or secondary voltage, turn ratio, and winding relationships with our Ideal Transformer Calculator. Fast, accurate, and essential for electronics and power design.",
  keywords: [
    "ideal transformer calculator",
    "transformer turn ratio calculator",
    "transformer calculator turns",
    "transformer secondary & primary voltage calculator",
    "transformer ratio",
    "primary secondary voltage",
    "turn ratio calculator",
    "electronics transformer tool",
    "transformer calculations",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/transformerParr`,
  },

  openGraph: {
    description:
      "Compute transformer turn ratio, primary/secondary voltage, and ideal transformer parameters instantly.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/transformerPar`,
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
        <TransformerCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
