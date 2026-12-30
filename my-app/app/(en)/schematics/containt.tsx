"use client";
import { useToast } from "@/components/hooks/use-toast";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/auth/context/AuthContext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/app/auth/firebase/config";
import {
  appName,
  h_1,
  h_2,
  paragraph,
  paragraph_bar,
  schematicsFree,
  text_container,
  textUpgrade,
  textUpgradeSimple,
} from "@/app/constKey/constKey";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { MdWorkspacePremium } from "react-icons/md";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import capture_pro_screen from "@/public/logo/capture_schematicPro.png";

import { Download, StarIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { trackMetaEvent } from "@/app/lib/meta-tracking";
interface Document {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
  desc: string;
}

export default function Containt() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const [categorySelected, setCategorySelected] = useState("");
  const [selectionType, setSelectionType] = useState("");
  const { isPro } = useAuth();
  const schematics = isPro ? schematicsDataPro : schematicsFree;
  useEffect(() => {
    if (!isPro) {
      setSchematicsDataPro([]);
      return;
    }

    getDocs(collection(db, "schema"))
      .then((querySnapshot) => {
        setSchematicsDataPro(
          querySnapshot.docs.map((document) => document.data() as Document),
        );
      })
      .catch((error) => {
        console.error("Could not load Pro schematics:", error);
      });
  }, [isPro]);
  const openSchematics = (
    name: string,
    imgUrl: string,
    desc: string,
    category: string,
  ) => {
    trackMetaEvent("ViewContent");
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    sessionStorage.setItem("transferredCategory", `${category}`);
    router.push(`/schematic/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;

    if (isPro) {
      console.log("user pro!!!");

      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${appName.toLocaleLowerCase()}.jpg`; // Nom du fichier à télécharger
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      toast({
        variant: "default",
        title: `${textUpgrade}`,
      });
    }
  };

  //schematicsDataPro

  const filteredSelectionType = schematics.filter((data) =>
    data.section?.toLowerCase().includes(selectionType.toLowerCase()),
  );

  const filteredSelection = filteredSelectionType.filter((data) =>
    data.category?.toLowerCase().includes(categorySelected.toLowerCase()),
  );
  const filteredDataSchematics = filteredSelection.filter((data) =>
    data.name?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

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
          Electronic Schematics Collection – Explore, Build, and Learn.
        </h1>
        <p className={paragraph}>
          Welcome to the CircuitSkill Electronic Schematics Collection, your
          all-in-one library to explore, understand, and design practical
          electronic circuits. Each schematic is organized by category, so you
          can easily find what you need — whether it&apos;s a charger, an
          amplifier, a detector, a power supply, a LED circuit, a converter, or
          even radio frequency (RF) designs.
        </p>

        <p className={paragraph_bar}>
          Here, you&apos;ll discover a wide range of circuit schematics for
          every level, from simple educational projects to advanced electronic
          designs. Each schematic comes with a{" "}
          <strong>clear explanation</strong> to help you understand the main
          principles behind its operation. And if you want to go deeper, our{" "}
          <strong>AI assistant</strong> is here to provide detailed insights,
          answer your questions, and help you fully master how each circuit
          works.
        </p>
        <h2 className={h_2}>Example Schematics Included</h2>
        <p className={paragraph}>
          Op-amp circuit (Operational Amplifier), for inverter, non-inverter, or
          integrator configurations. <strong> Astable NE555 circuit:</strong>{" "}
          the timeless signal generator and LED blinker.{" "}
          <strong>Battery charger schematic:</strong> safely recharge Li-Ion or
          NiMH batteries. <strong>Boost converter:</strong> efficiently step up
          your voltage source. <strong>Buck converter:</strong> step down
          voltage while keeping efficiency high.{" "}
          <strong>Flyback converter:</strong> the heart of modern switch-mode
          power supplies. <strong>Audio amplifier Class AB :</strong> clear,
          balanced, and powerful sound amplification.{" "}
          <strong>Inverting amplifier:</strong> a great starting point to master
          op-amp behavior. <strong>Integrator circuit:</strong> fundamental in
          analog signal processing. <strong>H-Bridge with transistors:</strong>{" "}
          ideal for controlling motors and bidirectional loads.
        </p>
        <p className={paragraph_bar}>
          Each schematic category has been carefully crafted to be easy to
          understand and ready to use — whether you&apos;re experimenting with
          amplifiers, LED drivers, signal detectors, or power conversion
          circuits.
        </p>

        <p className={paragraph}>
          So dive in, tweak the circuits, and let your creativity flow.
          <strong>Ouff, look for yourself! ⚡</strong>
        </p>
      </div>
      <Separator className="my-5" />
      <div className="flex justify-center">
        <Input
          className="w-full max-w-[500px] my-5 md:my-[50px] "
          placeholder="search by type and Category  "
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="flex w-full min-w-0 justify-center p-4">
        <div className="grid w-full min-w-0 gap-6">
          {/* Section Type */}
          <div className="flex w-full min-w-0 flex-col gap-2">
            <p className="text-sm md:text-lg text-gray-600 font-semibold">
              Type:
            </p>

            <div className="w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain pb-2">
              <ToggleGroup
                type="single"
                variant="outline"
                value={selectionType}
                onValueChange={setSelectionType}
                className="flex w-max min-w-full flex-nowrap justify-start gap-2"
              >
                <ToggleGroupItem
                  value="Main"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Main circuit
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="Application"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Application
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="Focus"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Focus
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          {/* Section Category */}
          <div className="flex w-full min-w-0 flex-col gap-2">
            <p className="text-sm md:text-lg text-gray-600 font-semibold">
              Category:
            </p>

            <div className="w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain pb-2">
              <ToggleGroup
                type="single"
                variant="outline"
                value={categorySelected}
                onValueChange={setCategorySelected}
                className="flex w-max min-w-full flex-nowrap justify-start gap-2"
              >
                <ToggleGroupItem
                  value="charger"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Charger
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="amplifier"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Amplifier
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="detector"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Detector
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="alimentation"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Alim
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="oscillator"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Oscillator
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="led"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Led
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="converter"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Converter
                </ToggleGroupItem>

                <ToggleGroupItem
                  value="radio"
                  className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                >
                  Radio
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
        </div>
      </div>
      <Separator className="mt-5" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 mt-10 mb-24 w-full">
        {filteredDataSchematics.map((data, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md cursor-pointer"
            onClick={() => {
              openSchematics(
                data.name,
                data.imageUrl,
                data.desc,
                data.category,
              );
            }}
          >
            {" "}
            <p className="text-gray-400 font-bold m-2" key={index + 4}>
              {data.section}
            </p>
            <p
              className="text-center font-semibold text-gray-700  underline"
              key={index + 3}
            >
              {data.name}
            </p>
            <div className="flex justify-center p-1" key={index + 5}>
              <Image
                src={data.imageUrl}
                alt="Electronics Schematics"
                className="w-full max-h-[500px]"
                width={2024}
                height={1512}
                key={index + 6}
              />
            </div>
            <div className="flex justify-end mb-2" key={index + 7}>
              <div className="flex items-center gap-2" key={index + 8}>
                <Button variant="ghost" key={index + 9}>
                  <StarIcon className="text-gray-500" key={index + 10} />
                </Button>
                <Button
                  className="mr-4"
                  variant="ghost"
                  onClick={() => {
                    downloadImage(data.imageUrl);
                  }}
                  key={index + 11}
                >
                  <Download className="text-gray-500" key={index + 12} />
                </Button>
              </div>
            </div>
            <Separator />
          </div>
        ))}
      </div>

      {!isPro && (
        <p
          className="text-center  p-4  underline text-emerald-600 font-bold cursor-pointer select-none mb-24"
          onClick={() => {
            toast({
              variant: "default",
              title: `${textUpgradeSimple}`,
            });
          }}
        >
          SEE 228 more.
        </p>
      )}
    </div>
  );
}
