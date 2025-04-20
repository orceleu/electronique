"use client";
import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import colortov from "../../public/calculator_color_to_r.png";
import rtocolor from "../../public/calculator_logo_r_to_color.png";
import resistancemontage from "../../public/calculator_resistanceserieparr.png";
import resistivity from "../../public/calculator_resistivite.png";
import diviseurtension from "../../public/calculator_diviseur_de_tension.png";
import ohmslaw from "../../public/calculator_urip.png";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  CircuitBoardIcon,
  Download,
  DownloadIcon,
  File,
  Share2Icon,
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

import comp_diode from "@/public/component_diode.png";
import comp_all_diode from "@/public/component_all_diode.png";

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

export default function SelectTab() {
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
  const calculationList = [
    {
      id: 1,
      icon: colortov,
      name: "Resistor code color",
      description: "calculation of value from code color",
    },
    {
      id: 2,
      icon: rtocolor,
      name: "Resistor code color.",
      description: "calculation of code color from value.",
    },
    {
      id: 3,
      icon: resistancemontage,
      name: "Resistance serie/parallel.",
      description: "calculation of resistance serie/perallel.",
    },
    {
      id: 4,
      icon: resistivity,
      name: "Resistivity.",
      description: "calculation of resistance conductor.",
    },
    {
      id: 5,
      icon: diviseurtension,
      name: "Voltage divider.",
      description: "calculation of vout resitanse divider.",
    },
    {
      id: 6,
      icon: ohmslaw,
      name: "Ohms law.",
      description: "calculation of ohms law.",
    },
    {
      id: 7,
      icon: dropVoltage,
      name: "Drop voltage.",
      description: "calculation drop voltage in conductor.",
    },
    {
      id: 8,
      icon: ledresistor,
      name: "LED resistor.",
      description: "LED resistor calculation.",
    },
    {
      id: 9,
      icon: serieParrCapacitor,
      name: "Serie paralelle capacitor",
      description: "serie parallele capacitor equivalence.",
    },
    {
      id: 10,
      icon: ceramicvalue,
      name: "Ceramic capacitor value",
      description: "compute ceramic value capacitance. ",
    },
    {
      id: 11,
      icon: capacitorconception,
      name: "Capacitor conception",
      description: "compute RMS voltage. ",
    },
    {
      id: 12,
      icon: deltastar,
      name: "Delta -> star converter",
      description: "convert delta to star.",
    },
    {
      id: 13,
      icon: startodelta,
      name: "Star delta converter",
      description: "convert star to delta. ",
    },
    {
      id: 14,
      icon: inductor,
      name: "Inductor conception.",
      description: "conception of inductance.",
    },
    {
      id: 15,
      icon: inductanceserieparr,
      name: "Inductor serie parr.",
      description: "serie parr inductance montage.",
    },

    {
      id: 16,
      icon: resonance,
      name: "LC resonance.",
      description: "compute LC resonant frequency. ",
    },

    {
      id: 17,
      icon: highlowpassfilter,
      name: "High/low pass filter.",
      description: "compute cuttoff frequency/decibel & out voltage. ",
    },
    {
      id: 18,
      icon: piattenuator,
      name: "Pi attenuator",
      description: "compute Pi filter. ",
    },
    {
      id: 19,
      icon: lcImp,
      name: "Impedance L/C",
      description: "compute xc/xl. ",
    },

    {
      id: 20,
      icon: rlcImp,
      name: "Impedance RLC",
      description: "compute XRl/XRC. ",
    },
    {
      id: 21,
      icon: transfo,
      name: "transformer Parameter",
      description: "compute transformer parameter. ",
    },
    {
      id: 22,
      icon: ne555calc,
      name: "Ne555",
      description: "compute R/C Ne555. ",
    },

    {
      id: 23,
      icon: rctime,
      name: "RC time const",
      description: "compute charging time C. ",
    },
    {
      id: 24,
      icon: frequence,
      name: "frequency",
      description: "frequency calculator.",
    },
    {
      id: 25,
      icon: rms,
      name: "RMS calculator",
      description: "compute RMS voltage. ",
    },

    {
      id: 26,
      icon: batterytime,
      name: "time battery.",
      description: "compute remaining time of battery. ",
    },
    {
      id: 27,
      icon: dbcalculator,
      name: "decibel calculator",
      description: "compute DB. ",
    },
    {
      id: 28,
      icon: acDcPower,
      name: "AC DC power.",
      description: "compute ac dc power.",
    },
  ];

  const schematicsFree = [
    {
      name: "voltage divider",
      section: "Main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/a728e816-34ee-4600-86cd-b63564567989",

      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },

    {
      name: "voltage divider",
      section: "Application",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/03d1ac58-9ef6-4573-9f68-5220d91c3557",

      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },
    {
      name: "voltage divider",
      section: "Focus",
      category: "amplifier",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/3fbf7ae6-deaf-4b87-b9d5-e90a9f52c5c7",

      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },
    {
      name: "regulator",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/73d654cb-0d51-4ede-9c7a-9b3de436730d",

      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },
    {
      name: "converter",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/532c1a2b-c989-407c-9f74-dabb963a46e9",
      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },
    {
      name: "divider",
      section: "main",
      category: "voltage regulator",
      imageUrl:
        "https://superb-caterpillar-664.convex.cloud/api/storage/b9c66ba4-5325-430a-970e-fd4e4cf68fb6",
      desc: "A H-Bridge is an electronic circuit that allows you to control the direction of a DC motor (or other load) using switches or transistors.",
    },
  ];

  const component = [
    {
      name: "Resistor",
      image: resistanceImg,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "Transistor",
      image: comp_all_transistor,
      isIc: false,
      forPro: false,
      category: "transistor",
    },
    {
      name: "Capacitor",
      image: comp_all_capacitor,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "Diode",
      image: comp_all_diode,
      isIc: false,
      forPro: false,
      category: "sensor/diode",
    },

    {
      name: "thyristor",
      image: comp_thyristor,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "inductor",
      image: comp_all_bobine,
      isIc: false,
      forPro: false,
      category: "",
    },

    {
      name: "optocoupler",
      image: comp_all_opto,
      isIc: false,
      forPro: false,
      category: "",
    },

    {
      name: "regulator",
      image: comp_all_reg,
      isIc: false,
      forPro: false,
      category: "IC",
    },

    {
      name: "hall effect sensor",
      image: comp_hall_effect,
      isIc: false,
      forPro: false,
      category: "sensor",
    },
    {
      name: "diac",
      image: comp_all_diac,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "transformer",
      image: comp_tranformer,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "ceramic resonator",
      image: comp_all_resonator,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "relay",
      image: comp_relay,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "fuse",
      image: comp_fuse,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "micro electret",
      image: comp_micro,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "quartz",
      image: comp_all_quartz,
      isIc: false,
      forPro: false,
      category: "",
    },
    {
      name: "NE555",
      image: comp_ne555,
      isIc: true,
      forPro: false,
      category: "IC",
    },
    {
      name: "TL494",
      image: comp_tl494,
      isIc: true,
      forPro: false,
      category: "IC/PWM",
    },
    {
      name: "TDA2822",
      image: comp_tda2822,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "LM386",
      image: comp_lm386,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "TDA3886",
      image: comp_tda3886,
      isIc: true,
      forPro: false,
      category: "IC/audio",
    },
    {
      name: "serie 74HCXX",
      image: comp_74hc,
      isIc: true,
      forPro: false,
      category: "IC/TTL",
    },
  ];
  const openCalculation = (calc: number) => {
    switch (calc) {
      case 0:
        router.push("/calc/resistor-code");

        break;
      case 1:
        router.push("/calc/resistance-to-color");
        break;
      case 2:
        router.push("/calc/resistance-serie-parr");
        break;
      case 3:
        router.push("/calc/resistivity");
        break;
      case 4:
        router.push("/calc/voltage-divider");
        break;
      case 5:
        router.push("/calc/ohms-law");
        break;
      case 6:
        router.push("/calc/drop-voltage");
        break;
      case 7:
        router.push("/calc/led-resistor");
        break;
      case 8:
        router.push("/calc/serie-parr-eq-capacitor");
        break;
      case 9:
        router.push("/calc/ceramic-capacitor");
        break;
      case 10:
        router.push("/calc/capacitor-conception");
        break;
      case 11:
        router.push("/calc/delta-star-converter");
        break;
      case 12:
        router.push("/calc/star-delta-converter");
        break;
      case 13:
        router.push("/calc/inductor-conception");
        break;
      case 14:
        router.push("/calc/inductor-serie-parr");
        break;
      case 15:
        router.push("/calc/lcresonance");
        break;
      case 16:
        router.push("/calc/highlowpass-filter");
        break;
      case 17:
        router.push("/calc/pi-attenuator");
        break;
      case 18:
        router.push("/calc/impedance-lc");
        break;
      case 19:
        router.push("/calc/impedance-rlc");
        break;
      case 20:
        router.push("/calc/transformerParr");
        break;
      case 21:
        router.push("/calc/ne555-calculator");
        break;
      case 22:
        router.push("/calc/rcrltime-const");
        break;
      case 23:
        router.push("/calc/frequency-calc");
        break;
      case 24:
        router.push("/calc/rms-calculator");
        break;
      case 25:
        router.push("/calc/time-battery");
        break;
      case 26:
        router.push("/calc/db-calc");
        break;
      case 27:
        router.push("/calc/ac-dc-power");
        break;

      default:
        break;
    }
  };

  const openSchematics = (name: string, imgUrl: string, desc: string) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    router.push(`/schematics/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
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

      default:
        break;
    }
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;

    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "electroLab.jpg"; // Nom du fichier à télécharger
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }; /* else {
      toast({
        variant: "default",
        title: `Get full access to download`,
      });
    
  };*/

  const categoryFunc = (value: string) => {
    if (!categorySelected) {
      setCategorySelected(value);
    } else {
      setCategorySelected("");
    }
  };
  const selectionTypeFunc = (value: string) => {
    if (!selectionType) {
      setSelectionType(value);
    } else {
      setSelectionType("");
    }
  };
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
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSelectionType = schematicsFree.filter((data) =>
    data.section.toLowerCase().includes(selectionType.toLowerCase())
  );

  const filteredSelection = filteredSelectionType.filter((data) =>
    data.category.toLowerCase().includes(categorySelected.toLowerCase())
  );
  const filteredDataSchematics = filteredSelection.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredDataComponent = component.filter((data) =>
    data.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };
  return (
    <div className="flex justify-center">
      {tableSelection && (
        <Tabs
          defaultValue={tableSelection}
          className="w-full mx-5 md:mx-[100px] md:my-[50px]"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger
              value="Calculator"
              onClick={() => {
                sessionStorage.setItem("tab", "Calculator");
              }}
            >
              Calculator
            </TabsTrigger>
            <TabsTrigger
              value="Schematics"
              onClick={() => {
                sessionStorage.setItem("tab", "Schematics");
              }}
            >
              Schematics
            </TabsTrigger>
            <TabsTrigger
              value="Component"
              onClick={() => {
                sessionStorage.setItem("tab", "Component");
              }}
            >
              Component
            </TabsTrigger>
          </TabsList>
          <TabsContent value="Calculator">
            <div className="flex justify-center">
              <Input
                className="max-w-[500px] my-5 md:my-[50px]"
                placeholder="search by name "
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Separator />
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5   w-full">
              {filteredDataCalculation.map((data, index) => (
                <div key={index} className="grid   w-full">
                  <div
                    className="flex bg-slate-500 hover:border-[2px] justify-between rounded-md w-full"
                    onClick={() => {
                      openCalculation(index);
                      console.log(index);
                    }}
                    key={index + 1}
                  >
                    {" "}
                    <Image
                      src={data.icon}
                      width={100}
                      height={100}
                      alt=""
                      className="rounded-md"
                      key={index + 2}
                    />
                    <div className="flex  mx-auto my-auto p-2" key={index + 3}>
                      <div>
                        {" "}
                        <p
                          className="text-white font-semibold md:text-xl"
                          key={index + 4}
                        >
                          {data.name}
                        </p>
                        <p className="text-white sm:text-sm" key={index + 5}>
                          {data.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <br />
            <br />
            <br />
            <br />
            <br />
          </TabsContent>
          <TabsContent value="Schematics">
            <div className="flex justify-center">
              <Input
                className="max-w-[500px] my-[50px]"
                placeholder="search by name "
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex justify-center">
              <div className="grid gap-2">
                <div className="flex items-center gap-5 my-3">
                  <p className="text-gray-600 font-semibold">Type:</p>
                  <ToggleGroup type="single">
                    <ToggleGroupItem
                      value="a"
                      onClick={() => {
                        selectionTypeFunc("Main");
                      }}
                    >
                      Main circuit
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="b"
                      onClick={() => {
                        selectionTypeFunc("Application");
                      }}
                    >
                      application
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="c"
                      onClick={() => {
                        selectionTypeFunc("Focus");
                      }}
                    >
                      focus
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
                <div className="flex items-center gap-1 md:gap-3 my-3">
                  <p className="text-gray-600 font-semibold">Category:</p>
                  <ToggleGroup type="single" className="grid grid-cols-4 gap-3">
                    <ToggleGroupItem
                      value="a"
                      onClick={() => categoryFunc("charger")}
                    >
                      Charger
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="b"
                      onClick={() => {
                        categoryFunc("amplifier");
                      }}
                    >
                      amplifier
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="c"
                      onClick={() => {
                        categoryFunc("detector");
                      }}
                    >
                      detector
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="d"
                      onClick={() => {
                        categoryFunc("alimentation");
                      }}
                    >
                      alimentation
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="e"
                      onClick={() => {
                        categoryFunc("oscillator");
                      }}
                    >
                      oscillator
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="f"
                      onClick={() => {
                        categoryFunc("led");
                      }}
                    >
                      Led
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="g"
                      onClick={() => {
                        categoryFunc("converter");
                      }}
                    >
                      converter
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="h"
                      onClick={() => {
                        categoryFunc("radio");
                      }}
                    >
                      radio
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </div>
            </div>
            <Separator className="my-5" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
              {filteredDataSchematics.map((data, index) => (
                <div
                  key={index}
                  className="shadow-sm rounded-md hover:border-[2px]"
                >
                  <p className="text-center text-gray-700 font-semibold underline">
                    {data.name}
                  </p>
                  <div
                    key={index + 1}
                    onClick={() => {
                      openSchematics(data.name, data.imageUrl, data.desc);
                    }}
                  >
                    <Image
                      src={data.imageUrl}
                      alt=""
                      className="w-full max-h-[500px]"
                      width={500}
                      height={500}
                      key={index + 2}
                    />
                  </div>
                  <div className="flex justify-end ">
                    <Button
                      className="mr-4"
                      variant="ghost"
                      onClick={() => {
                        if (isPro) {
                          downloadImage(data.imageUrl);
                        } else {
                          toast({
                            variant: "default",
                            title: `Get full access to download`,
                          });
                        }
                      }}
                    >
                      <Download className="text-gray-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <br />{" "}
            <p
              className="text-center underline text-emerald-600 "
              onClick={() => {
                toast({
                  variant: "default",
                  title: `Get full access ?`,
                });
              }}
            >
              SEE 100+ FOCUS, DIAGRAMMS AND PROFESSIONNAL SCHEMATICS.
            </p>
            <br />
            <br />
            <br />
            <br />
          </TabsContent>
          <TabsContent value="Component">
            <div className="flex justify-center">
              <Input
                className="max-w-[500px] my-[50px]"
                placeholder="search by name "
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Separator className="my-5" />
            <Dialog>
              <DialogTrigger asChild className="w-full">
                <Button variant="ghost" className="w-full underline">
                  <DownloadIcon /> Download eBooks.
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle className="text-center">
                  Download 6 PDF.
                </DialogTitle>
                <div>
                  <h2 className="text-2xl font-bold text-center">
                    Choose PDF.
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
                            <DownloadIcon key={i + 6} /> {data.pagesNumber}{" "}
                            {data.mb}.
                          </Button>{" "}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </DialogContent>
            </Dialog>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-5">
              {filteredDataComponent.map((data, index) => (
                <div
                  key={index}
                  className="grid gap-2 shadow-md rounded-md w-full  hover:border-[2px]"
                  onClick={() => {
                    openComponent(index);
                  }}
                >
                  <div
                    key={index + 4}
                    className="flex justify-end my-2 w-full mx-2"
                  >
                    {data.isIc && (
                      <>
                        <CircuitBoardIcon className="text-green-600 mr-5" />
                      </>
                    )}
                  </div>

                  <p
                    className="text-center text-gray-600 font-bold my-2"
                    key={index + 1}
                  >
                    {data.name}.
                  </p>
                  <div key={index + 2} className="flex justify-center">
                    <Image src={data.image} alt="" key={index + 3} />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
