import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import FilterSelector from "./Calculation";
export const metadata: Metadata = {
  title: `${appName} - crossover calculator: Engineering Tools`,
  description:
    "Speaker Crossover Calculator. Design speaker crossovers, calculate crossover frequency, capacitor and inductor values, and improve sound quality.",
  keywords: ["crossOver calculator", "filter"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/crossover`,
  },

  openGraph: {
    description:
      "Speaker Crossover Calculator. Design speaker crossovers, calculate crossover frequency, capacitor and inductor values, and improve sound quality.",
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
        <FilterSelector />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
