import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High-Pass & Low-Pass Filter Calculator",
  description:
    "Calculate the cutoff frequency, gain in decibels and output voltage of high-pass and low-pass filters.",
  alternates: {
    canonical: "https://www.circuitskill.com/calc/highlowpass-filter",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
