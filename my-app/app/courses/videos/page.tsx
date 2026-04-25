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
  title: `Electronics videos Courses`,
  description:
    "Complete Electronics Course, From Fundamentals to Advanced Circuits",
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
    title: `Electronics video Courses – Intermediate & Advanced Learning`,
    description:
      "Master electronics with our intermediate and advanced video courses. Learn to design, analyze, and implement practical circuits with step-by-step guidance and expert insights.",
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
