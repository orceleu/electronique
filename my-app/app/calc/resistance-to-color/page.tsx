import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import React from "react";
import ResistorNumberColor from "./CalculationFragment";
export const metadata: Metadata = {
  title: "Circuitskills - Value → Resistor Color Code calculator:",
  description: "Get the color bands for any resistor value.",
  keywords: [
    "circuit calculator",
    "resistor color code calculator",
    "resistor calculator",
    "color code resistor",
    "color code resistance",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/resistance-to-color`,
  },

  openGraph: {
    description: "Get the color bands for any resistor value.",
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
    <>
      <br />
      <ResistorNumberColor />
      <br />
    </>
  );
};

export default ResistorNumberCol;
