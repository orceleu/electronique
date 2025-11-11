import React from "react";
import FilterSelector from "./Calculation";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import Footer from "@/app/clientComponent/footer";
import TopBar from "@/app/component/TopBar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import NavBar from "@/app/clientComponent/navBar";
export const metadata: Metadata = {
  title: `${appName} - Filter calculator |RC|LC|RL: Engineering Calculator & Tools`,
  description: "Calculate BandPass,low pass,high pass - RL,RC,LC filters",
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
    description: "Filter calculator |RC|LC|RL: Engineering Calculator & Tools",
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
    <>
      <NavBar />
      <br />
      <br />
      <br />
      <br />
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
              <BreadcrumbPage>filter-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Separator className="mt-3" />
        <FilterSelector />
        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>
      <GetFullAccessSEO />
      <Footer />
    </>
  );
}
