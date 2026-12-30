import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCB Trace Width Calculator",
  description:
    "Find the right PCB trace width for your current, copper thickness and temperature rise.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/pcb-trace-width",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
