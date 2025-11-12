import React from "react";
import Containt from "./containt";
import { Separator } from "@/components/ui/separator";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `LC resonance calculator`,
  description:
    "This LC resonance calculator helps you instantly find one value when you know the other two — whether it’s the resonant frequency, the inductance, or the capacitance.",
  keywords: ["LC resonant circuit", "LC resonance"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/lcresonance`,
  },

  openGraph: {
    description:
      "This LC resonance calculator helps you instantly find one value when you know the other two — whether it’s the resonant frequency, the inductance, or the capacitance.",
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
              <BreadcrumbLink href="/">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>LC-resonance-calculator</BreadcrumbPage>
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
