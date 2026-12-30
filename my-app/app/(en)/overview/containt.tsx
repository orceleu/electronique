"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CircuitBoard,
  Clock3,
  Play,
  Tag,
} from "lucide-react";
import { collection, getDocs } from "firebase/firestore";
import { useAuth } from "@/app/auth/context/AuthContext";
import { db } from "@/app/auth/firebase/config";
import { calculationList } from "@/app/clientComponent/selectTab";
import {
  getSchematicVisitId,
  readSchematicHistory,
  SCHEMATIC_HISTORY_KEY,
  SchematicVisit,
} from "@/app/clientComponent/schematicHistory";
import {
  priceIdInitial,
  schematicsFree,
  welcomeEmail,
} from "@/app/constKey/constKey";
import Image from "next/image";
import axios from "axios";
import { sendEmail } from "@/app/auth/function/sendEmail";

const COURSE_STORAGE_KEY = "circuitskill-course-progress-v1";
// Used to keep progress accurate for localStorage entries saved before totalLessons existed.
const LEGACY_COURSE_LESSON_COUNT = 37;

type SavedCourseProgress = {
  totalLessons?: number;
  completedLessonIds?: string[];
  recentlyWatchedLessonIds?: string[];
  recentlyWatchedLessons?: { id: string; title: string }[];
};

type Schematic = {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
  desc: string;
};

const calculatorRoutes: Record<number, string> = {
  13: "/calc/ohms-law",
  14: "/calc/drop-voltage",
  15: "/calc/led-resistor",
  16: "/calc/serie-parr-eq-capacitor",
  25: "/calc/impedance-rlc",
  27: "/calc/ne555-calculator",
};

const quickCalculators = calculationList.filter((calculator) =>
  Object.hasOwn(calculatorRoutes, calculator.id),
);

function pickRandomItems<T>(items: T[], count: number): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, count);
}

function isSchematic(value: unknown): value is Schematic {
  if (!value || typeof value !== "object") return false;
  const schematic = value as Record<string, unknown>;

  return (
    typeof schematic.name === "string" &&
    typeof schematic.imageUrl === "string" &&
    typeof schematic.desc === "string" &&
    typeof schematic.category === "string" &&
    typeof schematic.section === "string"
  );
}

function parseSavedCourseProgress(value: unknown): SavedCourseProgress {
  if (!value || typeof value !== "object") return {};
  const saved = value as Record<string, unknown>;

  return {
    totalLessons:
      typeof saved.totalLessons === "number" &&
      Number.isFinite(saved.totalLessons) &&
      saved.totalLessons >= 0
        ? saved.totalLessons
        : undefined,
    completedLessonIds: Array.isArray(saved.completedLessonIds)
      ? saved.completedLessonIds.filter(
          (id): id is string => typeof id === "string",
        )
      : [],
    recentlyWatchedLessonIds: Array.isArray(saved.recentlyWatchedLessonIds)
      ? saved.recentlyWatchedLessonIds.filter(
          (id): id is string => typeof id === "string",
        )
      : [],
    recentlyWatchedLessons: Array.isArray(saved.recentlyWatchedLessons)
      ? saved.recentlyWatchedLessons.filter(
          (lesson): lesson is { id: string; title: string } =>
            Boolean(lesson) &&
            typeof lesson === "object" &&
            "id" in lesson &&
            "title" in lesson &&
            typeof lesson.id === "string" &&
            typeof lesson.title === "string",
        )
      : undefined,
  };
}

export default function OverviewPage() {
  const router = useRouter();
  const { user, isPro, loading: authLoading } = useAuth();
  const [courseProgress, setCourseProgress] = useState<SavedCourseProgress>({});
  const [greeting, setGreeting] = useState("Good morning");
  const [schematics, setSchematics] = useState<Schematic[]>([]);
  const [schematicLibrary, setSchematicLibrary] = useState<Schematic[]>([]);
  const [schematicHistory, setSchematicHistory] = useState<SchematicVisit[]>(
    [],
  );
  const [schematicsLoading, setSchematicsLoading] = useState(true);
  const [schematicsError, setSchematicsError] = useState("");
  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean,
  ) {
    console.log(price_id);
    sendEmail(
      stripeCustomerEmail || "",
      welcomeEmail,
      "Welcome to CircuitSkill!",
    );
    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);
        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    const flag = sessionStorage.getItem("firstSignUp");
    if (user) {
      if (flag === "yes") {
        // 🧹 Nettoie immédiatement le flag (évite de le relire au refresh)
        sessionStorage.removeItem("firstSignUp");

        selectPlan(
          priceIdInitial ? priceIdInitial : "",
          user.email,
          user.uid,
          2000,
          false,
        );
      }
    }
  }, [user]);
  useEffect(() => {
    setSchematicHistory(readSchematicHistory());
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SCHEMATIC_HISTORY_KEY) {
        setSchematicHistory(readSchematicHistory());
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COURSE_STORAGE_KEY);
      if (saved) {
        setCourseProgress(parseSavedCourseProgress(JSON.parse(saved)));
      }
    } catch (error) {
      console.error("Could not restore overview course progress:", error);
    }
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour >= 19 || hour < 5 ? "Good night" : "Good morning");
  }, []);

  useEffect(() => {
    if (authLoading) return;

    let active = true;
    setSchematicsLoading(true);
    setSchematicsError("");

    if (!isPro) {
      setSchematicLibrary(schematicsFree);
      setSchematics(pickRandomItems(schematicsFree, 6));
      setSchematicsLoading(false);
      return () => {
        active = false;
      };
    }

    getDocs(collection(db, "schema"))
      .then((snapshot) => {
        if (!active) return;
        const library = snapshot.docs
          .map((document) => document.data())
          .filter(isSchematic);
        setSchematicLibrary(library);
        setSchematics(pickRandomItems(library, 6));
      })
      .catch((error: unknown) => {
        console.error("Could not load Pro schematics for overview:", error);
        if (active) {
          setSchematics([]);
          setSchematicLibrary([]);
          setSchematicsError(
            "Unable to load schematics right now. Please try again later.",
          );
        }
      })
      .finally(() => {
        if (active) setSchematicsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [authLoading, isPro]);

  const totalLessons =
    courseProgress.totalLessons ?? LEGACY_COURSE_LESSON_COUNT;
  const completedLessons = Math.min(
    new Set(courseProgress.completedLessonIds ?? []).size,
    totalLessons,
  );
  const completion = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;
  const recentLessons =
    courseProgress.recentlyWatchedLessons?.slice(0, 6) ??
    (courseProgress.recentlyWatchedLessonIds ?? [])
      .slice(0, 6)
      .map((id) => ({ id, title: `Lesson ${id}` }));
  const viewedSchematicIds = new Set(
    schematicHistory.map((visit) => getSchematicVisitId(visit)),
  );
  const viewedSchematicCount = schematicLibrary.filter((schematic) =>
    viewedSchematicIds.has(getSchematicVisitId(schematic)),
  ).length;
  const schematicCompletion = schematicLibrary.length
    ? Math.round((viewedSchematicCount / schematicLibrary.length) * 100)
    : 0;
  const recentSchematics = schematicHistory
    .map((visit) => ({
      visit,
      schematic: schematicLibrary.find(
        (item) => getSchematicVisitId(item) === getSchematicVisitId(visit),
      ),
    }))
    .filter(
      (
        item,
      ): item is {
        visit: SchematicVisit;
        schematic: Schematic;
      } => Boolean(item.schematic),
    )
    .slice(0, 6);
  const firstName = user?.displayName?.trim().split(/\s+/)[0];

  const openSchematic = (schematic: Schematic) => {
    sessionStorage.setItem("transferredText", schematic.desc);
    sessionStorage.setItem("transferredTextName", schematic.name);
    sessionStorage.setItem("transferredCategory", schematic.category);
    router.push(
      `/schematic/${encodeURIComponent(schematic.name)}?data=${encodeURIComponent(schematic.imageUrl)}`,
    );
  };

  return (
    <main className="min-h-screen bg-transparent px-4 pb-16  text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl ">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
            Your learning space
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {greeting}
            {firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-2 text-slate-600">
            Pick up where you left off or explore something new.
          </p>
        </header>

        <section
          aria-labelledby="course-progress-heading"
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2
                id="course-progress-heading"
                className="text-xl font-semibold"
              >
                Your video course
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Progress and recently watched lessons, saved on this device.
              </p>
            </div>
            <Link
              href="/courses/videos"
              className="hidden items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 sm:flex"
            >
              Open courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
            <Link
              href="/courses/videos"
              aria-label={`Open video courses, ${completion}% complete`}
              className="mx-auto flex h-40 w-40 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-600"
            >
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg
                  aria-hidden="true"
                  className="-rotate-90"
                  viewBox="0 0 120 120"
                  width="144"
                  height="144"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(completion / 100) * 2 * Math.PI * 52} ${2 * Math.PI * 52}`}
                  />
                </svg>
                <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold text-slate-900">
                    {completion}%
                  </span>
                  <span className="text-xs text-slate-500">completed</span>
                </div>
              </div>
            </Link>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold">Recently viewed</h3>
                <span className="text-xs text-slate-500">
                  {recentLessons.length} of 6
                </span>
              </div>
              {recentLessons.length ? (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {recentLessons.map((lesson, index) => (
                    <li key={`${lesson.id}-${index}`}>
                      <Link
                        href={`/courses/videos?lesson=${encodeURIComponent(lesson.title)}`}
                        className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 text-sm transition hover:border-emerald-300 hover:bg-emerald-50"
                      >
                        <Play className="h-4 w-4 shrink-0 text-slate-600" />
                        <span className="line-clamp-2">{lesson.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  href="/courses/videos"
                  className="flex min-h-24 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 text-sm text-slate-500 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  <BookOpen className="h-4 w-4" />
                  Start a video lesson to see it here.
                </Link>
              )}
              <Link
                href="/courses/videos"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900 sm:hidden"
              >
                Open courses <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="schematic-progress-heading"
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-5">
            <h2
              id="schematic-progress-heading"
              className="text-xl font-semibold"
            >
              Your schematic library
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Progress and recently viewed schematics, saved on this device.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
            <div
              aria-label={`${schematicCompletion}% of ${schematicLibrary.length} schematics viewed`}
              className="mx-auto flex h-40 w-40 items-center justify-center"
              role="img"
            >
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg
                  aria-hidden="true"
                  className="-rotate-90"
                  viewBox="0 0 120 120"
                  width="144"
                  height="144"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${(schematicCompletion / 100) * 2 * Math.PI * 52} ${2 * Math.PI * 52}`}
                  />
                </svg>
                <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold text-slate-900">
                    {schematicCompletion}%
                  </span>
                  {/*
                  <span className="text-center text-xs text-slate-500">
                    {viewedSchematicCount} of {schematicLibrary.length} viewed
                  </span>
                  */}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold">Recently viewed</h3>
                <span className="text-xs text-slate-500">
                  {recentSchematics.length} of 6
                </span>
              </div>
              {recentSchematics.length ? (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {recentSchematics.map(({ schematic, visit }) => (
                    <li key={getSchematicVisitId(schematic)}>
                      <button
                        type="button"
                        onClick={() => openSchematic(schematic)}
                        className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 text-left text-sm transition hover:border-emerald-300 hover:bg-emerald-50"
                      >
                        <Clock3 className="h-4 w-4 shrink-0 text-slate-600" />
                        <span className="min-w-0 flex-1">
                          <span className="block line-clamp-1 font-medium">
                            {schematic.name}
                          </span>
                          <span className="block text-xs text-slate-500">
                            Viewed{" "}
                            {new Date(visit.viewedAt).toLocaleDateString()}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  href="/schematics"
                  className="flex min-h-24 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 text-sm text-slate-500 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  <CircuitBoard className="h-4 w-4" />
                  Open a schematic to see your progress here.
                </Link>
              )}
              <p className="mt-3 text-xs text-slate-500">
                {isPro ? "Pro schematic library" : "Free schematic library"}
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="calculators-heading" className="mb-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 id="calculators-heading" className="text-xl font-semibold">
                Quick calculators
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Handy tools for your next design.
              </p>
            </div>
            <Link
              href="/calculators"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              All calculators <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickCalculators.map((calculator) => (
              <Link
                key={calculator.id}
                href={calculatorRoutes[calculator.id]}
                className="group flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Image
                    src={calculator.icon}
                    width={100}
                    height={100}
                    alt="Electronics Calculations"
                    className="rounded-md"
                    key={calculator.id + 2}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-800 group-hover:text-emerald-800">
                    {calculator.name.replace(/:\s*$/, "")}
                  </span>
                  <span className="mt-1 block line-clamp-1 text-sm text-slate-500">
                    Open calculator
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="schematics-heading">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 id="schematics-heading" className="text-xl font-semibold">
                Discover schematics
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {isPro
                  ? "A random selection from the Pro library."
                  : "A random selection from the free library."}
              </p>
            </div>
            <Link
              href="/schematics"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              Full library <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {schematicsLoading ? (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading schematics…
            </p>
          ) : schematicsError ? (
            <p
              role="alert"
              className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900"
            >
              {schematicsError}
            </p>
          ) : schematics.length ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {schematics.map((schematic, index) => (
                <button
                  key={`${schematic.name}-${index}`}
                  type="button"
                  onClick={() => openSchematic(schematic)}
                  className="group grid h-32 w-full min-w-0 grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
                    {schematic.imageUrl ? (
                      <img
                        src={schematic.imageUrl}
                        alt=""
                        loading="lazy"
                        className="block h-full w-full object-contain"
                      />
                    ) : (
                      <CircuitBoard className="h-8 w-8 text-emerald-700" />
                    )}
                  </div>
                  <div className="min-w-0 overflow-hidden py-1">
                    <div className="truncate font-semibold text-slate-800 group-hover:text-emerald-800">
                      {schematic.name.trim()}
                    </div>
                    <div className="mt-1 flex min-w-0 items-center gap-1 overflow-hidden text-xs text-slate-500">
                      <Tag className="h-3 w-3 shrink-0" />
                      <span className="truncate">{schematic.category}</span>
                    </div>
                    <div
                      className="mt-1 max-h-10 overflow-hidden break-words text-sm leading-5 text-slate-500"
                      style={{
                        display: "-webkit-box",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: 2,
                      }}
                    >
                      {schematic.desc}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              No schematics are available right now.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
