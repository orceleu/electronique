import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ceramic Capacitor Code Calculator (104, 103, 472)",
  description:
    "Read the code printed on a ceramic capacitor, such as 104, 103 or 472, and get its value in pF, nF and µF.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/ceramic-capacitor",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
