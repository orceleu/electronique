"use client";
import { useI18n } from "@/app/i18n/client";
import { useToast } from "@/components/hooks/use-toast";
import { CircuitBoardIcon, DownloadIcon } from "lucide-react";
import Image from "next/image";
import React, { useRef, useState } from "react";
import { useAuth } from "@/app/auth/context/AuthContext";
import Link from "next/link";
import { COMPONENT_ROUTES } from "@/app/lib/item-routes";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MdWorkspacePremium } from "react-icons/md";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import power_electronic from "@/public/bookCover/power_electronics.png";
import make_electronic from "@/public/bookCover/make_electronics.png";
import electronic_for_dummies from "@/public/bookCover/electronic_for_dummies.png";
import simple_project_at_home from "@/public/bookCover/simple_projet_at_home.png";
import low_power_transmitter from "@/public/bookCover/low_power_transmitter.png";
import arduino_project from "@/public/bookCover/arduino_project.png";
import { component } from "@/app/clientComponent/selectTab";
import {
  h_1,
  paragraph,
  paragraph2,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";

export default function Containt() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const { isPro } = useAuth();
  const books = [
    {
      name: "Power electronics Basics by Yuriy Rozanov.",
      cover: power_electronic,
      namePath: "Power Electronics Basics.pdf",
      pagesNumber: "478 pages",
      mb: "9.8MB",
    },
    {
      name: "Make Electronics Learning by Discovery.",
      cover: make_electronic,
      namePath: "Make Electronics Learning by Discovery by Charles Platt.pdf",
      pagesNumber: "552 pages",
      mb: "10.9MB",
    },
    {
      name: "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.",
      cover: electronic_for_dummies,
      namePath:
        "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.pdf",
      pagesNumber: "443 pages",
      mb: "13.1MB",
    },
    {
      name: "Simple Projects, You Can Make At Home",
      cover: simple_project_at_home,
      namePath: "Simple Projects, You Can Make At Home.pdf",
      pagesNumber: "302 pages",
      mb: "20.5MB",
    },
    {
      name: "Build Your Own Low-Power Transmitters Projects for the Electronics Experimenter by Rudolf F. Graf and William Sheets.",
      cover: low_power_transmitter,
      namePath: "Build Your Own Low-Power Transmitters.pdf",
      pagesNumber: "305 pages",
      mb: "9.9MB",
    },
    {
      name: "Arduino Project Handbook 25 Practical Projects To Get You Started.",
      cover: arduino_project,
      namePath:
        "Arduino Project Handbook 25 Practical Projects To Get You Started By Mark Geddes.pdf",
      pagesNumber: "275 pages",
      mb: "13.8MB",
    },
  ];
  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };
  const filteredDataComponent = component.filter((data) =>
    `${data.name} ${t(data.name)}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  return (
    <div>
      <div className={text_container}>
        <h1 className={h_1}>
          {t(
            "From resistors to modules: explore the core of electronic components",
          )}
        </h1>
        <p className={paragraph}>
          {t(
            "Dive into our comprehensive collection of electronic components, covering everything from the most basic resistors and diodes to advanced modules that power modern circuits. Each component is clearly explained to help you understand its function, characteristics, and typical applications in real-world designs.",
          )}
        </p>
        <p className={paragraph_bar}>
          {t(
            "You'll also explore the roles of capacitors, inductors, and control devices such as the DIAC, thyristor, optocoupler, and the iconic NE555 timer IC, the cornerstone of countless oscillators, pulse generators, and timing systems.",
          )}
        </p>
        <p className={paragraph2}>
          {t(
            "Whether you're a beginner or an experienced designer, this section gives you the solid foundation needed to truly grasp how each electronic building block contributes to a complete circuit.",
          )}
        </p>
      </div>
      <div className="flex justify-center">
        <Input
          className="w-full  max-w-[500px]  my-5 md:my-[50px]"
          placeholder={t("search by name or category")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <Dialog>
        <DialogTrigger asChild className="w-full">
          <Button variant="ghost" className="w-full my-5 underline">
            <DownloadIcon /> {t("Download eBooks.")}
            {!isPro && (
              <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
            )}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-center">{t("Choose PDF.")}</DialogTitle>
          <div>
            <h2 className="text-2xl font-bold text-center">
              {t("Choose PDF.")}
            </h2>
            <ScrollArea className="h-[400px]">
              <div className="grid grid-cols-2 gap-3 my-5 ">
                {books.map((data, i) => (
                  <div key={i}>
                    {" "}
                    <div className="flex justify-center" key={i + 1}>
                      <div key={i + 2}>
                        <p className="text-center" key={i + 3}>
                          {data.name}
                        </p>
                        <Image
                          src={data.cover}
                          alt={t("Electronics Ebooks")}
                          key={i + 4}
                        />
                      </div>
                    </div>
                    <Button
                      key={i + 5}
                      className="w-full bg-green-100 mt-5"
                      variant="ghost"
                      onClick={() => {
                        if (isPro) {
                          handleDownload(`${data.namePath}`);
                        } else {
                          toast({
                            variant: "default",
                            title: t("Get full access to download"),
                          });
                        }
                      }}
                    >
                      <DownloadIcon key={i + 6} /> {data.pagesNumber} {data.mb}.
                    </Button>{" "}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>
      <Separator className="my-5" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-24">
        {filteredDataComponent.map((data) => (
          <Link
            key={data.name}
            href={COMPONENT_ROUTES[component.indexOf(data)]}
            className="grid w-full gap-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex justify-end my-2 w-full mx-2">
              {data.isIc && (
                <CircuitBoardIcon className="text-green-600 me-5" />
              )}
            </div>
            <p className="text-center text-gray-600 font-bold mt-2 underline">
              {t(data.name)}
            </p>
            <div className="flex justify-center">
              <Image
                src={data.image}
                alt={t(data.name)}
                width={700}
                height={700}
              />
            </div>
            <Separator />
          </Link>
        ))}
      </div>
    </div>
  );
}
