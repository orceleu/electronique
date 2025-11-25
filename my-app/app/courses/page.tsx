import React from "react";
import BottomBar from "../clientComponent/bottomBar";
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
import { Metadata } from "next";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "../constKey/constKey";
export const metadata: Metadata = {
  title: `Electronics Courses – Intermediate & Advanced Learning`,
  description:
    "Explore our curated Electronics Courses at CircuitSkill, designed for intermediate and advanced learners. Master practical circuits like Common Emitter Amplifiers, Passive Low-Pass Filters, Audio Amplifiers, Buck Converters, and more with clear explanations and hands-on guidance.",
  keywords: [
    "electronics courses",
    "intermediate electronics",
    "advanced electronics",
    "common emitter amplifier",
    "low-pass filter design",
    "audio amplifier circuits",
    "buck converter",
    "circuit design",
    "learn electronics online",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/courses`,
  },

  openGraph: {
    title: `Electronics Courses – Intermediate & Advanced Learning`,
    description:
      "Master electronics with our intermediate and advanced courses. Learn to design, analyze, and implement practical circuits with step-by-step guidance and expert insights.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/courses`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function Page() {
  return (
    <div>
      <GetFullAccessSEO />
      <div className="p-2 mt-[90px] md:mt-0 md:p-[100px]">
        <main>
          {" "}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/courses">courses</BreadcrumbLink>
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
