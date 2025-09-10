"use client";
import { useToast } from "@/components/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DownloadIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import { useAuth } from "../auth/context/AuthContext";
import power_electronic from "@/public/bookCover/power_electronics.png";
import make_electronic from "@/public/bookCover/make_electronics.png";
import electronic_for_dummies from "@/public/bookCover/electronic_for_dummies.png";
import simple_project_at_home from "@/public/bookCover/simple_projet_at_home.png";
import low_power_transmitter from "@/public/bookCover/low_power_transmitter.png";
import arduino_project from "@/public/bookCover/arduino_project.png";
import { textUpgrade } from "../constKey/constKey";

export default function EBooksPub() {
  const { toast } = useToast();
  const { isPro } = useAuth();
  const booksPreview = [
    {
      name: "Power electronics Basics by Yuriy Rozanov.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "478 pages",
      mb: "9.8MB",
    },
    {
      name: "Make Electronics Learning by Discovery.",
      cover: make_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "552 pages",
      mb: "10.9MB",
    },
    {
      name: "Arduino Project Handbook 25 Practical Projects To Get You Started.",
      cover: arduino_project,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "275 pages",
      mb: "13.8MB",
    },
  ];

  const books = [
    {
      name: "Power electronics Basics by Yuriy Rozanov.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "478 pages",
      mb: "9.8MB",
    },
    {
      name: "Make Electronics Learning by Discovery.",
      cover: make_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "552 pages",
      mb: "10.9MB",
    },
    {
      name: "Electronics Projects for Dummies by Earl Boysen and Nancy Muir.",
      cover: electronic_for_dummies,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "443 pages",
      mb: "13.1MB",
    },
    {
      name: "Simple Projects, You Can Make At Home",
      cover: simple_project_at_home,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "302 pages",
      mb: "20.5MB",
    },
    {
      name: "Build Your Own Low-Power Transmitters Projects for the Electronics Experimenter by Rudolf F. Graf and William Sheets.",
      cover: low_power_transmitter,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "305 pages",
      mb: "9.9MB",
    },
    {
      name: "Arduino Project Handbook 25 Practical Projects To Get You Started.",
      cover: arduino_project,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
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
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 my-3">
        {booksPreview.map((book, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* L'image de couverture du livre */}
            <Image
              src={book.cover}
              alt={book.name}
              key={index + 4}
              className=" w-[50px] h-[70px]"
            />
          </div>
        ))}
      </div>
      <Dialog>
        <DialogTrigger asChild className="w-full">
          <Button
            variant="outline"
            className="w-full underline font-bold text-emerald-500"
          >
            See all eBooks.
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle className="text-center">Download 6 PDF.</DialogTitle>
          <div>
            <h2 className="text-2xl font-bold text-center">Choose PDF.</h2>
            <ScrollArea className="h-[400px]">
              <div className="grid grid-cols-2 gap-3 my-5 ">
                {books.map((data, i) => (
                  <div key={i} className="my-4">
                    {" "}
                    <div className="flex justify-center" key={i + 1}>
                      <div key={i + 2}>
                        <p
                          className="text-center text-emerald-600 font-semibold"
                          key={i + 3}
                        >
                          {data.name}
                        </p>
                        <Image
                          src={data.cover}
                          alt=""
                          key={i + 4}
                          className=" mt-4"
                        />
                      </div>
                    </div>
                    <Button
                      key={i + 5}
                      className="w-full bg-green-100"
                      variant="ghost"
                      onClick={() => {
                        if (isPro) {
                          handleDownload(`${data.namePath}`);
                        } else {
                          toast({
                            variant: "default",
                            title: `${textUpgrade}`,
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
    </div>
  );
}
