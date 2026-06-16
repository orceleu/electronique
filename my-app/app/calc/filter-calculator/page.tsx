import React from "react";
import FilterSelector from "./Calculation";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: `${appName} - Filter calculator |RC|LC|RL: Engineering Calculator & Tools`,
  description:
    "RC, RL, and LC Filter Calculator. Design and analyze Band-Pass, Low-Pass, and High-Pass filters, including cutoff frequency, bandwidth, and response characteristics.",
  keywords: [
    "Filter calculator",
    "LC filter",
    "BandPass filter",
    "RL filter ",
    "RC low pass filter",
    "RC high pass filter",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/filter-calculator`,
  },

  openGraph: {
    description:
      "RC, RL, and LC Filter Calculator. Design and analyze Band-Pass, Low-Pass, and High-Pass filters, including cutoff frequency, bandwidth, and response characteristics.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/filter-calculator`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function Calc() {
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
