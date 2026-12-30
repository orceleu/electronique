import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Decibel (dB) Calculator: Power & Voltage Ratio",
  description:
    "Convert between decibels and power or voltage ratios with a free online dB calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/db-calc" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
