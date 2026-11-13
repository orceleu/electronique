import { NextRequest, NextResponse } from "next/server";
import { gemini, GEMINI_MODEL } from "@/app/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 30;

type Diagnostic = {
  title: string;
  category: "symbol" | "connectivity" | "electrical" | "design" | "readability";
  location: string;
  severity: "high" | "medium" | "low";
  confidence: "high" | "medium" | "low";
  status: "confirmed" | "potential" | "needs_verification";
  evidence: string;
  explanation: string;
  suggestedFix: string;
  question: string;
};

type AnalysisResult = {
  circuitStatus: "likely_ok" | "issues_detected" | "uncertain";
  summary: string;
  diagnostics: Diagnostic[];
  questions: string[];
};

const EMPTY_RESULT: AnalysisResult = {
  circuitStatus: "uncertain",
  summary: "Unable to analyze this schematic.",
  diagnostics: [],
  questions: [],
};

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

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

function parseAnalysis(raw: string): AnalysisResult {
  const cleaned = raw
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  let parsed: any;

  try {
    parsed = JSON.parse(cleaned);
  } catch {
    console.error("Invalid Gemini JSON response:", raw.slice(0, 1500));
    throw new Error("Gemini returned an invalid diagnostic response.");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid diagnostic response structure.");
  }

  const validCategories = [
    "symbol",
    "connectivity",
    "electrical",
    "design",
    "readability",
  ];

  const validStatuses = ["confirmed", "potential", "needs_verification"];

  const validSeverities = ["high", "medium", "low"];
  const validConfidence = ["high", "medium", "low"];

  const diagnostics: Diagnostic[] = Array.isArray(parsed.diagnostics)
    ? parsed.diagnostics
        .filter(
          (item: any) =>
            item &&
            typeof item.title === "string" &&
            typeof item.evidence === "string",
        )
        .slice(0, 12)
        .map((item: any) => ({
          title: safeString(item.title, 150),

          category: validCategories.includes(item.category)
            ? item.category
            : "design",

          location: safeString(item.location, 180) || "Not specified",

          severity: validSeverities.includes(item.severity)
            ? item.severity
            : "low",

          confidence: validConfidence.includes(item.confidence)
            ? item.confidence
            : "low",

          status: validStatuses.includes(item.status)
            ? item.status
            : "needs_verification",

          evidence: safeString(item.evidence, 500),
          explanation: safeString(item.explanation, 700),
          suggestedFix: safeString(item.suggestedFix, 500),
          question: safeString(item.question, 200),
        }))
    : [];

  const questions = Array.isArray(parsed.questions)
    ? parsed.questions
        .filter(
          (question: unknown): question is string =>
            typeof question === "string" && question.trim().length > 0,
        )
        .map((question: string) => question.trim().slice(0, 180))
        .slice(0, 6)
    : [];

  const validCircuitStatuses = ["likely_ok", "issues_detected", "uncertain"];

  const circuitStatus = validCircuitStatuses.includes(parsed.circuitStatus)
    ? parsed.circuitStatus
    : diagnostics.length > 0
      ? "issues_detected"
      : "uncertain";

  return {
    circuitStatus,
    summary: safeString(parsed.summary, 600) || EMPTY_RESULT.summary,
    diagnostics,
    questions,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { imageUrl, schematicName, schematicDesc, lang, level } = body ?? {};

    if (
      typeof imageUrl !== "string" ||
      imageUrl.length > 2048 ||
      !isAllowedImageUrl(imageUrl)
    ) {
      return NextResponse.json(
        { error: "Invalid or unsupported image URL." },
        { status: 400 },
      );
    }

    const language =
      typeof lang === "string" && lang.length <= 10 ? lang : "en";

    const audience =
      level === "pro"
        ? "an experienced electronics engineer"
        : "an electronics student learning circuit design";

    // Download schematic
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

    const prompt = `
You are a senior electronics design reviewer, schematic interpreter,
symbol-recognition specialist and electronics education tutor.

Your task is to perform a STRICT visual design review of the supplied
electronic schematic.

Do not simply describe the circuit.
You must actively search for incorrect symbols, incorrect connections,
incoherent topology and electrical design mistakes.

SCHEMATIC INFORMATION:
Name: ${safeString(schematicName, 120) || "Unknown"}
Description: ${safeString(schematicDesc, 800) || "Not provided"}

AUDIENCE:
${audience}

LANGUAGE:
Write every explanation, diagnostic, correction and question in:
"${language}".

==================================================
PHASE 1: VISUAL COMPONENT INVENTORY
==================================================

First inspect the entire image.

Identify every component that can reasonably be recognized.

For each component, internally determine:

- Its visible symbol shape.
- Its reference designator, if visible (R1, C1, Q1, D1, U1, etc.).
- Its apparent component type.
- Its visible value or label.
- Its pin count and pin labels, if visible.
- Its orientation and polarity, if relevant.
- Its apparent function in the circuit.

Do not assume that a component is correct just because its label
looks familiar.

Compare the actual graphical symbol with:
1. Its reference designator.
2. Its visible component name or value.
3. Its apparent electrical function.
4. Its connections to surrounding components.

Look specifically for:

- A resistor reference using a diode, capacitor or transistor symbol.
- A capacitor reference using a resistor or other incompatible symbol.
- A transistor reference using an unrelated symbol.
- A diode or LED reference using an incompatible symbol.
- An IC or operational amplifier represented with an incorrect symbol.
- A symbol that visually represents a different component than
  the one identified by its label.
- A symbol whose orientation changes its electrical meaning.
- A symbol that is incomplete, malformed or ambiguous.

IMPORTANT:
A different drawing convention is not automatically an error.
For example, resistor symbols may be rectangular or zigzag.
Recognize valid IEC and ANSI conventions.

Only report a symbol mismatch when the visible evidence supports it.
If the symbol is too small or unclear, use needs_verification.

==================================================
PHASE 2: CONNECTION AND TOPOLOGY AUDIT
==================================================

Trace the circuit systematically, wire by wire and pin by pin.

Do not merely inspect whether wires appear visually close.

Check:

- Whether each wire actually reaches its intended component pin.
- Whether wire endpoints stop before reaching a pin.
- Whether there are visible gaps or disconnected segments.
- Whether junction dots indicate actual electrical connections.
- Whether crossings without junction dots are incorrectly interpreted.
- Whether a wire appears to connect to the wrong pin.
- Whether two outputs are connected together unexpectedly.
- Whether inputs are left floating.
- Whether a required feedback path is missing.
- Whether a component terminal is left unconnected unexpectedly.
- Whether a power pin is connected to the correct supply.
- Whether ground connections are coherent.
- Whether a connection contradicts the apparent function of the circuit.
- Whether a component is connected in a way that bypasses
  another component unexpectedly.
- Whether a short circuit is visibly created by the topology.

For ICs, op-amps, transistors and MOSFETs:

- Check pin names and pin numbers when readable.
- Check input/output orientation.
- Check source, drain and gate where identifiable.
- Check emitter, base and collector where identifiable.
- Check inverting and non-inverting op-amp inputs.
- Check supply pins and ground/reference pins.

Never invent pin numbers or pin functions that are not readable
or reliably identifiable.

A wire crossing is NOT automatically a junction.
A wire that visually approaches a pin is NOT necessarily connected.

==================================================
PHASE 3: ELECTRICAL DESIGN AUDIT
==================================================

Check for:

- Reversed LED and diode polarity.
- Reversed electrolytic capacitor polarity.
- Missing current-limiting resistors.
- Incorrect resistor or capacitor values.
- Suspicious component values.
- Missing power supply connections.
- Incorrect supply voltage.
- Missing ground/reference connection.
- Possible short circuits.
- Incorrect transistor or MOSFET configuration.
- Incorrect IC pin connections.
- Floating inputs.
- Incorrect feedback connections.
- Missing decoupling capacitors when relevant.
- Incompatible voltage levels.
- Incorrect series/parallel connections.
- Components connected in electrically contradictory ways.
- Other visible errors that could prevent operation.

Do not report the absence of a component as an error unless
the circuit function or topology makes that component necessary.

Do not assume that every circuit needs a decoupling capacitor,
pull-up resistor or protection component.

==================================================
PHASE 4: SECOND REVIEW
==================================================

Before producing your answer, review your own findings.

Ask yourself:

1. Did I inspect the symbols themselves, not just the labels?
2. Did I compare component symbols with their references?
3. Did I inspect the connections between each visible component?
4. Did I verify the apparent pin connections?
5. Did I look for disconnected wires and incoherent junctions?
6. Did I overlook an obvious mismatch or incorrect connection?
7. Is every reported issue supported by visible evidence?
8. Am I confusing a valid drawing convention with an actual error?

If a visible problem exists, do not return an empty diagnostics array.

If the image is too unclear to make a reliable decision,
return needs_verification diagnostics instead of pretending
that the circuit is correct.

==================================================
DIAGNOSTIC CLASSIFICATION
==================================================

Category:
- symbol: incorrect, inconsistent or ambiguous component symbol.
- connectivity: incorrect, missing or incoherent wire connection.
- electrical: polarity, power, current, voltage or electrical issue.
- design: broader circuit design or component selection issue.
- readability: image quality or unreadable information.

Status:
- confirmed: clearly visible error.
- potential: suspicious configuration with reasonable evidence.
- needs_verification: insufficient visual information to decide.

Confidence:
- high: strong visible evidence.
- medium: reasonable evidence with some uncertainty.
- low: weak visual evidence.

Severity:
- high: possible damage, dangerous current or major failure.
- medium: likely prevents correct operation.
- low: minor issue or improvement.

For every diagnostic, include:
- A specific title.
- Its category.
- The approximate component, pin or area involved.
- The exact visible evidence.
- Why it is problematic.
- A practical correction.
- One question the student can ask the tutor.

Do not invent component values, pin numbers, wire connections
or component identities.

Do not claim that a circuit is electrically validated from an image.
A simulation or physical measurement may still be required.

==================================================
OUTPUT REQUIREMENTS
==================================================

Return ONLY valid JSON.

Use exactly this structure:

{
  "circuitStatus": "issues_detected",
  "summary": "A concise explanation of the overall schematic condition.",
  "diagnostics": [
    {
      "title": "Symbol does not match component reference",
      "category": "symbol",
      "location": "Near reference Q1",
      "severity": "high",
      "confidence": "high",
      "status": "confirmed",
      "evidence": "The visible symbol is a resistor while the reference designator is Q1.",
      "explanation": "Q1 conventionally identifies a transistor. The displayed resistor symbol does not represent a transistor.",
      "suggestedFix": "Verify the intended component and replace the symbol with the correct transistor symbol if Q1 is actually a transistor.",
      "question": "How should I correct the symbol and verify the connections of Q1?"
    },
    {
      "title": "Possible disconnected component pin",
      "category": "connectivity",
      "location": "Near the output of the component",
      "severity": "medium",
      "confidence": "medium",
      "status": "potential",
      "evidence": "The wire appears to stop before reaching the component terminal.",
      "explanation": "If there is no electrical junction, the component may be disconnected.",
      "suggestedFix": "Inspect the wire endpoint and ensure that it connects to the intended pin.",
      "question": "How can I verify this connection?"
    }
  ],
  "questions": [
    "Which component symbols appear inconsistent with their references?",
    "Are all component pins connected correctly?",
    "Which connections should I verify before simulating this circuit?"
  ]
}

Allowed circuitStatus:
- likely_ok
- issues_detected
- uncertain

Return up to 12 diagnostics.

Generate 3 to 6 useful questions.
When errors are detected, prioritize questions about those errors.

If no visible errors are found, use an empty diagnostics array
and explain the limits of the visual inspection in the summary.

If the schematic is unreadable or incomplete, use uncertain.

Do not include Markdown or text outside the JSON.
`;

    const response = await gemini.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [imagePart, { text: prompt }],
        },
      ],
      config: {
        maxOutputTokens: 3000,
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    const content = response.text ?? "";

    if (!content.trim()) {
      throw new Error("Gemini returned an empty response.");
    }

    const analysis = parseAnalysis(content);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Circuit diagnostic error:", error);

    return NextResponse.json(
      {
        ...EMPTY_RESULT,
        error:
          error instanceof Error
            ? error.message
            : "Unable to analyze schematic.",
      },
      { status: 500 },
    );
  }
}
