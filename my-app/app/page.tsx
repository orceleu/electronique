import Image from "next/image";
import { Metadata } from "next";
import {
  ThumbsUp,
  Video,
  Calculator,
  CircuitBoard,
  Bot,
  Database,
  BookOpen,
  Upload,
  ChevronRight,
  KeyIcon,
} from "lucide-react";
import { RiDoubleQuotesL, RiDoubleQuotesR } from "react-icons/ri";
import {
  IoLogoFacebook,
  IoLogoPinterest,
  IoLogoInstagram,
} from "react-icons/io5";
import { FaThreads, FaTiktok } from "react-icons/fa6";

import {
  AlertTriangle,
  FolderOpen,
  Brain,
  ShieldCheck,
  Sparkles,
  MonitorPlay,
  ArrowRight,
} from "lucide-react";
import screen_demo from "@/public/allscreen/screen-demo.png";
// Shadcn UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

// Tes composants existants
import EBooksPub from "./clientComponent/eBooksPub";
import SelectTab from "./clientComponent/selectTab";
import GetFullAccess from "./clientComponent/getFullaccess";

// Tes constantes et assets
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  pinterestPageLink,
  PREVIEW_IMG_META,
  staticsLike,
  threadPageLink,
  tiktokPageLink,
  WEBSITE_URL,
} from "./constKey/constKey";
import capt from "@/public/logo/capture_schematicPro.png";
import LoginPoppup from "./clientComponent/loginPoppup";
import PageView from "./clientComponent/pixel/facebookPixel";
import AdBanner from "./clientComponent/AdsBanner";

export const metadata: Metadata = {
  title: `CircuitSkill –simulators, schematics, calculators, and resources to master electronics.`,
  description: `Whether you're just starting out or a confirmed electronics enthusiast, master circuit design with a wealth of resources.`,
  keywords: [
    "learn electronics",
    "electronics calculators",
    "electronics circuit",
    "master electronics",
    "circuit diagrams",
    "electronics ebooks",
    "electronics tools",
    "schematic explanations",
    "CircuitSkill",
    "master electronics",
    "circuit calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/`,
  },

  openGraph: {
    description:
      "Everything you need to master electronics is here: a library of 200+ schematics, online analog and microcontroller simulation, video courses, tools, and downloadable ebooks, all under one roof.",

    siteName: `${appName}`,
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: `${appName}`,
      url: `${WEBSITE_URL}`,
      logo: `${WEBSITE_URL}/logo/circuit_skills_logo.jpg`,
      sameAs: [
        "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==",
        "https://www.threads.net/@circuit_skill",
        "https://www.facebook.com/profile.php?id=100084306541864",
        "https://pin.it/6VJz1R61k",
      ],
      description:
        "Online platform to learn electronics with a library of 200+ schematics, analog and microcontroller simulation, and downloadable resources. Its goal is to make electronic engineering easier to understand through reliable resources.",

      author: {
        "@type": "Organization",
        name: `${appName}`,
      },
      founder: {
        "@type": "Person",
        name: "Euler ORCEL",
      },
    },

    // ✅ Correct site navigation elements
    {
      "@type": "SiteNavigationElement",
      name: "Home",
      url: `${WEBSITE_URL}/`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Schematics",
      url: `${WEBSITE_URL}/schematics`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Calculators",
      url: `${WEBSITE_URL}/calculators`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Components",
      url: `${WEBSITE_URL}/components`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "About",
      url: `${WEBSITE_URL}/about`,
    },

    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Calculators",
          item: `${WEBSITE_URL}/calculators`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Schematics",
          item: `${WEBSITE_URL}/schematics`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Components",
          item: `${WEBSITE_URL}/components`,
        },
      ],
    },
  ],
};
const userComments = [
  {
    names: "James",
    metier: "Electrical engineer",
    text: "It's absolutely brilliant, can't fault this website one bit. Browsing the schematics by category saves me a lot of time, and being able to simulate them right in the browser helps me out a lot.",
  },
  {
    names: "Corpes",
    metier: "Electronician",
    text: "A huge library of schematics I can actually simulate online, with nothing to install. The more circuits I analyze, the better I understand. A must have! Thanks.",
  },
  {
    names: "Carl",
    metier: "Electronic engineer",
    text: "Crazy shiz.. well finally.. The ever time consuming sea of apps and sites quite nearly bereffed of decent schematics may just end here.. ..just seems to be the most difficult part of electronics these days.this site will give that edge the others CANNOT.",
  },
  {
    names: "Marco",
    metier: "Telecom technician",
    text: "This is a super useful and well-designed tool for exploring a wide variety of electronic circuits, components, and calculations. The UI is so SMOOTH, it feels just like using a native mobile app, amazing!",
  },
];

const features = [
  {
    title: "3h FREE Video Courses",
    desc: "Master electronics from basics to advanced concepts with structured on-demand video content.",
    icon: <Video className="text-emerald-500 w-8 h-8" />,
    extra: (
      <a href="/courses/videos">
        {" "}
        <Button
          variant="link"
          className="p-0 h-auto text-emerald-600 font-bold"
        >
          Learn more <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </a>
    ),
  },
  {
    title: "30+ Calculators",
    desc: ` Essential tools for your daily needs. Electronics is, above
                  all, mathematics and where there are numbers, mistakes are
                  bound to happen. With over
                  30 complete calculators
                  you can avoid them effortlessly.`,
    icon: <Calculator className="text-emerald-500 w-8 h-8" />,
  },
  {
    title: "Downloadable Resources",
    desc: `Download schematics and eBooks to study offline, keep for your projects, and build a reference library you own for life.`,
    icon: <Download className="text-emerald-500 w-8 h-8" />,
  },

  {
    title: "ChatGPT integration",
    desc: `Have questions or need clarification? Ask ChatGPT to guide you through complex electronic calculators or break down schematics step-by-step.`,
    icon: <PiOpenAiLogoBold className="text-emerald-500 w-8 h-8" />,
  },
];

const items = [
  {
    problemTitle: "Unreliable Electronic Schematics",
    problem:
      "The internet is full of poorly documented, unverified, or non-functional schematics. AI-generated circuits can make this problem even worse.",
    solutionTitle: "A Library of Reliable Schematics",
    solution:
      "Explore a curated library of reliable electronic schematics, helping you learn from practical circuits you can trust.",
    problemIcon: AlertTriangle,
    solutionIcon: ShieldCheck,
  },
  {
    problemTitle: "Learning Resources Scattered Everywhere",
    problem:
      "Finding quality schematics, tutorials, courses, and learning materials across multiple websites wastes time and slows down learning.",
    solutionTitle: "Everything in One Place",
    solution:
      "Access electronic schematics, video courses, eBooks, and downloadable learning resources from a single platform.",
    problemIcon: FolderOpen,
    solutionIcon: BookOpen,
  },
  {
    problemTitle: "Complex Concepts Are Hard to Understand",
    problem:
      "Technical explanations and complex circuit diagrams can be overwhelming. Sometimes, a standard explanation simply isn't enough.",
    solutionTitle: "AI-Powered Personalized Explanations",
    solution:
      "Get integrated ChatGPT assistance to simplify complex concepts, explain schematics, adapt explanations to your knowledge level, and answer follow-up questions whenever you need clarification.",
    problemIcon: Brain,
    solutionIcon: Sparkles,
  },
  {
    problemTitle: "Not Enough Opportunities to Practice",
    problem:
      "Learning electronics through theory alone is limiting. Physical components and equipment can also be expensive or difficult to access.",
    solutionTitle: "Powerful Online Circuit Simulators",
    solution:
      "Experiment directly in your browser with two online simulators, from simple LED circuits to advanced Arduino and ESP32 projects.",
    problemIcon: Cpu,
    solutionIcon: MonitorPlay,
  },
];

// --- IMPORTS À AJOUTER / VÉRIFIER EN HAUT DU FICHIER ---
// (garde tes imports existants : Image, Badge, ChevronRight, KeyIcon, BookOpen,
//  RiDoubleQuotesL, IoLogo*, FaThreads, FaTiktok, PageView, SelectTab,
//  GetFullAccess, LoginPoppup, EBooksPub, features, userComments, jsonLd, appName, liens sociaux)
//
// Tu peux retirer l'import de `capt` (image) s'il n'est plus utilisé ailleurs.
import {
  Cpu,
  Activity,
  Library,
  Check,
  Download,
  Zap,
  Volume2,
  Waves,
  Gauge,
  Wifi,
  Globe,
} from "lucide-react";
import Footer from "./clientComponent/footer";
import { PiOpenAiLogoBold } from "react-icons/pi";

// Place tes vidéos dans /public/videos/ (ou remplace par des URLs CDN)
const HERO_VIDEO =
  "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcAalT63jnYLOy9qweGWXmjuMdbog6sSt2I8Tc";
const HERO_POSTER = "";
const ANALOG_VIDEO =
  "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcfxAJQ1uLDAMwpnuV2a9BIHoQRNmUb5tSizgq";
const ANALOG_POSTER = "";

// Prix (inclure le symbole de la devise dans la valeur, ex: "$29")
const BUY_PRICE = process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE;

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main>
        <br />
        <br />
        {/* --- HERO : TEXTE + VIDÉO AUTOPLAY --- */}
        <section className="pcb-page px-4 md:px-16 pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="container mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* LEFT: HERO CONTENT */}
              <div className="space-y-6 text-center lg:text-left">
                <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Analog · Arduino · ESP32 · 200+ schematics
                </span>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                  Learn Electronics by Understanding,{" "}
                  <span className="text-emerald-600">
                    Building, and Simulating.
                  </span>
                </h1>

                <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-slate-600 lg:mx-0">
                  Learn, explore, and simulate electronics with reliable circuit
                  schematics, interactive circuit simulators, powerful
                  calculators, AI-powered tools, and practical learning
                  resources.
                </p>

                <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row lg:justify-start">
                  <LoginPoppup
                    btn_text="Start simulating"
                    isSeo={false}
                    variante={true}
                    link={false}
                    text_color="white"
                    bg_color="bg-emerald-700"
                    hover_color="bg-emerald-600"
                  />
                </div>
              </div>

              {/* RIGHT: DEMO IMAGE */}
              <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
                {/* Decorative background */}
                <div className="absolute -inset-4 rounded-3xl bg-emerald-100/60 blur-2xl" />

                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                  <Image
                    src={screen_demo}
                    alt="CircuitSkill electronics simulator showing an interactive circuit simulation"
                    width={1200}
                    height={800}
                    priority
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            {/* Header */}
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700 mb-5">
                Why CircuitSkill?
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                Learning electronics shouldn't be this difficult.
              </h2>

              <p className="mt-5 text-gray-500 text-base md:text-lg leading-relaxed">
                We identified the biggest challenges electronics learners face
                and built one platform to solve them.
              </p>
            </div>

            {/* Problem / Solution Cards */}
            <div className="space-y-5">
              {items.map((item, index) => {
                const ProblemIcon = item.problemIcon;
                const SolutionIcon = item.solutionIcon;

                return (
                  <div
                    key={item.problemTitle}
                    className="grid md:grid-cols-2 gap-5 rounded-2xl border border-gray-200 p-5 md:p-7 hover:border-emerald-200 transition-colors"
                  >
                    {/* Problem */}
                    <div className="flex gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                        <ProblemIcon className="w-5 h-5 text-red-500" />
                      </div>

                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-red-500">
                          The Problem
                        </span>

                        <h3 className="text-lg font-semibold text-gray-900 mt-1">
                          {item.problemTitle}
                        </h3>

                        <p className="text-sm md:text-base text-gray-500 leading-relaxed mt-2">
                          {item.problem}
                        </p>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className="flex gap-4 md:border-l md:border-gray-100 md:pl-7">
                      <div className="shrink-0 w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
                        <SolutionIcon className="w-5 h-5 text-emerald-600" />
                      </div>

                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                          Our Solution
                        </span>

                        <h3 className="text-lg font-semibold text-gray-900 mt-1">
                          {item.solutionTitle}
                        </h3>

                        <p className="text-sm md:text-base text-gray-500 leading-relaxed mt-2">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- SECTION SOMBRE : SIMULATION ANALOGIQUE & MICROCONTROLLER --- */}
        <section className="bg-slate-950 py-20 md:py-28 text-white">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Activity className="h-3.5 w-3.5" />
                Interactive simulation
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
                Learn by building. Understand by experimenting.
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                From analog electronics to programmable microcontrollers,
                explore, build, and test circuits directly in your browser. No
                physical components or installation required.
              </p>
            </div>

            <div className="mx-auto max-w-7xl space-y-20">
              {/* ANALOG SIMULATION: TEXT | VIDEO */}
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    <Activity className="h-3.5 w-3.5" />
                    Analog simulation
                  </span>

                  <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    See what happens inside your circuit.
                  </h3>

                  <p className="text-lg leading-relaxed text-slate-400">
                    Build resistor networks, filters, amplifiers, and transistor
                    stages, then watch voltages, currents, and waveforms respond
                    in real time. Change a component value and see the result
                    instantly. Everything runs in your browser, no installation
                    needed.
                  </p>

                  <ul className="space-y-3 text-slate-300">
                    {[
                      "Voltage, current, and waveform visualization",
                      "Resistors, capacitors, diodes, transistors, op-amps",
                      "Instant feedback when you tweak component values",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-emerald-500/5">
                  <video
                    className="aspect-video w-full object-cover"
                    src={ANALOG_VIDEO}
                    poster={ANALOG_POSTER}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Analog circuit simulation demo"
                  />
                </div>
              </div>

              {/* MICROCONTROLLER SIMULATION: VIDEO | TEXT */}
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="order-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-emerald-500/5 lg:order-1">
                  <video
                    className="aspect-video w-full object-cover"
                    src={HERO_VIDEO}
                    poster={HERO_POSTER}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Arduino and ESP32 microcontroller simulation demo"
                  />
                </div>

                <div className="order-1 space-y-6 lg:order-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    <Cpu className="h-3.5 w-3.5" />
                    Microcontroller simulation
                  </span>

                  <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    Bring your ideas to life with Arduino and ESP32.
                  </h3>

                  <p className="text-lg leading-relaxed text-slate-400">
                    Build and simulate microcontroller projects directly in your
                    browser. From blinking LEDs and reading sensors to more
                    advanced embedded systems, experiment with real-world
                    components and code without physical hardware.
                  </p>

                  <ul className="space-y-3 text-slate-300">
                    {[
                      "Arduino and ESP32 simulation",
                      "Test code and interact with electronic components",
                      "Build projects from simple circuits to advanced applications",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- ARDUINO / ESP32 + BIBLIOTHÈQUE (3 PILIERS) --- */}
        <section className="bg-white py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-14 max-w-3xl text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Everything you need to learn by doing
              </h2>
              <p className="text-lg text-slate-500">
                Analyze, simulate, and understand, all in one place.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <PillarCard
                icon={<Activity className="h-6 w-6" />}
                title="Analog simulation"
                desc="Test analog circuits and see exactly how signals behave before touching a breadboard."
              />
              <PillarCard
                icon={<Cpu className="h-6 w-6" />}
                title="Arduino, ESP32 & microcontrollers"
                desc="Simulate Arduino and ESP32 projects with sensors, LEDs, and displays, and understand how code and hardware work together."
              />
              <PillarCard
                icon={<Library className="h-6 w-6" />}
                title="200+ schematics"
                desc="Browse a curated library of popular and professional schematics and study how real circuits are designed."
              />
            </div>
          </div>
        </section>

        {/* --- FEATURES GRID (existant) --- */}
        <section className="border-y border-slate-200 bg-slate-50 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-14 max-w-3xl text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Plus powerful learning tools
              </h2>
              <p className="text-lg text-slate-500">
                Calculators, video courses, AI integration and downloadable
                resources to go further.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-8 text-center"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-700">
                    {feature.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {feature.desc}
                    </p>
                    {feature.extra && (
                      <div className="flex justify-center pt-4">
                        {feature.extra}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- RESSOURCES TÉLÉCHARGEABLES : SCHÉMAS + EBOOKS --- */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 md:p-10">
            <div className="space-y-4">
              <div className="text-slate-400">
                <KeyIcon className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800">
                Unlock 6 Exclusive eBooks
              </h2>
              <p className="leading-relaxed text-slate-600">
                Download them and keep them forever. Including one packed with
                essential formulas to boost your learning and deepen your
                mastery.
              </p>
              <div className="pt-2">
                <EBooksPub />
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-8 text-center">
              <BookOpen className="mx-auto mb-4 h-12 w-12 text-slate-700" />
              <h3 className="mb-2 text-xl font-bold text-slate-800">
                Library of 200+ Schematics
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                The more circuits you analyze, the deeper your understanding.
                Access a curated collection of popular and professional
                schematics, from simple amplifiers to Arduino and ESP32
                projects.
              </p>
            </div>
          </div>
        </section>

        {/* --- TÉMOIGNAGES --- */}
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-2 text-center text-2xl font-bold text-slate-900">
                Join 1200+ enthusiasts
              </h2>
              <p className="mb-10 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Real feedback from our users
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {userComments.map((comment, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <div className="mb-3 text-xl text-emerald-500 opacity-30">
                      <RiDoubleQuotesL />
                    </div>
                    <p className="mb-5 text-sm italic leading-relaxed text-slate-700">
                      {comment.text}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200 bg-emerald-100 text-xs font-bold text-emerald-700">
                        {comment.names[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold leading-tight text-slate-900">
                          {comment.names}
                        </p>
                        <p className="text-[9px] font-bold uppercase tracking-tight text-slate-400">
                          {comment.metier}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- ONGLETS INTERACTIFS --- */}
        <section className="bg-white">
          <SelectTab />
        </section>

        {/* --- FAQ --- */}
        <section className="container mx-auto max-w-4xl px-4 py-24">
          <h2 className="mb-16 text-center text-4xl font-bold">FAQ</h2>
          <div className="grid gap-4">
            <FAQItem
              q={`What exactly is ${appName}?`}
              a={`${appName} is an all-in-one online platform for learning electronics, combining powerful circuit simulators with everything you need to understand and experiment with electronics. It features analog and microcontroller simulations (Arduino, ESP32), a library of reliable electronic schematics, interactive calculators, video courses, and downloadable resources such as schematics and eBooks.

With integrated ChatGPT AI assistance, users can get further explanations, ask follow-up questions, and clarify complex concepts or circuit operations whenever they don't fully understand something. `}
            />
            <FAQItem
              q="Do I need to install anything?"
              a="No installation needed. The simulator is 100% online and runs directly in your browser, on desktop or mobile."
            />
            <FAQItem
              q="Can I simulate analog circuits and Arduino or ESP32 projects?"
              a="Yes. You can simulate analog circuits and microcontroller projects like Arduino and ESP32, and watch how signals and components behave in real time."
            />
            <FAQItem
              q="What is in the schematic library?"
              a="A curated collection of 200+ popular and professional schematics, sorted by category, that you can explore and analyze to deepen your understanding."
            />
            <FAQItem
              q="Can I download the resources?"
              a="Yes. Schematics and eBooks are available as downloadable resources, so you can study them offline and keep them for your projects."
            />
            <FAQItem
              q="How much does it cost? Is it a subscription?"
              a={`No subscription. Pay once${
                BUY_PRICE ? ` (${BUY_PRICE})` : ""
              } and get lifetime access to 200+ schematics, downloadable resources, and the 100% online simulator, with no installation needed.`}
            />
          </div>
        </section>

        <GetFullAccess />
        <Footer />
      </main>
    </div>
  );
}

// --- PETITS COMPOSANTS UTILES ---

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg p-2 text-xl text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600 md:text-2xl"
    >
      {icon}
    </a>
  );
}

function PillarCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 transition-shadow hover:shadow-lg">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-bold text-slate-900">{title}</h3>
      <p className="leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="mb-3 text-xl font-bold text-slate-800">{q}</h3>
      <p className="leading-relaxed text-slate-600">{a}</p>
    </div>
  );
}
