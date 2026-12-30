import { I18nProvider } from "@/app/i18n/client";
import { DEFAULT_LANG } from "@/app/i18n/languages";
import { getClientDict } from "@/app/i18n/server";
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
      {lang === DEFAULT_LANG ? (
        children
      ) : (
        <I18nProvider lang={lang} dict={await getClientDict(lang, slug)}>
          {children}
        </I18nProvider>
      )}
    </>
  );
}
