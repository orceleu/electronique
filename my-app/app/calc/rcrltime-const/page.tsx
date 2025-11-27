import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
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
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <RcTimeConstantCalculator />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
