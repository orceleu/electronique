import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "CircuitSkill - Learn Electronics Through Videos, Schematics and Practical Projects",
  description:
    "Learn electronics online with CircuitSkill. Access video courses, electronics schematics, practical projects, electronic components database, engineering calculators and AI-powered learning tools.",
  keywords: [
    "learn electronics",
    "electronics course",
    "electronics videos",
    "electronics tutorials",
    "electronic circuits",
    "electronics schematics",
    "electronics projects",
    "electronic components",
    "transistor circuits",
    "audio amplifier circuits",
    "electronics calculators",
    "circuit design",
  ],
  alternates: {
    canonical: "https://www.circuitskill.com/extra/master-electronics",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-4xl">
          <span className="inline-flex rounded-full bg-emerald-100 text-emerald-700 px-4 py-2 text-sm font-medium">
            Electronics Learning Platform
          </span>

          <h1 className="mt-6 text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
            A better way to learn electronics
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-relaxed">
            CircuitSkill is a complete electronics learning platform designed
            for students, hobbyists, makers, technicians and engineers who want
            to understand electronic circuits through practical examples,
            detailed explanations and real-world projects.
          </p>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Whether you are learning how a transistor works, building an audio
            amplifier, studying operational amplifiers, designing power
            supplies, or exploring analog and digital electronics, CircuitSkill
            provides the resources needed to improve your skills.
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="inline-flex items-center rounded-lg bg-emerald-600 px-8 py-4 text-white font-semibold hover:bg-emerald-700 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Everything You Need to Learn Electronics
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">Video Electronics Courses</h3>
              <p className="mt-4 text-gray-600">
                Learn electronics through structured video lessons covering
                transistors, operational amplifiers, power supplies, filters,
                amplifiers and practical circuit design.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">Electronics Schematics</h3>
              <p className="mt-4 text-gray-600">
                Access a growing library of electronic schematics with
                explanations, component descriptions and practical applications.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">Electronics Calculators</h3>
              <p className="mt-4 text-gray-600">
                Perform common engineering calculations quickly using dedicated
                calculators for resistors, LEDs, voltage dividers and more.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">Components Database</h3>
              <p className="mt-4 text-gray-600">
                Explore electronic components, datasheet information,
                specifications, applications and usage examples.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">
                Practical Electronics Projects
              </h3>
              <p className="mt-4 text-gray-600">
                Discover real projects including audio amplifiers, power
                supplies, oscillators, LED circuits and transistor-based
                designs.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold">AI Learning Assistant</h3>
              <p className="mt-4 text-gray-600">
                Ask questions about electronic circuits and receive explanations
                to accelerate your learning process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold">
          Learn Electronic Circuits with Practical Examples
        </h2>

        <p className="mt-8 text-lg text-gray-600 leading-relaxed">
          Many electronics students struggle because they focus only on theory.
          CircuitSkill combines electronics tutorials, video courses,
          electronics schematics and practical projects to help learners
          understand how electronic circuits work in real applications.
        </p>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
          Topics include transistor circuits, audio amplifiers, operational
          amplifiers, voltage regulators, power supply circuits, analog
          electronics, digital electronics, filters, oscillators and electronic
          component selection.
        </p>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
          By combining visual learning, electronics videos, engineering
          calculators, schematic analysis and project-based learning,
          CircuitSkill provides a modern approach to learning electronics
          online.
        </p>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl font-bold text-white">
            Start Learning Electronics Today
          </h2>

          <p className="mt-6 text-lg text-emerald-50">
            Access video courses, electronics schematics, engineering
            calculators, electronic component resources and practical projects
            designed to help you become more confident in electronics and
            circuit design.
          </p>

          <Link
            href="/"
            className="inline-flex mt-10 bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Learn More
          </Link>
        </div>
      </section>
    </main>
  );
}
