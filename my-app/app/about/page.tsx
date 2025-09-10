import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";
import { appName, WEBSITE_URL } from "../constKey/constKey";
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
  title: "About",
  description: `${appName} - learn electronics with the power of AI. Featuring numerous schematics,resources, and calculators.`,
  alternates: {
    canonical: `${WEBSITE_URL}/about`,
  },
};
export default function About() {
  const ressources = [
    {
      screen: screenAllpage1,
      alt: "screen circuitskills pro ",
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
      <NavBar />
      <br />
      <br />
      <br />
      <div className="p-5 md:p-10">
        <h1 className="font-bold text-gray-700 text-2xl text-center mb-10">
          Our website {appName}:
        </h1>
        <section className="text-gray-700 text-center md:text-xl">
          {appName} is a dynamic, AI-powered platform for learning electronics.
          Its goal is to make electronic engineering easier to understand
          through reliable resources and the power of AI. we provide various
          types of calculators like color code calculator, 555 timers,
          filters,LC resonance ,buck & boost converter, Flyback converter,
          Dipole antenna, PCB trace width ,Resistor
          serie/parallel,resistivity,voltage divider,Ohm's law,LED resistor,
          volrage drop,and many more..., schematics, ebooks and resources.
        </section>
        <div className="grid grid-cols-2 md:grid-cols-3 md:gap-10 gap-4 my-5 md:my-10">
          {ressources.map((data, i) => (
            <Image src={data.screen} alt={data.alt} />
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
          Our mission is to provide knowledge to the peoples, solve their
          problems. We create tools which can make peoples life easy. peoples
          like students, creators, and enthusiasts who love electronics and want
          to learn various concepts and hacks of electronics We are mainly
          focused on them.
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
      <Footer />
    </main>
  );
}
