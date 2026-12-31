import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css"; // Importez le style de KaTeX
import GetFullAccessSEO from "@/app/clientComponent/getFullAccessForSEO";
import { getI18n } from "@/app/i18n/server";
import { componentJsonLd, readComponent } from "@/app/lib/component-pages";

/** Page of one component. The texts are in app/content/components/<lang>. */
export default async function ComponentPage({
  lang,
  slug,
}: {
  lang: string;
  slug: string;
}) {
  const { text } = await readComponent(lang, slug);
  const { href: link } = await getI18n(lang);

  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <GetFullAccessSEO />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(await componentJsonLd(lang, slug)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <div className="max-w-3xl mx-auto p-6 break-words">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{
            h1: ({ node, ...props }) => (
              <h1
                className="text-3xl md:text-5xl break-words font-bold text-gray-700 my-10 text-center"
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
              <div className="my-5 overflow-x-auto">
                <table
                  className="table-auto w-auto border-collapse border border-gray-300"
                  {...props}
                />
              </div>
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
                href={href?.startsWith("/") ? link(href) : href}
                className="underline text-blue-600 hover:text-blue-800"
              >
                {children}
              </a>
            ),
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    </>
  );
}
