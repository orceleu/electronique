import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Battery Life Calculator: Runtime Estimate",
  description:
    "Estimate how long a battery will last from its capacity and the current of your circuit.",
  alternates: { canonical: "https://www.circuitskill.com/calc/time-battery" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
