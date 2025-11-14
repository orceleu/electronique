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
import VoltageDropCalculator from "./containt";
import { Metadata } from "next";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
export const metadata: Metadata = {
  title: `${appName} - Voltage drop Calculator`,
  description:
    "This voltage drop calculator is a simple tool that helps you determine what voltage is lost when electric current moves through a wire.",
  keywords: ["voltage drop", "drop voltage calculator resistance"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/drop-voltage`,
  },

  openGraph: {
    description:
      "This voltage drop calculator is a simple tool that helps you determine what voltage is lost when electric current moves through a wire.",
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
              <BreadcrumbPage>voltage-drop-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Separator className="mt-3" />
        <VoltageDropCalculator />
        <Separator />
        <div>
          <RelatedTools />
        </div>
      </main>
      <GetFullAccessSEO />
    </>
  );
}
