import { JsonLd } from "@/app/clientComponent/jsonLD";
import React from "react";

export default function ElectronicsComp() {
  const faqData = [
    {
      question: "What is a resistor?",
      answer:
        "A resistor is a component that limits the electrical current in a circuit. It is measured in ohms (Ω).",
    },
    {
      question: "What is the purpose of a transistor?",
      answer:
        "A transistor acts as a switch or an amplifier. It is essential in both digital and analog circuits.",
    },
    {
      question: "What is a capacitor?",
      answer:
        "A capacitor stores energy in the form of an electric charge and can release it quickly. It's used to filter, smooth, or delay signals.",
    },
    {
      question: "What does a diode do?",
      answer:
        "A diode allows current to flow in only one direction. It protects circuits from reverse polarity.",
    },
    {
      question: "What is an inductor (coil)?",
      answer:
        "An inductor stores energy in the form of a magnetic field. It’s used in filters, transformers, and power converters.",
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">
          Frequently Asked Questions – Electronic Components
        </h1>
        {faqData.map((item, index) => (
          <div key={index} className="mb-5">
            <h2 className="text-xl font-semibold">{item.question}</h2>
            <p className="text-gray-700 mt-2">{item.answer}</p>
          </div>
        ))}
      </main>
    </>
  );
}
