import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import React from "react";
import ResistorNumberColor from "./CalculationFragment";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import { Separator } from "@/components/ui/separator";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import TopBar from "@/app/component/TopBar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
export const metadata: Metadata = {
  title: "Resistor Color Code calculator",
  description:
    "Instantly find the color code that matches your resistor's value with our calculator. Enter the desired resistance and see the corresponding color bands.",
  keywords: [
    "code color resistor calculator",
    "resistor color code calculator",
    "resistor calculator",
    "color code resistor",
    "color code resistance",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistance-to-color`,
  },

  openGraph: {
    description:
      "Instantly find the color code that matches your resistor's value with our calculator. Enter the desired resistance and see the corresponding color bands.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

const ResistorNumberCol = () => {
  return (
    <>
      <TopBar title="Resistor color code calculator." />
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
              <BreadcrumbPage>resistor-color-code-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Separator className="mt-3" />
        <ResistorNumberColor />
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
};

export default ResistorNumberCol;
