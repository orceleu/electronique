import { calcJsonLd } from "@/app/lib/calc-pages";

/** Around every calculator page, in every language. */
export default async function CalcFrame({
  lang,
  slug,
  children,
}: {
  lang: string;
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(await calcJsonLd(lang, slug)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      {children}
    </>
  );
}
