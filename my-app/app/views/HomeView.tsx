import { msg, rich } from "@/app/i18n/translate";
import { localizedPath } from "@/app/i18n/languages";
import { SITE, alternates, getI18n, ogLocale } from "@/app/i18n/server";
import Image from "next/image";
import Link from "next/link";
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
  TrendingUp,
  Trophy,
  Timer,
} from "lucide-react";
import { RiDoubleQuotesL, RiDoubleQuotesR, RiRobot2Line } from "react-icons/ri";
import {
  IoLogoFacebook,
  IoLogoPinterest,
  IoLogoInstagram,
} from "react-icons/io5";
import { FaThreads, FaTiktok } from "react-icons/fa6";

const stats = [
  {
    label: msg("Schematics analyzed"),
    value: "24",
    icon: CircuitBoard,
    description: msg("Circuits explored"),
  },
  {
    label: msg("Video lessons"),
    value: "12",
    icon: Video,
    description: msg("Lessons completed"),
  },
  {
    label: msg("Learning hours"),
    value: "8.5h",
    icon: Timer,
    description: msg("Time invested"),
  },
  {
    label: msg("Resources explored"),
    value: "36",
    icon: BookOpen,
    description: msg("Resources studied"),
  },
];

import {
  AlertTriangle,
  FolderOpen,
  Brain,
  ShieldCheck,
  Sparkles,
  MonitorPlay,
  ArrowRight,
} from "lucide-react";
import screen_demo from "@/public/allscreen/cs-screen-ai-tutor.png";
// Shadcn UI
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

// Tes composants existants
import EBooksPub from "@/app/clientComponent/eBooksPub";
import SelectTab from "@/app/clientComponent/selectTab";
import GetFullAccess from "@/app/clientComponent/getFullaccess";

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
} from "@/app/constKey/constKey";
import LoginPoppup from "@/app/clientComponent/loginPoppup";

/* -------------------------------------------------------------------------- */
/*                                    SEO                                     */
/* -------------------------------------------------------------------------- */

const SEO_TITLE = msg("Learn Electronics Online: AI Tutor & Circuit Simulator");
const SEO_DESCRIPTION = msg(
  "Learn electronics with an AI tutor, SPICE, Arduino and ESP32 simulators, 200+ verified schematics, 30+ calculators and video courses.",
);

export async function homeMetadata(lang: string): Promise<Metadata> {
  const { t } = await getI18n(lang);
  const title = t(SEO_TITLE);
  const description = t(SEO_DESCRIPTION);
  const url = SITE + localizedPath("/", lang);
  return {
    title,
    description,
    applicationName: `${appName}`,
    authors: [{ name: "Euler ORCEL" }],
    creator: "Euler ORCEL",
    publisher: `${appName}`,
    category: "education",
    alternates: alternates("/", lang),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      siteName: `${appName}`,
      type: "website",
      locale: ogLocale(lang),
      url,
      images: [
        {
          url: PREVIEW_IMG_META,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [PREVIEW_IMG_META],
    },
  };
}
const teamAvatars = [
  "/team/developer-1.png",
  "/team/developer-2.png",
  "/team/developer-3.png",
  "/team/developer-4.png",
];
// FAQ : source unique, utilisée pour l'affichage ET pour le JSON-LD FAQPage
// (Google exige que le balisage corresponde exactement au contenu visible)
const faqs = [
  {
    q: msg("What exactly is CircuitSkill?"),
    a: msg(
      "CircuitSkill is a dynamic, AI-powered platform for learning electronics. Its goal is to make engineering easier through reliable resources and AI guidance.",
    ),
  },
  {
    q: msg("What does the AI tutor actually do?"),
    a: msg(
      "It adapts to your skill level, identifies circuit errors, and suggests solutions. With specialized AI models for schematic analysis and complex technical questions, it delivers personalized guidance that goes beyond traditional textbooks.",
    ),
  },
  {
    q: msg("Do I need a subscription?"),
    a: msg(
      "No. We use a credit system. 2,000 credits are included at purchase, and you can buy more as needed.",
    ),
  },
  {
    q: msg("Can I perform simulations?"),
    a: msg(
      "Yes. SPICE simulation with ngspice runs straight from the schematic: operating point, transient, AC and DC sweeps, with a waveform viewer. Currently in BETA version: You can also simulate microcontroller projects like Arduino and ESP32, and watch how signals and components behave in real time.",
    ),
  },
  {
    q: msg(
      "Can I design a circuit, (with AI) in the simulator using just one prompt?",
    ),
    a: msg(
      "Not yet. We're currently working on this feature and plan to introduce it in a future update.",
    ),
  },
];

function buildJsonLd(lang: string, t: (text: string) => string) {
  const url = SITE + localizedPath("/", lang);
  const link = (path: string) => SITE + localizedPath(path, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: `${appName}`,
        url: `${SITE}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE}/logo/circuit_skills_logo.jpg`,
        },
        sameAs: [
          "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==",
          "https://www.threads.net/@circuit_skill",
          "https://www.facebook.com/profile.php?id=100084306541864",
          "https://pin.it/6VJz1R61k",
        ],
        founder: {
          "@type": "Person",
          name: "Euler ORCEL",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: `${appName}`,
        url: `${SITE}/`,
        description: t(
          "AI-powered platform to learn electronics. Its goal is to make electronic engineering easier to understand through reliable resources and the power of AI.",
        ),
        inLanguage: lang,
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t(SEO_TITLE),
        description: t(SEO_DESCRIPTION),
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#software` },
        publisher: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE}/#software`,
        name: `${appName}`,
        url: `${SITE}/`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript",
        description: t(SEO_DESCRIPTION),
        inLanguage: lang,
        creator: { "@id": `${SITE}/#organization` },
        featureList: [
          t("AI electronics tutor with schematic upload and explanation"),
          t("Online mixed-mode SPICE circuit simulator (ngspice)"),
          t(
            "Arduino, ESP32, Raspberry Pi Pico and ATtiny85 microcontroller simulator",
          ),
          t("Library of 200+ electronic schematics"),
          t("30+ electronics calculators"),
          t("Video courses"),
          t("Downloadable eBooks"),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: t(f.q),
          acceptedAnswer: {
            "@type": "Answer",
            text: t(f.a),
          },
        })),
      },
      {
        "@type": "SiteNavigationElement",
        name: t("Home"),
        url,
      },
      {
        "@type": "SiteNavigationElement",
        name: t("Schematics"),
        url: link("/schematics"),
      },
      {
        "@type": "SiteNavigationElement",
        name: t("Calculators"),
        url: link("/calculators"),
      },
      {
        "@type": "SiteNavigationElement",
        name: t("Components"),
        url: link("/components"),
      },
      {
        "@type": "SiteNavigationElement",
        name: t("Video courses"),
        url: link("/courses/videos"),
      },
      {
        "@type": "SiteNavigationElement",
        name: t("About"),
        url: link("/about"),
      },
    ],
  };
}

const userComments = [
  {
    names: "James",
    metier: msg("Electrical engineer"),
    text: "It's absolutely brilliant, I can't fault this website one bit. It saves me a lot of time, and being able to simulate circuits right in the browser is genuinely impressive.",
  },
  {
    names: "Corpes",
    metier: msg("Electronician"),
    text: "It's a personalized AI-powered electronics learning platform with everything you need in one place, it's simple, modern, and complete. A must-have! Thanks.",
  },
  {
    names: "Carl",
    metier: msg("Electronic engineer"),
    text: "Crazy shiz.. well finally.. The ever time consuming sea of apps and sites quite nearly bereffed of decent schematics may just end here.. ..just seems to be the most difficult part of electronics these days.this site will give that edge the others CANNOT.",
  },
  {
    names: "Marco",
    metier: msg("Telecom technician"),
    text: "This is a super useful and well-designed tool for exploring a wide variety of electronic circuits, components, and calculations. The UI is so SMOOTH, it feels just like using a native mobile app, amazing!",
  },
];

const mark = (c: React.ReactNode) => (
  <strong className="font-bold text-emerald-600">{c}</strong>
);

const features = [
  {
    title: msg("AI Assistant"),
    desc: msg(
      "When electronics get complex, our AI assistant simplifies schematics, explains underlying concepts, detects errors, and breaks down how each stage works. <0>Upload your own schematics</0> and get instant explanations.",
    ),
    icon: <RiRobot2Line className="text-emerald-500 w-8 h-8" />,
  },
  {
    title: msg("3h Video Courses"),
    desc: msg(
      "Master electronics from basics to advanced concepts with <0>structured on-demand video content.</0>",
    ),
    icon: <Video className="text-emerald-500 w-8 h-8" />,
    link: "/courses/videos",
    linkText: msg("Explore electronics video courses"),
  },
  {
    title: msg("30+ Calculators"),
    desc: msg(
      "Essential tools for your daily needs. Electronics is, above all, mathematics and where there are numbers, mistakes are bound to happen. With over <0>30 complete calculators</0>, you can avoid them effortlessly.",
    ),
    icon: <Calculator className="text-emerald-500 w-8 h-8" />,
    link: "/calculators",
    linkText: msg("Browse electronics calculators"),
  },
  {
    title: msg("Downloadable Resources"),
    desc: msg(
      "Download <0>schematics and eBooks</0> to study offline, keep for your projects, and build a reference library you own for life.",
    ),
    icon: <Download className="text-emerald-500 w-8 h-8" />,
    link: "/schematics",
    linkText: msg("Browse the schematics library"),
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
import { Cpu, Activity, Library, Check, Download } from "lucide-react";
import Footer from "@/app/clientComponent/footer";
import GetFullAccessForSEO from "@/app/clientComponent/getFullAccessForSEO";
import SchematicChatbotWrapper from "@/app/clientComponent/SchematicChatbotWrapper";

// Place tes vidéos dans /public/videos/ (ou remplace par des URLs CDN)
const HERO_VIDEO =
  "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcAalT63jnYLOy9qweGWXmjuMdbog6sSt2I8Tc";
const HERO_POSTER = "";
const ANALOG_VIDEO =
  "https://7ng8q2aqxj.ufs.sh/f/pDby3eiH4FxcfxAJQ1uLDAMwpnuV2a9BIHoQRNmUb5tSizgq";
const ANALOG_POSTER = "";

// Prix (inclure le symbole de la devise dans la valeur, ex: "$29")

export default async function HomeView({ lang }: { lang: string }) {
  const { t, href } = await getI18n(lang);
  const jsonLd = buildJsonLd(lang, t);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script
        id="jsonld-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div
        aria-label={t("Social media")}
        className="mt-16 z-50 w-full border-b bg-white/80 backdrop-blur-md"
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 py-1.5 px-3 italic text-gray-700 ">
            {t("Follow us")} <ChevronRight className="w-4 h-4 ml-1" />
          </div>

          <div className="flex items-center gap-1 sm:gap-3">
            <SocialIcon
              href={pinterestPageLink}
              label="CircuitSkill Pinterest"
              icon={<IoLogoPinterest />}
            />
            <SocialIcon
              href={facebookPageLink}
              label="CircuitSkill Facebook"
              icon={<IoLogoFacebook />}
            />
            <SocialIcon
              href={instagramPageLink}
              label="CircuitSkill Instagram"
              icon={<IoLogoInstagram />}
            />
            <SocialIcon
              href={threadPageLink}
              label="CircuitSkill Threads"
              icon={<FaThreads />}
            />
            <SocialIcon
              href={tiktokPageLink}
              label="CircuitSkill TikTok"
              icon={<FaTiktok />}
            />
          </div>
        </div>
      </div>
      <main>
        {/* --- HERO : TEXTE + VIDÉO AUTOPLAY --- */}
        <section
          aria-labelledby="hero-title"
          className="pcb-page px-4 md:px-16 pt-12 pb-16 md:pt-20 md:pb-24"
        >
          <div className="container mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* LEFT: HERO CONTENT */}
              <div className="space-y-6 text-center lg:text-left">
                <p className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  {t(
                    "AI-Powered Electronics Learning Platform with Simulator.",
                  )}
                </p>

                <h1
                  id="hero-title"
                  className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight"
                >
                  {rich(t("Understand Electronics <0>Like Never Before.</0>"), [
                    (c) => <span className="text-emerald-600">{c}</span>,
                  ])}
                </h1>

                <h2 className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-slate-600 lg:mx-0">
                  {rich(
                    t(
                      "Learn electronics faster and understand circuits with confidence. Access <0>practical schematics</0>, <1>interactive simulators</1>, <2>engineering calculators</2>, <3>video courses</3>, <4>ebooks</4>, and an <5>AI tutor</5> that helps simplify even the most complex concepts.",
                    ),
                    [
                      (c) => <span className="font-bold">{c}</span>,
                      (c) => <span className="font-bold">{c}</span>,
                      (c) => <span className="font-bold">{c}</span>,
                      (c) => <span className="font-bold">{c}</span>,
                      (c) => <span className="font-bold">{c}</span>,
                      (c) => <span className="font-bold">{c}</span>,
                    ],
                  )}
                </h2>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 lg:justify-start">
                  <div className="[&_button]:!h-10 [&_button]:!min-h-10 [&_button]:!w-40 [&_button]:!whitespace-nowrap [&_button]:!rounded-md [&_button]:!px-4 [&_button]:!text-sm [&_button]:!font-bold">
                    <LoginPoppup
                      btn_text={t("Get Started")}
                      isSeo={false}
                      variante={true}
                      link={false}
                      text_color="text-white"
                      bg_color="bg-emerald-600"
                      hover_color="bg-emerald-500"
                    />
                  </div>
                  <Button
                    asChild
                    variant="link"
                    className="!h-10 !min-h-10 !w-40 !rounded-md !px-4 !text-sm !font-bold text-emerald-600"
                  >
                    <a href="#faq">
                      {t("Learn more")}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              {/* RIGHT: DEMO IMAGE */}
              <figure className="relative mx-auto w-full max-w-2xl pt-14 lg:pt-0 lg:max-w-none">
                {/* Decorative background */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl bg-emerald-100/60 blur-2xl"
                />
                {/* Floating logos (décoratifs) */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 z-20 flex items-center justify-center gap-3 lg:block"
                >
                  {/* Waveform */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 shadow-lg lg:absolute lg:-left-5 lg:top-10 lg:h-14 lg:w-14">
                    <Image
                      src="/header-icon/wave.jpg"
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* AI */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 shadow-lg lg:absolute lg:-right-5 lg:top-16 lg:h-14 lg:w-14">
                    <Image
                      src="/header-icon/gemini.jpg"
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Op-amp */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 shadow-lg lg:absolute lg:bottom-[-15px] lg:left-16 lg:h-14 lg:w-14">
                    <Image
                      src="/header-icon/op-amp.jpg"
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* IC */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 shadow-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[-20px] lg:h-14 lg:w-14">
                    <Image
                      src="/header-icon/ic-img.jpg"
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                {/* Main image */}
                <div className="relative z-10 overflow-hidden rounded-md border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                  <Image
                    src={screen_demo}
                    alt={t(
                      "CircuitSkill AI electronics tutor analyzing a circuit schematic next to the online circuit simulator",
                    )}
                    width={1200}
                    height={800}
                    priority
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>{" "}
                <figcaption className="text-center font-mono italic p-1">
                  {t("AI Circuit Analyst.")}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        {/*  
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            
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

            
            <div className="space-y-5">
              {items.map((item, index) => {
                const ProblemIcon = item.problemIcon;
                const SolutionIcon = item.solutionIcon;

                return (
                  <div
                    key={item.problemTitle}
                    className="grid md:grid-cols-2 gap-5 rounded-2xl border border-gray-200 p-5 md:p-7 hover:border-emerald-200 transition-colors"
                  >
                    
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
*/}
        {/* --- SECTION SOMBRE : SIMULATION ANALOGIQUE & MICROCONTROLLER --- */}
        <section
          aria-labelledby="simulation-title"
          className="bg-slate-950 py-20 md:py-28 text-white"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <h2
                id="simulation-title"
                className="mt-5 text-3xl font-bold tracking-tight md:text-5xl"
              >
                {t(
                  "Online Circuit Simulator: Learn by building. Understand by experimenting.",
                )}
              </h2>

              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                {t(
                  "From analog electronics to programmable microcontrollers, explore, build, and test circuits directly in your browser.",
                )}
              </p>
            </div>

            <div className="mx-auto max-w-7xl space-y-20">
              {/* ANALOG SIMULATION: TEXT | VIDEO */}
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("Mix-mode simulation")}
                  </span>

                  <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    {t("See what happens inside your circuit.")}
                  </h3>

                  <p className="text-lg leading-relaxed text-slate-400">
                    {t(
                      "Build resistor networks, filters, amplifiers, and transistor stages, then watch voltages, currents, and waveforms respond in real time. Change a component value and see the result instantly. Everything runs in your browser, no installation needed.",
                    )}
                  </p>

                  <ul className="space-y-3 text-slate-300">
                    {[
                      msg("Voltage, current, and waveform visualization."),
                      msg(
                        "Resistors, capacitors, diodes, transistors, op-amps, Logic gates.",
                      ),
                      msg("Instant feedback when you tweak component values."),
                      msg(
                        "130+ components, with the ability to import your own.",
                      ),
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{t(item)}</span>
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
                    preload="none"
                    title={t("Analog circuit simulation demo")}
                    aria-label={t("Analog circuit simulation demo")}
                  />
                </div>
              </article>

              {/* MICROCONTROLLER SIMULATION: VIDEO | TEXT */}
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="order-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-emerald-500/5 lg:order-1">
                  <video
                    className="aspect-video w-full object-cover"
                    src={HERO_VIDEO}
                    poster={HERO_POSTER}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    title={t(
                      "Arduino and ESP32 microcontroller simulation demo",
                    )}
                    aria-label={t(
                      "Arduino and ESP32 microcontroller simulation demo",
                    )}
                  />
                </div>

                <div className="order-1 space-y-6 lg:order-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    {t("Microcontroller simulation")}
                  </span>
                  <Badge variant={"secondary"} className="mx-2">
                    {t("Beta")}
                  </Badge>

                  <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    {t("Bring your ideas to life with Arduino and ESP32.")}
                  </h3>

                  <p className="text-lg leading-relaxed text-slate-400">
                    {t(
                      "Build and simulate microcontroller projects directly in your browser. From blinking LEDs and reading sensors to more advanced embedded systems, experiment with real-world components and code without physical hardware.",
                    )}
                  </p>

                  <ul className="space-y-3 text-slate-300">
                    {[
                      msg("Arduino and ESP32 simulation"),
                      msg("Test code and interact with electronic components"),
                      msg(
                        "Build projects from simple circuits to advanced applications",
                      ),
                      msg(
                        "From Arduino Uno, Mega, Raspberry Pi Pico, and ESP32 to ATtiny85",
                      ),
                      msg("100% Online Compiler & IDE"),
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* --- FEATURES GRID (existant) --- */}
        <section
          aria-labelledby="features-title"
          className="border-y border-slate-200 bg-slate-50 py-20"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-14 max-w-3xl text-center space-y-4">
              <h2
                id="features-title"
                className="text-3xl md:text-4xl font-bold text-slate-900"
              >
                {rich(
                  t(
                    "One Platform, <0>Everything You Need.</0> <1>No More Wasted Time.</1>",
                  ),
                  [
                    (c) => <span className="text-emerald-600">{c}</span>,
                    (c) => (
                      <span className="underline italic font-bold">{c}</span>
                    ),
                  ],
                )}
              </h2>
              <p className="text-lg text-slate-500">
                {t(
                  "Calculators, video courses, AI integration and downloadable resources to go further.",
                )}
              </p>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, i) => (
                <li
                  key={i}
                  className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-8 text-center"
                >
                  <div
                    aria-hidden="true"
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-700"
                  >
                    {feature.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight text-slate-800">
                      {t(feature.title)}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {rich(t(feature.desc), [mark])}
                    </p>
                    {feature.link && (
                      <div className="flex justify-center pt-4">
                        <Button
                          asChild
                          variant="link"
                          className="p-0 h-auto text-emerald-600 font-bold whitespace-normal"
                        >
                          <Link href={href(feature.link)}>
                            {t(feature.linkText)}{" "}
                            <ChevronRight className="w-4 h-4 ml-1 rtl:rotate-180" />
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* --- RESSOURCES TÉLÉCHARGEABLES : SCHÉMAS + EBOOKS --- */}
        <section
          aria-labelledby="resources-title"
          className="container mx-auto px-4 py-5 md:py-20"
        >
          <div className="grid items-center gap-10 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 md:p-10">
            <div className="space-y-4">
              <div className="text-slate-400">
                <KeyIcon
                  className="h-6 w-6 text-yellow-500"
                  aria-hidden="true"
                />
              </div>
              <h2
                id="resources-title"
                className="text-3xl font-bold text-slate-800"
              >
                {t("Unlock 6 Exclusive Electronics eBooks")}
              </h2>
              <p className="leading-relaxed text-slate-600">
                {t(
                  "Download them and keep them forever. Including one packed with essential formulas to boost your learning and deepen your mastery.",
                )}
              </p>
              <div className="pt-2">
                <EBooksPub />
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-8 text-center">
              <BookOpen
                className="mx-auto mb-4 h-12 w-12 text-emerald-600"
                aria-hidden="true"
              />
              <h3 className="mb-2 text-xl font-bold text-slate-800">
                {t("Library of 200+ Electronic Schematics")}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(
                  "The more circuits you analyze, the deeper your understanding. Explore a curated collection of popular and professional schematics, from simple amplifiers to Arduino and ESP32 projects.",
                )}{" "}
              </p>
            </div>
          </div>
        </section>

        <TrackProgress t={t} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5 md:my-10 ">
          <Separator className="my-auto" />{" "}
          <div className="flex items-center gap-3 mx-auto">
            {/* Stacked avatars */}
            <div className="flex -space-x-3">
              {teamAvatars.map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt=""
                  className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ))}
            </div>

            {/* Team text */}
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-900">
                {t("Built by developers.")}
              </span>
              <span className="text-xs text-slate-500">
                {t("Supported by Electrical & Electronics Engineers.")}
              </span>
            </div>
          </div>
          <Separator className="my-auto" />
        </div>

        {/* --- TÉMOIGNAGES --- */}
        <section
          aria-labelledby="testimonials-title"
          className="bg-slate-50 py-20"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2
                id="testimonials-title"
                className="mb-2 text-center text-2xl font-bold text-slate-900"
              >
                {t("Join 1200+ enthusiasts")}
              </h2>
              <p className="mb-10 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {t("Real feedback from our users")}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                {userComments.map((comment, i) => (
                  <figure
                    key={i}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <div
                      aria-hidden="true"
                      className="mb-3 text-xl text-emerald-500 opacity-30"
                    >
                      <RiDoubleQuotesL />
                    </div>
                    <blockquote
                      lang="en"
                      dir="ltr"
                      className="mb-5 text-sm italic leading-relaxed text-slate-700"
                    >
                      <p>{comment.text}</p>
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200 bg-emerald-100 text-xs font-bold text-emerald-700"
                      >
                        {comment.names[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold leading-tight text-slate-900">
                          {comment.names}
                        </p>
                        <p className="text-[9px] font-bold uppercase tracking-tight text-slate-400">
                          {t(comment.metier)}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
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
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="container mx-auto max-w-4xl px-4 py-16"
        >
          {" "}
          <h2
            id="faq-title"
            className="mb-16 text-center text-4xl font-bold underline"
          >
            {t("Frequently Asked Questions")}
          </h2>
          <div className="grid gap-4">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={t(f.q)} a={t(f.a)} />
            ))}
          </div>
        </section>
        <div className="mb-24">
          <SchematicChatbotWrapper
            imageUrl={"https://example.com"}
            name={""}
            description={""}
          />
        </div>

        <GetFullAccessForSEO />
      </main>
      <Footer />
    </div>
  );
}

// --- PETITS COMPOSANTS UTILES ---

function SocialIcon({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="rounded-lg p-2 text-xl text-slate-400 transition-all hover:bg-emerald-50 hover:text-emerald-600 md:text-2xl"
    >
      <span aria-hidden="true">{icon}</span>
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

function CircularProgress({
  value,
  label,
  color = "#059669",
}: {
  value: number;
  label: string;
  color?: string;
}) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
      <div className="relative h-24 w-24 sm:h-32 sm:w-32">
        <svg
          className="-rotate-90 h-full w-full"
          viewBox="0 0 100 100"
          role="img"
          aria-label={`${label}: ${value}%`}
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="7"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl sm:text-2xl font-bold text-gray-700">
            {value}%
          </span>
        </div>
      </div>

      <p className="text-center text-xs sm:text-sm font-semibold text-gray-700">
        {label}
      </p>
    </div>
  );
}

function TrackProgress({ t }: { t: (text: string) => string }) {
  return (
    <section
      aria-labelledby="progress-title"
      className="bg-white py-12 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 sm:mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-flex rounded-md bg-emerald-50 px-3 py-1.5 text-xs sm:text-sm font-semibold text-emerald-700">
            {t("Your learning journey")}
          </span>

          <h2
            id="progress-title"
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900"
          >
            {rich(t("Track your progress. <0>See how far you've come.</0>"), [
              (c) => <span className="text-emerald-600">{c}</span>,
            ])}
          </h2>

          <p className="mt-3 text-sm sm:text-base leading-6 sm:leading-7 text-gray-500">
            {t(
              "Keep track of your learning activity, analyze circuits, complete lessons, and build your electronics skills step by step.",
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-5 items-stretch">
          {/* Progress overview */}
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-7 lg:col-span-2">
            <div className="mb-5 sm:mb-8 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-100 p-2 sm:p-3">
                <TrendingUp
                  className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-700">
                  {t("Learning progress")}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  {t("Your personal overview")}
                </p>
              </div>
            </div>

            {/* Two progress circles side by side */}
            <div className="flex items-center justify-between gap-2 sm:gap-6">
              <CircularProgress value={68} label={t("Video courses")} />
              <CircularProgress value={42} label={t("Learning goals")} />
            </div>

            <div className="mt-5 sm:mt-8 rounded-lg border border-gray-100 bg-white p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Trophy
                  className="h-5 w-5 sm:h-7 sm:w-7 shrink-0 text-amber-500"
                  aria-hidden="true"
                />

                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-gray-700">
                    {t("Keep moving forward!")}
                  </p>
                  <p className="text-[11px] sm:text-xs text-gray-500">
                    {t("Every lesson brings you closer to mastery.")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity statistics */}
          <ul className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 lg:col-span-3 h-full">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <li
                  key={stat.label}
                  className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-3 sm:p-6 transition-all hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-lg bg-emerald-50 p-2 sm:p-3">
                      <Icon
                        className="h-5 w-5 sm:h-7 sm:w-7 text-emerald-600"
                        aria-hidden="true"
                      />
                    </div>

                    <TrendingUp
                      className="h-4 w-4 sm:h-5 sm:w-5 text-gray-300"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-4">
                    <p className="text-2xl  sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-700">
                      {stat.value}
                    </p>

                    <h3 className="mt-1 text-xs sm:text-base font-semibold text-gray-700">
                      {t(stat.label)}
                    </h3>

                    <p className="mt-1 text-[10px] sm:text-sm leading-tight text-gray-400">
                      {t(stat.description)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
