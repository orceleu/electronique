"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
type ContentItem = {
  name: string;
  link: string;
  image: string;
  desc: string;
  addedAt: string;
};

export default function NewContentAdded() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;
  const newContents: ContentItem[] = [
    {
      name: "LED Series Resistor Calculator",
      link: "/calc/led-resistor",
      image: "/calculator_ledresistor.png",
      desc: "Calculate the correct resistor value to safely power a LED.",
      addedAt: "2025-07-27T08:15:00Z",
    },

    {
      name: "The Operational Amplifier (Op-Amp): A Pillar of Electronics",
      link: "/component/op-amp",
      image: "/componentOpen/opampdiagram.png",
      desc: "Learn how op-amps work, their common configurations, and how to use them in real-world analog circuits..",
      addedAt: "2025-07-24T14:30:00Z",
    },
  ];

  function timeSince(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

    if (seconds < 60) return rtf.format(-Math.floor(seconds), "second");
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return rtf.format(-minutes, "minutes");
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return rtf.format(-hours, "hours");
    const days = Math.floor(hours / 24);
    if (days < 30) return rtf.format(-days, "days");
    const months = Math.floor(days / 30);
    return rtf.format(-months, "month");
  }

  return (
    <div className="fixed top-4 left-4 z-50 bg-emerald-300 text-black px-4 py-2 rounded-xl shadow-lg flex items-center space-x-3 animate-pulse">
      <span className="text-sm font-medium">
        🔔{" "}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="link" className="text-emerald-600 font-bold">
              Updated with new content! (2)
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle className="text-center">New content(2) </DialogTitle>
            <div>
              <div className="w-full   bg-white ">
                <ScrollArea className="h-[400px]">
                  <div className="grid grid-cols-1 md:grid-cols-2  gap-6 p-4">
                    {newContents.map((item, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-2xl overflow-hidden transition-transform hover:scale-[1.02]"
                      >
                        <Link href={item.link}>
                          <p className="text-xs text-gray-400 my-2">
                            Added {timeSince(item.addedAt)}
                          </p>
                          <div className="relative w-full h-48">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="text-lg font-semibold text-emerald-600 hover:underline">
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </span>
      <button onClick={() => setVisible(false)} aria-label="Fermer l'annonce">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
