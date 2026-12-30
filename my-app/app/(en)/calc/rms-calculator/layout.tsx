import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RMS Calculator: Voltage and Current",
  description:
    "Calculate the root mean square (RMS) value of a voltage or current. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/rms-calculator" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
