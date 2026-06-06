import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "CircuitSkill - Learn Electronics with Schematics, Calculators, video and AI",
  description:
    "Master electronics faster with CircuitSkill. Access hundreds of electronic schematics, calculators, components database, AI assistant and practical learning resources.",
  keywords: [
    "electronics",
    "electronic circuits",
    "electronics schematics",
    "transistor circuits",
    "electronics calculators",
    "electronics learning",
    "circuit design",
    "electronic components",
  ],
  alternates: {
    canonical: "https://www.circuitskill.com/extra/learn-electronics",
  },
  openGraph: {
    title: "CircuitSkill - Electronics Learning Platform",
    description:
      "Learn electronics through practical schematics, calculators, AI assistance and detailed explanations.",
    url: "https://www.circuitskill.com/extra/learn-electronics",
    type: "website",
  },
};

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <section className="text-center">
        <h1 className="text-5xl font-bold mb-6 mt-16">
          Learn Electronics Faster with CircuitSkill
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover electronic schematics, transistor circuits, engineering
          calculators, component databases, video courses and AI-powered
          explanations designed for students, hobbyists and professionals.
        </p>

        <div className="mt-8">
          <a
            href="/"
            className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold"
          >
            learn more
          </a>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold mb-6">
          Complete Electronics Learning Platform
        </h2>

        <p className="text-lg">
          CircuitSkill helps electronics enthusiasts understand how electronic
          circuits work through detailed explanations, practical schematics and
          real-world examples.
        </p>

        <ul className="mt-6 space-y-3">
          <li>✓ Hundreds of electronic schematics</li>
          <li>✓ Step-by-step circuit explanations</li>
          <li>✓ Electronics calculators</li>
          <li>✓ Component reference database</li>
          <li>✓ AI assistant for electronics questions</li>
          <li>✓ Video courses</li>
          <li>✓ Lifetime access</li>
        </ul>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold mb-6">
          Electronic Circuit Schematics Library
        </h2>

        <p className="text-lg">
          Browse transistor amplifiers, power supplies, oscillators, filters,
          audio circuits, LED drivers and many other practical electronics
          projects.
        </p>

        <p className="mt-4 text-lg">
          Each schematic includes component descriptions, circuit operation
          analysis and engineering insights to accelerate learning.
        </p>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold mb-6">
          Electronics Calculators for Engineers
        </h2>

        <p className="text-lg">
          Save time with built-in calculators for resistor values, LED current
          limiting, voltage dividers, Ohm's law, filters and many other common
          electronics calculations.
        </p>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold mb-6">AI Electronics Assistant</h2>

        <p className="text-lg">
          Ask questions about schematics, components and circuit design. The AI
          assistant helps explain concepts and troubleshoot electronic circuits
          in simple language.
        </p>
      </section>

      <section className="mt-24 bg-gray-100 rounded-xl p-10 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Start Building Better Circuits Today
        </h2>

        <p className="text-lg mb-8">
          Join CircuitSkill and gain instant access to schematics, calculators,
          components and AI-powered electronics learning tools.
        </p>

        <a
          href="/"
          className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold"
        >
          Access CircuitSkill Now
        </a>
      </section>
    </main>
  );
}
