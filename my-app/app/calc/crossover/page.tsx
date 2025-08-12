import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import TopBar from "@/app/component/TopBar";
import triangle_power from "@/public/triangle_puissance.png";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ResistanceCalculator from "../resistance-serie-parr/Calculation";
import Footer from "@/app/clientComponent/footer";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import Image from "next/image";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import FilterSelector from "./Calculation";
export const metadata: Metadata = {
  title: "Circuitskills -crossover calculator: Engineering Calculator & Tools",
  description:
    "This speaker crossover calculator will help you design a set of amazing sounding speakers.",
  keywords: ["crossOver calculator", "filter"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/crossover`,
  },

  openGraph: {
    description:
      "This speaker crossover calculator will help you design a set of amazing sounding speakers.",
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

export default function PuissanceacDc() {
  return (
    <>
      <TopBar title="crossOver" />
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
              <BreadcrumbPage>crossOver</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="my-5 md:my-10" />
        <FilterSelector />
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
