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
import Containt from "./containt";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
export const metadata: Metadata = {
  title: `Common Emitter Amplifier | Bipolar junction transistors`,
  description:
    "Learn everything about the Common Emitter Amplifier: principle, gain, biasing, voltage swing, input/output characteristics, load line, and practical design tips for electronics projects.",
  keywords: [
    "common emitter amplifier",
    "CE amplifier",
    "bipolar transistor amplifier",
    "BJT amplifier",
    "voltage gain amplifier",
    "electronics amplifier",
    "transistor amplifier tutorial",
    "amplifier biasing",
    "small signal analysis",
    "common emitter configuration",
    "electronics engineering",
  ],

  alternates: {
    canonical: `${WEBSITE_URL}/schematics/common-emitter-amplifier`,
  },

  openGraph: {
    description:
      "Understand the Common Emitter Amplifier: gain, biasing, design rules, load line, AC & DC analysis—all explained clearly.",
    siteName: `${appName}`,
    type: "article",
    url: `${WEBSITE_URL}/schematics/common-emitter-amplifier`,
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
              <BreadcrumbPage>common-emitter-amplifier</BreadcrumbPage>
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
