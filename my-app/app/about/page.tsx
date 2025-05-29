import React from "react";
import NavBar from "../clientComponent/navBar";
import Footer from "../clientComponent/footer";
import { appName, PREVIEW_IMG_META } from "../constKey/constKey";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "About ",
  openGraph: {
    description: `About ${appName}.`,
    siteName: `${appName}`,
    type: "website",
    images: [
      {
        url: PREVIEW_IMG_META,
      },
    ],
  },
};
export default function About() {
  return (
    <div>
      <NavBar />
      <br />
      <br />
      <br />
      <h1 className="font-bold text-gray-700 text-2xl text-center mb-10">
        Our website Circuit-skill:
      </h1>

      <section className="text-gray-700 text-center">
        circuitskills is a science, tech, engineering-based website. we publish
        contents that include electronics, facts latest technologies various
        electronic circuits for your project. you can build and concrete your
        knowledge about electronics circuit, difficult concepts of electronics.
        we put articles on Arduino, Raspberry pi, various ICs (integrated
        circuits) . Also, we provide various types of calculators like color
        code calculator, 555 timers, and many more…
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
    </div>
  );
}
