import Image from "next/image";
import Footer from "./clientComponent/footer";
import { IoLogoFacebook } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { FaRobot, FaThreads } from "react-icons/fa6";
import fluxLogo from "../public/logo/captureflux.png";
import snapMagic from "../public/logo/capturesnapmagic.png";
import capt from "@/public/logo/capture_schematicPro.png";
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  staticsLike,
  threadPageLink,
} from "./constKey/constKey";
import { Button } from "@/components/ui/button";
import EBooksPub from "./clientComponent/eBooksPub";
import AiSidechat from "./clientComponent/aiSidechat";
import {
  RiDoubleQuotesL,
  RiDoubleQuotesR,
  RiRobot2Line,
  RiStarFill,
  RiStarHalfFill,
} from "react-icons/ri";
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
      names: "Luzia",
      metier: "Youtuber",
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
    <main className="bg-gray-100">
      <NavBar />

      <div>
        <div className="flex justify-between p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <p className=" font-thin text-sm md:text-[16px]">
              Created by Ing Euler.
            </p>
            <Button variant="ghost" className="text-gray-500 font-bold">
              {staticsLike} <ThumbsUp />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-sm md:text-[16px]">Follow us on:</p>
            <a href={facebookPageLink} className="hover:bg-gray-200">
              <IoLogoFacebook className="md:size-11 text-blue-500" />
            </a>
            <a href={instagramPageLink} className="hover:bg-gray-200">
              <IoLogoInstagram className="md:size-11" />
            </a>
            <a href={threadPageLink} className="hover:bg-gray-200">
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
        <div className="flex justify-center md:my-10">
          <Image
            src={capt}
            alt="pro user capture "
            className="w-full max-w-[700px] shadow-md "
            priority
          />
        </div>
        <h2 className=" my-1 md:text-2xl text-center font-semibold  p-4  text-gray-700 mx-5 md:mx-[100px] lg:mx-[150px]">
          Whether you're just starting out or a confirmed electronics
          enthusiast, master circuit design with a wealth of resources—including{" "}
          <span className="text-emerald-600">AI,</span>{" "}
          <span className="text-emerald-600">schematics,</span>
          <span className="text-emerald-600"> components,</span>
          <span className="text-emerald-600">calculators</span>,
          <span className="text-emerald-600"> downloadable eBooks</span>, and an{" "}
          <span className="text-emerald-600">extensive parts library</span>. All
          in one platform built for fast learning, building, and progress.
        </h2>
        <p className="text-center my-3 md:my-10 text-gray-400 font-serif">
          Inspired by:
        </p>
        <div className="flex justify-center md:mt-5">
          <div className="flex items-center gap-5">
            <Image src={fluxLogo} alt="flux logo" className="shadow-lg" />
            <Image src={snapMagic} alt="snapmagic logo" className="shadow-lg" />
          </div>
        </div>
        <div className="grid md:my-10  gap-4 mx-5 lg:mx-[100px] lg:my-[50px] ">
          <h3 className="text-2xl md:text-4xl text-center p-4 font-bold mt-[50px] md:mt-[100px]">
            Your electronic assistant for all your projects.
          </h3>{" "}
          <h3 className="text-2xl font-bold  text-center">
            Simplify your work with:
          </h3>
          <div className="grid md:grid-cols-2 gap-2 my-4   w-full  border p-4">
            <div className="mt-10">
              <div className="flex justify-center my-5">
                <CalculatorIcon className="text-emerald-600 size-[50px]" />
              </div>
              <h3 className="font-bold text-center md:text-2xl">
                Calculations and conversions:
              </h3>{" "}
              <h3 className="text-center text-gray-700 md:text-xl">
                Essential tools for your daily needs. l'electronique est avant
                tout des Maths, inutile de preciser que les erreur sont tres
                probable de ce fait Over 30 complete calculators are disponible
                for you, pour les eviter.
              </h3>
            </div>
            <div className="mt-10">
              <div className="flex justify-center my-5">
                <CircuitBoardIcon className="text-emerald-600 size-[50px]" />
              </div>
              <h3 className="font-bold text-center md:text-2xl">
                Schematic library:{" "}
              </h3>
              <h3 className="text-center text-gray-700  md:text-xl">
                A collection of popular and professional schematics (projects)
                at your fingertips, designed for
                <span className="font-semibold text-emerald-600">
                  {" "}
                  hobbyists
                </span>
                ,{" "}
                <span className="font-semibold text-emerald-600">
                  {" "}
                  students
                </span>{" "}
                and{" "}
                <span className="font-semibold text-emerald-600">
                  professionals
                </span>
                .
              </h3>
            </div>
            <div className="mt-10">
              <div className="flex justify-center my-5">
                <RiRobot2Line className="text-emerald-600 size-[50px]" />
              </div>
              <h3 className="font-bold text-center md:text-2xl">
                AI Assistant:{" "}
              </h3>
              <h3 className="text-center text-gray-700 md:text-xl">
                Electronics can be complex — that’s why we built an AI
                assistant, designed to help you understand schematics with up to
                95% accuracy.
              </h3>
            </div>
            <div className="mt-10">
              <div className="flex justify-center my-5">
                <DatabaseIcon className="text-emerald-600 size-[50px]" />
              </div>
              <h3 className="font-bold text-center md:text-2xl">
                Component database:{" "}
              </h3>
              <h3 className="text-center text-gray-700 md:text-xl">
                Basic components and popular integrated circuits for your
                projects.
              </h3>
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
                Access your resources offline.
              </h3>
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
                      className="text-center text-sm md:text-md text-gray-700 "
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
        <AiSidechat />{" "}
      </div>
      <p className="text-xl text-center font-bold my-10">FAQ.</p>
      <div className="grid gap-5 p-5 ">
        <div className="grid gap-3  border p-5">
          <p className="text-xl text-gray-600 text-center">
            C'est Quoi {appName} reelement?
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus
            repellendus et voluptas laborum? Laborum maiores, alias neque labore
            accusamus repellat quasi suscipit fugiat quo pariatur ratione
            voluptatum, quod eius iusto!
          </p>
        </div>
        <div className="grid gap-3  border p-5">
          <p className="text-xl text-gray-600 text-center">
            Que fais l'ai tutor en reelement
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. A, fugiat
            fuga facere sed debitis dignissimos. Commodi, voluptates quidem,
            non, repudiandae iusto porro rerum cumque excepturi incidunt tempora
            quibusdam repellat odit.
          </p>
        </div>

        <div className="grid gap-3  border p-5">
          <p className="text-xl text-gray-600 text-center">
            ya t'il un abonnement pour utiliser l'AI tutor?{" "}
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias
            laudantium illum est alias ullam quibusdam tempore deserunt hic
            accusamus modi magni explicabo, pariatur atque consectetur, facere
            dolor magnam, error asperiores!
          </p>
        </div>

        <div className="grid gap-3 border p-5">
          <p className="text-xl text-gray-600 text-center">
            Quelle sont les performances De l'ai?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            eaque ipsa. Necessitatibus quia optio iste accusantium, maxime
            delectus earum voluptas sapiente cum sequi doloremque deleniti, at
            obcaecati ab, dolore veniam?
          </p>
        </div>
        <div className="grid gap-3 border p-5">
          <p className="text-xl text-gray-600 text-center">
            Puis je faire de la simulation avec?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            eaque ipsa. Necessitatibus quia optio iste accusantium, maxime
            delectus earum voluptas sapiente cum sequi doloremque deleniti, at
            obcaecati ab, dolore veniam?
          </p>
        </div>
        <div className="grid gap-3 border p-5">
          <p className="text-xl text-gray-600 text-center">
            Puis je apprendre le pcb design avec?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            eaque ipsa. Necessitatibus quia optio iste accusantium, maxime
            delectus earum voluptas sapiente cum sequi doloremque deleniti, at
            obcaecati ab, dolore veniam?
          </p>
        </div>
      </div>

      <Footer />
      <GetFullAccess />
    </main>
  );
}
