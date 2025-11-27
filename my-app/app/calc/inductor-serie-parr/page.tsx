import React from "react";
import InductanceCalculator from "./Calculation";
import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export const metadata: Metadata = {
  title:
    "Circuitskills - Series/Parallel Inductors calculator: Engineering Calculator & Tools",
  description: "Combine inductors and get the total inductance.",
  keywords: ["Inductor", "inductance", "lw", "inductor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/inductor-serie-parr`,
  },

  openGraph: {
    description: "Combine inductors and get the total inductance.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}/calc/inductor-serie-parr`,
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
        <InductanceCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
