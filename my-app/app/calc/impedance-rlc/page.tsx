import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import ImpedanceCalculator from "./ImpedanceCalculator";
import Footer from "@/app/clientComponent/footer";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import { Separator } from "@/components/ui/separator";
import TopBar from "@/app/component/TopBar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "Circuitskills - Impedance RL/C:",
  description: "Calculate impedance in L or C circuits.",
  keywords: [
    "circuit calculator",
    "XL reactance calculator",
    "XL impedance calculator",
    "XC impedance calculator",
    "XC reactance calculator",
    "RL reactance calculator",
    "RC reactance calculator",
    "Calculate impedance RL",
    "reactance",
    "impedance",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/impedance-rlc`,
  },

  openGraph: {
    description: "Analyze impedance in full RLC circuits.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}/calc/impedance-rlc`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};

export default function ImpedanceCalc() {
  return (
    <>
      <TopBar title="RLC reactance calculator." />
      <main className="p-5 md:p-[100px] bg-gray-50">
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
              <BreadcrumbPage>Impedance-rlc-calculator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <ImpedanceCalculator />
        <Separator />
        <div>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>
      <GetFullAccessSEO />
      <Footer />
    </>
  );
}
