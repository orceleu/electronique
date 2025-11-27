import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import React from "react";
import ResistorNumberColor from "./CalculationFragment";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import { Separator } from "@/components/ui/separator";
export const metadata: Metadata = {
  title: "Resistor Color Code calculator",
  description:
    "Instantly find the color code that matches your resistor's value with our calculator. Enter the desired resistance and see the corresponding color bands.",
  keywords: [
    "code color resistor calculator",
    "resistor color code calculator",
    "resistor calculator",
    "color code resistor",
    "color code resistance",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistance-to-color`,
  },

  openGraph: {
    description:
      "Instantly find the color code that matches your resistor's value with our calculator. Enter the desired resistance and see the corresponding color bands.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

const ResistorNumberCol = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <ResistorNumberColor />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default ResistorNumberCol;
