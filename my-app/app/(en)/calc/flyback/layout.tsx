import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flyback Converter Calculator Online",
  description:
    "Calculate the main values of a flyback converter for your power supply design. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/flyback" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
