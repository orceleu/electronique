import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buck & Boost Converter Calculator Online",
  description:
    "Calculate duty cycle, inductor, capacitor and current of a buck or boost DC-DC converter. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/buckAndBoost" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
