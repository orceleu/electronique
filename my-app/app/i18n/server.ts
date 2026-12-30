import type { Metadata } from "next";
import { DEFAULT_LANG, LANGUAGES, localizedPath } from "./languages";
import { translate, type Dict, type Vars } from "./translate";

export const SITE = "https://www.circuitskill.com";

export async function getDict(lang: string): Promise<Dict> {
  if (lang === DEFAULT_LANG) return {};
  return (await import(`./locales/${lang}.json`)).default;
}

/** `t` and `href` for server components. */
export async function getI18n(lang: string) {
  const dict = await getDict(lang);
  return {
    lang,
    t: (text: string, vars?: Vars) => translate(dict, text, vars),
    href: (path: string) => localizedPath(path, lang),
  };
}

/** Canonical and hreflang of a translated page: the same list on every version. */
export function alternates(path: string, lang: string): Metadata["alternates"] {
  const url = (l: string) => SITE + localizedPath(path, l);
  return {
    canonical: url(lang),
    languages: {
      ...Object.fromEntries(LANGUAGES.map((l) => [l.code, url(l.code)])),
      "x-default": url(DEFAULT_LANG),
    },
  };
}

/** Open Graph locale (Facebook only knows language_COUNTRY). */
export const ogLocale = (lang: string) =>
  ({
    en: "en_US",
    fr: "fr_FR",
    es: "es_ES",
    pt: "pt_BR",
    de: "de_DE",
    it: "it_IT",
    ar: "ar_AR",
    hi: "hi_IN",
    id: "id_ID",
    ru: "ru_RU",
    tr: "tr_TR",
    ja: "ja_JP",
  })[lang] ?? lang;

/** Title, description, canonical, hreflang and sharing card of a translated page. */
export async function pageMetadata(
  lang: string,
  path: string,
  title: string,
  description: string,
): Promise<Metadata> {
  const { t } = await getI18n(lang);
  const text = { title: t(title), description: t(description) };
  return {
    ...text,
    alternates: alternates(path, lang),
    openGraph: {
      ...text,
      siteName: "CircuitSkill",
      type: "website",
      locale: ogLocale(lang),
      url: SITE + localizedPath(path, lang),
      images: [{ url: `${SITE}/logo/opengraph.png` }],
    },
    twitter: { card: "summary_large_image", ...text },
  };
}
