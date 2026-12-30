import React from "react";
import Containt from "./containt";
import { Separator } from "@/components/ui/separator";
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
  title: `LC resonance: Engineering Calculator & Tools`,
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
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Containt />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
