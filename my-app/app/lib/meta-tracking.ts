"use client";

import { whenMarketingAllowed } from "./consent";

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

type MetaEventName =
  | "ViewContent"
  | "Search"
  | "CompleteRegistration"
  | "InitiateCheckout"
  | "Contact"
  | "AddToWishlist"
  | "AddToCart"
  | "AddPaymentInfo"
  | "Purchase"
  | "EbookDownloaded"
  | "SchematicDownloaded"
  | "SimulatorStarted"
  | "CalculatorUsed"
  | "VideoPlayed";

type MetaEventData = {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  search_string?: string;
  status?: string;
  num_items?: number;
};

type MetaUserData = {
  email?: string | null;
  phone?: string | null;
  externalId?: string | null;
};

const STANDARD_EVENTS = new Set([
  "ViewContent",
  "Search",
  "CompleteRegistration",
  "InitiateCheckout",
  "Contact",
  "AddToWishlist",
  "AddToCart",
  "AddPaymentInfo",
  "Purchase",
]);

function sanitizeCustomData(data: MetaEventData = {}): MetaEventData {
  const clean: MetaEventData = { ...data };

  const rawValue = clean.value as unknown;
  const numericValue =
    typeof rawValue === "number"
      ? rawValue
      : typeof rawValue === "string"
        ? Number(rawValue.replace(",", ".").replace(/[^0-9.-]/g, ""))
        : NaN;

  const rawCurrency =
    typeof clean.currency === "string"
      ? clean.currency.trim().toUpperCase()
      : "";

  const isValidValue = Number.isFinite(numericValue) && numericValue > 0;
  const isValidCurrency = /^[A-Z]{3}$/.test(rawCurrency);

  if (isValidValue && isValidCurrency) {
    clean.value = Number(numericValue.toFixed(2));
    clean.currency = rawCurrency;
  } else {
    delete clean.value;
    delete clean.currency;
  }

  for (const key of Object.keys(clean) as (keyof MetaEventData)[]) {
    const val = clean[key];
    if (val === undefined || val === null || val === "") {
      delete clean[key];
    }
  }

  return clean;
}

export function trackMetaEvent(
  eventName: MetaEventName,
  data: MetaEventData = {},
  userData?: MetaUserData,
) {
  if (typeof window === "undefined") return;

  whenMarketingAllowed(() => sendMetaEvent(eventName, data, userData));
}

function sendMetaEvent(
  eventName: MetaEventName,
  data: MetaEventData,
  userData?: MetaUserData,
) {
  const eventId = crypto.randomUUID();
  const cleanData = sanitizeCustomData(data);

  // Browser Pixel
  if (window.fbq) {
    if (STANDARD_EVENTS.has(eventName)) {
      window.fbq("track", eventName, cleanData, {
        eventID: eventId,
      });
    } else {
      window.fbq("trackCustom", eventName, cleanData, {
        eventID: eventId,
      });
    }
  }

  // Server Conversions API
  fetch("/api/meta/capi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "same-origin",
    keepalive: true,
    body: JSON.stringify({
      eventName,
      eventId,
      eventSourceUrl: window.location.origin + window.location.pathname,
      customData: cleanData,
      userData,
    }),
  }).catch((error) => {
    console.error("Meta tracking error:", error);
  });
}
