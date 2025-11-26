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
  title: `Common Collector Amplifier | Bipolar junction transistors`,
  description:
    "Learn everything about the Common Collector Amplifier: principle, gain, biasing, voltage swing, input/output characteristics, load line, and practical design tips for electronics projects.",
  keywords: [
    "common Collector amplifier",
    "CC amplifier",
    "bipolar transistor amplifier",
    "BJT amplifier",
    "voltage gain amplifier",
    "electronics amplifier",
    "transistor amplifier tutorial",
    "amplifier biasing",
    "small signal analysis",
    "common collector configuration",
    "electronics engineering",
  ],

  alternates: {
    canonical: `${WEBSITE_URL}/schematics/common-collector-amplifier`,
  },

  openGraph: {
    description:
      "Understand the Common Collector Amplifier: gain, biasing, design rules, load line, AC & DC analysis—all explained clearly.",
    siteName: `${appName}`,
    type: "article",
    url: `${WEBSITE_URL}/schematics/common-collector-amplifier`,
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
              <BreadcrumbLink href="/courses">courses</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>common-collector-amplifier</BreadcrumbPage>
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
