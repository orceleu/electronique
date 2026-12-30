import type { Metadata } from "next";
import Containt from "@/app/(en)/calculators/containt";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import AiTutorFloatingButton from "@/app/clientComponent/aiTutorFloatingButton";
import { pageMetadata } from "@/app/i18n/server";
import { msg } from "@/app/i18n/translate";

export const calculatorsMetadata = (lang: string): Promise<Metadata> =>
  pageMetadata(
    lang,
    "/calculators",
    msg("Electronics Calculators: Ohm's Law, LED, Filters, NE555"),
    msg(
      "Your one-stop toolbox for every circuit calculation you’ll ever need! Whether you’re building, repairing, or studying.",
    ),
  );

export default function CalculatorsView() {
  return (
    <>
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
      <GetFullAccessSEO />{" "}
    </>
  );
}
