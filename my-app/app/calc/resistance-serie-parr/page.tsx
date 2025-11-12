import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import ResistanceCalculator from "./Calculation";
import { Metadata } from "next";
import Footer from "@/app/clientComponent/footer";
import TopBar from "@/app/component/TopBar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
export const metadata: Metadata = {
  title: `${appName} - Resistor equivalent calculator :Engineering Tools`,
  description:
    "Need to calculate an equivalent resistance? Use our series/parallel resistor calculator combine up to 9 resistors. Fast, simple, and perfect for your electronics projects.",
  keywords: [
    "circuit calculator",
    "Resistance serie/parallel:",
    "Resistor",
    "Resistance ",
    "Resistance calculator",
    "resistor equivalent circuit",
    "resistor equivalent calculator",
    "resistor equivalent in parallel",
    "resistor equivalent",
    "resistor serie",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/resistance-serie-parr`,
  },

  openGraph: {
    description: "Combine resistors and get the total resistance.",
    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}/calc/resistance-serie-parr`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
const ResistanceCalc = () => {
  return (
    <>
      {" "}
      <GetFullAccessSEO />
      <main className="p-2 md:p-[100px] bg-gray-50">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>resistance-serie-parr</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Separator className="mt-3" />
        <ResistanceCalculator />

        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>{" "}
    </>
  );
};

export default ResistanceCalc;
