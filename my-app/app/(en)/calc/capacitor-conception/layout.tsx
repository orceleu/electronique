import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capacitor Design Calculator: Area, Gap, Dielectric",
  description:
    "Design a capacitor from its plate area, spacing and dielectric material. Free online calculator.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/capacitor-conception",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
