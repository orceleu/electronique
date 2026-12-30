"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { closeConsentBanner, getConsentState, saveChoice } from "../lib/consent";
import { useI18n } from "../i18n/client";
import { isRtl } from "../i18n/languages";
import { consentTexts } from "../lib/consent-texts";

// Same size, colour and weight for "accept" and "refuse": neither is pushed.
const MAIN_BUTTON =
  "flex-1 whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

export default function ConsentBanner() {
  const { lang: pageLang } = useI18n();
  // A translated page keeps its language; English pages follow the browser.
  const [{ lang, t }] = useState(() =>
    consentTexts(pageLang === "en" ? navigator.languages : [pageLang]),
  );
  const [initial] = useState(getConsentState);
  // Unticked until the visitor has said yes.
  const [analytics, setAnalytics] = useState(initial.analytics);
  const [marketing, setMarketing] = useState(initial.marketing);
  const [title, text, stats, ads, accept, refuse, save, privacy, close] = t;

  return (
    <section
      role="region"
      lang={lang}
      dir={isRtl(lang) ? "rtl" : "ltr"}
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-h-[85vh] max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="consent-title" className="text-base font-bold">
          {title}
        </h2>
        {initial.decided && (
          <button type="button" aria-label={close} onClick={closeConsentBanner} className="-m-2 p-2">
            <X className="h-5 w-5" aria-hidden />
          </button>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        {text}{" "}
        <Link href="/privacy" className="font-medium underline underline-offset-2">
          {privacy}
        </Link>
      </p>
      <div className="mt-3 space-y-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 accent-emerald-700" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
          {stats}
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 accent-emerald-700" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
          {ads}
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={MAIN_BUTTON} onClick={() => saveChoice({ analytics: false, marketing: false })}>
          {refuse}
        </button>
        <button type="button" className={MAIN_BUTTON} onClick={() => saveChoice({ analytics: true, marketing: true })}>
          {accept}
        </button>
      </div>
      <button
        type="button"
        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
        onClick={() => saveChoice({ analytics, marketing })}
      >
        {save}
      </button>
    </section>
  );
}
