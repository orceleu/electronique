import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import ImpedanceCalculator from "./ImpedanceCalculator";

export const metadata: Metadata = {
  title: "Circuitskills - Impedance RL/C:",
  description: "Calculate impedance in L or C circuits.",
  keywords: [
    "circuit calculator",
    "XL reactance calculator",
    "XL impedance calculator",
    "XC impedance calculator",
    "XC reactance calculator",
    "RL reactance calculator",
    "RC reactance calculator",
    "Calculate impedance RL",
    "reactance",
    "impedance",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/impedance-rlc`,
  },

  openGraph: {
    description: "Analyze impedance in full RLC circuits.",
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

export default function ImpedanceCalc() {
  return (
    <>
      <ImpedanceCalculator />
      <br />
      <br />
      <br />
    </>
  );
}
