import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import OhmLaw from "./Calculation";
export const metadata: Metadata = {
  title: "Circuitskills - Ohm’s Law:",
  description: "Easily relate voltage, current,power and resistance.",
  keywords: ["Ohm's law", "Loi d'ohm", "ohm's law calculation."],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/ohms-law`,
  },

  openGraph: {
    description: "Easily relate voltage, current,power and resistance.",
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

const Ohmlaw = () => {
  return (
    <>
      <OhmLaw />
      <br />
      <br />
      <br />
    </>
  );
};

export default Ohmlaw;
