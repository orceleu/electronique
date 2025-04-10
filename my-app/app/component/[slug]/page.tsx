import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/app/auth/firebase/config";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TopBar from "../TopBar";
import { appName } from "@/app/constKey/constKey";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // Importez le style de KaTeX
import Footer from "@/app/clientComponent/footer";
import AiSidechat from "@/app/clientComponent/aiSidechat";
export default async function ElectronicsComponent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const searchDocInDataBase = async (key: string): Promise<string> => {
    try {
      const q = query(
        collection(db, "component_texts"),
        where("title", "==", key)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => doc.data().content)[0] || "";
    } catch (error) {
      console.error("Erreur lors de la récupération des données :", error);
      return "Erreur lors du chargement du contenu.";
    }
  };
  function reformatTextWithLineBreaks(text: string): string {
    return text
      .replace(/"\n\n"/g, "\n\n\n") // Double saut de ligne -> Triple saut de ligne
      .replace(/"\n"/g, "\n\n"); // Simple saut de ligne -> Double saut de ligne
  }
  function splitTextByLinesAndAddDoubleNewLines(text: string): string {
    // Split le texte en un tableau en utilisant les sauts de ligne comme séparateur
    const linesArray: string[] = text.split("&");

    // Ajoute 2 sauts de ligne supplémentaires à chaque élément du tableau
    const linesWithDoubleNewLines: string[] = linesArray.map(
      (line) => line + "\n\n"
    );

    // Convertit le tableau en une chaîne de caractères
    const resultString: string = linesWithDoubleNewLines.join("");

    return resultString;
  }
  const markdownContent = splitTextByLinesAndAddDoubleNewLines(
    await searchDocInDataBase((await params).slug)
  );
  console.log(markdownContent);

  return (
    <>
      {" "}
      <TopBar title={`${appName}/component`} />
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
                className="text-2xl font-semibold text-green-900 mt-10 mb-1"
                {...props}
              />
            ),
            h3: ({ node, ...props }) => (
              <h2
                className="text-xl font-semibold text-gray-600 mt-5 mb-1"
                {...props}
              />
            ),
            p: ({ node, ...props }) => (
              <p className=" text-gray-800 my-1" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="list-disc  text-gray-700 underline" {...props} />
            ),
            li: ({ node, ...props }) => <li {...props} />,

            table: ({ node, ...props }) => (
              <table
                className="table-auto w-full border-collapse border my-5 border-gray-300"
                {...props}
              />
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
                className=" w-max my-2 md:my-10 h-auto   mx-auto"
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
