"use client";
import { useI18n } from "@/app/i18n/client";
import { msg } from "@/app/i18n/translate";
import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { CALCULATOR_ROUTES, COMPONENT_ROUTES } from "@/app/lib/item-routes";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import colortov from "@/public/calculator_color_to_r.png";
import rtocolor from "@/public/calculator_logo_r_to_color.png";
import resistancemontage from "@/public/calculator_resistanceserieparr.png";
import resistivity from "@/public/calculator_resistivite.png";
import diviseurtension from "@/public/calculator_diviseur_de_tension.png";
import ohmslaw from "@/public/calculator_urip.png";
import pcb_trace from "@/public/pcb_trace.png";
import calc_cross_over from "@/public/calc_cross_over.png";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  ArrowRight,
  CircuitBoardIcon,
  Download,
  DownloadIcon,
  File,
  PlusIcon,
  Share2Icon,
  StarIcon,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import dropVoltage from "@/public/calculator_drop_voltage.png";
import serieParrCapacitor from "@/public/calculator_condensatorserrieparr.png";
import acDcPower from "@/public/calculator_puisssance_ac_dc.png";
import deltastar from "@/public/calculator_deltastar.png";
import ledresistor from "@/public/calculator_ledresistor.png";
import resistanceImg from "@/public/component_all_resistance.png";
import inductor from "@/public/calculator_inducteur.png";
import resonance from "@/public/calculator_resonance_lc.png";
import batterytime from "@/public/calculator_batterytime.png";
import highlowpassfilter from "@/public/calculator_filtre.png";
import ceramicvalue from "@/public/calculator_ceramic_cap.png";
import ne555calc from "@/public/calculator_555.png";
import lcImp from "@/public/calculator_xlc.png";
import rlcImp from "@/public/calculator_xrlc.png";
import transfo from "@/public/calculator_tranfo.png";
import rctime from "@/public/calculator_time_c.png";
import rms from "@/public/calculator_tension_rms.png";
import electroniqueImg from "@/public/electrolabimglab.jpg";
import piattenuator from "@/public/calculateur_attenuateur_pi.png";
import capacitorconception from "@/public/calculator_condensator_concp.png";
import dbcalculator from "@/public/calculator_db.png";
import startodelta from "@/public/calculator_stardelta.png";
import frequence from "@/public/calculator_frequence.png";
import comp_all_reg from "@/public/component_all_regulator.png";
import comp_all_quartz from "@/public/component_all_quartz.png";
import comp_all_resonator from "@/public/component_all_ceramic_resonator.png";
import comp_all_diac from "@/public/component_all_diac.png";
import comp_all_bobine from "@/public/component_all_inductor.png";
import comp_all_opto from "@/public/component_all_optocoupler.png";
import comp_hall_effect from "@/public/componentt_effet_hall.png";
import comp_tl494 from "@/public/tl494.png";
import comp_tda2822 from "@/public/tda2822.png";
import comp_lm386 from "@/public/lm386.png";
import comp_tda3886 from "@/public/tda3886.png";
import comp_74hc from "@/public/74hcxx.png";
import comp_diac from "@/public/component_diac.png";
import comp_tranformer from "@/public/component_transfo.png";
import comp_fuse from "@/public/component_fusible.png";
import comp_relay from "@/public/component_relais.png";
import comp_micro from "@/public/component_micro.png";
import comp_quartz from "@/public/component_quartz.png";
import comp_ceramic from "@/public/component_ceramique.png";
import comp_diode_v from "@/public/component_diode_varicaap.png";
import comp_ne555 from "@/public/component_ne555.png";
import comp_photo_diode from "@/public/component_photo_diode.png";
import comp_photo_transistor from "@/public/component_photo_transistor.png";
import comp_photo_resistance from "@/public/component_photo_resistance.png";
import comp_diode_zener from "@/public/component_diode_zener.png";
import comp_thyristor from "@/public/component_thyristor.png";
import comp_mov from "@/public/component_mov.png";
import comp_all_capacitor from "@/public/component_all_capacitor.png";
import comp_all_transistor from "@/public/component_all_transistor.png";
import power_electronic from "@/public/bookCover/power_electronics.png";
import make_electronic from "@/public/bookCover/make_electronics.png";
import capt from "@/public/logo/capture_schematicPro.png";
import comp_diode from "@/public/component_diode.png";
import comp_all_diode from "@/public/component_all_diode.png";
import comp_all_comp from "@/public/component_all_comparator.png";
import comp_all_arduino from "@/public/component_all_arduino.png";
import inductanceserieparr from "@/public/calculator_inductance_serie_parral.png";
import { useToast } from "@/components/hooks/use-toast";
import { useAuth } from "../auth/context/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import electronic_for_dummies from "@/public/bookCover/electronic_for_dummies.png";
import simple_project_at_home from "@/public/bookCover/simple_projet_at_home.png";
import low_power_transmitter from "@/public/bookCover/low_power_transmitter.png";
import arduino_project from "@/public/bookCover/arduino_project.png";
import {
  schematicsFree,
  textUpgrade,
  textUpgradeSimple,
} from "../constKey/constKey";
import { FaChessKing } from "react-icons/fa6";
import { MdFavorite, MdWorkspacePremium } from "react-icons/md";
import boost from "@/public/calc_boost_converter.png";
import flyback from "@/public/calc_flyback_conv.png";
import dipole from "@/public/calc_dipole.png";
import ElectronicsCoursePage from "@/app/(en)/courses/videos/LandingPageVido";
import { trackMetaEvent } from "../lib/meta-tracking";
export const calculationList = [
  {
    id: 1,
    icon: piattenuator,
    name: msg("FILTERS:"),
    description: msg(
      "Filters—they just need a tiny bit of precision, but the result? Pure signal bliss.",
    ),
    pro: true,
  },
  {
    id: 2,
    icon: resonance,
    name: msg("LC resonance:"),
    description: msg(
      "LC isn’t just a sandwich—it’s the perfect dance between inductance and capacitance.",
    ),
    pro: true,
  },
  {
    id: 3,
    icon: boost,
    name: msg("Boost/buck converter calculator:"),
    description: msg(
      "Need more power or a bit less? This calculator knows when to pump it up or tone it down.",
    ),
    pro: true,
  },
  {
    id: 4,
    icon: flyback,
    name: msg("Flyback converter:"),
    description: msg(
      "The flyback is like the ninja of power supplies—fast, efficient, and a little mysterious.",
    ),
    pro: true,
  },
  {
    id: 5,
    icon: dipole,
    name: msg("Dipole antenna:"),
    description: msg(
      "Want to be heard loud and clear? This calculator helps you stretch that antenna like a pro.",
    ),
    pro: true,
  },
  {
    id: 6,
    icon: pcb_trace,
    name: msg("PCB trace width:"),
    description: msg(
      "Designing PCBs? This calculator helps you determine the ideal trace width for your board.",
    ),
    pro: true,
  },
  {
    id: 7,
    icon: calc_cross_over,
    name: msg("Crossover calculator :"),
    description: msg(
      "This speaker crossover calculator will help you design a set of amazing sounding speakers.",
    ),
    pro: true,
  },
  {
    id: 8,
    icon: colortov,
    name: msg("Resistor Color Code → Value:"),
    description: msg("Instantly find the resistor value from its color bands."),
    pro: false,
  },
  {
    id: 9,
    icon: rtocolor,
    name: msg("Value → Resistor Color Code:"),
    description: msg("Get the color bands for any resistor value."),
    pro: false,
  },
  {
    id: 10,
    icon: resistancemontage,
    name: msg("Resistance serie/parallel:"),
    description: msg("Combine resistors and get the total resistance."),
    pro: false,
  },
  {
    id: 11,
    icon: resistivity,
    name: msg("Resistivity:"),
    description: msg(
      "Compute resistance based on material and wire dimensions.",
    ),
    pro: false,
  },
  {
    id: 12,
    icon: diviseurtension,
    name: msg("Voltage divider:"),
    description: msg("Calculate output voltage in a classic divider setup."),
    pro: false,
  },
  {
    id: 13,
    icon: ohmslaw,
    name: msg("Ohm’s Law:"),
    description: msg("Easily relate voltage, current,power and resistance."),
    pro: false,
  },
  {
    id: 14,
    icon: dropVoltage,
    name: msg("Voltage Drop in a Conductor:"),
    description: msg("Find how much voltage is lost along a wire."),
    pro: false,
  },
  {
    id: 15,
    icon: ledresistor,
    name: msg("LED Resistor Calculator:"),
    description: msg("Find the right resistor for your LED safely."),
    pro: false,
  },
  {
    id: 16,
    icon: serieParrCapacitor,
    name: msg("Series/Parallel Capacitors:"),
    description: msg("Combine capacitors and get the total capacitance."),
    pro: false,
  },
  {
    id: 17,
    icon: ceramicvalue,
    name: msg("Ceramic Capacitor Value:"),
    description: msg("Decode the value printed on ceramic caps."),
    pro: false,
  },
  {
    id: 18,
    icon: capacitorconception,
    name: msg("Capacitor Design Tool:"),
    description: msg("Design a capacitor based on specs and materials."),
    pro: false,
  },
  {
    id: 19,
    icon: deltastar,
    name: msg("Delta → Star Converter:"),
    description: msg("Convert a triangle connection to a star."),
    pro: false,
  },
  {
    id: 20,
    icon: startodelta,
    name: msg("Star → Delta Converter:"),
    description: msg("Convert a star connection to a triangle."),
    pro: false,
  },
  {
    id: 21,
    icon: inductor,
    name: msg("Inductor Design Tool:"),
    description: msg("Design an inductor based on core and winding specs."),
    pro: false,
  },
  {
    id: 22,
    icon: inductanceserieparr,
    name: msg("Series/Parallel Inductors:"),
    description: msg("Combine inductors and get the total inductance."),
    pro: false,
  },

  {
    id: 23,
    icon: highlowpassfilter,
    name: msg("High/low pass filter:"),
    description: msg("compute cuttoff frequency/decibel & out voltage."),
    pro: false,
  },

  {
    id: 24,
    icon: lcImp,
    name: msg("Impedance L,C:"),
    description: msg("Calculate impedance in L or C circuits."),
    pro: false,
  },

  {
    id: 25,
    icon: rlcImp,
    name: msg("Impedance RLC:"),
    description: msg("Analyze impedance in full RLC circuits."),
    pro: false,
  },
  {
    id: 26,
    icon: transfo,
    name: msg("Transformer Parameters:"),
    description: msg("Calculate voltage, turns ratio, for transformers."),
    pro: false,
  },
  {
    id: 27,
    icon: ne555calc,
    name: msg("NE555 Calculator:"),
    description: msg("compute R/C Ne555."),
    pro: false,
  },

  {
    id: 28,
    icon: rctime,
    name: msg("RC Time Constant:"),
    description: msg("Quickly find charge/discharge times."),
    pro: false,
  },
  {
    id: 29,
    icon: frequence,
    name: msg("Frequency / Wavelength:"),
    description: msg("Convert between frequency and wavelength."),
    pro: false,
  },
  {
    id: 30,
    icon: rms,
    name: msg("RMS calculator:"),
    description: msg(
      "Calculate Root Mean Square values for voltage or current.",
    ),
    pro: false,
  },

  {
    id: 31,
    icon: batterytime,
    name: msg("Battery Time Left:"),
    description: msg("Estimate how long your battery will last."),
    pro: false,
  },
  {
    id: 32,
    icon: dbcalculator,
    name: msg("Decibel calculator:"),
    description: msg("Convert between dB and power or voltage ratios."),
    pro: false,
  },
  {
    id: 33,
    icon: acDcPower,
    name: msg("Power factor calculator:"),
    description: msg(
      "Use our Power Factor Calculator to quickly determine all key AC power parameters",
    ),
    pro: false,
  },
];
export const component = [
  {
    name: msg("Resistor"),
    image: resistanceImg,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("Transistor"),
    image: comp_all_transistor,
    isIc: false,
    forPro: false,
    category: "transistor",
  },
  {
    name: msg("Capacitor"),
    image: comp_all_capacitor,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("Diode"),
    image: comp_all_diode,
    isIc: false,
    forPro: false,
    category: "sensor/diode",
  },

  {
    name: msg("thyristor"),
    image: comp_thyristor,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("inductor"),
    image: comp_all_bobine,
    isIc: false,
    forPro: false,
    category: "",
  },

  {
    name: msg("optocoupler"),
    image: comp_all_opto,
    isIc: false,
    forPro: false,
    category: "",
  },

  {
    name: msg("regulator"),
    image: comp_all_reg,
    isIc: false,
    forPro: false,
    category: "IC",
  },

  {
    name: msg("hall effect sensor"),
    image: comp_hall_effect,
    isIc: false,
    forPro: false,
    category: "sensor",
  },
  {
    name: msg("diac"),
    image: comp_all_diac,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("transformer"),
    image: comp_tranformer,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("ceramic resonator"),
    image: comp_all_resonator,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("relay"),
    image: comp_relay,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("fuse"),
    image: comp_fuse,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("micro electret"),
    image: comp_micro,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("quartz"),
    image: comp_all_quartz,
    isIc: false,
    forPro: false,
    category: "",
  },
  {
    name: msg("NE555"),
    image: comp_ne555,
    isIc: true,
    forPro: false,
    category: "IC",
  },
  {
    name: msg("TL494"),
    image: comp_tl494,
    isIc: true,
    forPro: false,
    category: "IC/PWM",
  },
  {
    name: msg("TDA2822"),
    image: comp_tda2822,
    isIc: true,
    forPro: false,
    category: "IC/audio",
  },
  {
    name: msg("LM386"),
    image: comp_lm386,
    isIc: true,
    forPro: false,
    category: "IC/audio",
  },
  {
    name: msg("TDA3886"),
    image: comp_tda3886,
    isIc: true,
    forPro: false,
    category: "IC/audio",
  },
  {
    name: msg("serie 74HCXX"),
    image: comp_74hc,
    isIc: true,
    forPro: false,
    category: "IC/TTL",
  },
  {
    name: msg("OP amp"),
    image: comp_all_comp,
    isIc: true,
    forPro: true,
    category: "amplifier",
  },
  {
    name: msg("Arduino"),
    image: comp_all_arduino,
    isIc: true,
    forPro: false,
    category: "module",
  },
];

export default function SelectTab() {
  const { t } = useI18n();
  const router = useRouter();
  const { toast } = useToast();
  const { isPro } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [categorySelected, setCategorySelected] = useState("");
  const [selectionType, setSelectionType] = useState("");
  const [tableSelection, setTableSelection] = useState("");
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
      namePath: "APPRENDRE LELECTRONIQUE.pdf",
      pagesNumber: "275 pages",
      mb: "13.8MB",
    },
  ];

  const openSchematics = (name: string, imgUrl: string, desc: string) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    router.push(`/schematic/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;

    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "circuitskills.jpg"; // Nom du fichier à télécharger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }; /* else {
      toast({
        variant: "default",
        title: `Get full access to download`,
      });
    
  };*/

  useEffect(() => {
    const selectedTabSaved = sessionStorage.getItem("tab");
    if (!selectedTabSaved) {
      sessionStorage.setItem("tab", "Schematics");
      setTableSelection("Schematics");
    } else {
      setTableSelection(selectedTabSaved);
      console.log(selectedTabSaved);
    }
  }, []);
  // Fonction pour filtrer les données
  const filteredDataCalculation = calculationList.filter((data) =>
    `${data.name} ${t(data.name)}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  const filteredSelectionType = schematicsFree.filter((data) =>
    data.section.toLowerCase().includes(selectionType.toLowerCase()),
  );

  const filteredSelection = filteredSelectionType.filter((data) =>
    data.category.toLowerCase().includes(categorySelected.toLowerCase()),
  );
  const filteredDataSchematics = filteredSelection.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const filteredDataComponent = component.filter((data) =>
    `${data.name} ${t(data.name)}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );
  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };
  return (
    <div className="flex min-w-0 justify-center px-3 md:px-[100px]">
      {tableSelection && (
        <Tabs defaultValue={tableSelection} className="mt-5 w-full min-w-0">
          {/* ==================== TABS NAVIGATION ==================== */}
          <div className="flex w-full justify-center rounded-lg bg-gray-700 px-2 py-2">
            <TabsList className="grid h-auto w-full max-w-[640px] grid-cols-4 gap-1 bg-transparent p-1">
              <TabsTrigger
                className="h-10 rounded-md px-1 text-[11px] font-semibold text-white transition-colors hover:bg-gray-600 data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-sm sm:px-2 sm:text-sm"
                value="Calculator"
                onClick={() => {
                  trackMetaEvent("ViewContent");
                  sessionStorage.setItem("tab", "Calculator");
                }}
              >
                {t("Tools")}
              </TabsTrigger>

              <TabsTrigger
                className="h-10 rounded-md px-1 text-[11px] font-semibold text-white transition-colors hover:bg-gray-600 data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-sm sm:px-2 sm:text-sm"
                value="Schematics"
                onClick={() => {
                  trackMetaEvent("ViewContent");
                  sessionStorage.setItem("tab", "Schematics");
                }}
              >
                {t("Schematics")}
              </TabsTrigger>

              <TabsTrigger
                className="h-10 rounded-md px-1 text-[11px] font-semibold text-white transition-colors hover:bg-gray-600 data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-sm sm:px-2 sm:text-sm"
                value="Component"
                onClick={() => {
                  trackMetaEvent("ViewContent");
                  sessionStorage.setItem("tab", "Component");
                }}
              >
                {t("Components")}
              </TabsTrigger>

              <TabsTrigger
                className="h-10 rounded-md px-1 text-[11px] font-semibold text-white transition-colors hover:bg-gray-600 data-[state=active]:bg-white data-[state=active]:text-gray-800 data-[state=active]:shadow-sm sm:px-2 sm:text-sm"
                value="Courses"
                onClick={() => {
                  trackMetaEvent("ViewContent");
                  sessionStorage.setItem("tab", "Courses");
                }}
              >
                {t("Courses")}
              </TabsTrigger>
            </TabsList>
          </div>
          {/* ==================== CALCULATOR ==================== */}
          <TabsContent value="Calculator">
            <div className="flex justify-center">
              <Input
                className="w-full max-w-[500px] my-5 md:my-[50px]"
                placeholder={t("search by name")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Separator className="my-5" />

            <Button
              variant="ghost"
              className="w-full underline mb-4 bg-slate-50"
              onClick={() => {
                handleDownload(`allformula.pdf`);
              }}
            >
              <DownloadIcon />
              {t("Download all formula.")}{" "}
            </Button>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 w-full">
              {filteredDataCalculation.map((data) => (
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

            <br />
            <br />
            <br />
            <br />
            <br />
          </TabsContent>
          {/* ==================== SCHEMATICS ==================== */}
          <TabsContent value="Schematics">
            <div className="flex justify-center">
              <Input
                className="w-full max-w-[500px] my-5 md:my-[50px]"
                placeholder={t("search by type and Category")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex min-w-0 justify-center p-4">
              <div className="grid w-full min-w-0 gap-6">
                {/* Section Type */}
                <div className="flex w-full min-w-0 flex-col gap-2">
                  <p className="text-sm md:text-lg text-gray-600 font-semibold">
                    {t("Type:")}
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
                        {t("Main circuit")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="Application"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Application")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="Focus"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Focus")}
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                </div>

                {/* Section Category */}
                <div className="flex w-full min-w-0 flex-col gap-2">
                  <p className="text-sm md:text-lg text-gray-600 font-semibold">
                    {t("Category:")}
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
                        {t("Charger")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="amplifier"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Amplifier")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="detector"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Detector")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="alimentation"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Alim")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="oscillator"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Oscillator")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="led"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Led")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="converter"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Converter")}
                      </ToggleGroupItem>

                      <ToggleGroupItem
                        value="radio"
                        className="h-10 shrink-0 rounded-md border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-700 shadow-none hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 data-[state=on]:border-emerald-600 data-[state=on]:bg-emerald-50 data-[state=on]:text-emerald-800 focus-visible:ring-emerald-500 md:text-sm"
                      >
                        {t("Radio")}
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-5" />

            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3 md:gap-3 w-full my-5">
              {filteredDataSchematics.map((data, index) => (
                <button
                  key={`${data.name}-${index}`}
                  type="button"
                  onClick={() => {
                    openSchematics(data.name, data.imageUrl, data.desc);
                    trackMetaEvent("ViewContent");
                  }}
                  className="cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <p className="m-2 font-bold text-gray-400">{data.section}</p>
                  <p className="text-center font-semibold text-gray-700 underline">
                    {data.name}
                  </p>
                  <div className="flex justify-center p-1">
                    <Image
                      src={data.imageUrl}
                      title={data.name}
                      alt={`${data.name} | Electronics | Circuitskills`}
                      className="w-full max-h-[500px]"
                      width={500}
                      height={500}
                    />
                  </div>
                  <Separator />
                </button>
              ))}
            </div>

            <br />
            <div className="flex justify-center">
              <Button
                variant={"ghost"}
                className="font-semibold text-emerald-600 bg-slate-50"
                onClick={() => {
                  toast({
                    variant: "default",
                    title: t(textUpgradeSimple),
                  });
                }}
              >
                <PlusIcon />
                {t("See more.")}
              </Button>
            </div>
            <br />
            <br />
            <br />
            <br />
          </TabsContent>
          {/* ==================== COMPONENTS ==================== */}
          <TabsContent value="Component">
            <div className="flex justify-center">
              <Input
                className="w-full max-w-[500px] my-5 md:my-[50px]"
                placeholder={t("search by name")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Separator className="my-5" />

            <Dialog>
              <DialogTrigger asChild className="w-full">
                <Button
                  variant="ghost"
                  className="w-full underline bg-slate-50"
                >
                  <DownloadIcon />
                  {t("Download eBooks.")}{" "}
                  {!isPro && (
                    <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
                  )}
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogTitle className="text-center">
                  {t("Download 6 PDF.")}
                </DialogTitle>

                <div>
                  <h2 className="text-2xl font-bold text-center">
                    {t("Choose PDF.")}
                  </h2>

                  <ScrollArea className="h-[400px]">
                    <div className="grid grid-cols-2 gap-3 my-5">
                      {books.map((data, i) => (
                        <div key={i}>
                          <div className="flex justify-center">
                            <div>
                              <p className="text-center">{data.name}</p>

                              <Image
                                src={data.cover}
                                alt={t("Electronics Ebooks")}
                              />
                            </div>
                          </div>

                          <Button
                            className="w-full bg-green-100"
                            variant="ghost"
                            onClick={() => {
                              if (isPro) {
                                handleDownload(`${data.namePath}`);
                              } else {
                                toast({
                                  variant: "default",
                                  title: t(textUpgrade),
                                });
                              }
                            }}
                          >
                            <DownloadIcon />
                            {data.pagesNumber} {data.mb}.
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </DialogContent>
            </Dialog>

            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3 mt-5">
              {filteredDataComponent.map((data) => (
                <Link
                  key={data.name}
                  href={COMPONENT_ROUTES[component.indexOf(data)]}
                  className="grid w-full cursor-pointer gap-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="mx-2 my-2 flex w-full justify-end">
                    {data.isIc && (
                      <CircuitBoardIcon className="mr-5 text-green-600" />
                    )}
                  </div>

                  <p className="my-2 text-center font-bold text-gray-600">
                    {t(data.name)}
                  </p>

                  <div className="flex justify-center">
                    <Image
                      src={data.image}
                      alt={t(data.name)}
                      width={700}
                      height={700}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <Separator />
                </Link>
              ))}
            </div>
          </TabsContent>
          {/* ==================== COURSES ==================== */}
          <TabsContent value="Courses">
            <ElectronicsCoursePage />

            <br />
            <br />
            <br />
          </TabsContent>{" "}
          <Separator />
        </Tabs>
      )}
    </div>
  );
}

/*
 <div className="flex justify-center gap-3 my-5 ">
              <Button
                className="w-full underline"
                variant="ghost"
                onClick={() => {
                  if (isPro) {
                    toast({
                      variant: "default",
                      title: `all formula must be download`,
                    });
                  } else {
                    toast({
                      variant: "default",
                      title: `Get full access to download`,
                    });
                  }
                }}
              >
                <DownloadIcon /> Download all formula in PDF
              </Button>
            </div>

*/
