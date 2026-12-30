"use client";

import {
  CONSENT_COOKIE,
  parseChoice,
  serializeChoice,
  type Choice,
} from "./consent-rules";

declare global {
  interface Window {
    dataLayer?: any[];
  }
}

export type ConsentState = Choice & {
  /** false until the choice, or the visitor's region, is known. */
  decided: boolean;
  bannerOpen: boolean;
};

const INITIAL: ConsentState = {
  decided: false,
  bannerOpen: false,
  analytics: false,
  marketing: false,
};

let state = INITIAL;
let started = false;
const listeners = new Set<() => void>();

export const getConsentState = () => state;
export const getServerConsentState = () => INITIAL;
export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function update(next: Partial<ConsentState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

const readCookie = () =>
  document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);

/** Google Consent Mode v2. Must run before the Google script is loaded. */
function gtagConsent(command: "default" | "update", choice: Choice) {
  const layer = (window.dataLayer = window.dataLayer || []);
  const ads = choice.marketing ? "granted" : "denied";
  // Google only reads an `arguments` object, not an array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  }
  gtag("consent", command, {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  });
}

function apply(choice: Choice) {
  gtagConsent(state.decided ? "update" : "default", choice);
  update({ ...choice, decided: true, bannerOpen: false });
}

export async function startConsent() {
  if (started) return;
  started = true;

  const saved = parseChoice(readCookie());
  if (saved) return apply(saved);

  let required = true;
  try {
    const response = await fetch("/api/consent-region", { cache: "no-store" });
    if (response.ok) required = (await response.json()).required !== false;
  } catch {
    // Region unknown: ask.
  }
  if (state.decided) return;
  if (required) update({ bannerOpen: true });
  else apply({ analytics: true, marketing: true });
}

function deleteTrackingCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

export function saveChoice(choice: Choice) {
  const withdrawn =
    (state.analytics && !choice.analytics) ||
    (state.marketing && !choice.marketing);
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  // Six months, then the question is asked again.
  document.cookie = `${CONSENT_COOKIE}=${serializeChoice(choice)}; path=/; max-age=15552000; samesite=lax${secure}`;

  apply(choice);
  if (!choice.analytics || !choice.marketing) {
    if (withdrawn) {
      deleteTrackingCookies();
      // Scripts already loaded can only be stopped by loading the page again.
      window.location.reload();
    }
  }
}

export const openConsentBanner = () => update({ bannerOpen: true });
export const closeConsentBanner = () => update({ bannerOpen: false });

/** Runs `callback` once if advertising tracking is allowed, never otherwise. */
export function whenMarketingAllowed(callback: () => void) {
  if (state.decided) {
    if (state.marketing) callback();
    return;
  }
  // The banner is showing: what happened before the answer is not tracked.
  if (state.bannerOpen) return;
  const stop = subscribeConsent(() => {
    stop();
    // Let the Meta script mount first.
    if (state.decided && state.marketing) setTimeout(callback, 0);
  });
}
