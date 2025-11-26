"use client";
import React from "react";
import common_emitter_amp from "@/public/schematics/common-emitter-amp.jpg";
import common_collector_amp from "@/public/schematics/common_collector_amplifier.jpg";

import passive_low_pass_filter from "@/public/schematics/rc_low_pass_filter.png";

import Image from "next/image";
import Link from "next/link";

export const courses = [
  {
    id: "common-emitter-amplifier",
    title: "Common Emitter Amplifier",
    level: "Intermediate",
    desc: "Learn everything about the Common Emitter Amplifier: principle, gain, biasing, voltage swing, input/output characteristics, load line, and practical design tips for electronics projects.",
    img: common_emitter_amp,
  },
  {
    id: "common-collector-amplifier",
    title: "Common Collector Amplifier",
    level: "Intermediate",
    desc: "Learn everything about the Common Collector Amplifier: principle, gain, biasing, voltage swing, input/output characteristics, load line, and practical design tips for electronics projects.",
    img: common_collector_amp,
  },
  {
    id: "passive-low-pass-filter",
    title: "Passive Low-Pass Filter – Practical Design",
    level: "Intermediate",
    desc: "Master the Passive Low Pass Filter: cutoff frequency, RC and RL configurations, frequency response, impedance behavior, phase shift, and practical design tips for audio and signal conditioning applications.",
    img: passive_low_pass_filter,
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
            <Image src={course.img} alt={course.title} />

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
