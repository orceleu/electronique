import type { Metadata } from "next";
import Containt from "@/app/(en)/components/containt";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import Footer from "@/app/clientComponent/footer";
import AiTutorFloatingButton from "@/app/clientComponent/aiTutorFloatingButton";
import { pageMetadata } from "@/app/i18n/server";
import { msg } from "@/app/i18n/translate";

export const componentsMetadata = (lang: string): Promise<Metadata> =>
  pageMetadata(
    lang,
    "/components",
    msg("Electronic Components: Functions and Uses Explained"),
    msg(
      "Learn how electronic components work, from basic resistors and diodes to advanced modules: function, characteristics and typical applications.",
    ),
  );

export default function ComponentsView() {
  return (
    <div className="pcb-page">
      <br />
      <br />
      <br />
      <div>
        <GetFullAccessSEO />
        <div className="p-2  md:mt-0 md:p-[150px]">
          <main>
            {" "}
            <Containt />
          </main>
        </div>
        <AiTutorFloatingButton />
        <Footer />
      </div>
    </div>
  );
}
