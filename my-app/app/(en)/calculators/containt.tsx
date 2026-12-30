"use client";
import { useI18n } from "@/app/i18n/client";
import { rich } from "@/app/i18n/translate";
import React, { useEffect, useState } from "react";
import {
  h_1,
  h_2,
  paragraph,
  paragraph2,
  paragraph_bar,
  text_container,
} from "@/app/constKey/constKey";
import { calculationList } from "@/app/clientComponent/selectTab";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MdWorkspacePremium } from "react-icons/md";
import { useAuth } from "@/app/auth/context/AuthContext";
import Link from "next/link";
import { CALCULATOR_ROUTES, COMPONENT_ROUTES } from "@/app/lib/item-routes";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/hooks/use-toast";
import { trackMetaEvent } from "@/app/lib/meta-tracking";

export default function Containt() {
  const { t } = useI18n();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDataCalculation = calculationList.filter((data) =>
    `${data.name} ${t(data.name)}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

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
          {t(
            "All Electronics Calculators. From Ohm's Law to Complex Circuits.",
          )}{" "}
        </h1>
        <p className={paragraph}>
          {rich(
            t(
              "Welcome to the ultimate collection of <0>electronics calculators</0>, your one-stop toolbox for every circuit calculation you'll ever need! Whether you're building, repairing, or studying, these tools will help you master every formula from the <1>Ohm's Law calculator</1>, <2>resistor equivalent calculator</2>, and <3>resistor color code calculator</3>, to advanced tools like <4>LC resonance</4>, <5>filters</5>, <6>flyback converter</6>, <7>RLC impedance</7> and even <8>PCB trace width estimations</8>.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>
        <p className={paragraph_bar}>
          {rich(
            t(
              "You'll find everything from resistor equivalent circuits (both series and parallel) to <0>voltage divider tools</0>, <1>LED resistor calculators</1>, <2>capacitor and inductor design tools, frequency/wavelength converters</2>, and much more.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>

        <p className={paragraph_bar}>
          {rich(
            t(
              "In short, this page brings together the essential utilities for every electronics enthusiast, hobbyist, or professional engineer who wants to save time and stay precise in circuit analysis. From <0>RMS calculator</0> to <1>NE555 timer tools</1>, and from <2>transformer parameters</2> to <3>high/low pass filter cutoff frequency</3>, CircuitSkill gives you the power to design like a pro.",
            ),
            [
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
              (c) => <strong>{c}</strong>,
            ],
          )}
        </p>

        <p className={paragraph2}>
          {t(
            "Grab a coffee, start calculating, and enjoy exploring the world of electronics",
          )}
        </p>
        <h2 className={h_2}></h2>
        <div className="flex justify-center">
          <Input
            className="w-full max-w-[500px] my-5 md:my-[50px]"
            placeholder={t("search by name")}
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
          <DownloadIcon /> {t("Download all formula.")}{" "}
        </Button>
        <Separator className="my-5" />
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 mb-24 w-full">
        {filteredDataCalculation.map((data, index) => (
          <Link
            key={data.id}
            href={CALCULATOR_ROUTES[data.id]}
            className="group flex min-h-24 w-full cursor-pointer items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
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
                {t(data.name).replace(/\s*[:：]\s*$/, "")}
              </span>
              <span className="mt-1 block line-clamp-2 text-sm text-slate-500">
                {t(data.description)}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700" />
          </Link>
        ))}
      </div>
    </div>
  );
}
