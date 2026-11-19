"use client";

import { useState, useMemo, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/app/auth/context/AuthContext";
import { useToast } from "@/components/hooks/use-toast";
import { textUpgrade } from "@/app/constKey/constKey";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Clock3,
  Crown,
  Download,
  LockKeyhole,
  PlayCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import power_electronic from "@/public/bookCover/power_electronics.png";
import make_electronic from "@/public/bookCover/make_electronics.png";
import electronic_for_dummies from "@/public/bookCover/electronic_for_dummies.png";
import simple_project_at_home from "@/public/bookCover/simple_projet_at_home.png";
import low_power_transmitter from "@/public/bookCover/low_power_transmitter.png";
import arduino_project from "@/public/bookCover/arduino_project.png";
import { Separator } from "@/components/ui/separator";
import { trackMetaEvent } from "@/app/lib/meta-tracking";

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
          "introduction to electricity",
          "The story of electricity and how it changed the world",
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
const COURSE_STORAGE_KEY = "circuitskill-course-progress-v1";

type SavedCourseProgress = {
  activeLessonId?: string;
  completedLessonIds?: string[];
  recentlyWatchedLessonIds?: string[];
};

const books = [
  {
    name: "Power electronics Basics by Yuriy Rozanov.",
    cover: power_electronic,
    namePath: "Power Electronics Basics.pdf",
    pagesNumber: "478 pages",
    mb: "9.8MB",
  },
  {
    name: "Make Electronics Learning by Discovery.",
    cover: make_electronic,
    namePath: "Make Electronics Learning by Discovery by Charles Platt.pdf",
    pagesNumber: "552 pages",
    mb: "10.9MB",
  },
  {
    name: "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.",
    cover: electronic_for_dummies,
    namePath:
      "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.pdf",
    pagesNumber: "443 pages",
    mb: "13.1MB",
  },
  {
    name: "Simple Projects, You Can Make At Home",
    cover: simple_project_at_home,
    namePath: "Simple Projects, You Can Make At Home.pdf",
    pagesNumber: "302 pages",
    mb: "20.5MB",
  },
  {
    name: "Build Your Own Low-Power Transmitters Projects for the Electronics Experimenter by Rudolf F. Graf and William Sheets.",
    cover: low_power_transmitter,
    namePath: "Build Your Own Low-Power Transmitters.pdf",
    pagesNumber: "305 pages",
    mb: "9.9MB",
  },
  {
    name: "Arduino Project Handbook 25 Practical Projects To Get You Started.",
    cover: arduino_project,
    namePath:
      "Arduino Project Handbook 25 Practical Projects To Get You Started By Mark Geddes.pdf",
    pagesNumber: "275 pages",
    mb: "13.8MB",
  },
];

export default function CircuitCoursePage() {
  const { isPro, user } = useAuth();
  const { toast } = useToast();

  const allLessons = useMemo(
    () => courseData.flatMap((section) => section.lessons),
    [],
  );

  const [activeLesson, setActiveLesson] = useState<Lesson>(
    courseData[0].lessons[0],
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [recentlyWatchedLessonIds, setRecentlyWatchedLessonIds] = useState<
    string[]
  >([]);
  const [progressLoaded, setProgressLoaded] = useState(false);

  // Restore the saved course state once on the client.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(COURSE_STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as SavedCourseProgress;

        setCompletedLessonIds(
          (parsed.completedLessonIds ?? []).filter((id) =>
            allLessons.some((lesson) => lesson.id === id),
          ),
        );

        setRecentlyWatchedLessonIds(
          (parsed.recentlyWatchedLessonIds ?? [])
            .filter((id) => allLessons.some((lesson) => lesson.id === id))
            .slice(0, 5),
        );

        const savedLesson = allLessons.find(
          (lesson) => lesson.id === parsed.activeLessonId,
        );

        if (savedLesson) setActiveLesson(savedLesson);
      }
    } catch (error) {
      console.error("Could not restore course progress:", error);
    } finally {
      setProgressLoaded(true);
    }
  }, [allLessons]);

  // Persist progress whenever the active lesson or progress changes.
  useEffect(() => {
    if (!progressLoaded) return;

    const data: SavedCourseProgress = {
      activeLessonId: activeLesson.id,
      completedLessonIds,
      recentlyWatchedLessonIds: recentlyWatchedLessonIds.slice(0, 5),
    };

    localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(data));
  }, [
    activeLesson.id,
    completedLessonIds,
    recentlyWatchedLessonIds,
    progressLoaded,
  ]);
  useEffect(() => {
    trackMetaEvent("ViewContent");
  }, []);
  const completedLessons = completedLessonIds.length;
  const progress = allLessons.length
    ? Math.round((completedLessons / allLessons.length) * 100)
    : 0;

  const recentLessons = recentlyWatchedLessonIds
    .map((id) => allLessons.find((lesson) => lesson.id === id))
    .filter((lesson): lesson is Lesson => Boolean(lesson));

  const selectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
  };

  const recordLessonAsWatched = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setRecentlyWatchedLessonIds((previous) =>
      [lesson.id, ...previous.filter((id) => id !== lesson.id)].slice(0, 5),
    );
  };

  const completeActiveLesson = () => {
    setCompletedLessonIds((previous) =>
      previous.includes(activeLesson.id)
        ? previous
        : [...previous, activeLesson.id],
    );
  };

  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
    trackMetaEvent("EbookDownloaded");
  };

  return (
    <div className="min-h-screen w-full rounded-md bg-slate-50">
      {/* Top row: desktop lesson navigation + video player */}
      <div className="mx-auto flex w-full max-w-[1600px] rounded-lg flex-col lg:flex-row">
        {/* Desktop course navigation */}

        <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white rounded-lg md:mt-16 lg:flex lg:flex-col h-[590px] overflow-hidden">
          {/* Header */}
          <div className="shrink-0 border-b border-slate-100 p-5">
            <div className="mb-2 flex items-center gap-2 text-slate-900">
              <BookOpen className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold">Electronics Course</h2>
            </div>

            <p className="text-sm text-slate-500">
              {completedLessons} of {allLessons.length} lessons completed
            </p>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Scrollable lessons */}
          <ScrollArea className="flex-1 min-h-0">
            <div className="px-4 py-5">
              {courseData.map((section) => (
                <div key={section.id} className="mb-7">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {section.title}
                  </h3>

                  <ul className="space-y-1">
                    {section.lessons.map((lesson) => {
                      const isActive = activeLesson.id === lesson.id;
                      const isCompleted = completedLessonIds.includes(
                        lesson.id,
                      );

                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            onClick={() => selectLesson(lesson)}
                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                              isActive
                                ? "bg-emerald-50 font-semibold text-emerald-700"
                                : "text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            ) : (
                              <PlayCircle className="h-4 w-4 shrink-0 text-slate-400" />
                            )}

                            <span className="min-w-0 flex-1">
                              {lesson.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollArea>

          <Separator className="shrink-0" />
        </aside>

        {/* Video player */}
        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-5xl">
            <section className="bg-black">
              <div className="relative mt-16 aspect-video w-full overflow-hidden bg-black">
                {/* Video */}
                <video
                  key={activeLesson.videoUrl}
                  controls={isPro || !!activeLesson.isFree}
                  playsInline
                  preload="metadata"
                  controlsList="nodownload noremoteplayback"
                  onContextMenu={(event) => event.preventDefault()}
                  onPlay={() => recordLessonAsWatched(activeLesson)}
                  onEnded={completeActiveLesson}
                  className={`h-full w-full object-contain transition-all duration-500 ${
                    !isPro && !activeLesson.isFree
                      ? "scale-105 blur-lg opacity-40 pointer-events-none"
                      : ""
                  }`}
                  src={activeLesson.videoUrl}
                />

                {/* PRO Overlay */}
                {!isPro && !activeLesson.isFree && (
                  <button
                    type="button"
                    onClick={() =>
                      toast({
                        variant: "default",
                        title: textUpgrade,
                      })
                    }
                    aria-label="Unlock this lesson with CircuitSkill Pro"
                    className="absolute inset-0 z-10 flex w-full cursor-pointer items-center justify-center bg-slate-950/50 px-3 text-center backdrop-blur-[2px]"
                  >
                    <div className="flex max-w-sm flex-col items-center">
                      {/* Crown */}
                      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 shadow-lg sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl">
                        <Crown className="h-5 w-5 text-amber-400 sm:h-8 sm:w-8" />
                      </div>

                      {/* PRO Badge */}
                      <span className="rounded-full border border-amber-400/30 bg-amber-400/15 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.15em] text-amber-400 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.2em]">
                        PRO CONTENT
                      </span>

                      {/* Title */}
                      <h3 className="mt-2 text-sm font-bold text-white sm:mt-4 sm:text-2xl">
                        Unlock this lesson
                      </h3>

                      {/* Description */}
                      <p className="mt-1 max-w-[230px] text-[10px] leading-relaxed text-slate-300 sm:mt-2 sm:max-w-xs sm:text-sm">
                        Get full access to all electronics lessons with
                        CircuitSkill Pro.
                      </p>

                      {/* Upgrade indicator */}
                      <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-1.5 text-[10px] font-bold text-slate-950 transition hover:bg-amber-300 sm:mt-4 sm:px-5 sm:py-2.5 sm:text-sm">
                        <Crown className="h-3 w-3 sm:h-4 sm:w-4" />
                        Unlock with Pro
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Full-width course information below the video */}
      <div className="mx-auto w-full max-w-[1600px]">
        {/* Course progress */}
        <section className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Your course progress
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {completedLessons} / {allLessons.length} lessons completed
              </p>
            </div>
            <span className="text-lg font-bold tabular-nums text-emerald-600">
              {progress}%
            </span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Course progress"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Your progress is saved automatically on this device.
          </p>
        </section>

        {/* Active lesson details */}
        <section className="border-b border-slate-200 bg-white px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Current lesson
            </span>
            {completedLessonIds.includes(activeLesson.id) && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Completed
              </span>
            )}
          </div>

          <h1 className="mt-3 text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
            {activeLesson.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            This lesson is part of a comprehensive electronics training program
            designed for beginners and intermediate learners. It covers the
            fundamentals of electricity, the core principles of electronics, and
            how electronic components work and interact within circuits.
          </p>
          {/*
          {activeLesson.description && activeLesson.description.length > 0 && (
            <div className="mt-5">
              <h2 className="mb-2 font-semibold text-slate-900">
                What you will learn
              </h2>
              <ul className="list-inside list-disc space-y-1 text-sm text-slate-600">
                {activeLesson.description.map((point, index) => (
                  <li key={`${activeLesson.id}-point-${index}`}>{point}</li>
                ))}
              </ul>
            </div>
          )}
  */}
        </section>

        {/* Recently watched */}
        <section className="border-b border-slate-200 bg-white px-4 py-6 sm:px-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-emerald-600" />
            <div>
              <h2 className="font-bold text-slate-900">Recently watched</h2>
              <p className="text-xs text-slate-500">
                Your last 5 recently played lessons
              </p>
            </div>
          </div>

          {recentLessons.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {recentLessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => selectLesson(lesson)}
                  className={`flex min-w-0 items-center gap-3 rounded-xl border p-3 text-left transition hover:border-blue-300 hover:bg-blue-50 ${
                    activeLesson.id === lesson.id
                      ? "border-blue-300 bg-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-600">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-800">
                      {lesson.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {completedLessonIds.includes(lesson.id)
                        ? "Completed"
                        : "In progress"}
                    </span>
                  </span>
                  <PlayCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
              Your recently watched lessons will appear here when you start
              watching a video.
            </p>
          )}
        </section>

        {/* Mobile lesson navigation */}
        <section className="bg-white p-4 lg:hidden sm:p-6">
          <h2 className="mb-4 font-bold text-slate-900">Course content</h2>
          <ScrollArea className="h-[320px] pr-3">
            {courseData.map((section) => (
              <div key={section.id} className="mb-6">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                  {section.title}
                </h3>
                <ul className="space-y-1">
                  {section.lessons.map((lesson) => {
                    const isActive = activeLesson.id === lesson.id;
                    const isCompleted = completedLessonIds.includes(lesson.id);

                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => selectLesson(lesson)}
                          className={`flex w-full items-center gap-2 rounded-lg p-3 text-left text-sm transition ${
                            isActive
                              ? "bg-emerald-50 font-semibold text-emerald-700"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <PlayCircle className="h-4 w-4 shrink-0 text-slate-400" />
                          )}
                          <span className="min-w-0 flex-1">{lesson.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </ScrollArea>
        </section>
      </div>

      {/* Downloadable course books */}
      <section className="relative z-0 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-600">
              <BookOpen className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Learning resources
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Electronics eBooks
            </h2>

            <p className="mt-1 max-w-2xl text-sm text-slate-500">
              Explore additional reading materials to deepen your electronics
              knowledge.
            </p>
          </div>
        </div>

        <div className="relative z-0 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {books.map((book) => (
            <div
              key={book.name}
              className="group relative z-0 rounded-xl border border-slate-200 bg-white p-3 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative mx-auto aspect-[2/3] w-full max-w-[150px] overflow-hidden rounded-md bg-slate-100">
                <Image
                  src={book.cover}
                  alt={`${book.name} cover`}
                  fill
                  sizes="(max-width: 640px) 40vw, 150px"
                  className="z-0 object-cover transition group-hover:scale-[1.02]"
                />
              </div>

              <h3 className="mt-3 line-clamp-3 min-h-[3.75rem] text-xs font-semibold leading-5 text-slate-800 sm:text-sm">
                {book.name}
              </h3>

              <p className="mt-1 text-xs text-slate-500">{book.pagesNumber}</p>

              <Button
                type="button"
                size="sm"
                variant="outline"
                className="mt-3 w-full gap-1.5 px-2 text-xs"
                onClick={() => {
                  if (!isPro) {
                    toast({
                      variant: "default",
                      title: textUpgrade,
                    });
                  } else {
                    handleDownload(book.namePath);
                  }
                }}
              >
                {isPro ? (
                  <Download className="h-3.5 w-3.5" />
                ) : (
                  <LockKeyhole className="h-3.5 w-3.5" />
                )}
                Download
                {!isPro && (
                  <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-amber-700">
                    PRO
                  </span>
                )}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
