import { WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import React from "react";
import Content from "./Content";
import { Separator } from "@/components/ui/separator";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: "What is an Operational amplifier?",
  description:
    "An operational amplifier is an integrated circuit that can amplify weak electric signals. An operational amplifier has two input pins and one output pin.",
  keywords: [
    "op amp",
    "AOP",
    "Operationnal amplifier",
    "OP",
    "amplifier",
    "OP",
    "amplifier operationnal",
    "LM358",
    "LM339",
    "LM741",
    "LM393",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/op-amp`,
  },

  openGraph: {
    description:
      "An operational amplifier is an integrated circuit that can amplify weak electric signals. An operational amplifier has two input pins and one output pin.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: `https://www.circuitskills.app/component_all_comp.png`,
      },
    ],
  },
};

export default function OpAmp() {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Content />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
}
