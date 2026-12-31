"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { useI18n } from "../i18n/client";
import {
  LANGUAGES,
  languagesOf,
  localizedPath,
  searchLanguages,
  splitPath,
} from "../i18n/languages";

/** Language menu of the header, with a search bar. */
export default function LanguagePicker() {
  const { lang, t } = useI18n();
  const { path } = splitPath(usePathname());
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  // Same page in the other language, or its home page if it is not translated.
  const available = languagesOf(path);
  const current = LANGUAGES.find((l) => l.code === lang)!;
  const results = searchLanguages(query);

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={`${t("Language")}: ${current.label}`}
        aria-expanded={open}
        onClick={() => {
          setQuery("");
          setOpen(!open);
        }}
        className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-gray-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <Globe className="h-5 w-5 text-emerald-600" aria-hidden />
        <span className="uppercase">{lang}</span>
        <ChevronDown className="h-4 w-4" aria-hidden />
      </button>

      {open && (
        <div className="absolute end-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
          <label className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 focus-within:border-emerald-500">
            <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t("Search a language")}
              placeholder={t("Search a language")}
              className="h-10 w-full min-w-0 bg-transparent text-base outline-none md:text-sm"
            />
          </label>
          <ul className="mt-2 max-h-80 overflow-y-auto overscroll-contain">
            {results.map((l) => (
              <li key={l.code}>
                {/* Another language is another page frame: a full load is needed. */}
                <a
                  href={
                    l.code === lang && available.includes(l)
                      ? undefined
                      : localizedPath(available.includes(l) ? path : "/", l.code)
                  }
                  onClick={() => setOpen(false)}
                  hrefLang={l.code}
                  lang={l.code}
                  aria-current={l.code === lang ? "true" : undefined}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    l.code === lang
                      ? "bg-emerald-50 font-semibold text-emerald-800"
                      : "text-gray-800 hover:bg-slate-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/flags/${l.flag}.svg`}
                    alt=""
                    width={24}
                    height={16}
                    className="h-4 w-6 shrink-0 rounded-sm ring-1 ring-black/10"
                  />
                  <bdi className="flex-1">{l.label}</bdi>
                  {l.code === lang && <Check className="h-4 w-4" aria-hidden />}
                </a>
              </li>
            ))}
            {results.length === 0 && (
              <li className="px-3 py-4 text-center text-sm text-slate-500">
                {t("No language found")}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
