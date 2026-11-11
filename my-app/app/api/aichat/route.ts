import { NextRequest } from "next/server";
import type {
  ChatCompletionMessageParam,
  ChatCompletionCreateParamsStreaming,
} from "openai/resources/chat/completions";

import {
  deepseek,
  VISION_MODEL,
  isAllowedImageUrl,
  extraBody,
  type Level,
} from "@/app/lib/deepseek";

export const runtime = "nodejs";
export const maxDuration = 60;

type ClientMessage = { role: "user" | "assistant"; content: string };

function buildSystemPrompt(opts: {
  level: Level;
  name?: string;
  desc?: string;
}) {
  const levelRule =
    opts.level === "pro"
      ? "Explain like to an engineer: detailed, with equations, design trade-offs, component limits and typical values."
      : "Explain like to a beginner: simple vocabulary, short sentences, one analogy when useful, define each technical term once.";

  return `You are an electronics tutor inside the CircuitSkill app. The user is looking at an electronic schematic, attached as an image to the first user message.${
    opts.name ? ` Schematic name: "${opts.name}".` : ""
  }${opts.desc ? `\nContext written by the site for this schematic: ${opts.desc}` : ""}

Rules:
- Answer in the language of the user's latest question.
- Only discuss electronics, electricity, microcontrollers and this schematic. Politely decline anything else.
- Base your answers on what is actually visible in the image. Cite component references (R1, Q2, U1...) when they are visible. If a value, label or connection is unreadable or ambiguous, say so explicitly instead of inventing it.
- ${levelRule}
- Formulas: always write LaTeX with $...$ for inline math and $$...$$ on their own lines for display math. Never use backslash-parenthesis or backslash-bracket delimiters. Example: $V_{out} = V_{in}\\frac{R_2}{R_1+R_2}$
- Use compact Markdown (short paragraphs, lists, **bold** for key terms). No greeting, no closing sentence.
- On the very last line, after the answer, output exactly: <suggestions>["question 1","question 2","question 3"]</suggestions> — three short follow-up questions (max 60 characters each), in the same language as your answer, specific to this schematic. Write nothing after this line.`;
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

  /* if (!isAllowedImageUrl(imageUrl)) {
    return new Response("Invalid image URL", { status: 400 });
  }*/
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
    .map((m: any) => ({ role: m.role, content: m.content.slice(0, 4000) }))
    .slice(-12);

  // DeepSeek n'accepte les images que dans un message "user" :
  // on l'attache au premier message user de l'historique envoyé.
  const firstUserIdx = history.findIndex((m) => m.role === "user");
  if (firstUserIdx === -1)
    return new Response("No user message", { status: 400 });

  const apiMessages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: buildSystemPrompt({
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
    },
    ...history.map((m, i): ChatCompletionMessageParam => {
      if (m.role === "assistant")
        return { role: "assistant", content: m.content };
      if (i === firstUserIdx) {
        return {
          role: "user",
          content: [
            { type: "image_url", image_url: { url: imageUrl } },
            { type: "text", text: m.content },
          ],
        };
      }
      return { role: "user", content: m.content };
    }),
  ];

  try {
    const params: ChatCompletionCreateParamsStreaming = {
      model: VISION_MODEL,
      messages: apiMessages,
      stream: true,
      temperature: 0.3,
      max_tokens: 1500,
    };
    // champs spécifiques à DeepSeek (ex: thinking) ajoutés sans casser le typage
    Object.assign(params, extraBody());

    const stream = await deepseek.chat.completions.create(params);

    req.signal.addEventListener("abort", () => stream.controller.abort());
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const delta = chunk.choices[0]?.delta?.content;
            if (delta) controller.enqueue(encoder.encode(delta));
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
      },
    });
  } catch (err: any) {
    console.error("DeepSeek error:", err?.status, err?.message);
    return new Response(err?.message ?? "DeepSeek error", {
      status: err?.status ?? 500,
    });
  }
}
