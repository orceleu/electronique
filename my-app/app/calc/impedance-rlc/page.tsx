import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import ImpedanceCalculator from "./ImpedanceCalculator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Impedance RLC: Engineering Calculator & Tools",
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
    siteName: "Circuitskill",
    type: "website",
    url: `${WEBSITE_URL}/calc/impedance-rlc`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function ImpedanceCalc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <ImpedanceCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
