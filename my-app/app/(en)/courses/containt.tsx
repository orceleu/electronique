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
} from "@/app/constKey/constKey";
import CoursesList from "@/app/clientComponent/coursesList";

export default function CoursesSection() {
  return (
    <div>
      {/* ---------------------- TEXT CONTENT ---------------------- */}
      <div className={text_container}>
        <h1 className={h_1}>
          Electronics Courses for Mastering Circuits and Component Analysis
        </h1>

        <p className={paragraph}>
          Explore structured electronics courses designed to help you master
          circuit analysis, transistor amplifiers, op-amp design, filters, and
          real-world electronic systems. Each lesson breaks down complex
          concepts with clear explanations, diagrams, formulas, and guided
          exercises to accelerate your understanding. Pair these with our AI
          assistant for deeper insight whenever needed.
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
