"use client";
import React from "react";
import common_emitter_amp from "@/public/schematics/common-emitter-amp.jpg";
import Image from "next/image";
import Link from "next/link";

export const courses = [
  {
    id: "common-emitter-amplifier",
    title: "Common Emitter Amplifier basic",
    level: "Beginner",
    desc: "Learn everything about the Common Emitter Amplifier: principle, gain, biasing, voltage swing, input/output characteristics, load line, and practical design tips for electronics projects.",
    img: common_emitter_amp,
  },
  {
    id: "passive-low-pass-filter",
    title: "Passive Low-Pass Filter – Practical Design",
    level: "Intermediate",
    desc: "Learn how RC filters shape signals, calculate cut-off frequencies, and apply filtering techniques in audio, sensing, and embedded systems.",
    img: common_emitter_amp,
  },
  {
    id: "class-ab-audio-amplifier",
    title: "Class-AB Audio Power Amplifier",
    level: "Advanced",
    desc: "Deep dive into crossover distortion, bias thermal stability, and efficient audio power stage design for speakers and high-fidelity systems.",
    img: common_emitter_amp,
  },
  {
    id: "buck-converter-design",
    title: "Buck Converter Engineering",
    level: "Advanced",
    desc: "Master switch-mode power supply fundamentals: duty cycle, inductor sizing, MOSFET selection, ripple control, and efficiency optimization.",
    img: common_emitter_amp,
  },
  {
    id: "rf-oscillator-basics",
    title: "RF Oscillator – High-Frequency Design",
    level: "Advanced",
    desc: "Explore LC tanks, stability criteria, phase shift, and design real-world RF oscillators used in transmitters and communication devices.",
    img: common_emitter_amp,
  },
];
export default function CoursesList() {
  return (
    <div>
      {/* ---------------------- COURSES LIST ---------------------- */}
      <div className="mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-xl border shadow-sm p-4 bg-transparent hover:shadow-md transition-all"
          >
            <div className="w-full h-40 relative mb-4 rounded-lg overflow-hidden ">
              <Image src={course.img} alt={course.title} />
            </div>

            <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Level:</strong> {course.level}
            </p>
            <p className="text-sm text-gray-700 mb-4">{course.desc}</p>

            <Link
              href={`/courses/${course.id}`}
              className="inline-block w-full text-center py-2 px-4 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
            >
              Start Learning
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
