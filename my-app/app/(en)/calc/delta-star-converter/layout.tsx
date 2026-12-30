import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delta to Star (Wye) Converter Calculator",
  description:
    "Convert a delta resistor network to its equivalent star (wye) network. Free online calculator.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/delta-star-converter",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
