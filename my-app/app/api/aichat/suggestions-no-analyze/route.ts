// app/api/aichat/suggestions/route.ts
import { NextRequest, NextResponse } from "next/server";
import { gemini, GEMINI_MODEL } from "@/app/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const QUESTION_COUNT = 4;

const LANG_NAMES: Record<string, string> = {
  fr: "French",
  en: "English",
  es: "Spanish",
  ht: "Haitian Creole",
  pt: "Portuguese",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function isAllowedImageUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;

    const hostname = url.hostname.toLowerCase();
    const allowedHosts = ["ufs.sh", "utfs.io", "uploadthing.com"];

    return allowedHosts.some(
      (host) => hostname === host || hostname.endsWith(`.${host}`),
    );
  } catch {
    return false;
  }
}

function safeString(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Rate limit simple en mémoire (par IP). Pour du multi-instances : Upstash. */
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string, max = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

/** Accepte ["q1", ...] ou { questions: ["q1", ...] }. */
function parseQuestions(raw: string): string[] {
  const cleaned = raw
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Dernier recours : extraire le premier tableau JSON du texte
    const start = cleaned.indexOf("[");
    const end = cleaned.lastIndexOf("]");
    if (start === -1 || end <= start) {
      console.error("Invalid Gemini suggestions JSON:", raw.slice(0, 500));
      return [];
    }
    try {
      parsed = JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      return [];
    }
  }

  const list = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as any)?.questions)
      ? (parsed as any).questions
      : [];

  return list
    .filter((q: unknown): q is string => typeof q === "string")
    .map((q: string) => q.trim().slice(0, 160))
    .filter((q: string) => q.length > 3)
    .slice(0, QUESTION_COUNT);
}

function buildPrompt(opts: {
  name: string;
  desc: string;
  language: string;
  audience: string;
  levelRule: string;
}) {
  return `
You are an electronics education tutor. A student is looking at the
schematic image provided and is about to chat with an AI tutor about it.

Your task: propose ${QUESTION_COUNT} short questions the student could
click on to start the conversation.

SCHEMATIC INFORMATION:
Name: ${opts.name || "Unknown"}
Description: ${opts.desc || "Not provided"}

AUDIENCE:
${opts.audience}

LANGUAGE:
Write every question in: "${opts.language}".

RULES:
- Base every question on what is actually visible in the image
  (real components, labels, values, topology). Never invent components,
  values or pin numbers that are not readable.
- Cover ${QUESTION_COUNT} different angles, for example:
  1. How the circuit works overall.
  2. The role of a specific visible component.
  3. A calculation involving visible values (only if values are readable).
  4. Practical use, building, testing or troubleshooting.
- If the image is unclear or values are unreadable, ask general but
  relevant questions instead of guessing details.
- ${opts.levelRule}
- Each question must be self-contained, under 90 characters, and phrased
  exactly as the student would type it (first person, no numbering).

OUTPUT:
Return ONLY a valid JSON array of exactly ${QUESTION_COUNT} strings.
No Markdown, no code fences, no text outside the JSON.

Example format:
["Question one?", "Question two?", "Question three?", "Question four?"]
`;
}

/* ------------------------------------------------------------------ */
/* Handler                                                             */
/* ------------------------------------------------------------------ */

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ questions: [] }, { status: 429 });
    }

    const body = await req.json().catch(() => null);
    const { imageUrl, schematicName, schematicDesc, lang, level } = body ?? {};

    const langCode =
      typeof lang === "string" && lang.length <= 10 ? lang : "en";
    const language = LANG_NAMES[langCode] ?? langCode;

    const isPro = level === "pro";
    const audience = isPro
      ? "an experienced electronics engineer"
      : "an electronics student learning circuit design";
    const levelRule = isPro
      ? "The learner is advanced: ask precise technical questions (design choices, calculations, tolerances, failure modes, optimizations)."
      : "The learner is a beginner: ask simple, practical questions (what it does, what each part is for, how to build or test it) in plain words.";

    // Télécharger le schéma
    const imageResponse = await fetch(imageUrl, {
      signal: AbortSignal.timeout(15000),
    });

    if (!imageResponse.ok) {
      throw new Error(
        `Unable to fetch schematic: HTTP ${imageResponse.status}`,
      );
    }

    const mimeType = imageResponse.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase();

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!mimeType || !allowedTypes.includes(mimeType)) {
      throw new Error("Unsupported image format.");
    }

    const contentLength = Number(
      imageResponse.headers.get("content-length") ?? 0,
    );
    if (contentLength > MAX_IMAGE_SIZE) {
      throw new Error("Image exceeds the 10 MB limit.");
    }

    const buffer = await imageResponse.arrayBuffer();
    if (buffer.byteLength > MAX_IMAGE_SIZE) {
      throw new Error("Image exceeds the 10 MB limit.");
    }

    const imagePart = {
      inlineData: {
        mimeType,
        data: Buffer.from(buffer).toString("base64"),
      },
    };

    const prompt = buildPrompt({
      name: safeString(schematicName, 120),
      desc: safeString(schematicDesc, 800),
      language,
      audience,
      levelRule,
    });

    const response = await gemini.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [imagePart, { text: prompt }],
        },
      ],
      config: {
        maxOutputTokens: 1000,
        responseMimeType: "application/json",
        temperature: 0.6,
      },
    });

    const content = response.text ?? "";
    const questions = content.trim() ? parseQuestions(content) : [];

    // Liste vide : le composant bascule sur FALLBACK_SUGGESTIONS
    return NextResponse.json(
      { questions },
      { headers: { "Cache-Control": "private, max-age=3600" } },
    );
  } catch (error) {
    console.error("Suggestions error:", error);
    // 200 + liste vide : l'UI affiche proprement les suggestions par défaut
    return NextResponse.json({ questions: [] });
  }
}
