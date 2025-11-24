import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import React from "react";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import Containt from "./containt";
export const metadata: Metadata = {
  title: `Passive Low Pass Filter | RC & RL Filter Basics`,
  description:
    "Master the Passive Low Pass Filter: cutoff frequency, RC and RL configurations, frequency response, impedance behavior, phase shift, and practical design tips for audio and signal conditioning applications.",
  keywords: [
    "passive low pass filter",
    "RC low pass filter",
    "RL low pass filter",
    "low pass filter",
  ],

  alternates: {
    canonical: `${WEBSITE_URL}/schematics/passive-low-pass-filter`,
  },

  openGraph: {
    description:
      "Explore Passive Low Pass Filters: RC/RL versions, cutoff frequency, Bode behavior, real-world applications, and step-by-step design guidance.",
    siteName: `${appName}`,
    type: "article",
    url: `${WEBSITE_URL}/schematics/passive-low-pass-filter`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
export default function Page() {
  return (
    <>
      <main className="p-2 md:p-[100px] bg-gray-50">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/schematics">Schematics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>passive-low-pass-filter</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="mt-3" />
        <Containt />
        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>
      <GetFullAccessSEO />
    </>
  );
}
