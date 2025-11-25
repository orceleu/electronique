"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  text_container,
} from "../constKey/constKey";
import CoursesList from "../clientComponent/coursesList";

export default function CoursesSection() {
  return (
    <div>
      {/* ---------------------- TEXT CONTENT ---------------------- */}
      <div className={text_container}>
        <h1 className={h_1}>
          Electronics Courses – Structured Learning for Intermediate & Advanced
          Engineers
        </h1>

        <p className={paragraph}>
          Welcome to CircuitSkill Courses – a dedicated learning space built to
          help you progress from solid fundamentals toward expert-level
          electronic design. Each course targets a specific real-world circuit
          or subsystem and guides you through understanding, analysis,
          simulation, and practical implementation.
        </p>

        <p className={paragraph_bar}>
          Whether you want to master analog amplification, signal filtering,
          power conversion, or RF circuitry, these courses give you clear
          explanations, step-by-step breakdowns, and practice-ready circuit
          insights. Perfect for engineers, makers, and students who want to move
          beyond beginner-level theory.
        </p>

        <h2 className={h_2}>What You’ll Learn</h2>

        <p className={paragraph}>
          Each course includes practical examples, schematic analysis, formulas,
          frequency behavior, and design rules. You’ll explore transistor
          biasing, filter cut-off calculation, stability criteria, power stage
          design, and how to build circuits that perform consistently in real
          conditions. Pair these with our <strong>AI assistant</strong> for
          deeper insight whenever needed.
        </p>

        <p className={paragraph_bar}>
          Everything has been written to be clear, actionable, and optimized for
          efficient learning — without unnecessary beginner content found
          everywhere else.
        </p>

        <p className="paragraph">
          Ready to boost your engineering skills and build serious electronics?
          <strong> Start learning today. ⚡</strong>
        </p>
      </div>

      <CoursesList />
    </div>
  );
}
