"use client";
import React, { useState } from "react";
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
import { DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/hooks/use-toast";

export default function Containt() {
  const router = useRouter();
  const { isPro, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const filteredDataCalculation = calculationList.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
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
        <h2 className={h_2}>Ouff, finally done!</h2>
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
            if (isPro) {
              handleDownload(`allformula.pdf`);
            } else {
              toast({
                variant: "default",
                title: `Get full access to download`,
              });
            }
          }}
        >
          <DownloadIcon /> Download all formula.{" "}
          {!isPro && (
            <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
          )}
        </Button>
        <Separator className="my-5" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-5 mb-24  w-full">
        {filteredDataCalculation.map((data, index) => (
          <div key={index} className="grid   w-full">
            <div
              className="flex bg-slate-500 justify-between rounded-md w-full hover:bg-slate-400 cursor-pointer"
              onClick={() => {
                openCalculation(data.id);
                console.log(index);
              }}
              key={index + 1}
            >
              {" "}
              <Image
                src={data.icon}
                width={100}
                height={100}
                alt="Electronics Calculations"
                className="rounded-md"
                key={index + 2}
              />
              <div className="flex  mx-auto my-auto p-2" key={index + 3}>
                <div>
                  {" "}
                  <h2
                    className="text-white font-semibold md:text-xl hover:underline select-none"
                    key={index + 4}
                  >
                    {data.name}
                  </h2>
                  <p
                    className="text-gray-200 text-[12px] select-none "
                    key={index + 5}
                  >
                    {data.description}
                  </p>
                </div>
              </div>
              {data.pro && (
                <>
                  {!isPro && (
                    <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
