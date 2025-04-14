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

export default function EBooksPub() {
  const { toast } = useToast();
  const { isPro } = useAuth();
  const books = [
    {
      name: "Power electronics Basics by Yuriy Rozanov.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "478 pages",
      mb: "9.78MB",
    },
    {
      name: "Make Electronics Learning by Discovery.",
      cover: make_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "552 pages",
      mb: "10.9MB",
    },
    {
      name: "apprendre l'electronique by Orcel euler.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "",
      mb: "",
    },
    {
      name: "apprendre l'electronique by Orcel euler.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "",
      mb: "",
    },
    {
      name: "apprendre l'electronique by Orcel euler.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "",
      mb: "",
    },
    {
      name: "apprendre l'electronique by Orcel euler.",
      cover: power_electronic,
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "",
      mb: "",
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
      <Dialog>
        <DialogTrigger asChild className="w-full">
          <Button variant="ghost" className="w-full underline text-emerald-500">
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
                  <div key={i}>
                    {" "}
                    <div className="flex justify-center" key={i + 1}>
                      <div key={i + 2}>
                        <p className="text-center" key={i + 3}>
                          {data.name}
                        </p>
                        <Image src={data.cover} alt="" key={i + 4} />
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
    </div>
  );
}
