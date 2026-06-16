import React from "react";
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
import CircuitCoursePage from "./containt";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import BottomBar from "@/app/clientComponent/bottomBar";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
export const metadata: Metadata = {
  title: `Electronics Video Courses | Learn Electronics from Beginner to Advanced`,
  description:
    "Learn electronics with comprehensive video courses covering circuit fundamentals, analog and digital electronics, components, and advanced circuit design.",
  keywords: [
    "electronics courses",
    "intermediate electronics",
    "advanced electronics",
    "learn electronics online",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/courses/videos`,
  },

  openGraph: {
    title: `Electronics Video Courses | Learn Electronics from Beginner to Advanced`,
    description:
      "Learn electronics with comprehensive video courses covering circuit fundamentals, analog and digital electronics, components, and advanced circuit design.",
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
    <main>
      <GetFullAccessSEO />
      <div className="p-2 mt-[120px] md:mt-0 md:p-[150px]">
        <CircuitCoursePage />
      </div>
      <BottomBar />
    </main>
  );
}
