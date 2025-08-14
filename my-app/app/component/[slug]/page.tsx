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
/*export const metadata: Metadata = {
  title: "Basic Electronic Components – Explained Simply",
  description:
    "Learn everything about the most common electronic components: resistors, capacitors, transistors, diodes, inductors, and more. Simple explanations for beginners and makers.",
  keywords: [
    "electronic components",
    "resistor",
    "capacitor",
    "transistor",
    "diode",
    "inductor",
    "basic electronics",
    "learn electronics",
    "components guide",
    "circuit building blocks",
  ],
  openGraph: {
    title: "Basic Electronic Components – Explained Simply",
    description:
      "Discover the fundamental components in electronics: resistors, capacitors, transistors, and more.",
    url: `https://circuitskills.app/component/`,
    type: "website",
    images: [
      {
        url: "https://circuitskills.app/public/component_all_capacitor.png",
        width: 1200,
        height: 630,
        alt: "Basic electronic components illustration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Basic Electronic Components – Explained Simply",
    description:
      "Learn the purpose of resistors, capacitors, diodes, transistors and other key components in electronics.",
    images: ["https://circuitskills.app/public/component_all_capacitor.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};
*/
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = (await params).slug;
  let title = "";
  let description = "";
  let keywords: string[] = [];
  let image = "";
  const baseUrl = "https://www.circuitskills.app"; // Change si ton domaine final est différent
  const canonicalUrl = `${baseUrl}/component/${slug}`;
  // Tu peux ici étendre le switch pour plus de slugs/pages
  switch (slug) {
    case "resistance":
      title = "Concept of Resistance";
      description =
        "Resistance is the opposition of a circuit to the flow of electric current. It limits the current flow: the higher the resistance, the more difficult it is for the current (measured in amperes, A) to circulate. This principle is perfectly illustrated by Ohm's Law (V = R × I). The concept can be understood as follows: the greater the resistance (R), the higher the voltage (V) required to allow a given current (I) to flow.";
      keywords = [
        "resistance",
        "électronique",
        "resistor",
        "RC",
        "ohm's law",
        "resistor color code",
      ];
      image = "https://www.circuitskills.app/component_all_resistance.png";
      break;

    case "transistor":
      title = "What's a transistor?";
      description =
        "A transistor is a fundamental electronic component that plays a key role in amplifying and switching electrical signals. It is widely used in numerous electronic devices such as computers, televisions, mobile phones, radios, etc. (a processor can contain billions of them at nanometer-scale dimensions). The transistor is composed of three layers of semiconductor materials: N-type (negative), P-type (positive), and again N-type (negative) or vice versa, thus forming two PN junctions. Transistors can be divided into two main types: the bipolar junction transistor (BJT) and the field-effect transistor (FET).";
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
      image = "https://www.circuitskills.app/component_all_transistor.png";
      break;

    case "capacitor":
      title = "What's a capacitor?";
      description =
        "A capacitor is a passive electronic component used to store electrical energy in an electric field. It acts as an electricity reservoir and consists of two conductive plates (called electrodes) separated by an insulating material (called a dielectric). When a voltage is applied across the two plates, opposite electric charges accumulate on each, creating an electric field.There are various types of capacitors, differing in composition and operation. Observe the different types along with their corresponding symbols.";
      keywords = [
        "capacitor types",
        "capacitor function",
        "electrolytic capacitor",
        "ceramic capacitor",
        "how capacitors work",
      ];
      image = "https://www.circuitskills.app/component_all_capacitor.png";
      break;
    case "diode":
      title = "What's a diode?";
      description =
        "A diode is an electronic component that allows current to flow in only one direction. It acts like a valve: it lets electricity pass in one direction but blocks it in the other. It consists of two terminals: the anode (positive side) and the cathode (negative side).";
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
      image = "https://www.circuitskills.app/component_all_diode.png";
      break;
    case "thyristor":
      title = "What's a thyristor?";
      description =
        "A thyristor is a unidirectional semiconductor component with three terminals (anode, cathode, gate) that acts as an electronically controlled switch triggered by a brief current applied to its gate. Once triggered by this current, it conducts a large current from the anode to the cathode and remains conductive even after the gate current is removed—until the main current is interrupted or reversed.";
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
      image = "https://www.circuitskills.app/component_thyristor.png";
      break;
    case "inductor":
      title = "What's an inductor?";
      description =
        "A coil, or inductor (measured in Henrys), is a passive electrical component made of a conductive wire wound in a spiral around a core (which can be air, iron, ferrite, etc.). In short, it opposes variations in the electric current passing through it by storing energy in the form of a magnetic field.";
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
      image = "https://www.circuitskills.app/component_all_inductor.png";
      break;
    case "optoCoupler":
      title = "What's an optocoupler?";
      description =
        "An optocoupler, also called an opto-isolator or optical coupler, is an electronic component that allows an electrical signal to be transferred between two completely electrically isolated circuits by using light as the transmission medium.";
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
      image = "https://www.circuitskills.app/component_all_optocoupler.png";
      break;
    case "regulator":
      title = "What's a linear regulator? | 78XX | LM317 | LDO (low dropout)";
      description = `A linear regulator is an electronic circuit that maintains a constant output voltage despite variations in input voltage, load current, or temperature. It operates by dissipating excess voltage as heat, hence the term "linear."In short, it is a component that takes a variable input voltage and produces a stable, predetermined output voltage.`;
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
      image = "https://www.circuitskills.app/component_all_regulator.png";
      break;
    case "hallSensor":
      title = "What's a Hall Effect Sensor?";
      description =
        "A Hall effect sensor is a device that detects the presence and intensity of a magnetic field by utilizing the physical phenomenon known as the Hall effect.";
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
      image = "https://www.circuitskills.app/componentt_effet_hall.png";
      break;
    case "diac":
      title = "What's a DIAC | TRIAC?";
      description =
        "A DIAC (Diode for Alternating Current) and a TRIAC (Triode for Alternating Current) are two types of bidirectional thyristors used in alternating current (AC) circuits to control power in electrical devices.";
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
      image = "https://www.circuitskills.app/component_all_diac.png";
      break;
    case "transformer":
      title = "What's a transformer? ";
      description =
        "A transformer is a passive electrical device that transfers electrical energy from one alternating current (AC) circuit to one or more other circuits, either increasing (step-up) or decreasing (step-down) the voltage. It operates on the principle of electromagnetic induction.";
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
      image = "https://www.circuitskills.app/component_transfo.png";
      break;
    case "ceramic-resonator":
      title = "What's a ceramic resonator?";
      description =
        "A ceramic resonator is a passive electronic component that uses the piezoelectric properties of certain ceramic materials to create mechanical resonance at a specific frequency. This mechanical resonance is then converted into electrical resonance at the same frequency.";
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
        "https://www.circuitskills.app/component_all_ceramic_resonator.png";
      break;
    case "relay":
      title = "relay ";
      description =
        "A relay is an electromechanical or electronic switch that allows control of a high-power (or high-voltage) circuit using a low-power (or low-voltage) control circuit. In other words, it acts as an intermediary, enabling a small current to control a much larger one.";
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
      image = "https://www.circuitskills.app/component_relais.png";
      break;
    case "fuse":
      title = "What's a fuse? ";
      description =
        "A fuse is a single-use electrical safety device designed to protect an electrical circuit against overcurrents (excessive current). Its primary role is to interrupt the circuit by melting a conductive element when an abnormally high current flows through it, thereby preventing damage to equipment, fires, or injuries to people.";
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
      image = "https://www.circuitskills.app/component_fusible.png";
      break;
    case "electret-micro":
      title = "Electret Micro";
      description =
        "An electret microphone is a type of condenser (or capacitive) microphone that uses an electret material with a permanent electrostatic charge. Unlike traditional condenser microphones that require an external bias voltage, electret microphones have this charge built-in, making them simpler, smaller, and often less expensive. They are extremely widespread in a vast range of applications, from mobile phones to professional recording systems.";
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
      image = "https://www.circuitskills.app/component_micro.png";
      break;
    case "quartz":
      title = "what's a Quartz? | electronics - circuitskills";
      description =
        "A quartz (or quartz crystal) is an essential passive electronic component primarily used to generate precise and stable clock signals in a wide range of electronic devices. It exploits the physical property of piezoelectricity found in natural or synthetic quartz crystals.";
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
      image = "https://www.circuitskills.app/component_all_quartz.png";
      break;
    case "NE555":
      title = "NE555 Timer";
      description =
        "The NE555 integrated circuit, more commonly called the 555 timer, is an extremely versatile and popular IC used for a wide variety of timing, delay, pulse generation, and oscillator applications. It was first introduced in 1971 by Signetics (which was later acquired by Philips, and now NXP Semiconductors) and has remained an electronics staple due to its ease of use, low cost, and stability.";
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
      image = "https://www.circuitskills.app/component_ne555.png";
      break;
    case "tl494":
      title = "TL494 PWM controller";
      description =
        "The TL494 is a widely-used and versatile integrated circuit (IC) primarily designed for controlling switch-mode power supplies (SMPS) using pulse-width modulation (PWM). It incorporates all necessary functions for switch-mode power supply control, offering flexibility while reducing the number of required external components.";
      keywords = ["TL494 IC", "Inverter", "PWM IC", "signal", "amplification"];
      image = "https://www.circuitskills.app/tl494.png";
      break;

    case "tda2822":
      title = "TDA2822 stereo audio amplifier IC.";
      description =
        "The TDA2822 is a low-power audio amplifier integrated circuit (IC) commonly used in battery-powered portable applications. It is a dual amplifier, meaning it contains two independent amplifiers in a single package. It can be configured to operate in stereo mode (to amplify two separate audio channels) or in bridged mode (BTL - Bridge-Tied Load) to deliver more power to a single speaker.";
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
      image = "https://www.circuitskills.app/tda2822.png";
      break;
    case "lm386":
      title = "the Lm386.";
      description =
        "The LM386 is a low-power audio amplifier integrated circuit (IC) that is extremely popular due to its ease of use and minimal external component requirements. It is primarily designed for low-voltage audio applications, typically battery-powered.";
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
      image = "https://www.circuitskills.app/lm386.png";
      break;
    case "tda3886":
      title = "TDA3886 2x 38W audio amplifier";
      description =
        "The LM386 is a low-power audio amplifier integrated circuit (IC) that is extremely popular due to its ease of use and minimal external component requirements. It is primarily designed for low-voltage audio applications, typically battery-powered.";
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
      image = "hhttps://www.circuitskills.app/tda3886.png";
      break;
    case "serie74hcxx":
      title = "HC74CXX";
      description =
        "The 74HCxx series refers to a popular family of digital logic integrated circuits using High-speed CMOS (Complementary Metal-Oxide-Semiconductor) technology. They belong to the larger 7400 series of logic ICs, which includes various logic technologies (TTL, LS, HCT, etc.). The 'xx' designation represents a specific number identifying the IC's particular logic function (e.g., 74HC00 is a quad 2-input NAND gate, 74HC04 is a hex inverter, 74HC32 is a quad 2-input OR gate, etc.).";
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
      image = "https://www.circuitskills.app/74hcxx.png";
      break;
    case "arduino":
      title = "What is Arduino ?";
      description =
        "Arduino is a microcontroller board that makes it really easy to program electronics. It’s an easy way to get started with microcontrollers that I highly recommend since it lets you jump right into the code and do stuff from the start.";
      keywords = ["arduino"];
      image = "https://www.circuitskills.app/arduino/components/board.png";
      break;

    default:
      title = "Article d’électronique - CircuitSkill";
      description =
        "Explorez les articles détaillés sur les circuits électroniques, composants et calculs essentiels.";
      keywords = ["électronique", "composants", "schéma", "calcul", "cours"];
      image = "https://electronique.vercel.app/images/default-thumbnail.png";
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
      {" "}
      <TopBar title={`${appName}/${slug}`} />
      <br />
      <br />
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
              <h2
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
      <AiSidechat />
      <GetFullAccessSEO />
      <Footer />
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
