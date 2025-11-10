import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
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
    <>
      <TopBar title="Ohm's law " />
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
