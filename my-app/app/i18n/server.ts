import type { Metadata } from "next";
import { DEFAULT_LANG, languagesOf, localizedPath } from "./languages";
import { translate, type Dict, type Vars } from "./translate";
import clientKeys from "./client-keys.json";

export const SITE = "https://www.circuitskill.com";

export async function getDict(lang: string): Promise<Dict> {
  if (lang === DEFAULT_LANG) return {};
  return (await import(`./locales/${lang}.json`)).default;
}

/**
 * The texts a page needs in the browser: the common ones, plus those of one
 * calculator. The whole dictionary would make every page much heavier.
 */
export async function getClientDict(
  lang: string,
  calculator?: string,
): Promise<Dict> {
  const dict = await getDict(lang);
  const calc: Record<string, string[]> = clientKeys.calc;
  const keys = [
    ...clientKeys.base,
    ...((calculator && calc[calculator]) || []),
  ];
  return Object.fromEntries(
    keys.filter((k) => dict[k]).map((k) => [k, dict[k]]),
  );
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
      ...Object.fromEntries(languagesOf(path).map((l) => [l.code, url(l.code)])),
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
    bg: "bg_BG",
    bn: "bn_BD",
    cs: "cs_CZ",
    da: "da_DK",
    el: "el_GR",
    fa: "fa_IR",
    fi: "fi_FI",
    fil: "tl_PH",
    he: "he_IL",
    hr: "hr_HR",
    hy: "hy_AM",
    ko: "ko_KR",
    lv: "lv_LV",
    ms: "ms_MY",
    ne: "ne_NP",
    nl: "nl_NL",
    pl: "pl_PL",
    ro: "ro_RO",
    sq: "sq_AL",
    sv: "sv_SE",
    sw: "sw_KE",
    th: "th_TH",
    uk: "uk_UA",
    ur: "ur_PK",
    vi: "vi_VN",
    "zh-Hans": "zh_CN",
    "zh-Hant": "zh_TW",
    am: "am_ET",
    az: "az_AZ",
    et: "et_EE",
    hu: "hu_HU",
    is: "is_IS",
    ka: "ka_GE",
    km: "km_KH",
    lo: "lo_LA",
    lt: "lt_LT",
    mk: "mk_MK",
    mn: "mn_MN",
    my: "my_MM",
    nb: "nb_NO",
    si: "si_LK",
    sk: "sk_SK",
    sl: "sl_SI",
    sr: "sr_RS",
  })[lang] ?? lang;

/** Title, description, canonical, hreflang and sharing card of a translated page. */
export async function pageMetadata(
  lang: string,
  path: string,
  title: string,
  description: string,
  image = "/logo/opengraph.png",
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
      images: [{ url: SITE + image }],
    },
    twitter: { card: "summary_large_image", ...text },
  };
}
