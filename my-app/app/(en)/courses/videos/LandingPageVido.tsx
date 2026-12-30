"use client";

import { useI18n } from "@/app/i18n/client";
import { useState } from "react";
import { ChevronDown, PlayCircle } from "lucide-react";
import LoginPoppup from "@/app/clientComponent/loginPoppup";
import { Button } from "@/components/ui/button";

type Lecture = {
  title: string;
  duration?: string;
};

type Section = {
  title: string;
  lectures: Lecture[];
};

const courseContent: Section[] = [
  {
    title: "1) Welcome to Electronics",
    lectures: [
      { title: "Introduction" },
      { title: "The Story of Electricity" },
      { title: "What is Electricity ?" },
      { title: "What is Electric Current ?" },
      { title: "What is Electronics ?" },
      { title: "Looking inside Electronic Devices" },
    ],
  },
  {
    title: "2) Fundamentals",
    lectures: [
      { title: "So, what is voltage anyway?" },
      { title: "Direct Current (DC) vs Alternating Current (AC)" },
      { title: "How to measure voltage and current in a circuit?" },
      { title: "Q&A" },
      { title: "Resistor Introduction" },
      { title: "Resistors in Series & Parallel" },
      { title: "Ohm's Law" },
      { title: "What is voltage drop in an electric circuit?" },
      { title: "Voltage Divider" },
      { title: "Voltage Divider under Load" },
      { title: "Light Emitting Diode (LED)" },
      { title: "Current Limiting Resistor with LED" },
      { title: "Q&A" },
    ],
  },
  {
    title: "3) Kirchhoff's Circuit Laws",
    lectures: [
      { title: "Why we need Kirchhoff's circuit laws ?" },
      { title: "Kirchhoff's Rules" },
      { title: "Kirchhoff's Current Law" },
      { title: "Kirchhoff's Voltage Law" },
      { title: "Problem-Solving Strategy: Kirchhoff's Rules" },
      { title: "Circuit Analysis using Kirchhoff's Rules - Part I" },
    ],
  },
  {
    title: "4) Electric Power P(W) Fundamentals",
    lectures: [
      { title: "Electric Power - Introduction" },
      { title: "Wattage" },
      { title: "Calculating Power" },
      { title: "Resistor Power Ratings" },
      { title: "Q&A" },
    ],
  },
  {
    title: "5) Alternating Current (AC)",
    lectures: [
      { title: "Why we get AC signal from the wall-socket ?" },
      { title: "AC - Important Characteristics" },
      { title: "Root mean square voltage (Vrms)" },
      { title: "Q&A" },
    ],
  },
  {
    title: "6) Capacitors",
    lectures: [
      { title: "Capacitor Introduction" },
      { title: "How a Capacitor Is Made" },
      { title: "Types of Capacitors" },
      { title: "How a Capacitor Works (in a DC circuit)" },
      { title: "Calculating Charge, Voltage, and Current" },
      { title: "Capacitor in an AC circuit" },
      { title: "Impedance and Reactance of a Capacitor" },
      { title: "Coupling capacitors" },
      { title: "Decoupling capacitors" },
      { title: "Smoothing capacitors" },
      { title: "Q&A" },
    ],
  },
  {
    title: "7) RC Time Constant",
    lectures: [
      { title: "RC Time Constant" },
      { title: "RC Circuits: Charging, Discharging, Filtering" },
      { title: "Application Examples" },
      { title: "Q&A" },
    ],
  },
  {
    title: "8) Inductors",
    lectures: [
      { title: "Inductor - Introduction" },
      { title: "Types of Inductors" },
      { title: "Inductors in Series and Parallel" },
      { title: "Inductor Behavior in DC & AC circuits" },
      { title: "Transformers (Step-Up, Step-Down)" },
      { title: "Series RLC Resonance" },
      { title: "Q&A" },
    ],
  },
  {
    title: "9) Diodes",
    lectures: [
      { title: "Diode Introduction" },
      { title: "Operating Regions of a Diode" },
      { title: "Types of Diodes" },
      { title: "Half-Wave Rectifier" },
      { title: "Full-Wave Rectifier" },
      { title: "Zener Diodes & Applications" },
      { title: "Q&A" },
    ],
  },
  // ⚡ You can continue adding sections 10 → 29 exactly the same way
];

export default function ElectronicsCoursePage() {
  const { t } = useI18n();
  const [openSection, setOpenSection] = useState<number | null>(0);

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-transparent text-gray-900 mt-[40px]">
      {/* HERO */}
      <div className="border-y border-emerald-100 bg-emerald-50/70 py-10 px-4 text-slate-900 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          {/* LEFT */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {t(
                "Complete Electronics Course, From Fundamentals to Advanced Circuits",
              )}
            </h1>
            <p className="text-slate-600 mb-4">
              {t(
                "Over 1200+ enrolled! Learn Electronics from Zero To An Advanced Understanding of How Circuits Work !",
              )}
            </p>
            <div className="flex items-center gap-4">
              <p className="text-emerald-700 font-bold underline">
                {t("Sign up to enroll now.")}
              </p>
            </div>
          </div>

          {/* RIGHT - VIDEO */}
          <div className="aspect-video overflow-hidden rounded-2xl border border-emerald-100 bg-black shadow-xl shadow-emerald-900/10">
            <iframe
              className="w-full h-full"
              src="https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcWd8rD1wSBPFIvgfzxoHyZ8qerOt13EG7kYMX"
              title={t("Course Preview")}
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* WHAT YOU'LL LEARN */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
        <h2 className="text-2xl font-bold mb-6">{t("What you’ll learn")}</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "Understand voltage, current, and resistance deeply",
            "Analyze circuits using Kirchhoff's Laws",
            "Design rectifiers and power supplies",
            "Master filters and signal processing basics",
            "Understand transistor amplifiers and switching",
            "Design op-amp circuits",
            "Build DC-DC converters",
            "Understand MOSFET operation",
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="text-green-600">✔</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COURSE CONTENT */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pb-12">
        <h2 className="text-2xl font-bold mb-6">{t("Course Content")}</h2>
        <p className="text-gray-500 text-sm my-5">
          {t("31 sections • 213 lectures • 3h 15m total length")}
        </p>
        <div className="border rounded bg-white divide-y">
          {courseContent.map((section, index) => (
            <div key={index}>
              <button
                onClick={() => toggleSection(index)}
                className="w-full flex justify-between items-center p-4 hover:bg-gray-50"
              >
                <span className="font-semibold">{section.title}</span>
                <ChevronDown
                  className={`transition-transform ${
                    openSection === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openSection === index && (
                <div className="bg-gray-50 px-6 pb-4">
                  {section.lectures.map((lecture, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 py-2 text-sm"
                    >
                      <PlayCircle size={16} />
                      <span>{lecture.title}</span>
                      {lecture.duration && (
                        <span className="ml-auto text-gray-500">
                          {lecture.duration}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <Button className="w-full my-4" variant={"outline"}>
          22+
        </Button>
      </div>

      {/* REQUIREMENTS */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pb-12">
        <h2 className="text-2xl font-bold mb-4">{t("Requirements")}</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>{t("A basic understanding of mathematics.")}</li>
          <li>
            {t(
              "Patience, Built for beginners to advanced learners, this course condenses over 6 months of BSc-level electronics into a clear, structured learning path. Complex concepts are broken down using real-world analogies and intuitive explanations, so you can understand faster instead of memorizing blindly.",
            )}
          </li>
          <li>{t("Moderate understanding of English.")}</li>
        </ul>
      </div>

      {/* DESCRIPTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pb-20">
        <h2 className="text-2xl font-bold mb-4">{t("Description")}</h2>
        <p className="mb-4 text-gray-700">
          {t(
            "Have you ever wondered why electronics seems difficult? This course explains everything step-by-step using modern teaching methods.",
          )}
        </p>
        <p className="mb-4 text-gray-700">
          {t(
            "We start from fundamentals and progressively analyze more complex circuits which you’ll realize are not that complicated.",
          )}
        </p>
      </div>
    </div>
  );
}
