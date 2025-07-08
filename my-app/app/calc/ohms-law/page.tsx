import { PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import OhmLaw from "./Calculation";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import TopBar from "@/app/component/TopBar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import Footer from "@/app/clientComponent/footer";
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
    <>
      <TopBar title="Ohm's law " />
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
              <BreadcrumbPage>ohms-law</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <OhmLaw />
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
};

export default Ohmlaw;
