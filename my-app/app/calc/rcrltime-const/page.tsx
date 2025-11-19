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
import RcTimeConstantCalculator from "./containt";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `${appName} - RC Time Constant Calculator : Engineering Tools`,
  description:
    "Calculate RC time constant and capacitor stored energy instantly. Use our RC Time Constant Calculator for precise electronics timing and energy calculations.",
  keywords: [
    "RC time constant calculator",
    "tau calculator",
    "RC calculator",
    "time constant calculator",
    "capacitor energy calculator",
    "Joules calculator capacitor",
    "RC circuit calculator",
    "electronics timing calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/rcrltime-const`,
  },

  openGraph: {
    description:
      "Compute RC time constant and stored energy in joules instantly. Ideal for timing circuits and electronics design.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/rcrltime-const`,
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
      {" "}
      <GetFullAccessSEO />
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
              <BreadcrumbPage>RC-Time-Constant-Calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="mt-3" />
        <RcTimeConstantCalculator />

        <Separator />
        <div>
          <RelatedTools />
        </div>
      </main>{" "}
    </>
  );
}
