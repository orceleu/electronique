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
import { RiDoubleQuotesL, RiDoubleQuotesR, RiRobot2Line } from "react-icons/ri";
import {
  IoLogoFacebook,
  IoLogoPinterest,
  IoLogoInstagram,
} from "react-icons/io5";
import { FaThreads, FaTiktok } from "react-icons/fa6";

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

export const metadata: Metadata = {
  title: `CircuitSkill –Understand electronics
like never before.`,
  description: `Whether you're just starting out or a confirmed electronics enthusiast, master circuit design with a wealth of resources.`,
  keywords: [
    "learn electronics",
    "electronics calculators",
    "electronics circuit",
    "master electronics",
    "circuit diagrams",
    "electronics ebooks",
    "AI electronics tutor",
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
      "Everything you need to master electronics is here: video courses, tools, schematic library, ebooks, and an AI tutor,all under one roof.",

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
        "AI-powered platform for learn electronics. Its goal is to make electronic engineering easier understand through reliable resources and the power of AI.",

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
    text: "It's absolutely brilliant, can't fault this website one bit, helps me out a lot, specially the AI tutor.",
  },
  {
    names: "Corpes",
    metier: "Electronician",
    text: "It's a personalized AI-powered electronic learning platform. A must have! Thanks.",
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
    title: "3h Video Courses",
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
    title: "AI Assistant",
    desc: ` When electronics become complex, our AI assistant breaks
                  everything down for you, from interpreting the schematic to
                  explaining the underlying concepts, so you always understand
                  how each stage truly works`,
    icon: <RiRobot2Line className="text-emerald-500 w-8 h-8" />,
  },
  {
    title: "Component Database",
    desc: ` Basic components, microcontrollers, Arduino boards, and
                  popular integrated circuits for your projects.`,
    icon: <Database className="text-emerald-500 w-8 h-8" />,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mt-16 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <PageView />
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Badge
            variant="outline"
            className="flex items-center gap-2 py-1.5 px-3 border-gray-200 bg-gray-50 "
          >
            Follow us <ChevronRight className="w-4 h-4 ml-1" />
          </Badge>

          <div className="flex items-center gap-1 sm:gap-3">
            <SocialIcon href={pinterestPageLink} icon={<IoLogoPinterest />} />
            <SocialIcon href={facebookPageLink} icon={<IoLogoFacebook />} />
            <SocialIcon href={instagramPageLink} icon={<IoLogoInstagram />} />
            <SocialIcon href={threadPageLink} icon={<FaThreads />} />
            <SocialIcon href={tiktokPageLink} icon={<FaTiktok />} />
          </div>
        </div>
      </header>

      <main>
        {/* --- HERO SECTION --- */}
        <section className="container mx-auto px-4 py-12 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <div className="space-y-6 max-w-4xl mx-auto px-4 text-center">
              {/* Titre principal */}
              <h1 className="text-4xl md:text-6xl font-bold mt-[20px] md:mt-[50px] tracking-tight">
                Understand{" "}
                <a
                  title="electronics"
                  href="https://en.wikipedia.org/wiki/Electronics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-emerald-500/30 hover:decoration-emerald-500 transition-colors"
                >
                  electronics
                </a>
                <span className="block mt-2">like never before.</span>
              </h1>

              {/* Description grisée */}
              <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                Whether you're just starting out or a confirmed electronics
                enthusiast, master circuit design with a wealth of resources,
                including{" "}
                <span className="font-semibold text-emerald-600">AI</span>,{" "}
                <span className="font-semibold text-emerald-600">
                  schematics
                </span>
                ,{" "}
                <span className="font-semibold text-emerald-600">
                  components
                </span>
                ,{" "}
                <span className="font-semibold text-emerald-600">
                  calculators
                </span>
                ,{" "}
                <span className="font-semibold text-emerald-600">
                  downloadable eBooks
                </span>
                ,{" "}
                <span className="font-semibold text-emerald-600">
                  video course
                </span>{" "}
                and an{" "}
                <span className="font-semibold text-emerald-600">
                  extensive parts library
                </span>
                . All in one platform built for fast learning, building, and
                progress.
              </p>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-4 " />
            <Image
              src={capt}
              alt="CircuitSkill Interface"
              className="relative w-full max-w-[600px] "
              priority
            />
          </div>
        </section>

        {/* --- FEATURES GRID --- */}
        <section className="bg-white py-20 border-y border-slate-200">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
                Understand electronics with:
              </h2>
              <p className="text-slate-500 text-lg">
                A complete ecosystem designed for fast learning and reliable
                engineering.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center text-center bg-white border border-slate-200 rounded-xl p-8"
                >
                  {/* Conteneur Icône Centré */}
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 border border-slate-100 text-slate-700">
                    {feature.icon}
                  </div>

                  {/* Contenu Texte Centré */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feature.desc}
                    </p>

                    {feature.extra && (
                      <div className="pt-4 flex justify-center">
                        {feature.extra}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- EBOOKS & DOWNLOADS (Spécifique) --- */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center border border-slate-200 rounded-lg p-6 md:p-10 bg-white">
            {/* Colonne Gauche - Texte principal */}
            <div className="space-y-4">
              <div className="text-slate-400">
                <KeyIcon className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800">
                Unlock 7 Exclusive eBooks
              </h2>
              <p className="text-slate-600 leading-relaxed">
                including one packed with essential formulas to boost your
                learning and deepen your mastery.
              </p>
              <div className="pt-2">
                <EBooksPub />
              </div>

              <div className="flex flex-col items-center gap-1">
                <LoginPoppup
                  btn_text={`Get Your Free Ebook in Your Inbox `}
                  isSeo={false}
                  variante={true}
                  link={false}
                  text_color="white"
                  bg_color="bg-emerald-800"
                  hover_color="bg-emerald-500"
                />
              </div>
            </div>

            {/* Colonne Droite - Boîte d'info plate */}
            <div className="bg-slate-50 p-8 rounded-lg border border-slate-100 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-700" />
              <h3 className="font-bold text-xl mb-2 text-slate-800">
                Schematic Library
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The more you analyze electronic circuits, the deeper your
                understanding will become. Access a curated collection of
                popular and professional schematics.
              </p>
            </div>
          </div>
        </section>

        {/* --- REVIEWS / TESTIMONIALS --- */}
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {" "}
              {/* Conteneur pour limiter la largeur globale */}
              <h2 className="text-2xl text-center font-bold mb-2  text-slate-900">
                Join 1200+ enthusiasts
              </h2>
              <p className="text-slate-500 text-center uppercase tracking-widest text-[10px] font-bold mb-10">
                Real feedback from our users
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {" "}
                {/* Gap réduit de 6/8 à 4 */}
                {userComments.map((comment, i) => (
                  <div
                    key={i}
                    className="bg-white border border-slate-200 rounded-lg p-5 transition-none"
                  >
                    {/* Citation plus petite */}
                    <div className="text-emerald-500 mb-3 opacity-30 text-xl">
                      <RiDoubleQuotesL />
                    </div>

                    {/* Texte réduit (text-sm) */}
                    <p className="text-slate-700 italic leading-relaxed text-sm mb-5">
                      {comment.text}
                    </p>

                    {/* Profil compact */}
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-xs border border-emerald-200">
                        {comment.names[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm leading-tight">
                          {comment.names}
                        </p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">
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

        {/* --- INTERACTIVE TABS --- */}
        <section className="bg-white">
          <SelectTab />
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="container mx-auto px-4 py-24 max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-16 underline decoration-emerald-500/30">
            FAQ.
          </h2>
          <div className="grid gap-6">
            <FAQItem
              q={`What exactly is ${appName}?`}
              a={`${appName} is a dynamic, AI-powered platform for learning electronics. Its goal is to make engineering easier through reliable resources and AI guidance.`}
            />
            <FAQItem
              q="What does the AI tutor actually do?"
              a="It adapts to your skill level. One model analyzes schematics and another answers complex technical questions, offering a level of personalization books can't match."
            />
            <FAQItem
              q="Do I need a subscription?"
              a="No. We use a credit system. 2,000 credits are included at purchase, and you can buy more as needed."
            />
            <FAQItem
              q="Can I perform simulations?"
              a="No, simulation is not offered at the moment. We focus on theoretical mastery and circuit analysis."
            />
          </div>
        </section>

        <GetFullAccess />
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
      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all text-xl md:text-2xl"
    >
      {icon}
    </a>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-100 ">
      <h3 className="text-xl font-bold text-slate-800 mb-3">{q}</h3>
      <p className="text-slate-600 leading-relaxed">{a}</p>
    </div>
  );
}
