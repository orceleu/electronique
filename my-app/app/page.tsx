import Image from "next/image";
import { IoLogoFacebook, IoSchool } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { FaBoltLightning, FaThreads } from "react-icons/fa6";
import fluxLogo from "../public/logo/captureflux.png";
import snapMagic from "../public/logo/capturesnapmagic.png";
import capt from "@/public/logo/capture_schematicPro.png";

import {
  appName,
  facebookPageLink,
  instagramPageLink,
  PREVIEW_IMG_META,
  staticsLike,
  threadPageLink,
  WEBSITE_URL,
} from "./constKey/constKey";
import { Button } from "@/components/ui/button";
import EBooksPub from "./clientComponent/eBooksPub";
import {
  RiBook2Line,
  RiDoubleQuotesL,
  RiDoubleQuotesR,
  RiRobot2Line,
} from "react-icons/ri";
import {
  Book,
  BookOpen,
  BotMessageSquare,
  CalculatorIcon,
  CircuitBoardIcon,
  Cpu,
  DatabaseIcon,
  ThumbsUp,
  UploadIcon,
} from "lucide-react";
import SelectTab from "./clientComponent/selectTab";
import GetFullAccess from "./clientComponent/getFullaccess";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
export const metadata: Metadata = {
  title: `CircuitSkill – Learn Electronics the Smart Way`,
  description:
    "CircuitSkill brings calculators, detailed schematics, ebooks, and AI guidance together to make electronic concepts simpler and easier to understand.",
  keywords: [
    "learn electronics",
    "electronics calculators",
    "circuit diagrams",
    "electronics ebooks",
    "AI electronics tutor",
    "electronics tools",
    "schematic explanations",
    "CircuitSkill",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/`,
  },

  openGraph: {
    description:
      "Understand electronics like never before — access smart calculators, expert-level schematics, and an AI that explains everything.",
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
      "@type": "WebApplication",
      name: `${appName}`,
      url: `${WEBSITE_URL}`,
      logo: `${WEBSITE_URL}/logo/circuit_skills_logo.jpg`,
      sameAs: [
        "https://www.instagram.com/circuit_skill?igsh=MTEwNDdqcWN2emx2aw==",
        "https://www.threads.net/@circuit_skill",
        "https://www.facebook.com/profile.php?id=100084306541864",
      ],
      description:
        "AI-powered platform for learn electronics. Its goal is to make electronic engineering easier understand through reliable resources and the power of AI.",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        url: `${WEBSITE_URL}/`,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "250",
      },
      author: {
        "@type": "Organization",
        name: `${appName}`,
      },
      founder: {
        "@type": "Person",
        name: "Euler ORCEL",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "EN",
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
export default function Home() {
  const userComment = [
    {
      names: "James",
      metier: "Electrical engineer",
      text: "It's absolutely brilliant, can't fault this website one bit, helps me out a lot,specially the AI tutor.",
    },
    {
      names: "Corpes",
      metier: "Electronician",
      text: "it's a personalized AI-powered electronic learning platform.A must have! thanks.",
    },
    {
      names: "Carl",
      metier: "Electronic engineer",
      text: "Crazy shiz.. well finally.. The ever time consuming sea of apps and sites quite nearly bereffed of decent schematics may just end here.. ..just seems to be the most difficult part of electronics these days.this site will give that edge the others CANNOT.",
    },
    {
      names: " Marco",
      metier: "Telecom technician",
      text: "This is a super useful and well-designed tool for exploring a wide variety of electronic circuits, components, and calculations. The UI is so SMOOTH, it feels just like using a native mobile app, amazing!",
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="bg-gray-100">
        <div>
          <div className="flex justify-between p-5 mt-[50px]">
            <Button variant="ghost" className="text-gray-500 font-bold">
              {staticsLike} <ThumbsUp />
            </Button>

            <div className="flex items-center gap-3">
              <p className="text-sm md:text-[16px] text-gray-500">
                Connect With Us:
              </p>
              <a
                href={facebookPageLink}
                className="hover:bg-gray-200 rounded-sm text-gray-500"
              >
                <IoLogoFacebook className="md:size-11 text-gray-500" />
              </a>
              <a
                href={instagramPageLink}
                className="hover:bg-gray-200 rounded-sm text-gray-500"
              >
                <IoLogoInstagram className="md:size-11" />
              </a>
              <a
                href={threadPageLink}
                className="hover:bg-gray-200 rounded-sm text-gray-500"
              >
                <FaThreads className="md:size-11" />
              </a>
            </div>
          </div>
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 items-center p-4 md:p-24">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-800">
                Welcome To CircuitSkill!
              </h1>

              <p className="text-gray-700 text-lg md:text-2xl font-medium">
                CircuitSkill is a complete learning system designed to help you
                master electronics, offering precise calculators, detailed
                circuit diagrams, <strong>structured courses</strong> ,
                technical ebooks, and <strong>AI assistance</strong> for faster
                and clearer progress.
              </p>
            </div>

            <div className="flex justify-center p-4 md:p-6">
              <Image
                src={capt}
                alt="pro user capture"
                className="w-full max-w-[800px] object-contain"
                priority
              />
            </div>
          </div>
          <h3 className="text-center my-3 md:my-10 text-gray-400 font-serif">
            Inspired by:
          </h3>
          <div className="flex justify-center md:mt-5 md:mb-16 mb-8">
            <div className="flex items-center gap-5">
              <Image src={fluxLogo} alt="flux logo" className="shadow-lg" />
              <Image
                src={snapMagic}
                alt="snapmagic logo"
                className="shadow-lg"
              />
            </div>
          </div>
          <section className="w-full py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">
                How It Works
              </h2>

              <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
                CircuitSkill helps you understand electronics faster with
                tools,reliable resources, guided explanations, and an adaptive
                AI tutor to accelerate your learning.
              </p>

              {/* Steps grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Step 1 */}
                <div className="p-6 rounded-2xl bg-gray-50 hover:shadow-md transition">
                  <FaBoltLightning className="w-12 h-12 text-emerald-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    1. Pick a Tool
                  </h3>
                  <p className="text-gray-600">
                    Choose a calculator, a circuit diagram, or a component.
                    Everything is organized so you find the right tool
                    instantly.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="p-6 rounded-2xl bg-gray-50 hover:shadow-md transition">
                  <BookOpen className="w-12 h-12 text-emerald-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    2. Learn Instantly
                  </h3>
                  <p className="text-gray-600">
                    Get formulas, explanations, examples, and visual clarity on
                    every topic. No confusion ,just the info you need.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="p-6 rounded-2xl bg-gray-50 hover:shadow-md transition">
                  <BotMessageSquare className="w-12 h-12 text-emerald-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    3. Ask the AI Tutor
                  </h3>
                  <p className="text-gray-600">
                    Ask anything about circuits, formulas, components. The AI
                    gives clear answers immediately.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="p-6 rounded-2xl bg-gray-50 hover:shadow-md transition">
                  <Cpu className="w-12 h-12 text-emerald-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    4. Unlock Full Access
                  </h3>
                  <p className="text-gray-600">
                    Get lifetime access to advanced schematics, ebooks, and AI
                    questions on premium content.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="grid md:my-10  gap-4 mx-5 lg:mx-[100px] lg:my-[50px] ">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 text-center mb-8 mt-16 md:mt-[100px]">
              Understand electronics with:
            </h2>
            <div className="grid md:grid-cols-2 gap-2 my-4   w-full  border rounded-lg p-4">
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <CalculatorIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  Calculations and conversions:
                </h2>{" "}
                <p className="text-center text-gray-700 md:text-xl">
                  Essential tools for your daily needs. Electronics is, above
                  all, mathematics and where there are numbers, mistakes are
                  bound to happen. With over{" "}
                  <span className="font-bold">30 complete calculators</span>,
                  you can avoid them effortlessly.
                </p>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <CircuitBoardIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  Schematic library:{" "}
                </h2>
                <p className="text-center text-gray-700  md:text-xl">
                  The more you analyze electronic circuits, the deeper your
                  understanding will become. Access a curated collection of
                  popular and professional schematics , practical projects at
                  your fingertips, designed for learners and enthusiasts alike.
                </p>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <RiRobot2Line className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  AI Assistant:{" "}
                </h2>
                <p className="text-center text-gray-700 md:text-xl">
                  When electronics become complex, our AI assistant breaks
                  everything down for you, from interpreting the schematic to
                  explaining the underlying concepts, so you always understand
                  how each stage truly works.
                </p>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <DatabaseIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  Component database:{" "}
                </h2>
                <p className="text-center text-gray-700 md:text-xl">
                  Basic components, microcontrollers, Arduino boards, and
                  popular integrated circuits for your projects.
                </p>
                <Separator className="mt-3" />
              </div>
              <div>
                <div className="flex justify-center my-5">
                  <Book className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  eBooks,schematics downloads:
                </h2>
                <p className="text-center text-gray-700 md:text-xl">
                  {" "}
                  Access your resources offline. Looking for more?{" "}
                  <span className="font-bold">
                    Unlock 7 exclusive eBooks
                  </span>{" "}
                  including one packed with essential formulas to boost your
                  learning and deepen your mastery.
                </p>
                <br />
                <EBooksPub />
                <Separator className="mt-3" />
              </div>
              <div>
                <div className="flex justify-center my-5">
                  <IoSchool className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  Structured Courses
                </h2>
                <p className="text-center text-gray-700 md:text-xl">
                  Master electronics step by step with our structured courses,
                  breaking down complex circuits and components into clear,
                  manageable lessons. All of this is supported by our AI
                  assistant for deeper insight whenever needed, from
                  interpreting schematics to explaining underlying concepts, so
                  you always understand how each stage truly works.
                </p>
                <Separator className="mt-3" />
              </div>

              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <UploadIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h2 className="font-bold text-center md:text-2xl">
                  Upload circuits:
                </h2>
                <p className="text-center text-gray-700 underline md:text-xl">
                  (Coming soon).
                </p>{" "}
              </div>
            </div>
            <div>
              <h2 className="text-center my-10 font-bold text-xl md:text-2xl md:my-[80px] text-gray-700">
                🎉 Join over{" "}
                <span className="text-emerald-600 font-bold">800</span>{" "}
                electronics enthusiasts already onboard!
              </h2>
              <Separator className="my-3" />

              <h2 className="text-gray-700 text-center font-bold my-5 text-xl">
                {appName} Reviews - A collection of messages from CircuitSkills
                users.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                {userComment.map((data, i) => (
                  <div key={i} className="border ">
                    <div key={i + 1} className="p-5 grid gap-2">
                      <h3 key={i + 2} className="font-bold">
                        {data.names}.
                        <span key={i + 3} className="text-gray-500">
                          ({data.metier})
                        </span>
                      </h3>
                      <p
                        key={i + 3}
                        className="italic text-center text-sm md:text-md text-gray-700 "
                      >
                        <RiDoubleQuotesL />
                        {data.text}
                        <RiDoubleQuotesR />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <br id="tab" />
          <div className="w-full bg-white">
            <SelectTab />
          </div>
        </div>
        <h2 className="text-xl md:text-4xl text-center font-bold my-10">
          FAQ.
        </h2>
        <div className="grid gap-5 p-5 ">
          <div className="grid gap-3  border p-5">
            <h3 className="text-xl md:text-2xl text-gray-600 text-center">
              What exactly is {appName}?
            </h3>
            <p className="md:text-xl text-gray-500 text-center">
              {appName} is a dynamic, AI-powered platform for learning
              electronics. Its goal is to make electronic engineering easier to
              understand through reliable resources and the power of AI.
              {appName} offers practical learning resources: downloadable
              eBooks, advanced schematics, component definitions, calculators,
              and an intelligent assistant for electronics explanations.
            </p>
          </div>
          <div className="grid gap-3  border p-5">
            <h3 className="text-xl md:text-2xl text-gray-600 text-center">
              What does the AI tutor actually do?
            </h3>
            <p className="md:text-xl text-gray-500 text-center">
              The AI tutor helps learners by adapting to their skill level. It
              includes two specialized models: one for analyzing electronic
              schematics and another for answering electronics-related
              questions. This level of personalization is impossible to achieve
              with static websites, videos, or books.
            </p>
          </div>

          <div className="grid gap-3  border p-5">
            <h3 className="text-xl md:text-2xl text-gray-600 text-center">
              Do I need a subscription to access the AI tutor?
            </h3>
            <p className="md:text-xl text-gray-500 text-center">
              No, there is no subscription required. The AI tutor operates on a
              credit system, with 2,000 credits included at the initial
              purchase. Once these are used up, you can easily buy more credits
              as needed.{" "}
            </p>
          </div>

          <div className="grid gap-3 border p-5">
            <h3 className="text-xl md:text-2xl text-gray-600 text-center">
              How well does the AI perform?
            </h3>
            <p className="md:text-xl text-gray-500 text-center">
              The performance of schematic analysis ranges from 90% to 100%,
              depending on the complexity of the circuit.{" "}
            </p>
          </div>
          <div className="grid gap-3 border p-5">
            <h3 className="text-xl md:text-2xl text-gray-600 text-center">
              Can I perform simulations with it?
            </h3>
            <p className="md:text-xl text-gray-500 text-center">
              No, simulation is not offered at the moment.
            </p>
          </div>
        </div>

        <GetFullAccess />
      </main>
    </>
  );
}
