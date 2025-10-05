"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";
import { auth, db } from "../../auth/firebase/config";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import colortov from "../../../public/calculator_color_to_r.png";
import rtocolor from "../../../public/calculator_logo_r_to_color.png";
import resistancemontage from "../../../public/calculator_resistanceserieparr.png";
import resistivity from "../../../public/calculator_resistivite.png";
import diviseurtension from "../../../public/calculator_diviseur_de_tension.png";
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
import electroniqueImg from "@/public/logo/all_component_presentation.png";
import piattenuator from "@/public/calculateur_attenuateur_pi.png";
import capacitorconception from "@/public/calculator_condensator_concp.png";
import dbcalculator from "@/public/calculator_db.png";
import startodelta from "@/public/calculator_stardelta.png";
import frequence from "@/public/calculator_frequence.png";
import inductanceserieparr from "@/public/calculator_inductance_serie_parral.png";
import comp_all_capacitor from "@/public/component_all_capacitor.png";
import comp_all_transistor from "@/public/component_all_transistor.png";
import axios from "axios";
import { IoLogoFacebook } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { FaThreads } from "react-icons/fa6";
import comp_all_comp from "@/public/component_all_comparator.png";
import comp_all_arduino from "@/public/component_all_arduino.png";
import comp_all_diode from "@/public/component_all_diode.png";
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
import comp_tranformer from "@/public/component_transfo.png";
import comp_fuse from "@/public/component_fusible.png";
import comp_relay from "@/public/component_relais.png";
import comp_micro from "@/public/component_micro.png";
import comp_ne555 from "@/public/component_ne555.png";
import comp_thyristor from "@/public/component_thyristor.png";
import capture_pro_screen from "@/public/logo/capture_schematicPro.png";
import ohmslaw from "../../../public/calculator_urip.png";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Separator } from "@/components/ui/separator";
import boost from "@/public/calc_boost_converter.png";
import flyback from "@/public/calc_flyback_conv.png";
import dipole from "@/public/calc_dipole.png";
import calc_cross_over from "@/public/calc_cross_over.png";
import pcb_trace from "@/public/pcb_trace.png";
import { signOut, onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SelectTab from "@/app/clientComponent/selectTab";
import {
  ArrowUp,
  CircuitBoardIcon,
  Download,
  DownloadIcon,
  LoaderIcon,
  LogOutIcon,
  StarIcon,
  ThumbsUp,
} from "lucide-react";
import {
  appName,
  facebookPageLink,
  instagramPageLink,
  priceId1,
  priceId2,
  priceId3,
  priceId4,
  priceId5,
  priceId6,
  priceIdInitial,
  staticsLike,
  textUpgrade,
  threadPageLink,
} from "@/app/constKey/constKey";
import { useAuth } from "../context/AuthContext";
import { useToast } from "@/components/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Footer from "@/app/clientComponent/footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import power_electronic from "@/public/bookCover/power_electronics.png";
import make_electronic from "@/public/bookCover/make_electronics.png";
import electronic_for_dummies from "@/public/bookCover/electronic_for_dummies.png";
import simple_project_at_home from "@/public/bookCover/simple_projet_at_home.png";
import low_power_transmitter from "@/public/bookCover/low_power_transmitter.png";
import arduino_project from "@/public/bookCover/arduino_project.png";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import AiSidechat from "@/app/clientComponent/aiSidechat";
import { MdWorkspacePremium } from "react-icons/md";
import TimerClient from "@/app/offre/timerClient";
interface Document {
  name: string;
  section: string;
  category: string;
  imageUrl: string;
  desc: string;
}
const options = [
  { price: 5, credits: 2000, stripe_priceId: priceId1 },
  {
    price: 10,
    credits: 4000,
    stripe_priceId: priceId2,
  },
  {
    price: 20,
    credits: 8000,
    stripe_priceId: priceId3,
  },
  {
    price: 30,
    credits: 15000,
    stripe_priceId: priceId4,
  },
  {
    price: 40,
    credits: 20000,
    stripe_priceId: priceId5,
  },
  {
    price: 50,
    credits: 25000,
    stripe_priceId: priceId6,
  },
];

export default function Users() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
  const [isUserPro, setUserPro] = useState("pro");
  const [credits, setCredits] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const [categorySelected, setCategorySelected] = useState("");
  const [selectionType, setSelectionType] = useState("");
  const [tableSelection, setTableSelection] = useState(""); //Calculator Component
  const { isPro } = useAuth();
  const price = useRef<number>(0);
  const credit = useRef<number>(0);
  const price_id_stripe_selected = useRef("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    const { price: p, credits: c, stripe_priceId: d } = options[index];
    price.current = p;
    credit.current = c;
    if (d) {
      price_id_stripe_selected.current = d;
    } else {
      console.log("price ID undefined");
    }

    setSelectedIndex(index);
    console.log(credit.current);
  };

  const sendEmail = async () => {
    try {
      const response = await axios.post("/api/sendWelcomeEmail", {
        to: userEmail.current,
        subject: "CircuitSkills",
        html: `<div class="email-container">
    <div class="header">
      <h1>Welcome to CircuitSkills!</h1>
    </div>
    <div class="body-content">
      <h2>Hello Dear Engineer 👋</h2>
      <p>Thank you for joining CircuitSkills, the platform that makes learning electronics simple and interactive. Here’s what you will discover:</p>
      <ul>
        <li>📚 Detailed and explained electronic schematics.</li>
        <li>🧮 Calculators for all your electronics needs.</li>
        <li>🤖 An AI assistant to answer your questions about each schematic.</li>
        <li>💡 eBooks and tutorials to help you progress quickly.</li>
      </ul>
      <p>Ready to start your journey? Click the button below to explore CircuitSkills:</p>
      <a href="https://circuitskills.app/auth/user" class="cta-button">Get Started Now</a>
    </div>
    <div class="footer">
      &copy; 2025 CircuitSkills. All rights reserved.<br>
      If you have any questions, contact us at <a href="mailto:orceleu@gmail.com">support@circuitskills.com</a>
    </div>
</div>
`,
      });

      console.log("Succès:", response.data);
    } catch (err) {
      console.error("Erreur:", err);
    }
  };

  const checkFirstSignUp = () => {
    const isFirstSignUp = sessionStorage.getItem("firstSignUp");
    console.log(`session: ${isFirstSignUp}`);
    if (isFirstSignUp == "yes") {
      sendEmail();
      if (priceIdInitial) {
        selectPlan(
          priceIdInitial,
          userEmail.current,
          userId.current,
          2000,
          false
        );
      } else {
        console.log("undefined");
      }

      if (isFirstSignUp) {
        sessionStorage.removeItem("firstSignUp"); // Optionnel si one-time
      }
    }
  };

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
  const calculationList = [
    {
      id: 1,
      icon: piattenuator,
      name: "FILTERS:",
      description:
        "Filters—they just need a tiny bit of precision, but the result? Pure signal bliss. ",
      pro: true,
    },
    {
      id: 2,
      icon: resonance,
      name: "LC resonance:",
      description:
        "LC isn’t just a sandwich—it’s the perfect dance between inductance and capacitance.",
      pro: true,
    },
    {
      id: 3,
      icon: boost,
      name: "Boost/buck converter calculator:",
      description:
        "Need more power or a bit less? This calculator knows when to pump it up or tone it down.",
      pro: true,
    },
    {
      id: 4,
      icon: flyback,
      name: "Flyback converter:",
      description:
        "The flyback is like the ninja of power supplies—fast, efficient, and a little mysterious.",
      pro: true,
    },
    {
      id: 5,
      icon: dipole,
      name: "Dipole antenna:",
      description:
        "Want to be heard loud and clear? This calculator helps you stretch that antenna like a pro.",
      pro: true,
    },
    {
      id: 6,
      icon: pcb_trace,
      name: "PCB trace width:",
      description:
        "Designing PCBs? This calculator helps you determine the ideal trace width for your board.",
      pro: true,
    },
    {
      id: 7,
      icon: calc_cross_over,
      name: "Crossover calculator :",
      description:
        "This speaker crossover calculator will help you design a set of amazing sounding speakers.",
      pro: true,
    },
    {
      id: 8,
      icon: colortov,
      name: "Resistor Color Code → Value:",
      description: "Instantly find the resistor value from its color bands.",
      pro: false,
    },
    {
      id: 9,
      icon: rtocolor,
      name: "Value → Resistor Color Code: ",
      description: "Get the color bands for any resistor value.",
      pro: false,
    },
    {
      id: 10,
      icon: resistancemontage,
      name: "Resistance serie/parallel:",
      description: "Combine resistors and get the total resistance.",
      pro: false,
    },
    {
      id: 11,
      icon: resistivity,
      name: "Resistivity:",
      description: "Compute resistance based on material and wire dimensions.",
      pro: false,
    },
    {
      id: 12,
      icon: diviseurtension,
      name: "Voltage divider:",
      description: "Calculate output voltage in a classic divider setup.",
      pro: false,
    },
    {
      id: 13,
      icon: ohmslaw,
      name: "Ohm’s Law:",
      description: "Easily relate voltage, current,power and resistance.",
      pro: false,
    },
    {
      id: 14,
      icon: dropVoltage,
      name: "Voltage Drop in a Conductor:",
      description: "Find how much voltage is lost along a wire.",
      pro: false,
    },
    {
      id: 15,
      icon: ledresistor,
      name: "LED Resistor Calculator:",
      description: "Find the right resistor for your LED safely.",
      pro: false,
    },
    {
      id: 16,
      icon: serieParrCapacitor,
      name: "Series/Parallel Capacitors:",
      description: "Combine capacitors and get the total capacitance.",
      pro: false,
    },
    {
      id: 17,
      icon: ceramicvalue,
      name: "Ceramic Capacitor Value:",
      description: "Decode the value printed on ceramic caps.",
      pro: false,
    },
    {
      id: 18,
      icon: capacitorconception,
      name: "Capacitor Design Tool:",
      description: "Design a capacitor based on specs and materials. ",
      pro: false,
    },
    {
      id: 19,
      icon: deltastar,
      name: "Delta → Star Converter: ",
      description: "Convert a triangle connection to a star.",
      pro: false,
    },
    {
      id: 20,
      icon: startodelta,
      name: "Star → Delta Converter:",
      description: "Convert a star connection to a triangle.",
      pro: false,
    },
    {
      id: 21,
      icon: inductor,
      name: "Inductor Design Tool:",
      description: "Design an inductor based on core and winding specs.",
      pro: false,
    },
    {
      id: 22,
      icon: inductanceserieparr,
      name: "Series/Parallel Inductors: ",
      description: "Combine inductors and get the total inductance.",
      pro: false,
    },

    {
      id: 23,
      icon: highlowpassfilter,
      name: "High/low pass filter:",
      description: "compute cuttoff frequency/decibel & out voltage. ",
      pro: false,
    },

    {
      id: 24,
      icon: lcImp,
      name: "Impedance L,C:",
      description: "Calculate impedance in L or C circuits. ",
      pro: false,
    },

    {
      id: 25,
      icon: rlcImp,
      name: "Impedance RLC:",
      description: "Analyze impedance in full RLC circuits. ",
      pro: false,
    },
    {
      id: 26,
      icon: transfo,
      name: "Transformer Parameters:",
      description: "Calculate voltage, turns ratio, for transformers.",
      pro: false,
    },
    {
      id: 27,
      icon: ne555calc,
      name: "NE555 Calculator:",
      description: "compute R/C Ne555. ",
      pro: false,
    },

    {
      id: 28,
      icon: rctime,
      name: "RC Time Constant:",
      description: "Quickly find charge/discharge times.",
      pro: false,
    },
    {
      id: 29,
      icon: frequence,
      name: "Frequency / Wavelength:",
      description: "Convert between frequency and wavelength.",
      pro: false,
    },
    {
      id: 30,
      icon: rms,
      name: "RMS calculator:",
      description: "Calculate Root Mean Square values for voltage or current. ",
      pro: false,
    },

    {
      id: 31,
      icon: batterytime,
      name: "Battery Time Left:",
      description: "Estimate how long your battery will last. ",
      pro: false,
    },
    {
      id: 32,
      icon: dbcalculator,
      name: "Decibel calculator:",
      description: "Convert between dB and power or voltage ratios. ",
      pro: false,
    },
    {
      id: 33,
      icon: acDcPower,
      name: "AC/DC power:",
      description: "Calculate power in AC or DC circuits.",
      pro: false,
    },
  ];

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
        router.push("/calc/ac-dc-power");
        break;
      default:
        break;
    }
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
  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs: Document[] = querySnapshot.docs.map(
        (doc) => doc.data() as Document
      );
      setSchematicsDataPro(docs);
      console.log(docs);
      console.log(schematicsDataPro);
    } else {
      //no need to list pro data
    }
  };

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
    {
      name: "OP amplifier",
      image: comp_all_comp,
      isIc: true,
      forPro: true,
      category: "Amplifier",
    },
    {
      name: "Arduino",
      image: comp_all_arduino,
      isIc: true,
      forPro: false,
      category: "Module",
    },
  ];
  const getCustomerdata = async (email: string) => {
    const docRef = doc(db, "users", email); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap) {
      setLoading(false);
    }
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        listSchematicsPro(docSnap.data().ispro);
        setUserPro("pro");
        setCredits(docSnap.data().credits);

        console.log(`user is Pro?:${docSnap.data().ispro}`);
        console.log(`user is Pro?:${isUserPro}`);
      } else {
        setUserPro("free");

        console.log(`user is Pro?:${isUserPro}`);
      }
    } else {
      setUserPro("free");

      console.log(`user is Pro?:${isUserPro}`);
    }
  };
  useEffect(() => {
    const selectedTabSaved = sessionStorage.getItem("tab");
    if (!selectedTabSaved) {
      sessionStorage.setItem("tab", "Schematics");
      setTableSelection("Schematics");
    } else {
      setTableSelection(selectedTabSaved);
      // console.log(selectedTabSaved);
    }
  }, []);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          getCustomerdata(user.email);
        }

        userId.current = user.uid;
        userEmail.current = user.email;

        checkFirstSignUp();
      } /*else {
        router.replace("/auth"); bug aller retour entre auth et user/auth
      }*/
    });
    return () => unsubscribe();
  }, [user]);
  const logOut = async () => {
    await signOut(auth);
    if (user == null) {
      router.replace("/auth");
    }
  };

  const openSchematics = (
    name: string,
    imgUrl: string,
    desc: string,
    category: string
  ) => {
    sessionStorage.setItem("transferredText", `${desc}`);
    sessionStorage.setItem("transferredTextName", `${name}`);
    sessionStorage.setItem("transferredCategory", `${category}`);
    router.push(`/schematics/${name}?data=${encodeURIComponent(imgUrl)}`);
  };
  const downloadImage = async (imageUrl: string) => {
    if (!imageUrl) return;

    if (isUserPro == "pro") {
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
  // Fonction pour filtrer les données
  const filteredDataCalculation = calculationList.filter((data) =>
    data.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredSelectionType = schematicsDataPro.filter((data) =>
    data.section?.toLowerCase().includes(selectionType.toLowerCase())
  );

  const filteredSelection = filteredSelectionType.filter((data) =>
    data.category?.toLowerCase().includes(categorySelected.toLowerCase())
  );

  const filteredDataSchematics = filteredSelection.filter((data) =>
    data.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredDataComponent = component.filter((data) =>
    data.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  async function selectPlan(
    price_id: string,

    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean
  ) {
    console.log(price_id);

    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);

        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  const handleDownload = (pdfName: string) => {
    const link = document.createElement("a");
    link.href = `/pdf/${pdfName}`; // Le fichier doit être dans /public
    link.download = `${pdfName}`; // Nom du fichier à télécharger
    link.click();
  };

  /*
   <div className=" grig gap-1">
          <div className="flex justify-center md:gap-3 ">
            <RiStarFill className="text-yellow-500 my-auto text-sm" />{" "}
            <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
            <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
            <RiStarFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />{" "}
            <RiStarHalfFill className="text-yellow-500 my-auto text-sm md:text-[16px]" />
          </div>
          <div className="flex justify-center md:my-2 ">
            <div className="flex items-center">
              <p className="text-center text-gray-700 gap-2">
                <ThumbsUp />
              </p>
              <p className="text-sm md:text-[16px]">142</p>
            </div>
          </div>
        </div>

  */

  return (
    <div className="bg-gray-100">
      <div className="flex justify-between shadow-sm">
        <div className="flex items-center gap-2 p-2">
          <Image
            src={logo}
            alt="logo"
            className="size-[30px] md:size-[50px] rounded-full"
          />
          <p className="font-semibold">{appName}</p>
        </div>

        <div className="flex items-center gap-3">
          {isPro && (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  {" "}
                  <ArrowUp />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle className="text-center">Add credits </DialogTitle>
                <div>
                  {" "}
                  <div className="grid grid-cols-3 gap-4">
                    {options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`py-2 px-2 rounded-lg shadow-md transition-colors text-sm text-center
              ${
                selectedIndex === index
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-500 text-white hover:bg-gray-600"
              }`}
                      >
                        {option.credits} credits
                      </button>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-5"
                    variant="outline"
                    onClick={() => {
                      selectPlan(
                        price_id_stripe_selected.current,
                        userEmail.current,
                        userId.current,
                        credit.current + Number(credits),
                        true
                      );
                    }}
                  >
                    <span className="text-emerald-600 font-semibold">Add:</span>
                    {selectedIndex !== null && (
                      <p className="text-center text-lg font-semibold">
                        <span className="text-emerald-600 mx-1">
                          {credit.current}
                        </span>
                        <span className="text-emerald-600">
                          credits - {price.current}$
                        </span>
                      </p>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          <p>
            AI credit:{" "}
            <span className="text-gray-700 font-bold">{credits}</span>
          </p>
          <Button onClick={logOut} variant="ghost" className="my-auto">
            <LogOutIcon />
          </Button>
        </div>
      </div>

      <div className="flex justify-center">
        <Image src={electroniqueImg} alt="" />
      </div>
      <div className="flex justify-between p-5">
        <Button variant="ghost" className="text-gray-500 font-bold">
          {staticsLike} <ThumbsUp />
        </Button>
        <div className="flex items-center gap-3">
          <p className="text-sm md:text-[16px]">Follow us on:</p>
          <a href={facebookPageLink} className="hover:bg-gray-200">
            <IoLogoFacebook className="md:size-11 text-blue-500" />
          </a>
          <a href={instagramPageLink} className="hover:bg-gray-200">
            <IoLogoInstagram className="md:size-11 " />
          </a>
          <a href={threadPageLink} className="hover:bg-gray-200">
            <FaThreads className="md:size-11" />
          </a>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <LoaderIcon className="animate-spin mt-[100px]" />
        </div>
      ) : (
        <div>
          {" "}
          {isUserPro === "pro" ? (
            <>
              {" "}
              <div className="w-full bg-white">
                {tableSelection && (
                  <div className="flex justify-center">
                    <Tabs
                      defaultValue={tableSelection}
                      className="w-full  mx-5 md:mx-[100px] mt-5"
                    >
                      <div className="flex justify-center">
                        <TabsList className="grid w-full max-w-[500px] grid-cols-3">
                          <TabsTrigger
                            value="Calculator"
                            className="text-emerald-600 font-bold"
                            onClick={() => {
                              sessionStorage.setItem("tab", "Calculator");
                            }}
                          >
                            Calculators
                          </TabsTrigger>
                          <TabsTrigger
                            value="Schematics"
                            className="text-emerald-600 font-bold"
                            onClick={() => {
                              sessionStorage.setItem("tab", "Schematics");
                            }}
                          >
                            Schematics
                          </TabsTrigger>
                          <TabsTrigger
                            value="Component"
                            className="text-emerald-600 font-bold"
                            onClick={() => {
                              sessionStorage.setItem("tab", "Component");
                            }}
                          >
                            Components
                          </TabsTrigger>
                        </TabsList>{" "}
                      </div>
                      <TabsContent value="Calculator">
                        <div className="flex justify-center">
                          <Input
                            className="w-full  max-w-[500px] my-5 md:my-[50px]"
                            placeholder="search by name "
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                        <Separator className="my-5" />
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
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5   w-full">
                          {filteredDataCalculation.map((data, index) => (
                            <div key={index} className="grid  w-full">
                              <div
                                className="flex bg-slate-500 hover:border-[2px] justify-between rounded-md w-full"
                                onClick={() => {
                                  openCalculation(data.id);
                                  console.log(index);
                                }}
                              >
                                {" "}
                                <Image
                                  src={data.icon}
                                  width={100}
                                  height={100}
                                  alt=""
                                  className="rounded-md"
                                />
                                <div className="flex  mx-auto my-auto p-2">
                                  <div>
                                    {" "}
                                    <p className="text-white font-semibold md:text-xl">
                                      {data.name}
                                    </p>
                                    <p className="text-white text-[12px] md:text-sm">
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
                          ))}{" "}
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
                            className="w-full max-w-[500px] my-5 md:my-[50px] "
                            placeholder="search by type and Category  "
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                        <div className="flex justify-center">
                          <div className="grid gap-2 w-full max-w-[500px]">
                            <div className="flex items-center gap-5 my-3">
                              <p className="text-gray-600 font-semibold">
                                Type:
                              </p>
                              <ToggleGroup
                                type="single"
                                className=" p-3 rounded-sm w-full"
                              >
                                <ToggleGroupItem
                                  value="a"
                                  onClick={() => {
                                    selectionTypeFunc("Main");
                                  }}
                                  className="font-bold bg-slate-200 hover:bg-slate-400"
                                >
                                  Main circuit
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="b"
                                  onClick={() => {
                                    selectionTypeFunc("Application");
                                  }}
                                  className="font-bold bg-slate-200 hover:bg-slate-400"
                                >
                                  application
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="c"
                                  onClick={() => {
                                    selectionTypeFunc("Focus");
                                  }}
                                  className="font-bold bg-slate-200 hover:bg-slate-400"
                                >
                                  focus
                                </ToggleGroupItem>
                              </ToggleGroup>
                            </div>
                            <div className="flex items-center gap-1 md:gap-3 my-3">
                              <p className="text-gray-600 font-semibold w-[80px]">
                                Category:
                              </p>
                              <ToggleGroup
                                type="single"
                                className="grid grid-cols-4 gap-3  p-3 rounded-sm w-full"
                              >
                                <ToggleGroupItem
                                  value="a"
                                  onClick={() => categoryFunc("charger")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  Charger
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="b"
                                  onClick={() => categoryFunc("amplifier")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  amplifier
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="c"
                                  onClick={() => categoryFunc("detector")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  detector
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="d"
                                  onClick={() => categoryFunc("alimentation")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  alim
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="e"
                                  onClick={() => categoryFunc("oscillator")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  oscillator
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="f"
                                  onClick={() => categoryFunc("led")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  Led
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="g"
                                  onClick={() => categoryFunc("converter")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  converter
                                </ToggleGroupItem>
                                <ToggleGroupItem
                                  value="h"
                                  onClick={() => categoryFunc("radio")}
                                  className="font-bold bg-slate-200 text-sm hover:bg-slate-400"
                                >
                                  radio
                                </ToggleGroupItem>
                              </ToggleGroup>
                            </div>
                          </div>
                        </div>
                        <Separator className="mt-5" />

                        <div className="mt-[25px] md:mt-[50px]">
                          {!isPro && (
                            <div>
                              <div className="flex justify-center m-4">
                                <div className="flex items-center">
                                  <p className="md:text-xl font-bold text-center text-gray-500">
                                    Unlock all features and gain access to all
                                    resources by upgrading to the full version.
                                  </p>

                                  <MdWorkspacePremium className="size-9 text-yellow-500" />
                                </div>
                              </div>

                              <div className="flex justify-center">
                                <Image
                                  src={capture_pro_screen}
                                  alt="pro user capture"
                                  className="w-full max-w-[700px] md:mb-[100px] shadow-md "
                                />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-10 w-full">
                          {filteredDataSchematics.map((data, index) => (
                            <div
                              key={index}
                              className=" hover:border-[2px]  bg-white"
                              onClick={() => {
                                openSchematics(
                                  data.name,
                                  data.imageUrl,
                                  data.desc,
                                  data.category
                                );
                              }}
                            >
                              {" "}
                              <p
                                className="text-gray-400 font-bold m-2"
                                key={index + 4}
                              >
                                {data.section}
                              </p>
                              <p
                                className="text-center font-semibold text-gray-700  underline"
                                key={index + 3}
                              >
                                {data.name}
                              </p>
                              <div
                                className="flex justify-center p-1"
                                key={index + 5}
                              >
                                <Image
                                  src={data.imageUrl}
                                  alt="Electronics Schematics"
                                  className="w-full max-h-[500px]"
                                  width={2024}
                                  height={1512}
                                  key={index + 6}
                                />
                              </div>
                              <div
                                className="flex justify-end mb-2"
                                key={index + 7}
                              >
                                <div
                                  className="flex items-center gap-2"
                                  key={index + 8}
                                >
                                  <Button variant="ghost" key={index + 9}>
                                    <StarIcon
                                      className="text-gray-500"
                                      key={index + 10}
                                    />
                                  </Button>
                                  <Button
                                    className="mr-4"
                                    variant="ghost"
                                    onClick={() => {
                                      downloadImage(data.imageUrl);
                                    }}
                                    key={index + 11}
                                  >
                                    <Download
                                      className="text-gray-500"
                                      key={index + 12}
                                    />
                                  </Button>
                                </div>
                              </div>
                              <Separator />
                            </div>
                          ))}
                        </div>

                        <br />
                        <br />
                        <br />
                        <br />
                        <br />
                      </TabsContent>
                      <TabsContent value="Component">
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
                            <Button
                              variant="ghost"
                              className="w-full my-5 underline"
                            >
                              <DownloadIcon /> Download eBooks.
                              {!isPro && (
                                <MdWorkspacePremium className="m-1 md:m-3 size-9 text-yellow-500" />
                              )}
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogTitle className="text-center">
                              Choose PDF.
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
                                      <div
                                        className="flex justify-center"
                                        key={i + 1}
                                      >
                                        <div key={i + 2}>
                                          <p
                                            className="text-center"
                                            key={i + 3}
                                          >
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
                                        <DownloadIcon key={i + 6} />{" "}
                                        {data.pagesNumber} {data.mb}.
                                      </Button>{" "}
                                    </div>
                                  ))}
                                </div>
                              </ScrollArea>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Separator className="my-5" />

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-3 mb-5">
                          {filteredDataComponent.map((data, index) => (
                            <div
                              key={index}
                              className="grid gap-1 bg-white hover:border-[2px]  w-full"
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
                                className="text-center text-gray-600 font-bold mt-2 underline"
                                key={index + 1}
                              >
                                {data.name}.
                              </p>

                              <div
                                key={index + 2}
                                className="flex justify-center"
                              >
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
                      </TabsContent>
                    </Tabs>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <SelectTab />
            </>
          )}
        </div>
      )}
      <AiSidechat />
      <Footer />
      {isUserPro == "free" ? (
        <div className="flex justify-end bg-yellow-600 w-full fixed bottom-0">
          <div className="flex items-center gap-2 p-2">
            <div className="grid gap-1">
              <p className="text-white text-[10px] md:text-sm font-bold underline">
                BUY LIFETIME ACCESS.
              </p>
              <p className=" text-[10px] md:text-sm text-gray-100">
                Access to{" "}
                <span className="text-emerald-500  font-bold">100+</span>
                schematics,
                <span className="text-emerald-500">AI tutor,</span>{" "}
                <span className="text-emerald-500">ebooks</span> ,and more
                advanced calculations.
              </p>
            </div>
            <Separator orientation="vertical" />
            <div>
              <Button
                variant="outline"
                size="sm"
                className="font-bold text-emerald-600"
                onClick={() => {
                  if (priceIdInitial) {
                    selectPlan(
                      priceIdInitial,
                      userEmail.current,
                      userId.current,
                      2000,
                      false
                    );
                  } else {
                    console.log("undefined");
                  }
                }}
              >
                Get full access({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}$)
              </Button>
              <p className="text-center text-[10px] md:text-sm text-gray-300 line-through">
                Get full access(22$)
              </p>
              <p className="text-center text-[10px] md:text-sm text-gray-300">
                Limited time offer.
              </p>
            </div>
          </div>
        </div>
      ) : null}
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
