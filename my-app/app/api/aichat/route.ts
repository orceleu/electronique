import { NextRequest } from "next/server";
import { gemini, GEMINI_MODEL } from "@/app/lib/gemini";
import { isAllowedImageUrl } from "@/app/lib/deepseek";

export const runtime = "nodejs";
export const maxDuration = 60;

type ClientMessage = {
  role: "user" | "assistant";
  content: string;
};

function buildSystemPrompt(opts: {
  level: "pro" | "beginner";
  name?: string;
  desc?: string;
}) {
  const levelRule =
    opts.level === "pro"
      ? "Explain like to an engineer: detailed, with equations, design trade-offs, component limits and typical values."
      : "Explain like to a beginner: simple vocabulary, short sentences, one analogy when useful, define each technical term once.";

  return `You are an electronics tutor inside the CircuitSkill app. The user is looking at an electronic schematic, attached as an image to the first user message.${
    opts.name ? ` Schematic name: "${opts.name}".` : ""
  }${
    opts.desc
      ? `\nContext written by the site for this schematic: ${opts.desc}`
      : ""
  }

Rules:
- Answer in the language of the user's latest question.
- Only discuss electronics, electricity, microcontrollers and this schematic. Politely decline anything else.
- Base your answers on what is actually visible in the image. Cite component references (R1, Q2, U1...) when they are visible. If a value, label or connection is unreadable or ambiguous, say so explicitly instead of inventing it.
- ${levelRule}
- Formulas: always write LaTeX with $...$ for inline math and $$...$$ on their own lines for display math. Never use backslash-parenthesis or backslash-bracket delimiters.
- Use compact Markdown (short paragraphs, lists, **bold** for key points). No greeting, no closing sentence.
- On the very last line, after the answer, output exactly: <suggestions>["question 1","question 2","question 3"]</suggestions> — three short follow-up questions (max 60 characters each), in the same language as your answer, specific to this schematic. Write nothing after this line.`;
}

async function getImagePart(imageUrl: string) {
  /*if (!isAllowedImageUrl(imageUrl)) {
    throw new Error("Invalid image URL");
  }*/

  const response = await fetch(imageUrl, {
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error("Unable to fetch schematic image");
  }

  const mimeType = response.headers.get("content-type")?.split(";")[0].trim();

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

  const buffer = await response.arrayBuffer();

  if (buffer.byteLength > 10 * 1024 * 1024) {
    throw new Error("Image too large");
  }

  return {
    inlineData: {
      mimeType,
      data: Buffer.from(buffer).toString("base64"),
    },
  };
}

export async function POST(req: NextRequest) {
  let body: any;

  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { messages, imageUrl, schematicName, schematicDesc, level } =
    body ?? {};

  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 40 ||
    messages[messages.length - 1]?.role !== "user"
  ) {
    return new Response("Invalid messages", { status: 400 });
  }

  const history: ClientMessage[] = messages
    .filter(
      (m: any) =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m?.content === "string" &&
        m.content.trim().length > 0,
    )
    .map((m: any) => ({
      role: m.role,
      content: m.content.slice(0, 4000),
    }))
    .slice(-12);

  const firstUserIdx = history.findIndex((m) => m.role === "user");

  if (firstUserIdx === -1) {
    return new Response("No user message", { status: 400 });
  }

  if (typeof imageUrl !== "string") {
    return new Response("Missing image URL", { status: 400 });
  }

  try {
    const imagePart = await getImagePart(imageUrl);

    const contents = await Promise.all(
      history.map(async (m, i) => {
        const parts: any[] = [];

        if (i === firstUserIdx && m.role === "user") {
          parts.push(imagePart);
        }

        parts.push({ text: m.content });

        return {
          role: m.role === "assistant" ? "model" : "user",
          parts,
        };
      }),
    );

    const stream = await gemini.models.generateContentStream({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: buildSystemPrompt({
          level: level === "pro" ? "pro" : "beginner",
          name:
            typeof schematicName === "string"
              ? schematicName.slice(0, 120)
              : undefined,
          desc:
            typeof schematicDesc === "string"
              ? schematicDesc.slice(0, 1500)
              : undefined,
        }),
        maxOutputTokens: 1500,
      },
    });

    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (req.signal.aborted) break;

            const text = chunk.text;

            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }

          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err: any) {
    console.error("Gemini Tutor error:", err);

    return new Response(err?.message ?? "Gemini API error", { status: 500 });
  }
}
