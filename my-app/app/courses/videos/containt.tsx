"use client";

import { useState, useMemo } from "react";
import { Lock } from "lucide-react";
import { useAuth } from "@/app/auth/context/AuthContext";
import ElectronicsCoursePage from "./LandingPageVido";
import BottomBar from "@/app/clientComponent/bottomBar";
import { ScrollArea } from "@/components/ui/scroll-area";

type Lesson = {
  id: string;
  title: string;
  videoUrl: string;
  isFree?: boolean;
  description?: string[]; // 👈 Ajout ici pour lister les points clés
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
    title: "Welcome to Electronics",
    lessons: [
      {
        id: "1",
        title: "1) The story of electricity",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc5ZeisQrEdJxF7trHsmnj31ThSoew5puAGI08", //ok
        isFree: true,
        description: [
          "Welcome to the course and overview of the program",
          "What tools and equipment you will need",
          "Setting up your first workspace",
        ],
      },
      {
        id: "2",
        title: "2) what is voltage anyway?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcJxq3EJ50Lj51RN9cMSi3rgnqbXlTBFk8Imt6", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "3",
        title: "3) Dc vs Ac current",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxco3L3eJMhFjVGu9ldRvxfIyEMXp5Lg3a8J2Uw", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "4",
        title: "4) how to mesure voltage and current in a cirtuits?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcfpJMfGuLDAMwpnuV2a9BIHoQRNmUb5tSizgq", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "5",
        title: "5) What is a resistor?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcoZXIC1MhFjVGu9ldRvxfIyEMXp5Lg3a8J2Uw", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "6",
        title: "6) Resistors in serie and parrallel",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcF4e3g9PdE0oxzg4v2SMIOrha9UqTGuebwcZk", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "7",
        title: "7) Understanding voltage drop",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcHssXehl7Nuvl21iCcnZp6ROsketJhfoQEIX0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "8",
        title: "8) The voltage divider",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcophkyIMhFjVGu9ldRvxfIyEMXp5Lg3a8J2Uw", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "9",
        title: "9) What's an LED and current limited resistor?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxczQMNc56Kp6PXNd0BUyutG9l523RJCMLVfe1K", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "10",
        title: "10)  Kirchhoff's law's of electricity",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc4J5Sm4p2ykLYzdFe9XJcvxUNwfj7oT01CPKl", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "11",
        title: "11) Kirchhoff's law's Part 2",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc4FqJKZp2ykLYzdFe9XJcvxUNwfj7oT01CPKl", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "12",
        title: "12) The language of electricity, V,I,P",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc2LoCTB7fgMuVORJoaHTLi1wSmYDv5cqUd7Ff", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "13",
        title: "13) What is in your wall socket?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxcr9q3EmchRCtVlNTM5GJKOFjWuBqm0gbyi46k", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "14",
        title: "14) The capacitors Intro",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcGxpXGoER5hOta1z3KCgLxvSXAjskibDFN9nu", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "15",
        title: "15) How capacitors work in ac vs dc ?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxciSWKi5ol5RVkTLFjtBdG2xAHMJPDE6hN17Kq", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "16",
        title: "16) Capacitors in AC , reactance.",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxczUIcSZKp6PXNd0BUyutG9l523RJCMLVfe1K7", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "17",
        title: "17) Coupling vs Decoupling capacitors",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcpznQ46H4FxcQAZ6Kuh7MzjJts8WgnB2fidGL", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "18",
        title: "18) Bypass smoothing capacitors",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcKkcpEt117TgIG4fUN3JQwSCeqWlvVZ6Mp9z0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "19",
        title: "19) The story of the RC circuit",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcqvH8K07ABVr7b2SUKhZOCNfdx5tRXwvc8P4o", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "20",
        title: "20) The Inductors",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcQJQZ1f2Nv9uHWmgxJEfhXi74b6FaeIw52TDs",
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "21",
        title: "21) The power of resonance",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc45SMEep2ykLYzdFe9XJcvxUNwfj7oT01CPKl", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "22",
        title: "22) The Transformer",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxckGfyR0qilMvQHGE9DrmaNzjseOZSJXncC3gW", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "23",
        title: "23) The diodes",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcKZ5PBm117TgIG4fUN3JQwSCeqWlvVZ6Mp9z0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "24",
        title: "24) Converting AC in DC ",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcbhJjqnOluqyXidtF39pRY5QoVaA8JCzxTKmM", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "25",
        title: "25) The Impedance",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcA3BOt9jnYLOy9qweGWXmjuMdbog6sSt2I8Tc", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "26",
        title: "26) How filters clean signals?",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxceBx8TGg5nJyBQT81NSZ9WFzRtkbKX7vqmwM0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "27",
        title: "27) The Signal shapers",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxceS4e5ng5nJyBQT81NSZ9WFzRtkbKX7vqmwM0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "28",
        title: "28) Electronic filter guide",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcEre8OoAiU3sWn6YfalSbMxTe1D9guVry8hqo", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "29",
        title: "29) radio and signal modulation",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcvLYz7r6z0QEDHpj64sOfJiNFu9kt2x5LeAPC", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "30",
        title: "30) Electronic building block",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcKP8Ofb117TgIG4fUN3JQwSCeqWlvVZ6Mp9z0", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "31",
        title: "31) The ultimate swich (transitors)",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcBaZIGd4mVtqMkbCajgi3y9IfJF4v7rc0QHl2", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "32",
        title: "32) Transistors amp & switch",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc80UV3SszEqb7LymWY0BphFNe6A4TUDrnIvg1", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "33",
        title: "33) Signal to solution",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcBH7ZoBY4mVtqMkbCajgi3y9IfJF4v7rc0QHl", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "34",
        title: "34) The Mighty Transistor",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcfiWYC7HuLDAMwpnuV2a9BIHoQRNmUb5tSizg", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "35",
        title: "35) Capacitors in Amplifiers",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4Fxc1ft8P2HQoeBTzCkvfbhXLVx3JmFIQcnOtl94", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      {
        id: "36",
        title: "36) The Amplifier Blueprint",
        videoUrl:
          "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcK2sY5eO117TgIG4fUN3JQwSCeqWlvVZ6Mp9z", //ok
        description: [
          "So, what is voltage anyway?",
          "Direct Current (DC) vs Alternating Current (AC)",
          "How to measure voltage and current in a circuit",
        ],
      },
      // ... reste des leçons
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
            <h2 className="text-xl font-bold mb-6 ">Electronics Course</h2>
            <ScrollArea className="h-[300px]">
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
            </ScrollArea>
          </aside>

          {/* ========================= */}
          {/* MAIN CONTENT */}
          {/* ========================= */}
          <main className="flex-1 flex flex-col">
            {/* VIDEO */}
            <div className="relative bg-black w-full aspect-video ">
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
            <div className="p-6 bg-white border-b lg:border-b-0">
              <h1 className="text-2xl font-bold mb-3">{activeLesson.title}</h1>

              <p className="text-gray-600 mb-4">
                This lesson is part of a complete electronics training program
                covering fundamentals to advanced circuit design.
              </p>

              {/* Affichage dynamique des points clés de la leçon active */}
              {activeLesson.description &&
                activeLesson.description.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      What you will learn in this lesson:
                    </h4>
                    {/* <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
                      {activeLesson.description.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul> */}
                  </div>
                )}
            </div>

            {/* ========================= */}
            {/* MOBILE LESSON LIST */}
            {/* ========================= */}
            <div className="lg:hidden bg-white border-t p-4">
              <h2 className="font-semibold mb-4">Course Content</h2>
              <ScrollArea className="h-[250px]">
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
                ))}{" "}
              </ScrollArea>
            </div>
          </main>
        </div>
      )}
      <BottomBar />
    </>
  );
}
