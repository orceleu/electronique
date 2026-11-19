import { NextRequest, NextResponse } from "next/server";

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
  "Purchase",
  "Contact",
  "AddToWishlist",
  "AddToCart",
  "AddPaymentInfo",
]);

const CUSTOM_EVENTS = new Set([
  "EbookDownloaded",
  "SchematicDownloaded",
  "SimulatorStarted",
  "CalculatorUsed",
  "VideoPlayed",
]);

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") || undefined;
}

export async function POST(request: NextRequest) {
  try {
    if (!PIXEL_ID || !ACCESS_TOKEN || !API_VERSION) {
      return NextResponse.json(
        { error: "Meta CAPI is not configured" },
        { status: 500 },
      );
    }

    const body = await request.json();

    const { eventName, eventId, eventSourceUrl, customData } = body;

    const isStandard = STANDARD_EVENTS.has(eventName);
    const isCustom = CUSTOM_EVENTS.has(eventName);

    if (!isStandard && !isCustom) {
      return NextResponse.json(
        { error: "Invalid event name" },
        { status: 400 },
      );
    }

    if (
      typeof eventId !== "string" ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(eventId)
    ) {
      return NextResponse.json({ error: "Invalid event ID" }, { status: 400 });
    }

    if (typeof eventSourceUrl !== "string") {
      return NextResponse.json(
        { error: "Invalid event source URL", received: eventSourceUrl },
        { status: 400 },
      );
    }

    let source: URL;

    try {
      source = new URL(eventSourceUrl);
    } catch {
      return NextResponse.json(
        { error: "Malformed event source URL" },
        { status: 400 },
      );
    }

    const isProductionDomain =
      source.hostname === "circuitskill.com" ||
      source.hostname === "www.circuitskill.com";

    const isLocalhost =
      source.hostname === "localhost" || source.hostname === "127.0.0.1";

    if (!isProductionDomain && !isLocalhost) {
      return NextResponse.json(
        { error: "Unauthorized event domain" },
        { status: 400 },
      );
    }

    if (
      source.protocol !== "https:" &&
      !(isLocalhost && source.protocol === "http:")
    ) {
      return NextResponse.json(
        { error: "Invalid URL protocol" },
        { status: 400 },
      );
    }
    const userData: Record<string, string> = {};

    const fbp = request.cookies.get("_fbp")?.value;
    const fbc = request.cookies.get("_fbc")?.value;
    const ip = getClientIp(request);
    const userAgent = request.headers.get("user-agent");

    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;
    if (ip) userData.client_ip_address = ip;
    if (userAgent) userData.client_user_agent = userAgent;

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          event_source_url: eventSourceUrl,
          action_source: "website",
          user_data: userData,
          ...(customData && typeof customData === "object"
            ? { custom_data: customData }
            : {}),
        },
      ],
      ...(process.env.META_TEST_EVENT_CODE
        ? { test_event_code: process.env.META_TEST_EVENT_CODE }
        : {}),
    };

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
      console.error("Meta CAPI error:", result);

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
