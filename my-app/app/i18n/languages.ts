import { CALCULATOR_ROUTES, COMPONENT_ROUTES } from "../lib/item-routes";

/**
 * The 56 languages of the project (same list as StockEasy and ExpiTracker).
 * `code` is the folder in the address, the hreflang and the <html lang> value.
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
    flag: "🇫🇷",
    names: "French Français Francés Francês",
  },
  {
    code: "en",
    label: "English",
    flag: "🇬🇧",
    names: "English Anglais Inglés Inglês",
  },
  {
    code: "es",
    label: "Español",
    flag: "🇪🇸",
    names: "Spanish Espagnol Español Espanhol",
  },
  {
    code: "pt",
    label: "Português",
    flag: "🇧🇷",
    names: "Portuguese Portugais Portugués Português",
  },
  {
    code: "ar",
    label: "العربية",
    flag: "🇸🇦",
    names: "Arabic Arabe Árabe",
    rtl: true,
  },
  { code: "tr", label: "Türkçe", flag: "🇹🇷", names: "Turkish Turc Turco" },
  {
    code: "de",
    label: "Deutsch",
    flag: "🇩🇪",
    names: "German Allemand Alemán Alemão",
  },
  {
    code: "id",
    label: "Bahasa Indonesia",
    flag: "🇮🇩",
    names: "Indonesian Indonésien Indonesio Indonésio",
  },
  {
    code: "ru",
    label: "Русский",
    flag: "🇷🇺",
    names: "Russian Russe Ruso Russo",
  },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳", names: "Hindi" },
  {
    code: "sw",
    label: "Kiswahili",
    flag: "🇹🇿",
    names: "Swahili Suajili Suaíli",
  },
  { code: "bn", label: "বাংলা", flag: "🇧🇩", names: "Bengali Bangla Bengalí" },
  { code: "ur", label: "اردو", flag: "🇵🇰", names: "Urdu Ourdou", rtl: true },
  {
    code: "vi",
    label: "Tiếng Việt",
    flag: "🇻🇳",
    names: "Vietnamese Vietnamien Vietnamita",
  },
  {
    code: "th",
    label: "ไทย",
    flag: "🇹🇭",
    names: "Thai Thaï Tailandés Tailandês",
  },
  {
    code: "ja",
    label: "日本語",
    flag: "🇯🇵",
    names: "Japanese Japonais Japonés Japonês",
  },
  { code: "ko", label: "한국어", flag: "🇰🇷", names: "Korean Coréen Coreano" },
  { code: "am", label: "አማርኛ", flag: "🇪🇹", names: "Amharic Amharique Amárico" },
  {
    code: "ms",
    label: "Bahasa Melayu",
    flag: "🇲🇾",
    names: "Malay Malais Malayo Malaio",
  },
  {
    code: "fil",
    label: "Filipino",
    flag: "🇵🇭",
    names: "Filipino Philippin Tagalog",
  },
  {
    code: "it",
    label: "Italiano",
    flag: "🇮🇹",
    names: "Italian Italien Italiano",
  },
  {
    code: "pl",
    label: "Polski",
    flag: "🇵🇱",
    names: "Polish Polonais Polaco Polonês",
  },
  {
    code: "ro",
    label: "Română",
    flag: "🇷🇴",
    names: "Romanian Roumain Rumano Romeno",
  },
  {
    code: "nl",
    label: "Nederlands",
    flag: "🇳🇱",
    names: "Dutch Néerlandais Neerlandés Holandês",
  },
  {
    code: "bg",
    label: "Български",
    flag: "🇧🇬",
    names: "Bulgarian Bulgare Búlgaro",
  },
  {
    code: "hr",
    label: "Hrvatski",
    flag: "🇭🇷",
    names: "Croatian Croate Croata",
  },
  {
    code: "cs",
    label: "Čeština",
    flag: "🇨🇿",
    names: "Czech Tchèque Checo Tcheco",
  },
  {
    code: "da",
    label: "Dansk",
    flag: "🇩🇰",
    names: "Danish Danois Danés Dinamarquês",
  },
  {
    code: "el",
    label: "Ελληνικά",
    flag: "🇬🇷",
    names: "Greek Grec Griego Grego",
  },
  {
    code: "et",
    label: "Eesti",
    flag: "🇪🇪",
    names: "Estonian Estonien Estonio Estoniano",
  },
  {
    code: "fi",
    label: "Suomi",
    flag: "🇫🇮",
    names: "Finnish Finnois Finlandés Finlandês",
  },
  {
    code: "hu",
    label: "Magyar",
    flag: "🇭🇺",
    names: "Hungarian Hongrois Húngaro",
  },
  {
    code: "is",
    label: "Íslenska",
    flag: "🇮🇸",
    names: "Icelandic Islandais Islandés Islandês",
  },
  {
    code: "lv",
    label: "Latviešu",
    flag: "🇱🇻",
    names: "Latvian Letton Letón Letão",
  },
  {
    code: "lt",
    label: "Lietuvių",
    flag: "🇱🇹",
    names: "Lithuanian Lituanien Lituano",
  },
  {
    code: "nb",
    label: "Norsk",
    flag: "🇳🇴",
    names: "Norwegian Norvégien Noruego Norueguês",
  },
  {
    code: "sk",
    label: "Slovenčina",
    flag: "🇸🇰",
    names: "Slovak Slovaque Eslovaco",
  },
  {
    code: "sl",
    label: "Slovenščina",
    flag: "🇸🇮",
    names: "Slovenian Slovène Esloveno",
  },
  { code: "sv", label: "Svenska", flag: "🇸🇪", names: "Swedish Suédois Sueco" },
  {
    code: "sq",
    label: "Shqip",
    flag: "🇦🇱",
    names: "Albanian Albanais Albanés Albanês",
  },
  {
    code: "hy",
    label: "Հայերեն",
    flag: "🇦🇲",
    names: "Armenian Arménien Armenio Armênio",
  },
  {
    code: "az",
    label: "Azərbaycanca",
    flag: "🇦🇿",
    names: "Azerbaijani Azéri Azerí Azerbaijano",
  },
  {
    code: "km",
    label: "ខ្មែរ",
    flag: "🇰🇭",
    names: "Khmer Cambodian Cambodgien Jemer Camboyano Cambojano",
  },
  {
    code: "zh-Hans",
    label: "简体中文",
    flag: "🇨🇳",
    names: "Chinese Chinois Chino Chinês Simplified Simplifié Mandarin",
  },
  {
    code: "zh-Hant",
    label: "繁體中文",
    flag: "🇹🇼",
    names: "Chinese Chinois Chino Chinês Traditional Traditionnel Taiwan",
  },
  {
    code: "ka",
    label: "ქართული",
    flag: "🇬🇪",
    names: "Georgian Géorgien Georgiano",
  },
  {
    code: "fa",
    label: "فارسی",
    flag: "🇮🇷",
    names: "Persian Persan Persa Farsi",
    rtl: true,
  },
  {
    code: "he",
    label: "עברית",
    flag: "🇮🇱",
    names: "Hebrew Hébreu Hebreo Hebraico",
    rtl: true,
  },
  { code: "lo", label: "ລາວ", flag: "🇱🇦", names: "Lao Laotien Laosiano" },
  { code: "mn", label: "Монгол", flag: "🇲🇳", names: "Mongolian Mongol" },
  {
    code: "my",
    label: "မြန်မာ",
    flag: "🇲🇲",
    names: "Burmese Birman Birmano Birmanês Myanmar",
  },
  {
    code: "ne",
    label: "नेपाली",
    flag: "🇳🇵",
    names: "Nepali Népalais Nepalí Nepalês",
  },
  {
    code: "mk",
    label: "Македонски",
    flag: "🇲🇰",
    names: "Macedonian Macédonien Macedonio Macedônio",
  },
  {
    code: "sr",
    label: "Српски",
    flag: "🇷🇸",
    names: "Serbian Serbe Serbio Sérvio",
  },
  {
    code: "si",
    label: "සිංහල",
    flag: "🇱🇰",
    names: "Sinhala Cinghalais Cingalés Cingalês",
  },
  {
    code: "uk",
    label: "Українська",
    flag: "🇺🇦",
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
