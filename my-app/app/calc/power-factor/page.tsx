import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import PowerFactorCalculator from "./containt";
export const metadata: Metadata = {
  title: "Power Factor Calculator",
  description:
    "This power factor calculator is handy for analyzing the alternating current (AC) flowing in electrical circuits. ",
  keywords: [
    "power calculator",
    "AC RMS",
    "DC power",
    "electrical power ",
    "power factor calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/power-factor`,
  },

  openGraph: {
    description:
      "This power factor calculator is handy for analyzing the alternating current (AC) flowing in electrical circuits. ",

    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function PuissanceacDc() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <PowerFactorCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
