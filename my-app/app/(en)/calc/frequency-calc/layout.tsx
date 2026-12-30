import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequency to Wavelength Calculator",
  description:
    "Convert frequency to wavelength and wavelength to frequency. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/frequency-calc" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
