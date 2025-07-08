import React from "react";
import InductanceCalculator from "./Calculation";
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
import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

export const metadata: Metadata = {
  title:
    "Circuitskills - Series/Parallel Inductors calculator: Engineering Calculator & Tools",
  description: "Combine inductors and get the total inductance.",
  keywords: ["Inductor", "inductance", "lw", "inductor calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/inductor-serie-parr`,
  },

  openGraph: {
    description: "Combine inductors and get the total inductance.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}/calc/inductor-serie-parr`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function Inductancecalculator() {
  return (
    <>
      <TopBar title="Series/Parallel Inductors" />
      <main className="p-5 md:p-[100px] bg-gray-50">
        {" "}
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
              <BreadcrumbPage>
                serie-parallel-inductor-calculator
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <InductanceCalculator />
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
