import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TopBar from "../TopBar";
import { appName } from "@/app/constKey/constKey";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // Importez le style de KaTeX
import Footer from "@/app/clientComponent/footer";
import AiSidechat from "@/app/clientComponent/aiSidechat";
import {
  arduino,
  capacitor,
  ceramicresonator,
  diac,
  diode,
  fuse,
  halleffectsensor,
  inductor,
  lm386,
  microelectret,
  ne555,
  optocoupler,
  quartz,
  regulator,
  relay,
  resistor,
  serie74hcxx,
  tda2822,
  tda3886,
  thyristor,
  tl494,
  transformer,
  transistor,
} from "../text/markdown";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Metadata, ResolvingMetadata } from "next";
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const slug = (await params).slug;
  let title = "";
  let description = "";
  let keywords: string[] = [];
  let image = "";
  const baseUrl = "https://www.circuitskill.com"; // Change si ton domaine final est différent
  const canonicalUrl = `${baseUrl}/component/${slug}`;
  // Tu peux ici étendre le switch pour plus de slugs/pages
  switch (slug) {
    case "resistance":
      title = "What is Electrical Resistance? | CircuitSkill Guide";
      description =
        "Learn the concept of electrical resistance, how it limits current flow, and how it applies perfectly to Ohm's Law in electronic circuits.";
      keywords = [
        "resistance",
        "électronique",
        "resistor",
        "RC",
        "ohm's law",
        "resistor color code",
      ];
      image = "https://www.circuitskill.com/component_all_resistance.png";
      break;
    case "transistor":
      title = "What is a Transistor & How Does It Work? BJT & FET";
      description =
        "Discover the fundamentals of transistors. Learn about BJT, FET, NPN vs PNP junctions, and how they amplify or switch electrical signals.";
      keywords = [
        "transistor types",
        "how transistors work",
        "NPN vs PNP",
        "transistor amplifier",
        "transistor switch",
        "BJT transistor",
        "transistor in circuits",
        "MOSFET vs BJT",
        "transistor applications",
        "transistor characteristics",
      ];
      image = "https://www.circuitskill.com/component_all_transistor.png";
      break;
    case "capacitor":
      title = "What is a Capacitor? Types, Functions & Symbols";
      description =
        "Understand how capacitors store electrical energy in an electric field. Explore the different types, dielectric materials, and schematic symbols.";
      keywords = [
        "capacitor types",
        "capacitor function",
        "electrolytic capacitor",
        "ceramic capacitor",
        "how capacitors work",
      ];
      image = "https://www.circuitskill.com/component_all_capacitor.png";
      break;
    case "diode":
      title = "What is a Diode? Component Functions & Polarity";
      description =
        "A complete guide to diodes. Learn how this key component acts like a valve to allow electric current to flow in only one direction.";
      keywords = [
        "diode types",
        "how diodes work",
        "rectifier diode",
        "Zener diode",
        "LED diode",
        "diode applications",
        "diode polarity",
        "Schottky diode",
        "fast recovery diode",
        "clamping diode",
      ];
      image = "https://www.circuitskill.com/component_all_diode.png";
      break;
    case "thyristor":
      title = "What is a Thyristor? Working Principle & Circuit";
      description =
        "Learn how a thyristor acts as an electronically controlled switch. Explore gate triggering, anode-to-cathode current, and SCR electronics.";
      keywords = [
        "thyristor working principle",
        "SCR circuit",
        "TRIAC and DIAC",
        "thyristor application",
        "thyristor firing",
        "AC control with thyristor",
        "gate triggering",
        "phase control using SCR",
        "thyristor in power electronics",
      ];
      image = "https://www.circuitskill.com/component_thyristor.png";
      break;
    case "inductor":
      title = "What is an Inductor? Coils, Core & Inductance";
      description =
        "Discover how an inductor opposes variations in electric current and stores energy in a magnetic field. Learn about cores and coil types.";
      keywords = [
        "what is an inductor",
        "inductor working principle",
        "inductor in power supply",
        "inductance calculation",
        "magnetic field in inductor",
        "inductor types",
        "air core inductor",
        "ferrite core",
        "choke coil",
        "RL circuit",
      ];
      image = "https://www.circuitskill.com/component_all_inductor.png";
      break;
    case "optoCoupler":
      title = "What is an Optocoupler? Optical Isolation Guide";
      description =
        "Learn how optocouplers use light to transfer electrical signals safely between two isolated circuits. Prevent damage to microcontrollers.";
      keywords = [
        "optocoupler working",
        "optocoupler vs relay",
        "optoisolator use",
        "how optocouplers work",
        "optocoupler applications",
        "LED and phototransistor",
        "optocoupler in microcontroller",
        "isolation circuit",
        "optocoupler datasheet",
        "AC to DC isolation",
      ];
      image = "https://www.circuitskill.com/component_all_optocoupler.png";
      break;
    case "regulator":
      title = "Linear Voltage Regulators | 78XX, LM317 & LDO ICs";
      description =
        "Everything about linear voltage regulators. Learn how they maintain a stable output voltage despite variations in input or load current.";
      keywords = [
        "voltage regulator",
        "linear regulator",
        "switching regulator",
        "7805 voltage regulator",
        "regulator IC",
        "adjustable voltage regulator",
        "power supply regulation",
        "7812 regulator",
        "DC voltage stabilizer",
        "LDO regulator",
      ];
      image = "https://www.circuitskill.com/component_all_regulator.png";
      break;
    case "hallSensor":
      title = "What is a Hall Effect Sensor? Magnetic Circuits";
      description =
        "Discover how a Hall effect sensor works to detect the presence and intensity of magnetic fields in digital and speed detection circuits.";
      keywords = [
        "hall effect sensor working",
        "magnetic field sensor",
        "hall sensor applications",
        "hall effect in electronics",
        "digital hall sensor",
        "hall effect switch",
        "arduino hall sensor",
        "speed detection sensor",
        "proximity sensor hall",
        "linear hall sensor",
      ];
      image = "https://www.circuitskill.com/componentt_effet_hall.png";
      break;
    case "diac":
      title = "What are DIAC & TRIAC Bidirectional Thyristors?";
      description =
        "Explore how DIAC and TRIAC components function as bidirectional switches to control power efficiently in alternating current (AC) circuits.";
      keywords = [
        "DIAC working",
        "DIAC triggering",
        "DIAC in AC circuits",
        "DIAC vs TRIAC",
        "bidirectional diode",
        "DIAC applications",
        "DIAC circuit example",
        "light dimmer DIAC",
        "DIAC datasheet",
        "triggering device",
      ];
      image = "https://www.circuitskill.com/component_all_diac.png";
      break;
    case "transformer":
      title = "How Transformers Work | Step-Up & Step-Down AC";
      description =
        "Learn the fundamentals of electrical transformers, electromagnetic induction, and how they change AC voltage levels safely and efficiently.";
      keywords = [
        "transformer working principle",
        "step up transformer",
        "step down transformer",
        "transformer types",
        "electrical transformer",
        "transformer efficiency",
        "transformer turns ratio",
        "core type transformer",
        "isolation transformer",
        "transformer applications",
      ];
      image = "https://www.circuitskill.com/component_transfo.png";
      break;
    case "ceramic-resonator":
      title = "What is a Ceramic Resonator? Clock Generation";
      description =
        "Understand the piezoelectric properties of ceramic resonators. Learn how they create mechanical resonance for MCU timing circuits.";
      keywords = [
        "ceramic resonator vs quartz",
        "oscillator components",
        "clock generation",
        "ceramic resonator use",
        "ceramic frequency generator",
        "MCU clock circuit",
        "3-pin resonator",
        "oscillator stability",
        "resonator vs crystal",
        "timing component",
      ];
      image =
        "https://www.circuitskill.com/component_all_ceramic_resonator.png";
      break;
    case "relay":
      title = "What is a Relay Switch & How Does It Work? SPDT";
      description =
        "Discover electromechanical and electronic relays. Learn how a low-voltage control circuit can safely switch high-power electrical devices.";
      keywords = [
        "how relays work",
        "electromechanical relay",
        "relay module arduino",
        "relay types",
        "relay switch circuit",
        "relay contact configuration",
        "SPDT relay",
        "coil voltage relay",
        "relay vs transistor",
        "relay applications",
      ];
      image = "https://www.circuitskill.com/component_relais.png";
      break;
    case "fuse":
      title = "What is an Electrical Fuse? Circuit Safety Guide";
      description =
        "Learn how a fuse protects electrical circuits against dangerous overcurrents by melting a conductive element to prevent fires and damage.";
      keywords = [
        "electrical fuse",
        "how fuses work",
        "fuse types",
        "resettable fuse",
        "circuit protection",
        "thermal fuse",
        "fast-blow fuse",
        "fuse rating",
        "fuse in electronics",
        "safety fuse",
      ];
      image = "https://www.circuitskill.com/component_fusible.png";
      break;
    case "electret-micro":
      title = "What is an Electret Microphone? Audio Mini Sensors";
      description =
        "Explore electret condenser microphones. Learn how their built-in electrostatic charge makes them perfect for phones and mobile electronic devices.";
      keywords = [
        "electret microphone working",
        "audio sensor",
        "mic capsule",
        "sound detection",
        "electret condenser mic",
        "microphone circuit",
        "voice input mic",
        "microphone for arduino",
        "sound module",
        "small mic sensor",
      ];
      image = "https://www.circuitskill.com/component_micro.png";
      break;
    case "quartz":
      title = "What is a Quartz Crystal? Precision Oscillators";
      description =
        "Discover how quartz crystals use piezoelectricity to generate precise, stable clock signals for microcontrollers and electronic timing devices.";
      keywords = [
        "quartz crystal oscillator",
        "quartz resonator",
        "timing crystal",
        "crystal oscillator circuit",
        "frequency stability",
        "quartz vs ceramic",
        "microcontroller clock",
        "precision oscillator",
        "watch crystal",
        "MHz crystal",
      ];
      image = "https://www.circuitskill.com/component_all_quartz.png";
      break;
    case "NE555":
      title = "NE555 Timer IC | Circuits & Pulse Generation Pin";
      description =
        "Master the legendary NE555 integrated circuit. Learn how to design astable and monostable circuits for timing, delay, and square waves.";
      keywords = [
        "555 timer IC",
        "NE555 timer projects",
        "astable multivibrator",
        "monostable circuit",
        "pulse generator",
        "NE555 datasheet",
        "555 timer delay",
        "LED flasher circuit",
        "timer oscillator",
        "square wave generator",
      ];
      image = "https://www.circuitskill.com/component_ne555.png";
      break;
    case "tl494":
      title = "TL494 PWM Controller IC Circuit Guide | SMPS";
      description =
        "An overview of the TL494 integrated circuit, widely used to control switch-mode power supplies (SMPS) through pulse-width modulation.";
      keywords = ["TL494 IC", "Inverter", "PWM IC", "signal", "amplification"];
      image = "https://www.circuitskill.com/tl494.png";
      break;
    case "tda2822":
      title = "TDA2822 Stereo Audio Amplifier IC Datasheet Pin";
      description =
        "Learn about the TDA2822 low-power dual audio amplifier IC. Perfect for stereo or bridge mode configurations in battery-powered electronics.";
      keywords = [
        "TDA2822 amplifier",
        "stereo amplifier circuit",
        "low power amplifier",
        "TDA2822 datasheet",
        "audio amp IC",
        "mini audio amp",
        "portable speaker amp",
        "amplifier with TDA2822",
        "audio circuit TDA2822",
        "headphone amplifier",
      ];
      image = "https://www.circuitskill.com/tda2822.png";
      break;
    case "lm386":
      title = "LM386 Low-Voltage Audio Amplifier Circuits Guide";
      description =
        "Discover the popular LM386 audio amplifier IC. Learn how to easily build low-voltage, battery-powered sound projects with minimal components.";
      keywords = [
        "LM386 audio amplifier",
        "LM386 circuit diagram",
        "mini speaker amp",
        "LM386 datasheet",
        "low voltage amp",
        "audio amplifier IC",
        "amplifier with LM386",
        "sound amplifier project",
        "LM386 gain control",
        "microphone amplifier",
      ];
      image = "https://www.circuitskill.com/lm386.png";
      break;
    case "tda3886":
      title = "TDA3886 2x 38W Automotive Audio Amplifier Board";
      description =
        "Explore the TDA3886 high-power automotive audio amplifier. Build a 4-channel or stereo car audio system with high efficiency and power.";
      keywords = [
        "TDA3886 car amplifier",
        "quad audio amplifier",
        "TDA3886 datasheet",
        "4 channel amp",
        "TDA3886 circuit",
        "automotive amplifier",
        "high power audio amp",
        "bridge amplifier IC",
        "stereo amplifier car",
        "amplifier TDA3886 project",
      ];
      image = "https://www.circuitskill.com/tda3886.png";
      break;
    case "serie74hcxx":
      title = "74HCxx Digital Logic Gates IC Series & Functions";
      description =
        "A guide to the 74HCxx High-speed CMOS family. Learn about logic functions, NAND gates, inverters, and shift registers for digital circuits.";
      keywords = [
        "74HC IC series",
        "logic gate ICs",
        "74xx logic family",
        "7400 series functions",
        "NAND gate IC",
        "digital logic IC",
        "74HC595 shift register",
        "TTL vs CMOS",
        "HC74xx datasheet",
        "logic circuit design",
      ];
      image = "https://www.circuitskill.com/74hcxx.png";
      break;
    case "arduino":
      title = "What is Arduino? Microcontroller Guide for Beginners";
      description =
        "Get started with Arduino boards. Learn how easy it is to program electronics, write code, and build your very first microcontroller projects.";
      keywords = ["arduino"];
      image = "https://www.circuitskill.com/arduino/components/board.png";
      break;
    default:
      title = "Electronic Components & Circuits Guide | CircuitSkills";
      description =
        "Explore detailed articles on electronic circuits, basic components, essential calculations, and guides to master electronics engineering.";
      keywords = ["électronique", "composants", "schéma", "calcul", "cours"];
      image = "https://www.circuitskill.com/logo/circuit_skills_logo.jpg";
      break;
  }
  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function ElectronicsComponent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  let markdownContent = "";
  /*const markdownContent = splitTextByLinesAndAddDoubleNewLines(
    await searchDocInDataBase((await params).slug)
  );*/
  const selectMarkdownText = (key: string) => {
    switch (key) {
      case "resistance":
        markdownContent = resistor;

        break;
      case "transistor":
        markdownContent = transistor;

        break;
      case "capacitor":
        markdownContent = capacitor;
        break;
      case "diode":
        markdownContent = diode;

        break;
      case "thyristor":
        markdownContent = thyristor;

        break;
      case "inductor":
        markdownContent = inductor;

        break;
      case "optoCoupler":
        markdownContent = optocoupler;

        break;
      case "regulator":
        markdownContent = regulator;

        break;
      case "hallSensor":
        markdownContent = halleffectsensor;

        break;
      case "diac":
        markdownContent = diac;

        break;
      case "transformer":
        markdownContent = transformer;

        break;
      case "ceramic-resonator":
        markdownContent = ceramicresonator;

        break;
      case "relay":
        markdownContent = relay;

        break;
      case "fuse":
        markdownContent = fuse;

        break;
      case "electret-micro":
        markdownContent = microelectret;

        break;
      case "quartz":
        markdownContent = quartz;

        break;
      case "NE555":
        markdownContent = ne555;

        break;
      case "tl494":
        markdownContent = tl494;

        break;
      case "tda2822":
        markdownContent = tda2822;

        break;
      case "lm386":
        markdownContent = lm386;

        break;
      case "tda3886":
        markdownContent = tda3886;

        break;
      case "serie74hcxx":
        markdownContent = serie74hcxx;
        break;
      case "arduino":
        markdownContent = arduino;
        break;
      default:
        break;
    }
  };
  const slug = (await params).slug;
  selectMarkdownText(slug);

  //console.log(markdownContent);

  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br /> <GetFullAccessSEO />
      <div className="max-w-3xl mx-auto p-6">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{
            h1: ({ node, ...props }) => (
              <h1
                className="text-5xl font-bold text-gray-700 my-10 text-center"
                {...props}
              />
            ),
            h2: ({ node, ...props }) => (
              <h2
                className="text-2xl font-semibold text-green-900 mt-10 mb-3"
                {...props}
              />
            ),
            h3: ({ node, ...props }) => (
              <p
                className="text-xl font-semibold text-gray-600 mt-5 mb-3"
                {...props}
              />
            ),
            p: ({ node, ...props }) => (
              <p className=" text-gray-800 my-1" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="list-disc  text-gray-700" {...props} />
            ),
            li: ({ node, ...props }) => <li {...props} />,

            table: ({ node, ...props }) => (
              <ScrollArea className="w-screen">
                <table
                  className="table-auto w-auto border-collapse border my-5 border-gray-300"
                  {...props}
                />{" "}
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            ),
            th: ({ node, ...props }) => (
              <th
                className="border border-gray-300 bg-gray-200 px-4 py-2"
                {...props}
              />
            ),
            td: ({ node, ...props }) => (
              <td className="border border-gray-300 px-4 py-2" {...props} />
            ),
            img: ({ src, alt }) => (
              <img
                src={src || ""}
                alt={alt || "electronics symbols and images"}
                className=" my-3 md:my-10 mx-auto"
                height="auto"
                width="auto"
              />
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                className="underline text-blue-600 hover:text-blue-800"
              >
                {children}
              </a>
            ),
          }}
        >
          {markdownContent}
        </ReactMarkdown>
      </div>
    </>
  );
}
/*

 code({ node, inline, className, children, ...props }) {
              const [copied, setCopied] = useState(false);
              const match = /language-(\w+)/.exec(className || "");

              if (inline) {
                return <code className="bg-gray-100 px-1 py-0.5 rounded" {...props}>{children}</code>;
              }

              const codeText = String(children).replace(/\n$/, "");

              return (
                <div className="relative group">
                  <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(codeText);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                    className="absolute top-2 right-2 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>);
},
*/
