import React from "react";
import { Metadata } from "next";
import CircuitCoursePage from "./containt";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import BottomBar from "@/app/clientComponent/bottomBar";
import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import Footer from "@/app/clientComponent/footer";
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
      <div
        className="p-2 bg-slate-50 
      "
      >
        {" "}
        <br />
        <br />
        <br />
        <CircuitCoursePage />
        <GetFullAccessSEO />
      </div>
      <Footer />
    </main>
  );
}
