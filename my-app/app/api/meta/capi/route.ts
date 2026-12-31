import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { CONSENT_COOKIE, marketingAllowed } from "@/app/lib/consent-rules";

export const runtime = "nodejs";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN;
const API_VERSION = process.env.META_GRAPH_API_VERSION;

const STANDARD_EVENTS = new Set([
  "PageView",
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

const CUSTOM_EVENTS = new Set([
  "EbookDownloaded",
  "SchematicDownloaded",
  "SimulatorStarted",
  "CalculatorUsed",
  "VideoPlayed",
]);

type SuppliedUserData = {
  email?: string | null;
  phone?: string | null;
  externalId?: string | null;
};

function sha256(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function normalizeEmail(email?: string | null) {
  if (typeof email !== "string" || !email.trim()) {
    return undefined;
  }

  return email.trim().toLowerCase();
}

function normalizePhone(phone?: string | null) {
  if (typeof phone !== "string" || !phone.trim()) {
    return undefined;
  }

  // Le numéro doit être fourni avec son indicatif international.
  // Exemple : +509XXXXXXXX
  const normalized = phone.replace(/\D/g, "");

  return normalized.length >= 8 ? normalized : undefined;
}

function normalizeExternalId(externalId?: string | null) {
  if (typeof externalId !== "string" || !externalId.trim()) {
    return undefined;
  }

  return externalId.trim().slice(0, 255);
}

function getClientIp(request: NextRequest): string | undefined {
  // En-têtes généralement fournis par les reverse proxies.
  const candidates = [
    request.headers.get("x-vercel-forwarded-for"),
    request.headers.get("x-forwarded-for"),
    request.headers.get("x-real-ip"),
    request.headers.get("cf-connecting-ip"),
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;

    const addresses = candidate.split(",");

    for (const address of addresses) {
      const ip = address.trim();

      // Accepte les IPv4 et IPv6 valides.
      if (isIP(ip) !== 0) {
        return ip;
      }
    }
  }

  return undefined;
}

function isValidSourceUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;

  try {
    const source = new URL(value);

    const isProductionDomain =
      source.hostname === "circuitskill.com" ||
      source.hostname === "www.circuitskill.com";

    const isLocalhost =
      source.hostname === "localhost" ||
      source.hostname === "127.0.0.1" ||
      source.hostname === "[::1]";

    if (!isProductionDomain && !isLocalhost) {
      return false;
    }

    if (
      source.protocol !== "https:" &&
      !(isLocalhost && source.protocol === "http:")
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

function sanitizeCustomData(
  input: unknown,
): Record<string, unknown> | undefined {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return undefined;
  }

  const clean: Record<string, unknown> = {
    ...(input as Record<string, unknown>),
  };

  const rawValue = clean.value;
  const numericValue =
    typeof rawValue === "number"
      ? rawValue
      : typeof rawValue === "string"
        ? Number(rawValue.replace(",", ".").replace(/[^0-9.-]/g, ""))
        : NaN;

  const currency =
    typeof clean.currency === "string"
      ? clean.currency.trim().toUpperCase()
      : "";

  const isValidValue = Number.isFinite(numericValue) && numericValue > 0;
  const isValidCurrency = /^[A-Z]{3}$/.test(currency);

  if (isValidValue && isValidCurrency) {
    clean.value = Number(numericValue.toFixed(2));
    clean.currency = currency;
  } else {
    delete clean.value;
    delete clean.currency;
  }

  // Nettoyage optionnel des champs vides/invalides
  for (const [key, val] of Object.entries(clean)) {
    if (val === undefined || val === null || val === "") {
      delete clean[key];
    }
  }

  return Object.keys(clean).length > 0 ? clean : undefined;
}

export async function POST(request: NextRequest) {
  try {
    // Without consent nothing is sent to Meta, whatever the browser asks.
    if (
      !marketingAllowed(
        request.cookies.get(CONSENT_COOKIE)?.value,
        request.headers.get("x-vercel-ip-country"),
      )
    ) {
      return new NextResponse(null, { status: 204 });
    }

    if (!PIXEL_ID || !ACCESS_TOKEN || !API_VERSION) {
      return NextResponse.json(
        { error: "Meta CAPI is not configured" },
        { status: 500 },
      );
    }

    const body = await request.json();

    const {
      eventName,
      eventId,
      eventSourceUrl,
      customData,
      userData: suppliedUserData,
    } = body;

    // Vérification de l'événement
    const isStandard =
      typeof eventName === "string" && STANDARD_EVENTS.has(eventName);

    const isCustom =
      typeof eventName === "string" && CUSTOM_EVENTS.has(eventName);

    if (!isStandard && !isCustom) {
      return NextResponse.json(
        { error: "Invalid event name" },
        { status: 400 },
      );
    }

    // Vérification de l'identifiant de déduplication
    if (
      typeof eventId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(eventId)
    ) {
      return NextResponse.json({ error: "Invalid event ID" }, { status: 400 });
    }

    // Vérification du domaine source
    if (!isValidSourceUrl(eventSourceUrl)) {
      return NextResponse.json(
        { error: "Unauthorized or invalid event source URL" },
        { status: 400 },
      );
    }

    // Données utilisateur destinées à Meta
    const userData: Record<string, string | string[]> = {};

    // Cookies Meta
    const fbp = request.cookies.get("_fbp")?.value;
    const fbc = request.cookies.get("_fbc")?.value;

    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;

    // Adresse IP réelle fournie par l'infrastructure
    const clientIp = getClientIp(request);

    if (clientIp) {
      userData.client_ip_address = clientIp;
    }

    // User-Agent
    const userAgent = request.headers.get("user-agent");

    if (userAgent) {
      userData.client_user_agent = userAgent;
    }

    // Informations utilisateur
    const supplied: SuppliedUserData =
      suppliedUserData &&
      typeof suppliedUserData === "object" &&
      !Array.isArray(suppliedUserData)
        ? suppliedUserData
        : {};

    const email = normalizeEmail(supplied.email);
    const phone = normalizePhone(supplied.phone);
    const externalId = normalizeExternalId(supplied.externalId);

    // Email : SHA-256
    if (email) {
      userData.em = [sha256(email)];
    }

    // Téléphone : SHA-256
    if (phone) {
      userData.ph = [sha256(phone)];
    }

    // External ID
    if (externalId) {
      userData.external_id = [externalId];
    }

    // Données personnalisées nettoyées
    const safeCustomData = sanitizeCustomData(customData);

    // Payload Meta CAPI
    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          event_source_url: eventSourceUrl,
          action_source: "website",
          user_data: userData,
          ...(safeCustomData ? { custom_data: safeCustomData } : {}),
        },
      ],
      ...(process.env.META_TEST_EVENT_CODE
        ? {
            test_event_code: process.env.META_TEST_EVENT_CODE,
          }
        : {}),
    };

    // Envoi à Meta
    const response = await fetch(
      `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Meta CAPI error:", {
        status: response.status,
        message: result?.error?.message,
        code: result?.error?.code,
      });

      return NextResponse.json(
        { error: "Meta API request failed" },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      events_received: result.events_received,
      fbtrace_id: result.fbtrace_id,
    });
  } catch (error) {
    console.error("Meta CAPI server error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
