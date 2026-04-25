"use client";

import { useState, useMemo } from "react";
import { Lock } from "lucide-react";
import { useAuth } from "@/app/auth/context/AuthContext";
import ElectronicsCoursePage from "./LandingPageVido";
import BottomBar from "@/app/clientComponent/bottomBar";

type Lesson = {
  id: string;
  title: string;
  videoUrl: string;
  isFree?: boolean;
};

type Section = {
  id: string;
  title: string;
  lessons: Lesson[];
};

/**
 * 🔐 Simule abonnement
 * Remplace plus tard par :
 * const isPro = user?.subscription === "pro"
 */
const isPro = false;

const courseData: Section[] = [
  {
    id: "1",
    title: "1) Welcome to Electronics",
    lessons: [
      {
        id: "1-1",
        title: "Introduction",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcF0bQ6aPdE0oxzg4v2SMIOrha9UqTGuebwcZk",
        isFree: true,
      },
      {
        id: "1-2",
        title: `1) So, what is voltage anyway?
                2) Direct Current(DC) vs Alternating Current(AC)
                3)How to measure voltage and current in a circuit?`,
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcWd8rD1wSBPFIvgfzxoHyZ8qerOt13EG7kYMX",
      },
      {
        id: "1-3",
        title: "What is Electricity?",
        videoUrl: "https://your-uploadthing-url/electricity.mp4",
      },
    ],
  },
  {
    id: "2",
    title: "2) Fundamentals",
    lessons: [
      {
        id: "2-1",
        title: "So, what is voltage anyway?",
        videoUrl: "https://your-uploadthing-url/voltage.mp4",
      },
      {
        id: "2-2",
        title: "Ohm's Law",
        videoUrl: "https://your-uploadthing-url/ohm.mp4",
      },
    ],
  },
];

export default function CircuitCoursePage() {
  const [activeLesson, setActiveLesson] = useState<Lesson>(
    courseData[0].lessons[0],
  );
  const { isPro } = useAuth();
  const allLessons = useMemo(
    () => courseData.flatMap((section) => section.lessons),
    [],
  );

  const completedLessons = useMemo(() => {
    const index = allLessons.findIndex((l) => l.id === activeLesson.id);
    return index + 1;
  }, [activeLesson, allLessons]);

  const progress = Math.round((completedLessons / allLessons.length) * 100);

  return (
    <>
      {" "}
      {!isPro ? (
        <div>
          <ElectronicsCoursePage />
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row w-full bg-gray-100">
          {/* ========================= */}
          {/* DESKTOP SIDEBAR */}
          {/* ========================= */}
          <aside className="hidden lg:block w-80 bg-white border-r min-h-screen p-4 overflow-y-auto">
            <h2 className="text-xl font-bold mb-6 mt-[60px]">
              Electronics Course
            </h2>

            {courseData.map((section) => (
              <div key={section.id} className="mb-6">
                <h3 className="font-semibold mb-3 text-gray-800">
                  {section.title}
                </h3>

                <ul className="space-y-2">
                  {section.lessons.map((lesson) => {
                    return (
                      <li
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`flex justify-between items-center cursor-pointer p-2 rounded-lg text-sm transition
                      ${
                        activeLesson.id === lesson.id
                          ? "bg-blue-100 text-blue-600 font-medium"
                          : "hover:bg-gray-100"
                      }`}
                      >
                        <span>{lesson.title}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </aside>

          {/* ========================= */}
          {/* MAIN CONTENT */}
          {/* ========================= */}
          <main className="flex-1 flex flex-col">
            {/* VIDEO */}
            <div className="relative bg-black w-full aspect-video mt-[73px]">
              <video
                key={activeLesson.videoUrl}
                controls
                controlsList="nodownload noremoteplayback"
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full"
                src={activeLesson.videoUrl}
              />
            </div>

            {/* PROGRESS BAR */}
            <div className="bg-white px-6 py-4 border-b">
              <div className="flex justify-between text-sm mb-2">
                <span>Course Progress</span>
                <span>{progress}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* LESSON INFO */}
            <div className="p-6 bg-white">
              <h1 className="text-2xl font-bold mb-3">{activeLesson.title}</h1>

              <p className="text-gray-600">
                This lesson is part of a complete electronics training program
                covering fundamentals to advanced circuit design.
              </p>
            </div>

            {/* ========================= */}
            {/* MOBILE LESSON LIST */}
            {/* ========================= */}
            <div className="lg:hidden bg-white border-t p-4">
              <h2 className="font-semibold mb-4">Course Content</h2>

              {courseData.map((section) => (
                <div key={section.id} className="mb-5">
                  <h3 className="text-sm font-medium mb-2 text-gray-700">
                    {section.title}
                  </h3>

                  <ul className="space-y-2">
                    {section.lessons.map((lesson) => {
                      const locked = !isPro && !lesson.isFree;

                      return (
                        <li
                          key={lesson.id}
                          onClick={() => setActiveLesson(lesson)}
                          className={`flex justify-between items-center cursor-pointer text-sm p-2 rounded-lg transition
                        ${
                          activeLesson.id === lesson.id
                            ? "bg-blue-100 text-blue-600 font-medium"
                            : "hover:bg-gray-100"
                        }`}
                        >
                          <span>{lesson.title}</span>
                          {locked && (
                            <Lock size={14} className="text-gray-400" />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </main>
        </div>
      )}
      <BottomBar />
    </>
  );
}
