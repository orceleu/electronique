import { appName, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { Separator } from "@/components/ui/separator";
import Containt from "./Calculation";
export const metadata: Metadata = {
  title: `${appName} - Ohm’s Law calculator: Engineering Tools`,
  description:
    "Understand and apply Ohm’s Law effortlessly with our Ohm’s Law Calculator ,the essential tool for determining the relationship between voltage (V), current (I), resistance (R), and power (P).",
  keywords: ["Ohm's law", "Loi d'ohm", "ohm's law calculation", "ohm"],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/ohms-law`,
  },

  openGraph: {
    description:
      "Understand and apply Ohm’s Law effortlessly with our Ohm’s Law Calculator the essential tool for determining the relationship between voltage (V), current (I), resistance (R), and power (P)..",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/ohms-law`,
    images: [
      {
        url: "/calculator_urip.png",
      },
    ],
  },
};

const Ohmlaw = () => {
  return (
    <main>
      <div className="p-2 md:p-[100px] bg-gray-50">
        <Containt />
        <Separator className="my-10" />
      </div>
      <GetFullAccessSEO />
    </main>
  );
};

export default Ohmlaw;
