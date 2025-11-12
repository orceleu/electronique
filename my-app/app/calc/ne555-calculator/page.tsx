import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Ne555Calculator from "./containt";
export const metadata: Metadata = {
  title: "555 Timer Calculator",
  description:
    "Use CircuitSkill's 555 Timer Calculator to determine the output frequency or pulse duration of your 555 timer circuit, based on your chosen resistor and capacitor values. ",
  keywords: ["555", "555 timer calculator", "NE 555 Timer calculation"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/ne555-calculator`,
  },

  openGraph: {
    description:
      "Use CircuitSkill's 555 Timer Calculator to determine the output frequency or pulse duration of your 555 timer circuit, based on your chosen resistor and capacitor values.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/ne555-calculator`,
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
      <main className="p-5 md:p-[100px] bg-gray-50">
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
              <BreadcrumbPage>NE555-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Separator className="mt-3" />
        <Ne555Calculator />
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
