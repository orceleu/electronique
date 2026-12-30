import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inductor & Capacitor Impedance Calculator",
  description:
    "Calculate the impedance of an inductor or a capacitor at any frequency. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/impedance-lc" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
