import React from "react";
import BottomBar from "@/app/clientComponent/bottomBar";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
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
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import Footer from "@/app/clientComponent/footer";
import AiTutorFloatingButton from "@/app/clientComponent/aiTutorFloatingButton";
export const metadata: Metadata = {
  title: `Interactive Electronics Courses & Lessons | CircuitSkill`,
  description:
    "Each lesson breaks down complex concepts with clear explanations, diagrams, formulas, and guided exercises to accelerate your understanding. Pair these with our AI assistant for deeper insight whenever needed.",
  keywords: [
    "electronics courses",
    "intermediate electronics",
    "advanced electronics",
    "learn electronics online",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/courses`,
  },

  openGraph: {
    title: `Electronics Courses | Intermediate & Advanced Circuit Design Training`,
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
    <main>
      <GetFullAccessSEO />
      <div className="p-2 mt-[120px] md:mt-0 md:p-[150px]">
        <Containt />
      </div>
      <AiTutorFloatingButton />
      <Footer />
      <BottomBar />
    </main>
  );
}
