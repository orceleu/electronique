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
import React from "react";
import Calculation from "./Calculation";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";

export const metadata: Metadata = {
  title: `${appName} - Resistor Color Code calculator: Engineering Tools`,
  description:
    "Quickly identify the value of your resistors with our color code calculator. This tool helps you decode the colored bands printed on resistors to determine their exact value, tolerance, and temperature coefficient.",
  keywords: [
    "code color resistor calculator",
    "resistor color code calculator",
    "resistor calculator",
    "color code resistor",
    "color code resistance",
    "resistor code table",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistor-ode`,
  },

  openGraph: {
    description:
      "Quickly identify the value of your resistors with our color code calculator. This tool helps you decode the colored bands printed on resistors to determine their exact value, tolerance, and temperature coefficient.",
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

const ResistorColorNumber = () => {
  return (
    <>
      <TopBar title="Resito color code calculator" />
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
              <BreadcrumbPage>Resistor-code</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="mt-3" />
        <Calculation />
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

export default ResistorColorNumber;
