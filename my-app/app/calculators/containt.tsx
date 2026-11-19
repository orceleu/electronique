"use client";
import React, { useEffect, useState } from "react";
import {
  h_1,
  h_2,
  paragraph,
  paragraph2,
  paragraph_bar,
  text_container,
} from "../constKey/constKey";
import { calculationList } from "../clientComponent/selectTab";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MdWorkspacePremium } from "react-icons/md";
import { useAuth } from "../auth/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/hooks/use-toast";
import { trackMetaEvent } from "../lib/meta-tracking";

export default function Containt() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDataCalculation = calculationList.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const openCalculation = (calc: number) => {
    switch (calc) {
      case 1:
        router.push("/calc/filter-calculator");
        break;
      case 2:
        router.push("/calc/lcresonance");
        break;
      case 3:
        router.push("/calc/buckAndBoost");
        break;
      case 4:
        router.push("/calc/flyback");
        break;
      case 5:
        router.push("/calc/dipole");
        break;
      case 6:
        router.push("/calc/pcb-trace-width");
        break;
      case 7:
        router.push("/calc/crossover");
        break;
      case 8:
        router.push("/calc/resistor-code");

        break;
      case 9:
        router.push("/calc/resistance-to-color");
        break;
      case 10:
        router.push("/calc/resistance-serie-parr");
        break;
      case 11:
        router.push("/calc/resistivity");
        break;
      case 12:
        router.push("/calc/voltage-divider");
        break;
      case 13:
        router.push("/calc/ohms-law");
        break;
      case 14:
        router.push("/calc/drop-voltage");
        break;
      case 15:
        router.push("/calc/led-resistor");
        break;
      case 16:
        router.push("/calc/serie-parr-eq-capacitor");
        break;
      case 17:
        router.push("/calc/ceramic-capacitor");
        break;
      case 18:
        router.push("/calc/capacitor-conception");
        break;
      case 19:
        router.push("/calc/delta-star-converter");
        break;
      case 20:
        router.push("/calc/star-delta-converter");
        break;
      case 21:
        router.push("/calc/inductor-conception");
        break;
      case 22:
        router.push("/calc/inductor-serie-parr");
        break;

      case 23:
        router.push("/calc/highlowpass-filter");
        break;

      case 24:
        router.push("/calc/impedance-lc");
        break;
      case 25:
        router.push("/calc/impedance-rlc");
        break;
      case 26:
        router.push("/calc/transformerParr");
        break;
      case 27:
        router.push("/calc/ne555-calculator");
        break;
      case 28:
        router.push("/calc/rcrltime-const");
        break;
      case 29:
        router.push("/calc/frequency-calc");
        break;
      case 30:
        router.push("/calc/rms-calculator");
        break;
      case 31:
        router.push("/calc/time-battery");
        break;
      case 32:
        router.push("/calc/db-calc");
        break;
      case 33:
        router.push("/calc/power-factor");
        break;

      default:
        break;
    }
  };
  useEffect(() => {
    trackMetaEvent("ViewContent");
  }, []);
  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };
  return (
    <div>
      <div className={text_container}>
        <h1 className={h_1}>
          All Electronics Calculators. From Ohm&apos;s Law to Complex
          Circuits.{" "}
        </h1>
        <p className={paragraph}>
          Welcome to the ultimate collection of{" "}
          <strong>electronics calculators</strong>, your one-stop toolbox for
          every circuit calculation youll ever need! Whether you&apos;re
          building, repairing, or studying, these tools will help you master
          every formula from the <strong>Ohm&apos;s Law calculator</strong> ,
          <strong>resistor equivalent calculator</strong> , and{" "}
          <strong>resistor color code calculator</strong> , to advanced tools
          like <strong>LC resonance</strong>, <strong>filters</strong> ,{" "}
          <strong>flyback converter</strong> ,<strong> RLC impedance</strong>{" "}
          and even <strong>PCB trace width estimations</strong> .
        </p>
        <p className={paragraph_bar}>
          You&apos;ll find everything from resistor equivalent circuits (both
          series and parallel) to <strong>voltage divider tools</strong> ,{" "}
          <strong>LED resistor calculators</strong> ,
          <strong>
            capacitor and inductor design tools, frequency/wavelength converters
          </strong>
          ,and much more.
        </p>

        <p className={paragraph_bar}>
          In short, this page brings together the essential utilities for every
          electronics enthusiast, hobbyist, or professional engineer who wants
          to save time and stay precise in circuit analysis. From{" "}
          <strong> RMS calculator</strong> to <strong>NE555 timer tools</strong>{" "}
          , and from <strong>transformer parameters</strong> to{" "}
          <strong>high/low pass filter cutoff frequency</strong>, CircuitSkill
          gives you the power to design like a pro.
        </p>

        <p className={paragraph2}>
          Grab a coffee, start calculating, and enjoy exploring the world of
          electronics
        </p>
        <h2 className={h_2}></h2>
        <div className="flex justify-center">
          <Input
            className="w-full max-w-[500px] my-5 md:my-[50px]"
            placeholder="search by name "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          variant="ghost"
          className="w-full underline my-3"
          onClick={() => {
            handleDownload(`allformula.pdf`);
          }}
        >
          <DownloadIcon /> Download all formula.{" "}
        </Button>
        <Separator className="my-5" />
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 mb-24 w-full">
        {filteredDataCalculation.map((data, index) => (
          <button
            key={data.id}
            type="button"
            onClick={() => openCalculation(data.id)}
            className="group flex min-h-24 w-full cursor-pointer items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-emerald-50">
              <Image
                src={data.icon}
                width={44}
                height={44}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-slate-800 group-hover:text-emerald-800">
                {data.name.replace(/:\s*$/, "")}
              </span>
              <span className="mt-1 block line-clamp-2 text-sm text-slate-500">
                {data.description}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
          </button>
        ))}
      </div>
    </div>
  );
}
