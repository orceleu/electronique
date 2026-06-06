import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Master Circuit Design | Learn Electronic Circuit Design with CircuitSkill",
  description:
    "Learn electronic circuit design through video courses, practical projects, schematics, calculators and real-world examples. Master circuit design with CircuitSkill.",
  keywords: [
    "circuit design",
    "electronic circuit design",
    "analog circuit design",
    "digital circuit design",
    "electronics course",
    "electronics learning",
    "electronic schematics",
    "transistor circuits",
    "op amp circuits",
    "power supply design",
    "electronic engineering",
    "pcb design",
  ],
  alternates: {
    canonical: "https://www.circuitskill.com/extra/master-circuit-design",
  },
};

export default function CircuitDesignPage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-4xl">
          <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
            Circuit Design Learning Platform
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
            Master Electronic Circuit Design
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-relaxed">
            Learn how professional electronic circuits are designed, analyzed
            and optimized. Develop practical circuit design skills through video
            courses, schematics, calculators, component analysis and real-world
            engineering projects.
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold">
            Build Strong Circuit Design Skills
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-relaxed">
            Understanding electronics is not just about memorizing components.
            True mastery comes from learning how to design circuits that solve
            real engineering problems.
          </p>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            CircuitSkill teaches the complete design process, including signal
            analysis, transistor biasing, amplifier stages, power regulation,
            filtering, voltage conversion and component selection.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center">
          Learn Through Real Electronics Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Analog Circuit Design</h3>

            <p className="mt-4 text-gray-600">
              Learn amplifiers, filters, voltage regulators, oscillators,
              transistor stages and operational amplifier circuits.
            </p>
          </div>

          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Digital Electronics</h3>

            <p className="mt-4 text-gray-600">
              Understand logic circuits, signal processing and practical digital
              design concepts.
            </p>
          </div>

          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Video-Based Learning</h3>

            <p className="mt-4 text-gray-600">
              Follow structured video courses that explain circuit design
              concepts step by step.
            </p>
          </div>

          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Engineering Calculators</h3>

            <p className="mt-4 text-gray-600">
              Speed up calculations for resistors, filters, power supplies, gain
              stages and voltage dividers.
            </p>
          </div>

          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Electronics Schematics</h3>

            <p className="mt-4 text-gray-600">
              Study professionally documented circuit schematics and discover
              how every component contributes to system performance.
            </p>
          </div>

          <div className="border rounded-xl p-8">
            <h3 className="font-bold text-xl">Component Selection</h3>

            <p className="mt-4 text-gray-600">
              Learn how to choose transistors, MOSFETs, operational amplifiers,
              regulators and passive components.
            </p>
          </div>
        </div>
      </section>

      {/* SEO BLOCK */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold">
            From Electronics Beginner to Circuit Designer
          </h2>

          <p className="mt-8 text-lg text-gray-600">
            Whether your goal is designing audio amplifiers, power supplies,
            sensor interfaces, embedded electronics or custom electronic
            products, CircuitSkill provides the tools needed to develop real
            circuit design expertise.
          </p>

          <p className="mt-6 text-lg text-gray-600">
            Explore electronic schematics, analyze circuits, understand design
            decisions, watch detailed video lessons and build practical projects
            that strengthen your engineering skills.
          </p>

          <p className="mt-6 text-lg text-gray-600">
            Thousands of engineers, students, makers and electronics enthusiasts
            search every day for better ways to learn electronic circuit design.
            CircuitSkill brings together structured learning, practical examples
            and engineering resources in one platform.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <h2 className="text-5xl font-bold text-white">
            Start Your Circuit Design Journey
          </h2>

          <p className="mt-6 text-xl text-emerald-50">
            Learn faster with video courses, electronic schematics, calculators,
            practical projects and engineering-focused lessons.
          </p>

          <Link
            href="/"
            className="inline-block mt-10 bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Learn More
          </Link>
        </div>
      </section>
    </main>
  );
}
