import { CALCULATOR_ROUTES, COMPONENT_ROUTES } from "../lib/item-routes";

/**
 * The 56 languages of the project (same list as StockEasy and ExpiTracker).
 * `code` is the folder in the address, the hreflang and the <html lang> value.
 * `flag`: file in public/flags (SVG: Windows does not show flag emojis).
 * `names`: names in English, French, Spanish and Portuguese, for the search bar.
 */
export type Language = {
  code: string;
  label: string;
  flag: string;
  names: string;
  rtl?: boolean;
};

export const ALL_LANGUAGES: Language[] = [
  {
    code: "fr",
    label: "Français",
    flag: "fr",
    names: "French Français Francés Francês",
  },
  {
    code: "en",
    label: "English",
    flag: "gb",
    names: "English Anglais Inglés Inglês",
  },
  {
    code: "es",
    label: "Español",
    flag: "es",
    names: "Spanish Espagnol Español Espanhol",
  },
  {
    code: "pt",
    label: "Português",
    flag: "br",
    names: "Portuguese Portugais Portugués Português",
  },
  {
    code: "ar",
    label: "العربية",
    flag: "sa",
    names: "Arabic Arabe Árabe",
    rtl: true,
  },
  { code: "tr", label: "Türkçe", flag: "tr", names: "Turkish Turc Turco" },
  {
    code: "de",
    label: "Deutsch",
    flag: "de",
    names: "German Allemand Alemán Alemão",
  },
  {
    code: "id",
    label: "Bahasa Indonesia",
    flag: "id",
    names: "Indonesian Indonésien Indonesio Indonésio",
  },
  {
    code: "ru",
    label: "Русский",
    flag: "ru",
    names: "Russian Russe Ruso Russo",
  },
  { code: "hi", label: "हिन्दी", flag: "in", names: "Hindi" },
  {
    code: "sw",
    label: "Kiswahili",
    flag: "tz",
    names: "Swahili Suajili Suaíli",
  },
  { code: "bn", label: "বাংলা", flag: "bd", names: "Bengali Bangla Bengalí" },
  { code: "ur", label: "اردو", flag: "pk", names: "Urdu Ourdou", rtl: true },
  {
    code: "vi",
    label: "Tiếng Việt",
    flag: "vn",
    names: "Vietnamese Vietnamien Vietnamita",
  },
  {
    code: "th",
    label: "ไทย",
    flag: "th",
    names: "Thai Thaï Tailandés Tailandês",
  },
  {
    code: "ja",
    label: "日本語",
    flag: "jp",
    names: "Japanese Japonais Japonés Japonês",
  },
  { code: "ko", label: "한국어", flag: "kr", names: "Korean Coréen Coreano" },
  { code: "am", label: "አማርኛ", flag: "et", names: "Amharic Amharique Amárico" },
  {
    code: "ms",
    label: "Bahasa Melayu",
    flag: "my",
    names: "Malay Malais Malayo Malaio",
  },
  {
    code: "fil",
    label: "Filipino",
    flag: "ph",
    names: "Filipino Philippin Tagalog",
  },
  {
    code: "it",
    label: "Italiano",
    flag: "it",
    names: "Italian Italien Italiano",
  },
  {
    code: "pl",
    label: "Polski",
    flag: "pl",
    names: "Polish Polonais Polaco Polonês",
  },
  {
    code: "ro",
    label: "Română",
    flag: "ro",
    names: "Romanian Roumain Rumano Romeno",
  },
  {
    code: "nl",
    label: "Nederlands",
    flag: "nl",
    names: "Dutch Néerlandais Neerlandés Holandês",
  },
  {
    code: "bg",
    label: "Български",
    flag: "bg",
    names: "Bulgarian Bulgare Búlgaro",
  },
  {
    code: "hr",
    label: "Hrvatski",
    flag: "hr",
    names: "Croatian Croate Croata",
  },
  {
    code: "cs",
    label: "Čeština",
    flag: "cz",
    names: "Czech Tchèque Checo Tcheco",
  },
  {
    code: "da",
    label: "Dansk",
    flag: "dk",
    names: "Danish Danois Danés Dinamarquês",
  },
  {
    code: "el",
    label: "Ελληνικά",
    flag: "gr",
    names: "Greek Grec Griego Grego",
  },
  {
    code: "et",
    label: "Eesti",
    flag: "ee",
    names: "Estonian Estonien Estonio Estoniano",
  },
  {
    code: "fi",
    label: "Suomi",
    flag: "fi",
    names: "Finnish Finnois Finlandés Finlandês",
  },
  {
    code: "hu",
    label: "Magyar",
    flag: "hu",
    names: "Hungarian Hongrois Húngaro",
  },
  {
    code: "is",
    label: "Íslenska",
    flag: "is",
    names: "Icelandic Islandais Islandés Islandês",
  },
  {
    code: "lv",
    label: "Latviešu",
    flag: "lv",
    names: "Latvian Letton Letón Letão",
  },
  {
    code: "lt",
    label: "Lietuvių",
    flag: "lt",
    names: "Lithuanian Lituanien Lituano",
  },
  {
    code: "nb",
    label: "Norsk",
    flag: "no",
    names: "Norwegian Norvégien Noruego Norueguês",
  },
  {
    code: "sk",
    label: "Slovenčina",
    flag: "sk",
    names: "Slovak Slovaque Eslovaco",
  },
  {
    code: "sl",
    label: "Slovenščina",
    flag: "si",
    names: "Slovenian Slovène Esloveno",
  },
  { code: "sv", label: "Svenska", flag: "se", names: "Swedish Suédois Sueco" },
  {
    code: "sq",
    label: "Shqip",
    flag: "al",
    names: "Albanian Albanais Albanés Albanês",
  },
  {
    code: "hy",
    label: "Հայերեն",
    flag: "am",
    names: "Armenian Arménien Armenio Armênio",
  },
  {
    code: "az",
    label: "Azərbaycanca",
    flag: "az",
    names: "Azerbaijani Azéri Azerí Azerbaijano",
  },
  {
    code: "km",
    label: "ខ្មែរ",
    flag: "kh",
    names: "Khmer Cambodian Cambodgien Jemer Camboyano Cambojano",
  },
  {
    code: "zh-Hans",
    label: "简体中文",
    flag: "cn",
    names: "Chinese Chinois Chino Chinês Simplified Simplifié Mandarin",
  },
  {
    code: "zh-Hant",
    label: "繁體中文",
    flag: "tw",
    names: "Chinese Chinois Chino Chinês Traditional Traditionnel Taiwan",
  },
  {
    code: "ka",
    label: "ქართული",
    flag: "ge",
    names: "Georgian Géorgien Georgiano",
  },
  {
    code: "fa",
    label: "فارسی",
    flag: "ir",
    names: "Persian Persan Persa Farsi",
    rtl: true,
  },
  {
    code: "he",
    label: "עברית",
    flag: "il",
    names: "Hebrew Hébreu Hebreo Hebraico",
    rtl: true,
  },
  { code: "lo", label: "ລາວ", flag: "la", names: "Lao Laotien Laosiano" },
  { code: "mn", label: "Монгол", flag: "mn", names: "Mongolian Mongol" },
  {
    code: "my",
    label: "မြန်မာ",
    flag: "mm",
    names: "Burmese Birman Birmano Birmanês Myanmar",
  },
  {
    code: "ne",
    label: "नेपाली",
    flag: "np",
    names: "Nepali Népalais Nepalí Nepalês",
  },
  {
    code: "mk",
    label: "Македонски",
    flag: "mk",
    names: "Macedonian Macédonien Macedonio Macedônio",
  },
  {
    code: "sr",
    label: "Српски",
    flag: "rs",
    names: "Serbian Serbe Serbio Sérvio",
  },
  {
    code: "si",
    label: "සිංහල",
    flag: "lk",
    names: "Sinhala Cinghalais Cingalés Cingalês",
  },
  {
    code: "uk",
    label: "Українська",
    flag: "ua",
    names: "Ukrainian Ukrainien Ucraniano",
  },
];

export const DEFAULT_LANG = "en";

/** Languages with a complete file in ./locales. Only these are shown and sent to Google. */
export const READY = [
  "en",
  "fr",
  "es",
  "pt",
  "de",
  "it",
  "ar",
  "hi",
  "id",
  "ru",
  "tr",
  "ja",
  "bg",
  "bn",
  "cs",
  "da",
  "el",
  "fa",
  "fi",
  "fil",
  "he",
  "hr",
  "hy",
  "ko",
  "lv",
  "ms",
  "ne",
  "nl",
  "pl",
  "ro",
  "sq",
  "sv",
  "sw",
  "th",
  "uk",
  "ur",
  "vi",
  "zh-Hans",
  "zh-Hant",
  "am",
  "az",
  "et",
  "hu",
  "is",
  "ka",
  "km",
  "lo",
  "lt",
  "mk",
  "mn",
  "my",
  "nb",
  "si",
  "sk",
  "sl",
  "sr",
];

/** Languages with a complete folder in app/content/components. */
export const COMPONENT_LANGS = [
  "en",
  "fr",
  "es",
  "pt",
  "de",
  "it",
  "ar",
  "hi",
  "id",
  "ru",
  "tr",
  "ja",
  "zh-Hans",
  "vi",
  "ko",
  "pl",
  "nl",
  "uk",
  "bn",
  "fa",
  "th",
  "zh-Hant",
];

/** Pages that exist in every ready language. */
const TRANSLATED_PATHS: string[] = [
  "/",
  "/calculators",
  "/components",
  ...Object.values(CALCULATOR_ROUTES),
];

export const LANGUAGES = ALL_LANGUAGES.filter((l) => READY.includes(l.code));

// The op-amp page is written in its own file, in English only.
const COMPONENT_PATHS: string[] = Object.values(COMPONENT_ROUTES).filter(
  (path) => path !== "/component/op-amp",
);

/** Languages in which an English address exists; empty if in English only. */
export function languagesOf(path: string): Language[] {
  if (TRANSLATED_PATHS.includes(path)) return LANGUAGES;
  if (COMPONENT_PATHS.includes(path))
    return LANGUAGES.filter((l) => COMPONENT_LANGS.includes(l.code));
  return [];
}
export const isRtl = (lang: string) =>
  ALL_LANGUAGES.some((l) => l.code === lang && l.rtl);

/** Splits "/fr/calculators" into its language and its English address. */
export function splitPath(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return first !== DEFAULT_LANG && READY.includes(first)
    ? { lang: first, path: "/" + rest.join("/") }
    : { lang: DEFAULT_LANG, path: pathname };
}

/** Address of an English path in a language; stays in English if not translated. */
export function localizedPath(path: string, lang: string) {
  const [, page, tail] = /^([^?#]*)(.*)$/.exec(path)!;
  if (
    lang === DEFAULT_LANG ||
    !languagesOf(page || "/").some((l) => l.code === lang)
  )
    return path;
  return `/${lang}${page === "/" ? "" : page}${tail}`;
}

const simplify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Sorted by name, filtered by own name, code, or name in the four languages above. */
export function searchLanguages(query: string) {
  const q = simplify(query);
  return LANGUAGES.map((l) => ({ l, label: simplify(l.label) }))
    .sort((a, b) => (a.label < b.label ? -1 : 1))
    .filter(
      ({ l, label }) =>
        !q ||
        label.includes(q) ||
        simplify(`${l.code} ${l.names}`)
          .split(/\s+/)
          .some((w) => w.startsWith(q)),
    )
    .map(({ l }) => l);
}
