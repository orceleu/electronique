import Image from "next/image";
import Footer from "./clientComponent/footer";
import { IoLogoFacebook } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { FaThreads } from "react-icons/fa6";
import fluxLogo from "../public/logo/captureflux.png";
import snapMagic from "../public/logo/capturesnapmagic.png";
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
import AiSidechat from "./clientComponent/aiSidechat";
import { RiDoubleQuotesL, RiDoubleQuotesR, RiRobot2Line } from "react-icons/ri";
import {
  Book,
  CalculatorIcon,
  CircuitBoardIcon,
  DatabaseIcon,
  ThumbsUp,
  UploadIcon,
} from "lucide-react";
import NavBar from "./clientComponent/navBar";
import SelectTab from "./clientComponent/selectTab";
import GetFullAccess from "./clientComponent/getFullaccess";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import NewContentAdded from "./clientComponent/newContentAdded";
export const metadata: Metadata = {
  title: "Circuitskills - Learn electronics smarter, deeper & faster.",
  description:
    "Understand electronics like never before — access smart calculators, expert-level schematics,Ebooks and an AI that explains everything.",
  keywords: [
    "learn electronics",
    "electronics schematics",
    "circuit calculator",
    "electronique",
    "CircuitSkills",
    "resistor",
    "Capacitor",
    "Diode",
    "Transistor",
    "MOSFET",
    "Arduino",
    "op amp",
    "electronics",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/`,
  },

  openGraph: {
    description:
      "Understand electronics like never before — access smart calculators, expert-level schematics, and an AI that explains everything.",
    siteName: "Circuitskills",
    type: "website",
    url: `${WEBSITE_URL}`,
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
/*const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CircuitSkills",
  url: `${WEBSITE_URL}`,
};*/
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${WEBSITE_URL}/#website`,
      url: `${WEBSITE_URL}`,
      name: "CircuitSkills",
      alternateName: "Learn Electronics easily",
    },

    {
      "@type": "EducationalOrganization",
      name: `${appName}`,
      url: `${WEBSITE_URL}`,
      description:
        "AI-powered platform for learn electronics. Its goal is to make electronic engineering easier understand through reliable resources and the power of AI.",
      founder: {
        "@type": "Person",
        name: "Euler ORCEL",
      },
      logo: {
        "@type": "ImageObject",
        url: `${WEBSITE_URL}/icon.png`,
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "EN",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "About",
          item: `${WEBSITE_URL}/about`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Ohm's law calculator",
          item: `${WEBSITE_URL}/calc/ohms-law`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Resistor code calc",
          item: `${WEBSITE_URL}/calc/resistance-to-color`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Resistor serie/parallel calc",
          item: `${WEBSITE_URL}/calc/resistance-serie-parr`,
        },
      ],
    },
  ],
};

export default function Home() {
  /* const NavBar = dynamic(() => import("./clientComponent/navBar"), {
    loading: () => <p>Loading...</p>,
  });
  const Select = dynamic(() => import("./clientComponent/selectTab"), {
    loading: () => <p>Loading...</p>,
  });
  const GetFullaccess = dynamic(
    () => import("././clientComponent/getFullaccess"),
    {
      loading: () => <p>Loading...</p>,
    }
  );*/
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

  /*
<div className=" grig gap-1">
            <div className="flex justify-center md:gap-3 ">
              <RiStarFill className="text-yellow-500 my-auto text-sm" />{" "}
              <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
              <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
              <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
              <RiStarHalfFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />
            </div>
            <p className="text-center text-gray-700">
              <ThumbsUp />
              <span className="text-sm md:text-[16px]">142</span>
            </p>
          </div>

  */
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="bg-gray-100">
        <NavBar />
        <NewContentAdded />
        <div>
          <div className="flex justify-between p-5">
            <Button variant="ghost" className="text-gray-500 font-bold">
              {staticsLike} <ThumbsUp />
            </Button>

            <div className="flex items-center gap-3">
              <p className="text-sm md:text-[16px]">Follow us on:</p>
              <a
                href={facebookPageLink}
                className="hover:bg-gray-200 rounded-sm"
              >
                <IoLogoFacebook className="md:size-11 text-blue-500" />
              </a>
              <a
                href={instagramPageLink}
                className="hover:bg-gray-200 rounded-sm"
              >
                <IoLogoInstagram className="md:size-11" />
              </a>
              <a href={threadPageLink} className="hover:bg-gray-200 rounded-sm">
                <FaThreads className="md:size-11" />
              </a>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-center  mt-[20px] md:mt-[50px] p-4">
            Understand{" "}
            <a
              title="electronics"
              href="https://en.wikipedia.org/wiki/Electronics"
              target="_blank"
              rel="noopener noreferrer"
            >
              electronics
            </a>
            <br />
            like never before.
          </h1>
          <h2 className=" my-1 md:text-2xl text-center font-semibold  p-4  text-gray-700 mx-5 md:mx-[100px] lg:mx-[150px]">
            Whether you're just starting out or a confirmed electronics
            enthusiast, master circuit design with a wealth of resources
            including: <span className="text-emerald-600">AI,</span>{" "}
            <span className="text-emerald-600">schematics,</span>
            <span className="text-emerald-600"> components,</span>
            <span className="text-emerald-600">calculators</span>,
            <span className="text-emerald-600"> downloadable eBooks</span>, and
            an <span className="text-emerald-600">extensive parts library</span>
            . All in one platform built for fast learning, building, and
            progress.
          </h2>
          <p className="text-center my-3 md:my-10 text-gray-400 font-serif">
            Inspired by:
          </p>
          <div className="flex justify-center md:mt-5">
            <div className="flex items-center gap-5">
              <Image src={fluxLogo} alt="flux logo" className="shadow-lg" />
              <Image
                src={snapMagic}
                alt="snapmagic logo"
                className="shadow-lg"
              />
            </div>
          </div>
          <div className="grid md:my-10  gap-4 mx-5 lg:mx-[100px] lg:my-[50px] ">
            <h3 className="text-2xl md:text-4xl text-center p-4 font-bold mt-[50px] md:mt-[100px]">
              Understand electronics with:
            </h3>{" "}
            <div className="grid md:grid-cols-2 gap-2 my-4   w-full  border p-4">
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <CalculatorIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  Calculations and conversions:
                </h3>{" "}
                <h3 className="text-center text-gray-700 md:text-xl">
                  Essential tools for your daily needs. Electronics is, above
                  all, mathematics and where there are numbers, mistakes are
                  bound to happen. With over{" "}
                  <span className="font-bold">30 complete calculators</span>,
                  you can avoid them effortlessly.
                </h3>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <CircuitBoardIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  Schematic library:{" "}
                </h3>
                <h3 className="text-center text-gray-700  md:text-xl">
                  The more you analyze electronic circuits, the deeper your
                  understanding will become. Access a curated collection of
                  popular and professional schematics , practical projects at
                  your fingertips, designed for learners and enthusiasts alike.
                </h3>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <RiRobot2Line className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  AI Assistant:{" "}
                </h3>
                <h3 className="text-center text-gray-700 md:text-xl">
                  Electronics can be complex , that’s why we built an AI
                  assistant, designed to help you understand schematics with up
                  to 97% accuracy.
                </h3>
                <Separator className="mt-3" />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <DatabaseIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  Component database:{" "}
                </h3>
                <h3 className="text-center text-gray-700 md:text-xl">
                  Basic components, microcontrollers, Arduino boards, and
                  popular integrated circuits for your projects.
                </h3>
                <Separator className="mt-3" />
              </div>
              <div>
                <div className="flex justify-center my-5">
                  <Book className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  eBooks,schematics downloads:
                </h3>
                <h3 className="text-center text-gray-700 md:text-xl">
                  {" "}
                  Access your resources offline. Looking for more?{" "}
                  <span className="font-bold">
                    Unlock 7 exclusive eBooks
                  </span>{" "}
                  including one packed with essential formulas to boost your
                  learning and deepen your mastery.
                </h3>
                <br />
                <EBooksPub />
              </div>
              <div className="mt-10">
                <div className="flex justify-center my-5">
                  <UploadIcon className="text-emerald-600 size-[50px]" />
                </div>
                <h3 className="font-bold text-center md:text-2xl">
                  Upload circuits:
                </h3>
                <h3 className="text-center text-gray-700 underline md:text-xl">
                  (Coming soon).
                </h3>{" "}
              </div>
            </div>
            <div>
              <p className="text-center my-10 font-bold text-xl md:text-2xl md:my-[80px] text-gray-700">
                🎉 Join over 400 electronics enthusiasts already onboard!
              </p>
              <Separator className="my-3" />

              <p className="text-gray-700 text-center font-bold my-5 text-xl">
                {appName} Reviews - A collection of messages from CircuitSkills
                users.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                {userComment.map((data, i) => (
                  <div key={i} className="border ">
                    <div key={i + 1} className="p-5 grid gap-2">
                      <p key={i + 2} className="font-bold">
                        {data.names}.
                        <span key={i + 3} className="text-gray-500">
                          ({data.metier})
                        </span>
                      </p>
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
            <div className="bg-emerald-600 h-3 w-full"></div>
          </div>
          <br id="tab" />
          <div className="w-full bg-white">
            <SelectTab />
          </div>
          <AiSidechat />{" "}
        </div>
        <p className="text-xl md:text-4xl text-center font-bold my-10">FAQ.</p>
        <div className="grid gap-5 p-5 ">
          <div className="grid gap-3  border p-5">
            <p className="text-xl md:text-2xl text-gray-600 text-center">
              What exactly is {appName}?
            </p>
            <p className="md:text-xl text-gray-500 text-center">
              {appName} is a dynamic, AI-powered platform for learning
              electronics. Its goal is to make electronic engineering easier to
              understand through reliable resources and the power of AI.
            </p>
          </div>
          <div className="grid gap-3  border p-5">
            <p className="text-xl md:text-2xl text-gray-600 text-center">
              What does the AI tutor actually do?
            </p>
            <p className="md:text-xl text-gray-500 text-center">
              The AI tutor helps learners by adapting to their skill level. It
              includes two specialized models: one for analyzing electronic
              schematics and another for answering electronics-related
              questions. This level of personalization is impossible to achieve
              with static websites, videos, or books.
            </p>
          </div>

          <div className="grid gap-3  border p-5">
            <p className="text-xl md:text-2xl text-gray-600 text-center">
              Do I need a subscription to access the AI tutor?
            </p>
            <p className="md:text-xl text-gray-500 text-center">
              No, there is no subscription required. The AI tutor operates on a
              credit system, with 2,000 credits included at the initial
              purchase. Once these are used up, you can easily buy more credits
              as needed.{" "}
            </p>
          </div>

          <div className="grid gap-3 border p-5">
            <p className="text-xl md:text-2xl text-gray-600 text-center">
              How well does the AI perform?
            </p>
            <p className="md:text-xl text-gray-500 text-center">
              The performance of schematic analysis ranges from 80% to 100%,
              depending on the complexity of the circuit.{" "}
            </p>
          </div>
          <div className="grid gap-3 border p-5">
            <p className="text-xl md:text-2xl text-gray-600 text-center">
              Can I perform simulations with it?
            </p>
            <p className="md:text-xl text-gray-500 text-center">
              No, simulation is not offered at the moment.
            </p>
          </div>
        </div>

        <Footer />
        <GetFullAccess />
      </main>
    </>
  );
}
