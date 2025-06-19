import {
  appName,
  PREVIEW_IMG_META,
  WEBSITE_URL,
} from "@/app/constKey/constKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeftIcon } from "lucide-react";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import TopBar from "@/app/component/TopBar";
import triangle_power from "@/public/triangle_puissance.png";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ResistanceCalculator from "../resistance-serie-parr/Calculation";
import Footer from "@/app/clientComponent/footer";
import RelatedTools from "@/app/clientComponent/RelatedTools";
import PuissanceAcDc from "./AcDcpower";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Circuitskills - AC DC power: Engineering Calculator & Tools",
  description: "Calculate power in AC or DC circuits.",
  keywords: [
    "power calculator",
    "AC RMS",
    "DC power",
    "electrical power ",
    "power calculator",
  ],
  alternates: {
    canonical: `${WEBSITE_URL}/calc/ac-dc-power`,
  },

  openGraph: {
    description: "Calculate power in AC or DC circuits.",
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

export default function PuissanceacDc() {
  return (
    <>
      <TopBar title="ac-dc-power" />
      <main className="p-5 md:p-[100px] bg-gray-50">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>ac-dc-power</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <PuissanceAcDc />

        <Separator className="my-5 md:my-10" />
        <div className="bg-white p-4 md:p-[50px] rounded-sm">
          <h1 className="text-3xl font-bold mb-6">
            Electric Power in DC and AC
          </h1>

          {/* DC Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-2">
              1. Power in Direct Current (DC)
            </h2>
            <p className="mb-2">
              In direct current, the voltage (<strong>U</strong>) and the
              current (<strong>I</strong>) remain constant over time.
            </p>
            <p className="mb-2">
              <strong>Formula:</strong> P = U × I
            </p>
            <ul className="list-disc list-inside mb-2">
              <li>
                <strong>P</strong> = power in watts (W)
              </li>
              <li>
                <strong>U</strong> = voltage in volts (V)
              </li>
              <li>
                <strong>I</strong> = current in amperes (A)
              </li>
            </ul>
            <p>Power is always real. There is no phase shift.</p>
          </section>

          {/* AC Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-2">
              2. Power in Alternating Current (AC)
            </h2>
            <p className="mb-2">
              In alternating current, voltage and current vary over time,
              usually in a sinusoidal form:
            </p>
            <pre className="bg-gray-100 p-3 rounded mb-2 text-sm overflow-auto">
              {`u(t) = Umax × sin(ωt)\ni(t) = Imax × sin(ωt + φ)`}
            </pre>
            <p className="mb-2">
              φ (phi) is the <strong>phase angle</strong> between voltage and
              current.
            </p>
            <p>Here are the three types of power:</p>
            <ul className="list-disc list-inside mb-2">
              <li>
                <strong>Active Power (P)</strong> = Ueff × Ieff × cos(φ)
              </li>
              <li>
                <strong>Reactive Power (Q)</strong> = Ueff × Ieff × sin(φ)
              </li>
              <li>
                <strong>Apparent Power (S)</strong> = Ueff × Ieff
              </li>
            </ul>
            <p className="mb-2">
              <strong>cos(φ)</strong> is the <em>power factor</em> and reflects
              the circuit's efficiency.
            </p>
          </section>

          {/* Numerical Example */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-2">Numerical Example</h2>
            <p className="mb-2">Let's consider an AC motor:</p>
            <ul className="list-disc list-inside mb-2">
              <li>U = 230 V</li>
              <li>I = 10 A</li>
              <li>φ = 30°</li>
            </ul>
            <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
              {`P = 230 × 10 × cos(30°) ≈ 1991 W\nQ = 230 × 10 × sin(30°) ≈ 1150 VAR\nS = 230 × 10 = 2300 VA`}
            </pre>
          </section>

          {/* Power Triangle */}
          <section>
            <h2 className="text-2xl font-semibold mb-5"> Power Triangle</h2>

            <Image src={triangle_power} alt="triangle power" />
          </section>
          {/* Intro to detailed power types */}
          <section className="mt-10 mb-10">
            <p className="mb-4">
              <strong>apparent power</strong>, <strong>active power</strong>,
              and <strong>reactive power</strong>. These are all interconnected
              through the <em>power triangle</em>.
            </p>
          </section>

          {/* Apparent Power */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-2"> Apparent Power</h2>
            <p className="mb-2">
              Apparent power is the trigonometric sum of active and reactive
              power. It is also the power subscribed to in an electricity
              contract (expressed in kVA).
            </p>
            <p className="mb-2">
              <strong>Formula:</strong> S = U × I
            </p>
            <ul className="list-disc list-inside mb-2">
              <li>
                <strong>S</strong> = apparent power (VA)
              </li>
              <li>
                <strong>U</strong> = voltage (V)
              </li>
              <li>
                <strong>I</strong> = current (A)
              </li>
            </ul>
            <p className="mb-2">
              Apparent power is the <strong>hypotenuse</strong> of the power
              triangle. Using Pythagoras' theorem, we can also calculate it as:
            </p>
            <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto mb-2">
              {`S = √(P² + Q²)\nS = apparent power (VA)\nP = active power (W)\nQ = reactive power (VAR)`}
            </pre>
          </section>

          {/* Active Power */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-2"> Active Power</h2>
            <p className="mb-2">
              Active power is the power that produces real work — it can be
              considered the "useful" part. It's often confused with apparent
              power. In residential use, it represents the majority of energy
              consumption.
            </p>
            <p className="mb-2">
              <strong>Formula:</strong> P = U × I × cos(φ)
            </p>
            <ul className="list-disc list-inside mb-2">
              <li>
                <strong>P</strong> = active power (W)
              </li>
              <li>
                <strong>U</strong> = voltage (V)
              </li>
              <li>
                <strong>I</strong> = current (A)
              </li>
              <li>
                <strong>φ</strong> = phase angle (degrees)
              </li>
            </ul>
          </section>

          {/* Reactive Power */}
          <section>
            <h2 className="text-2xl font-semibold mb-2"> Reactive Power</h2>
            <p className="mb-2">
              Reactive power is less known and more complex. It doesn't produce
              usable work, but it's essential in many systems — especially those
              with inductive components such as motors, refrigeration units, or
              some electronics. Purely resistive devices (like basic heaters) do
              not require reactive power.
            </p>
            <p className="mb-2">
              Reactive power can be compensated with capacitor banks, which can
              supply the required reactive energy.
            </p>
            <p className="mb-2">
              <strong>Formula:</strong> Q = U × I × sin(φ)
            </p>
            <ul className="list-disc list-inside">
              <li>
                <strong>Q</strong> = reactive power (VAR)
              </li>
              <li>
                <strong>U</strong> = voltage (V)
              </li>
              <li>
                <strong>I</strong> = current (A)
              </li>
              <li>
                <strong>φ</strong> = phase angle (degrees)
              </li>
            </ul>
          </section>
        </div>

        <Separator />
        <div>
          <h2 className="text-2xl font-semibold my-5 md:my-[50px]">
            {" "}
            Related Tools
          </h2>
          <RelatedTools />
        </div>

        <br />
        <br />
      </main>{" "}
      <Footer />
    </>
  );
}
