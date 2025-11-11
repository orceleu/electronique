import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";
import Containt from "./containt";
import { Metadata } from "next";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "../constKey/constKey";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import BottomBar from "../clientComponent/bottomBar";
import AiSidechat from "../clientComponent/aiSidechat";
import GetFullAccessSEO from "../clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: `${appName} - All Electronics Calculators. From Ohm's Law to Complex Circuits.`,
  description:
    "Your one-stop toolbox for every circuit calculation you’ll ever need! Whether you’re building, repairing, or studying.",
  keywords: [
    "learn electronics",
    "circuit calculator",
    "electronics calculation",
    "electronics",
    "All Electronics Calculators",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calculators`,
  },

  openGraph: {
    description:
      "Welcome to the ultimate collection of electronics calculators — your one-stop toolbox for every circuit calculation you’ll ever need! Whether you’re building, repairing, or studying.",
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

export default function Calculator() {
  return (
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
                <BreadcrumbLink href="/calculators">Calculators</BreadcrumbLink>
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
  );
}
