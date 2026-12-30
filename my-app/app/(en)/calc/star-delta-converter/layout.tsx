import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Star (Wye) to Delta Converter Calculator",
  description:
    "Convert a star (wye) resistor network to its equivalent delta network. Free online calculator.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/star-delta-converter",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
