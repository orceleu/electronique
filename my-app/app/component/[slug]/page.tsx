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
import { Metadata } from "next";
export const metadata: Metadata = {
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
                alt={alt || "Image"}
                className=" w-max my-3 md:my-10 h-auto   mx-auto"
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
      <Footer />
    </>
  );
}
