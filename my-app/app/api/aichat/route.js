import { fal } from "@fal-ai/client";

fal.config({
  credentials:
    "fc9d9f44-4aa1-4c10-88d4-b812ae9b45d3:86f126c0407a89166e37f4f8224cab5d",
});

export async function POST(req) {
  const { messages, customKey } = await req.json();
  //console.log("Environment variables:", process.env.PRIVATE_FAL_AI_SECRET_KEY);
  //console.log(customKey);
  const lastMessage = messages[messages.length - 1].content;
  // console.log(lastMessage);
  let hist = messages.map((msg) => ({
    role: msg.role.startsWith("assistant") ? "model" : "user",
    parts: [{ text: msg.content }],
  }));

  const systemInstruction = `You are a polite, friendly, and helpful assistant designed 
    to answer questions accurately and concisely`;
  const systemInstructionSchematicExpert = `You are an expert in electronique! respond with much details as you can! you must always respond in the same language of the query question!`;
  /* const result = await fal.subscribe("fal-ai/any-llm", {
    input: {
      model: "google/gemini-flash-1.5-8b",
      prompt: lastMessage,
      system_prompt: systemInstruction,
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS") {
        update.logs.map((log) => log.message).forEach(console.log);
      }
    },
  });
  console.log(result.data);
  console.log(result.requestId);*/
  const resultVision = await fal.subscribe("fal-ai/any-llm/vision", {
    input: {
      model: "google/gemini-flash-1.5-8b",
      prompt: lastMessage,
      image_url: customKey,
      system_prompt: systemInstructionSchematicExpert,
    },
    logs: true,
    onQueueUpdate: (update) => {
      if (update.status === "IN_PROGRESS") {
        update.logs.map((log) => log.message).forEach(console.log);
      }
    },
  });
  console.log(`customkey:${customKey}`);
  //return NextResponse.json({ text: result.response.text() });
  return new Response(resultVision.data.output, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
