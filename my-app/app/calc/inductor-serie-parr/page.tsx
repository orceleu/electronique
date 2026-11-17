import React from "react";
import InductanceCalculator from "./Calculation";
import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export const metadata: Metadata = {
  title: "Series - Parallel Inductor Calculator | Total Inductance Tool",
  description:
    "Calculate total inductance for inductors connected in series or parallel. Free engineering calculator with instant results and formulas.",
  keywords: ["Inductor", "inductance", "lw", "inductor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/inductor-serie-parr`,
  },

  openGraph: {
    description:
      "Calculate total inductance for inductors connected in series or parallel. Free engineering calculator with instant results and formulas.",
    siteName: "Circuitskill",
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
