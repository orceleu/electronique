import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import ResistanceCalculator from "./Calculation";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Circuitskills - Resistance serie/parallel:",
  description: "Combine resistors and get the total resistance.",
  keywords: [
    "circuit calculator",
    "Resistance serie/parallel:",
    "Resistor",
    "Resistance ",
    "Resistance calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistance-serie-parr`,
  },

  openGraph: {
    description: "Combine resistors and get the total resistance.",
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
const ResistanceCalc = () => {
  return (
    <>
      <ResistanceCalculator />

      <br />
      <br />
      <br />
    </>
  );
};

export default ResistanceCalc;
