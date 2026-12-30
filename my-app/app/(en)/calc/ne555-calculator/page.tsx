import React from "react";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Ne555Calculator from "./containt";
export const metadata: Metadata = {
  title: "555 Timer: Engineering Calculator & Tools",
  description:
    "Use CircuitSkill's 555 Timer Calculator to determine the output frequency or pulse duration of your 555 timer circuit, based on your chosen resistor and capacitor values. ",
  keywords: ["555", "555 timer calculator", "NE 555 Timer calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/ne555-calculator`,
  },

  openGraph: {
    description:
      "Use CircuitSkill's 555 Timer Calculator to determine the output frequency or pulse duration of your 555 timer circuit, based on your chosen resistor and capacitor values.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/ne555-calculator`,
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
        <Ne555Calculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
