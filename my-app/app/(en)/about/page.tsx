import React from "react";
import NavBar from "@/app/clientComponent/navBar";
import Footer from "@/app/clientComponent/footer";
import { appName, WEBSITE_URL } from "@/app/constKey/constKey";
import { Metadata } from "next";
import Image from "next/image";
import screenAllpage1 from "@/public/logo/capture_schematicPro.png";
import allcalculator from "@/public/allscreen/allcalculator.png";
import allcomponents from "@/public/allscreen/allcomponents.png";
import crossOver from "@/public/allscreen/crossover.png";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { RiShadowLine } from "react-icons/ri";
import { IoReturnDownBack } from "react-icons/io5";

export const metadata: Metadata = {
  title: `${appName} - About`,
  description: `${appName} - learn electronics with the power of AI, simulators, Featuring numerous schematics,resources, and calculators.`,
  alternates: {
    canonical: `${WEBSITE_URL}/about`,
  },
};
export default function About() {
  const ressources = [
    {
      screen: screenAllpage1,
      alt: "screen circuitskills pro- ",
    },
    {
      screen: allcalculator,
      alt: "screen circuitskills calculation ",
    },
    {
      screen: allcomponents,
      alt: "screen circuitskills components ",
    },
    {
      screen: crossOver,
      alt: "screen circuitskills crossOver calculation ",
    },
  ];
  return (
    <main>
      <br />
      <br />
      <br />
      <div className="p-5 md:p-10">
        <h1 className="font-bold text-gray-700 text-2xl text-center mb-10">
          Our website {appName}:
        </h1>
        <section className="text-gray-700 text-center md:text-xl">
          {appName} is an all-in-one online platform for learning electronics,
          combining powerful circuit simulators with everything you need to
          understand and experiment with electronics. It features analog and
          microcontroller simulations (Arduino, ESP32), a library of reliable
          electronic schematics, interactive calculators, video courses, and
          downloadable resources such as schematics and eBooks. With integrated
          ChatGPT AI assistance, users can get further explanations, ask
          follow-up questions, and clarify complex concepts or circuit
          operations whenever they don't fully understand something.
        </section>
        <div className="grid grid-cols-2 md:grid-cols-3 md:gap-10 gap-4 my-5 md:my-10">
          {ressources.map((data, i) => (
            <Image src={data.screen} key={i} alt={data.alt} />
          ))}
        </div>
        <Button
          asChild
          className="w-full text-emerald-600 font-bold"
          variant="link"
        >
          <Link href={"/"}>
            Go home <IoReturnDownBack />
          </Link>
        </Button>
        <h2 className="text-center text-gray-700 my-10 text-2xl font-bold">
          Our mission:
        </h2>
        <section className="text-gray-700 text-center md:text-xl ">
          Our goal is to make electronics easier to learn by bringing all the
          essential tools and resources together in one place.
        </section>
        <h2 className="text-center text-gray-700 my-10 text-2xl font-bold">
          Our team:
        </h2>
        <section className="text-gray-700 text-center md:text-xl ">
          This website was found by Orcel Euler (administrator of the site). Our
          team is small and we welcome peoples who want to contribute their
          knowledge to our site.
        </section>
        <br />
        <br />
        <br />{" "}
      </div>
    </main>
  );
}
