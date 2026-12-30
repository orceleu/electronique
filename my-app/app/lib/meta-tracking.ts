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
  | "EbookDownloaded"
  | "SchematicDownloaded"
  | "SimulatorStarted"
  | "CalculatorUsed"
  | "Purchase"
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

  // Browser Pixel
  if (window.fbq) {
    if (STANDARD_EVENTS.has(eventName)) {
      window.fbq("track", eventName, data, {
        eventID: eventId,
      });
    } else {
      window.fbq("trackCustom", eventName, data, {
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
      customData: data,
      userData,
    }),
  }).catch((error) => {
    console.error("Meta tracking error:", error);
  });
}
