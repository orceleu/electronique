import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";
import React from "react";
import ResistivityCalculator from "./containt";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `${appName} - Resistivity Calculator : Engineering Tools`,
  description:
    "Calculate electrical resistivity and conductor resistance based on material, length, and diameter. Fast, accurate, and ideal for electronics and wiring projects.",
  keywords: [
    "resistivity calculator",
    "electrical resistivity",
    "conductor resistance calculator",
    "material resistivity",
    "resistance calculation",
    "R = ρ L/A",
    "copper resistivity",
    "aluminum resistivity",
    "engineering calculator",
    "electronics resistivity",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistivity`,
  },

  openGraph: {
    description:
      "Compute material resistivity and conductor resistance instantly. Ideal for electronics design, wiring, and material analysis.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/resistivity`,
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
        <ResistivityCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
