import React from "react";
import GetFullAccessSEO from "../clientComponent/getFullAccessForSEO";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import Containt from "./containt";
import BottomBar from "../clientComponent/bottomBar";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "../constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: `From resistors to modules: explore the core of electronic components`,
  description:
    "Dive into our comprehensive collection of electronic components, covering everything from the most basic resistors and diodes to advanced modules that power modern circuits.",
  keywords: [
    "learn electronics",
    "electronics components",
    "electronic designs",
    "all electronics components",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/components`,
  },

  openGraph: {
    description:
      "Dive into our comprehensive collection of electronic components, covering everything from the most basic resistors and diodes to advanced modules that power modern circuits.",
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

export default function Components() {
  return (
    <div>
      {" "}
      <div>
        <GetFullAccessSEO />
        <div className="p-2 mt-[90px] md:mt-0 md:p-[100px]">
          <main>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/components">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </BreadcrumbList>
            </Breadcrumb>

            <Separator className="mt-3" />
            <Containt />
          </main>
        </div>{" "}
        <BottomBar />
      </div>
    </div>
  );
}
