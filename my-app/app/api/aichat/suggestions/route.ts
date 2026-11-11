import { NextRequest, NextResponse } from "next/server";
import {
  deepseek,
  VISION_MODEL,
  isAllowedImageUrl,
  extraBody,
} from "@/app/lib/deepseek";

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
  /*
  if (!isAllowedImageUrl(imageUrl)) {
    return NextResponse.json({ questions: [] }, { status: 400 });
  }*/

  const language = typeof lang === "string" && lang.length <= 5 ? lang : "en";
  const audience =
    level === "pro" ? "an experienced electronics student" : "a beginner";

  try {
    const completion = await deepseek.chat.completions.create({
      model: VISION_MODEL,
      temperature: 0.5,
      max_tokens: 300,
      messages: [
        {
          role: "system",
          content: `You write suggested questions for a chatbot that explains electronic schematics. Look at the schematic and propose 4 short questions (max 70 characters each) that ${audience} would want to ask. Each question must be specific to what is visible (mention real component references like R1, Q1, U1 when readable). Mix: one about the overall purpose, one about a key component, one about a calculation or formula, one about a practical use or modification. Language code: "${language}". Reply with ONLY a JSON array of 4 strings, no markdown, no explanation.`,
        },
        {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: imageUrl } },
            {
              type: "text",
              text: `Schematic: ${String(schematicName ?? "").slice(0, 120)}\n${String(
                schematicDesc ?? "",
              ).slice(0, 800)}`,
            },
          ],
        },
      ],
      ...extraBody(),
    } as any);

    const content = (completion as any).choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ questions: parseQuestions(content) });
  } catch (err: any) {
    console.error("Suggestions error:", err?.status, err?.message);
    // Le client retombe sur des suggestions génériques.
    return NextResponse.json({ questions: [] });
  }
}
