import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dipole Antenna Length Calculator",
  description:
    "Calculate the length of a dipole antenna from its frequency. Free online calculator.",
  alternates: { canonical: "https://www.circuitskill.com/calc/dipole" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
