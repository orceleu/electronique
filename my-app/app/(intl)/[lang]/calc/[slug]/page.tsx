import type { ComponentType } from "react";
import CalcFrame from "@/app/views/CalcFrame";
import { calcMetadata } from "@/app/lib/calc-pages";

// The English page itself: its texts follow the language of the page frame.
const PAGES: Record<string, () => Promise<{ default: ComponentType }>> = {
  buckAndBoost: () => import("@/app/(en)/calc/buckAndBoost/page"),
  "capacitor-conception": () =>
    import("@/app/(en)/calc/capacitor-conception/page"),
  "ceramic-capacitor": () => import("@/app/(en)/calc/ceramic-capacitor/page"),
  "db-calc": () => import("@/app/(en)/calc/db-calc/page"),
  "delta-star-converter": () =>
    import("@/app/(en)/calc/delta-star-converter/page"),
  dipole: () => import("@/app/(en)/calc/dipole/page"),
  flyback: () => import("@/app/(en)/calc/flyback/page"),
  "frequency-calc": () => import("@/app/(en)/calc/frequency-calc/page"),
  "highlowpass-filter": () => import("@/app/(en)/calc/highlowpass-filter/page"),
  "impedance-lc": () => import("@/app/(en)/calc/impedance-lc/page"),
  "pcb-trace-width": () => import("@/app/(en)/calc/pcb-trace-width/page"),
  "rms-calculator": () => import("@/app/(en)/calc/rms-calculator/page"),
  "star-delta-converter": () =>
    import("@/app/(en)/calc/star-delta-converter/page"),
  "time-battery": () => import("@/app/(en)/calc/time-battery/page"),
  crossover: () => import("@/app/(en)/calc/crossover/page"),
  "drop-voltage": () => import("@/app/(en)/calc/drop-voltage/page"),
  "filter-calculator": () => import("@/app/(en)/calc/filter-calculator/page"),
  "impedance-rlc": () => import("@/app/(en)/calc/impedance-rlc/page"),
  "inductor-conception": () =>
    import("@/app/(en)/calc/inductor-conception/page"),
  "inductor-serie-parr": () =>
    import("@/app/(en)/calc/inductor-serie-parr/page"),
  lcresonance: () => import("@/app/(en)/calc/lcresonance/page"),
  "led-resistor": () => import("@/app/(en)/calc/led-resistor/page"),
  "ne555-calculator": () => import("@/app/(en)/calc/ne555-calculator/page"),
  "ohms-law": () => import("@/app/(en)/calc/ohms-law/page"),
  "power-factor": () => import("@/app/(en)/calc/power-factor/page"),
  "rcrltime-const": () => import("@/app/(en)/calc/rcrltime-const/page"),
  "resistance-serie-parr": () =>
    import("@/app/(en)/calc/resistance-serie-parr/page"),
  "resistance-to-color": () =>
    import("@/app/(en)/calc/resistance-to-color/page"),
  resistivity: () => import("@/app/(en)/calc/resistivity/page"),
  "resistor-code": () => import("@/app/(en)/calc/resistor-code/page"),
  "serie-parr-eq-capacitor": () =>
    import("@/app/(en)/calc/serie-parr-eq-capacitor/page"),
  transformerParr: () => import("@/app/(en)/calc/transformerParr/page"),
  "voltage-divider": () => import("@/app/(en)/calc/voltage-divider/page"),
};

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(PAGES).map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: Props) => {
  const { lang, slug } = await params;
  return calcMetadata(lang, slug);
};

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const { default: Calculator } = await PAGES[slug]();
  return (
    <CalcFrame lang={lang} slug={slug}>
      <Calculator />
    </CalcFrame>
  );
}
