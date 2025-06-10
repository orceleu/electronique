import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";
import { appName, WEBSITE_URL } from "../constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "About",
  description: `${appName} - learn electronics with the power of AI. Featuring numerous schematics,resources, and calculators.`,
  alternates: {
    canonical: `${WEBSITE_URL}/about`,
  },
};
export default function About() {
  return (
    <main>
      <NavBar />
      <br />
      <br />
      <br />
      <h1 className="font-bold text-gray-700 text-2xl text-center mb-10">
        Our website {appName}:
      </h1>

      <section className="text-gray-700 text-center">
        {appName} is a dynamic, AI-powered platform for learning electronics.
        Its goal is to make electronic engineering easier to understand through
        reliable resources and the power of AI. we provide various types of
        calculators like color code calculator, 555 timers, filters,LC resonance
        ,buck & boost converter, Flyback converter, Dipole antenna, PCB trace
        width ,Resistor serie/parallel,resistivity,voltage divider,Ohm's law,LED
        resistor, volrage drop,and many more..., schematics, and resources.
      </section>
      <h2 className="text-center text-gray-700 my-10 text-xl font-bold">
        Our mission:
      </h2>

      <section className="text-gray-700 text-center">
        Our mission is to provide knowledge to the peoples, solve their
        problems. We create tools which can make peoples life easy. peoples like
        students, creators, and enthusiasts who love electronics and want to
        learn various concepts and hacks of electronics We are mainly focused on
        them.
      </section>

      <h2 className="text-center text-gray-700 my-10 text-xl font-bold">
        Our team:
      </h2>
      <section className="text-gray-700 text-center">
        This website was found by Orcel Euler (administrator of the site). Our
        team is small and we welcome peoples who want to contribute their
        knowledge to our site.
      </section>
      <br />
      <br />
      <br />
      <Footer />
    </main>
  );
}
