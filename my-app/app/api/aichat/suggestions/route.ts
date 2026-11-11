import { NextRequest, NextResponse } from "next/server";
import { gemini, GEMINI_MODEL } from "@/app/lib/gemini";
import { isAllowedImageUrl } from "@/app/lib/deepseek";

export const runtime = "nodejs";
export const maxDuration = 30;

function parseQuestions(raw: string): string[] {
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("]");

  if (start === -1 || end <= start) return [];

  try {
    const arr = JSON.parse(raw.slice(start, end + 1));

    return Array.isArray(arr)
      ? arr
          .filter(
            (q): q is string => typeof q === "string" && q.trim().length > 0,
          )
          .map((q) => q.trim().slice(0, 90))
          .slice(0, 4)
      : [];
  } catch {
    return [];
  }
}

export async function POST(req: NextRequest) {
  let body: any;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ questions: [] }, { status: 400 });
  }

  const { imageUrl, schematicName, schematicDesc, lang, level } = body ?? {};

  /*if (typeof imageUrl !== "string" || !isAllowedImageUrl(imageUrl)) {
    return NextResponse.json({ questions: [] }, { status: 400 });
  }*/

  const language = typeof lang === "string" && lang.length <= 5 ? lang : "en";

  const audience =
    level === "pro" ? "an experienced electronics student" : "a beginner";

  try {
    const imageResponse = await fetch(imageUrl, {
      signal: AbortSignal.timeout(15000),
    });

    if (!imageResponse.ok) {
      throw new Error("Unable to fetch schematic");
    }

    const mimeType = imageResponse.headers
      .get("content-type")
      ?.split(";")[0]
      .trim();

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
    ];

    if (!mimeType || !allowedTypes.includes(mimeType)) {
      throw new Error("Unsupported image format");
    }

    const buffer = await imageResponse.arrayBuffer();

    if (buffer.byteLength > 10 * 1024 * 1024) {
      throw new Error("Image too large");
    }

    const imagePart = {
      inlineData: {
        mimeType,
        data: Buffer.from(buffer).toString("base64"),
      },
    };

    const response = await gemini.models.generateContent({
      model: GEMINI_MODEL,

      contents: [
        {
          role: "user",
          parts: [
            imagePart,
            {
              text: `Schematic: ${String(schematicName ?? "").slice(0, 120)}
${String(schematicDesc ?? "").slice(0, 800)}

Generate 4 short questions (max 70 characters each) that ${audience} would want to ask.

Each question must be specific to what is visible.
Mention real component references like R1, Q1, U1 when readable.

Mix:
1. One question about the overall purpose.
2. One question about a key component.
3. One question about a calculation or formula.
4. One question about a practical use or modification.

Language code: "${language}".

Reply with ONLY a JSON array of 4 strings.`,
            },
          ],
        },
      ],

      config: {
        maxOutputTokens: 300,
        responseMimeType: "application/json",
      },
    });

    const content = response.text ?? "";

    return NextResponse.json({
      questions: parseQuestions(content),
    });
  } catch (err: any) {
    console.error("Gemini Suggestions error:", err);

    return NextResponse.json({
      questions: [],
    });
  }
}
