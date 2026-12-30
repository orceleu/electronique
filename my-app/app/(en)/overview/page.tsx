import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { appName, PREVIEW_IMG_META, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import Footer from "@/app/clientComponent/footer";
import OverviewPage from "./containt";
import AiTutorFloatingButton from "@/app/clientComponent/aiTutorFloatingButton";
export const metadata: Metadata = {
  title: `${appName} - Your learning space`,
  description:
    "your all-in-one library to explore, understand, and design practical electronic circuits. Each schematic is organized by category, so you can easily find what you need — whether it's a charger, an amplifier, a detector, a power supply, a LED circuit, a converter, or even radio frequency (RF) designs.",
};

export default function Page() {
  return (
    <>
      <div className="pcb-page">
        <br />
        <br />
        <br />
        <div className="p-2 md:mt-0 md:p-[150px]">
          <OverviewPage />
        </div>
        <AiTutorFloatingButton />
        <Footer />
      </div>
      <GetFullAccessSEO />
    </>
  );
}
