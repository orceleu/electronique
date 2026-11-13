import React from "react";
import Containt from "./containt";
import BottomBar from "../clientComponent/bottomBar";
import GetFullAccessSEO from "../clientComponent/getFullAccessForSEO";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "../constKey/constKey";
import { Metadata } from "next";
import Footer from "../clientComponent/footer";
import AiTutorFloatingButton from "../clientComponent/aiTutorFloatingButton";
export const metadata: Metadata = {
  title: `${appName} - Electronic Schematics Collection – Explore, Build, and Learn`,
  description:
    "your all-in-one library to explore, understand, and design practical electronic circuits. Each schematic is organized by category, so you can easily find what you need — whether it's a charger, an amplifier, a detector, a power supply, a LED circuit, a converter, or even radio frequency (RF) designs.",
  keywords: [
    "learn electronics",
    "circuit schematics",
    "Electronic Schematics",
    "electronics circuits",
    "electronic designs",
    "all electronics schematics",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/schematics`,
  },

  openGraph: {
    description:
      " your one-stop toolbox for every circuit calculation you’ll ever need! Whether you’re building, repairing, or studying.",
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

export default function Schematics() {
  return (
    <>
      {" "}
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
      <GetFullAccessSEO />
    </>
  );
}
