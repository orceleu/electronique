import React from "react";
import Containt from "./containt";
import { Metadata } from "next";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "../constKey/constKey";
import BottomBar from "../clientComponent/bottomBar";
import GetFullAccessSEO from "../clientComponent/getFullAccessForSEO";
import Footer from "../clientComponent/footer";
import AiTutorFloatingButton from "../clientComponent/aiTutorFloatingButton";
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
    <>
      <div className="pcb-page">
        <br />
        <br />
        <br />

        <div className="p-2  md:mt-0 md:p-[150px]">
          <Containt />
        </div>

        <AiTutorFloatingButton />
        <Footer />
      </div>{" "}
      <GetFullAccessSEO />{" "}
    </>
  );
}
