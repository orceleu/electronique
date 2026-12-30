import React from "react";
import BottomBar from "@/app/clientComponent/bottomBar";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import SimulatorPage from "./Simulators";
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
    <main>
      <div className="mt-[65px]">
        <SimulatorPage />
      </div>
    </main>
  );
}
