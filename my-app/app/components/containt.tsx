"use client";
import { useToast } from "@/components/hooks/use-toast";
import { CircuitBoardIcon, DownloadIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { useAuth } from "../auth/context/AuthContext";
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
import { component } from "../clientComponent/selectTab";
import {
  h_1,
  paragraph,
  paragraph2,
  paragraph_bar,
  text_container,
} from "../constKey/constKey";

export default function Containt() {
  const router = useRouter();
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
    data.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const openComponent = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/component/resistance");

        break;
      case 1:
        router.push("/component/transistor");
        break;
      case 2:
        router.push("/component/capacitor");
        break;
      case 3:
        router.push("/component/diode");
        break;
      case 4:
        router.push("/component/thyristor");
        break;
      case 5:
        router.push("/component/inductor");
        break;
      case 6:
        router.push("/component/optoCoupler");
        break;
      case 7:
        router.push("/component/regulator");
        break;
      case 8:
        router.push("/component/hallSensor");
        break;
      case 9:
        router.push("/component/diac");
        break;
      case 10:
        router.push("/component/transformer");
        break;
      case 11:
        router.push("/component/ceramic-resonator");
        break;
      case 12:
        router.push("/component/relay");
        break;
      case 13:
        router.push("/component/fuse");
        break;
      case 14:
        router.push("/component/electret-micro");
        break;
      case 15:
        router.push("/component/quartz");
        break;
      case 16:
        router.push("/component/NE555");
        break;
      case 17:
        router.push("/component/tl494");
        break;
      case 18:
        router.push("/component/tda2822");
        break;
      case 19:
        router.push("/component/lm386");
        break;
      case 20:
        router.push("/component/tda3886");
        break;
      case 21:
        router.push("/component/serie74hcxx");
        break;
      case 22:
        router.push("/component/op-amp");
        break;
      case 23:
        router.push("/component/arduino");
        break;

      default:
        break;
    }
  };

  return (
    <div>
      <div className={text_container}>
        <h1 className={h_1}>
          From resistors to modules: explore the core of electronic components
        </h1>
        <p className={paragraph}>
          Dive into our comprehensive collection of electronic components,
          covering everything from the most basic resistors and diodes to
          advanced modules that power modern circuits. Each component is clearly
          explained to help you understand its function, characteristics, and
          typical applications in real-world designs.
        </p>
        <p className={paragraph_bar}>
          You&apos;ll also explore the roles of capacitors, inductors, and
          control devices such as the DIAC, thyristor, optocoupler, and the
          iconic NE555 timer IC, the cornerstone of countless oscillators, pulse
          generators, and timing systems.
        </p>
        <p className={paragraph2}>
          Whether you&apos;re a beginner or an experienced designer, this
          section gives you the solid foundation needed to truly grasp how each
          electronic building block contributes to a complete circuit.
        </p>
      </div>
      <div className="flex justify-center">
        <Input
          className="w-full  max-w-[500px]  my-5 md:my-[50px]"
          placeholder="search by name or category"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <Dialog>
        <DialogTrigger asChild className="w-full">
          <Button variant="ghost" className="w-full my-5 underline">
            <DownloadIcon /> Download eBooks.
            {!isPro && (
              <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
            )}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-center">Choose PDF.</DialogTitle>
          <div>
            <h2 className="text-2xl font-bold text-center">Choose PDF.</h2>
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
                          alt="Electronics Ebooks"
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
                            title: `Get full access to download`,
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
        {filteredDataComponent.map((data, index) => (
          <div
            key={index}
            className="grid gap-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md w-full cursor-pointer"
            onClick={() => {
              openComponent(index);
            }}
          >
            <div key={index + 4} className="flex justify-end my-2 w-full mx-2">
              {data.isIc && (
                <>
                  <CircuitBoardIcon className="text-green-600 mr-5" />
                </>
              )}
            </div>

            <p
              className="text-center text-gray-600 font-bold mt-2 underline"
              key={index + 1}
            >
              {data.name}.
            </p>

            <div key={index + 2} className="flex justify-center">
              <Image
                src={data.image}
                alt="component img"
                key={index + 3}
                width={700}
                height={700}
              />
            </div>
            <Separator />
          </div>
        ))}
      </div>
    </div>
  );
}
