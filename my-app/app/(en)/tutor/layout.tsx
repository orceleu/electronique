import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Electronics Tutor: Circuit & Schematic Help",
  description:
    "Ask an AI tutor about electronics, circuits and schematics, and get clear step-by-step explanations.",
  alternates: { canonical: "https://www.circuitskill.com/tutor" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
