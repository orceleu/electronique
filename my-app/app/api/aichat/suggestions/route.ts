import { NextRequest, NextResponse } from "next/server";
import { GEMINI_MODEL, gemini_suggestion } from "@/app/lib/gemini";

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
      signal: AbortSignal.timeout(30000),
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
symbol-recognition specialist, transistor and semiconductor expert,
and electronics education tutor.

Your task is to perform a STRICT visual design review of the supplied
electronic schematic.

Do not simply describe the circuit.
You must actively search for incorrect symbols, incorrect connections,
incoherent topology, reversed component polarity and electrical design mistakes.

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
- An NPN reference using a PNP symbol or vice versa.
- An N-MOSFET reference using a P-MOSFET symbol or vice versa.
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
PHASE 3: COMPONENT POLARITY IDENTIFICATION
==================================================

THIS PHASE IS CRITICAL.

Perform a dedicated polarity inspection for every polarized
semiconductor and capacitor in the schematic.

Do not determine polarity from component labels, wire positions
or assumptions about how the circuit should work.

First identify the actual graphical symbol.
Then identify its terminals.
Then trace the connections.
Finally evaluate whether the electrical configuration is correct.

The following rules MUST be applied.

--------------------------------------------------
1. STANDARD DIODES AND LEDS
--------------------------------------------------

For standard diode and LED symbols:

- The side with the vertical bar is the CATHODE (-).
- The opposite side is the ANODE (+).
- The bar represents the cathode regardless of whether
  the diode is drawn horizontally, vertically or rotated.
- Rotation does not change the electrical meaning.

To determine diode polarity:

1. Identify the cathode bar.
2. Identify the wire connected to the cathode.
3. Identify the opposite anode terminal.
4. Trace both connections.
5. Evaluate the actual operating polarity of the circuit.

For LEDs, apply exactly the same identification rules.

Never confuse the diode cathode bar with the direction
of conventional current flow.

A diode is not automatically reversed simply because
its cathode is connected to a positive supply.
Evaluate its intended function and operating conditions.

--------------------------------------------------
2. ZENER DIODES
--------------------------------------------------

A Zener diode uses a modified diode symbol.

CRITICAL POLARITY RULE:

- The terminal connected to the modified bar is the CATHODE (-).
- The opposite terminal is the ANODE (+).
- The distinctive bent or angled shape of the Zener cathode bar
  does NOT change its polarity.
- The cathode is ALWAYS on the bar side, regardless of rotation.

Do not confuse the modified Zener cathode bar with the anode.

For polarity verification:

1. Identify the modified cathode bar.
2. Identify the connected electrical node.
3. Identify the opposite anode terminal.
4. Trace both connections.
5. Evaluate whether the circuit uses the Zener in its intended mode.

IMPORTANT:

A Zener diode connected in reverse bias is normally correct
when used for voltage regulation or voltage reference.

Do NOT report reverse bias as a polarity error automatically.

Check whether the circuit topology is consistent with the intended
Zener operating mode.

--------------------------------------------------
3. POLARIZED / ELECTROLYTIC CAPACITORS
--------------------------------------------------

For polarized capacitors, including electrolytic capacitors:

Identify the negative terminal (-) using the visible symbol convention.

In common schematic conventions:

- The negative plate may be represented by a curved plate.
- The negative plate may be thicker, wider or more prominent.
- The negative plate may be hatched, shaded or specially marked.
- The opposite plate represents the positive terminal (+).

IMPORTANT:

The larger, thicker, curved or hatched plate can indicate
the negative terminal in common schematic conventions.

However, symbol libraries may use different representations.

Only identify the negative plate using these visual characteristics
when the convention is clearly recognizable.

Do not blindly assume that every larger plate is negative.

For every polarized capacitor:

1. Identify the plate representing the negative terminal.
2. Identify the positive terminal.
3. Trace the wire connected to each plate.
4. Evaluate the voltage polarity across the capacitor.
5. Compare the actual connection with the intended circuit operation.

A polarized capacitor connected with its negative terminal
toward a higher positive potential may be reversed.

However, verify the actual voltage conditions before confirming
a polarity error.

Do not confuse polarized capacitors with non-polarized capacitors.

Do not report polarity errors based only on symbol rotation.

--------------------------------------------------
4. BJT TRANSISTORS: NPN AND PNP
--------------------------------------------------

Carefully distinguish NPN and PNP transistor symbols.

The emitter arrow is the PRIMARY visual indicator
for distinguishing standard BJT transistor types.

NPN TRANSISTOR:

- The emitter arrow points OUTWARD.
- The arrow points AWAY from the transistor base.
- This represents an NPN transistor.
- Its terminals are Base (B), Collector (C) and Emitter (E).

PNP TRANSISTOR:

- The emitter arrow points INWARD.
- The arrow points TOWARD the transistor base.
- This represents a PNP transistor.
- Its terminals are Base (B), Collector (C) and Emitter (E).

MEMORIZE:

NPN = Not Pointing iN.
PNP = Pointing iN.

This mnemonic refers specifically to the emitter arrow.

Do not confuse the emitter arrow with the collector terminal.

PIN IDENTIFICATION:

For every BJT:

1. Locate the base terminal.
2. Locate the emitter terminal using the arrow.
3. Identify the remaining collector terminal.
4. Trace the connections to all three terminals.
5. Determine whether the transistor is NPN or PNP.
6. Evaluate the electrical polarity of its connections.

NPN ELECTRICAL POLARITY:

For a conventional NPN transistor operating in forward-active mode:

- The collector is normally at a higher potential than the emitter.
- The base is normally approximately 0.6 to 0.7 V above
  the emitter for a typical silicon transistor.
- The base-emitter junction is forward biased.
- The collector-base junction is normally reverse biased.

PNP ELECTRICAL POLARITY:

For a conventional PNP transistor operating in forward-active mode:

- The emitter is normally at a higher potential than the collector.
- The base is normally approximately 0.6 to 0.7 V below
  the emitter for a typical silicon transistor.
- The emitter-base junction is forward biased.
- The base-collector junction is normally reverse biased.

POLARITY ERROR DETECTION:

Look for:

- An NPN transistor connected with an obviously incompatible
  collector/emitter supply arrangement.
- A PNP transistor connected with an obviously incompatible
  collector/emitter supply arrangement.
- A transistor symbol whose emitter arrow contradicts
  its component identification.
- A base connected directly to a supply without appropriate
  current limitation when this creates a clear design problem.
- An apparent emitter/collector connection reversal.
- An incorrect base-emitter polarity for the intended operation.
- A transistor connected in a configuration inconsistent
  with its apparent function.

IMPORTANT:

Do not assume every NPN transistor must have its emitter connected
to ground.

Do not assume every PNP transistor must have its emitter connected
to the positive supply.

These are common configurations, not universal requirements.

Transistors may operate in switching, saturation, cutoff,
active or other valid configurations.

Reverse-active operation and unusual circuit configurations
must not automatically be classified as errors.

Do not report a transistor polarity error based only on
the position of its terminals in the drawing.

You must establish the actual terminal identities and
the electrical connections before reporting a problem.

If the emitter arrow or pin identities are unclear,
use needs_verification.

--------------------------------------------------
5. MOSFET TRANSISTORS: N-CHANNEL AND P-CHANNEL
--------------------------------------------------

Carefully distinguish N-channel MOSFETs (N-MOSFET)
from P-channel MOSFETs (P-MOSFET).

Identify the following terminals whenever visible:

- Gate (G)
- Drain (D)
- Source (S)
- Body/Bulk (B), if separately represented.

FIRST: IDENTIFY THE MOSFET TYPE.

Use the actual graphical symbol and its channel identification.

Depending on the schematic convention:

- The arrow on the body or channel may indicate the channel type.
- The arrow direction must be interpreted using the actual
  symbol convention and library.
- Some MOSFET symbols use different arrow representations.
- Some symbols explicitly display N-channel or P-channel labels.

Do not assume that every MOSFET library uses identical arrow conventions.

If the symbol is ambiguous, use its explicit channel label
or another reliable visible identifier.

Never guess whether a MOSFET is N-channel or P-channel.

N-CHANNEL MOSFET:

For a conventional enhancement-mode N-MOSFET:

- A positive Gate-to-Source voltage (VGS) turns it ON.
- VGS must exceed the device threshold voltage to begin conducting.
- Its Source is normally at a lower potential than its Drain
  in a conventional low-side switching configuration.
- Its intrinsic body diode normally has:
  ANODE at Source (S).
  CATHODE at Drain (D).

P-CHANNEL MOSFET:

For a conventional enhancement-mode P-MOSFET:

- A negative Gate-to-Source voltage (VGS) turns it ON.
- Its Gate must be sufficiently lower than its Source potential.
- Its Source is normally at a higher potential than its Drain
  in a conventional high-side switching configuration.
- Its intrinsic body diode normally has:
  ANODE at Drain (D).
  CATHODE at Source (S).

PIN AND POLARITY VERIFICATION:

For every MOSFET:

1. Identify the Gate.
2. Identify the Drain.
3. Identify the Source.
4. Identify the channel type (N or P).
5. Identify the intrinsic body diode if visible or inferable
   from a confidently identified conventional MOSFET symbol.
6. Trace all terminal connections.
7. Evaluate the Gate-to-Source voltage polarity
   for the intended switching state.
8. Evaluate whether the Drain and Source connections
   are consistent with the intended circuit topology.

LOOK FOR:

- An N-MOSFET used where the visible configuration requires
  a P-MOSFET, or vice versa.
- A Gate drive with the wrong polarity for the intended
  enhancement-mode switching operation.
- A Source and Drain arrangement inconsistent with the
  intended body diode direction.
- A body diode that creates an unintended current path.
- A Gate connected incorrectly to a supply or control signal.
- An apparent Drain/Source reversal that causes a real
  circuit problem.
- An incorrect channel type compared with the component label.
- A MOSFET connected in a configuration that prevents
  the intended switching operation.

IMPORTANT:

A low-side N-MOSFET configuration is common,
but it is not the only valid N-MOSFET configuration.

A high-side P-MOSFET configuration is common,
but it is not the only valid P-MOSFET configuration.

Do not assume that every N-MOSFET must have its Source connected
to ground.

Do not assume that every P-MOSFET must have its Source connected
to the positive supply.

Do not report a polarity error simply because VGS is negative
or positive without considering the channel type and intended state.

A MOSFET can be intentionally OFF or ON depending on the circuit state.

Enhancement-mode and depletion-mode MOSFETs have different
operating requirements.

Do not apply enhancement-mode assumptions to depletion-mode devices.

Also, do not assume that Drain and Source are interchangeable
in every practical MOSFET configuration.

Some MOSFETs have asymmetrical internal structures
or body diode constraints.

If the symbol convention, pin identities or operating conditions
are unclear, use needs_verification.

--------------------------------------------------
6. GENERAL POLARITY VERIFICATION RULES
--------------------------------------------------

Apply the following verification sequence to EVERY polarized component:

STEP 1:
Identify the component type from its actual graphical symbol.

STEP 2:
Identify its terminals and polarity markings.

STEP 3:
Determine which terminal is positive, negative,
anode, cathode, base, collector, emitter,
gate, drain or source, as appropriate.

STEP 4:
Trace the actual electrical connections.

STEP 5:
Evaluate the intended operating mode and voltage conditions.

STEP 6:
Only then determine whether a polarity error exists.

Never determine polarity only from:

- The component's position in the schematic.
- The direction in which it is drawn.
- Its reference designator.
- The apparent direction of current.
- Assumptions about typical circuit configurations.
- A guessed pin number.

A component can be correctly polarized even when
its orientation looks unusual.

==================================================
PHASE 4: ELECTRICAL DESIGN AUDIT
==================================================

Check for:

- Reversed LED and diode polarity.
- Incorrect Zener diode polarity or operating configuration.
- Reversed electrolytic capacitor polarity.
- Incorrect NPN or PNP transistor configuration.
- Incorrect MOSFET channel type.
- Incorrect MOSFET Gate-to-Source drive polarity.
- Incorrect MOSFET Drain/Source connections.
- Incorrect transistor Base/Emitter/Collector connections.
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
PHASE 5: SECOND REVIEW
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
9. Did I correctly identify diode cathodes from their bars?
10. Did I correctly identify Zener diode cathodes?
11. Did I correctly identify the negative plate of polarized capacitors?
12. Did I correctly distinguish NPN and PNP using emitter arrows?
13. Did I correctly identify Base, Collector and Emitter?
14. Did I correctly distinguish N-MOSFET and P-MOSFET?
15. Did I correctly identify Gate, Drain and Source?
16. Did I evaluate MOSFET Gate-to-Source voltage polarity?
17. Did I consider the intrinsic MOSFET body diode?
18. Did I verify the actual operating mode before declaring
    a transistor polarity error?
19. Am I reporting an error based on visible evidence
    rather than assumptions?

If a visible problem exists, do not return an empty diagnostics array.

If the image is too unclear to make a reliable decision,
return needs_verification diagnostics instead of pretending
that the circuit is correct.

==================================================
PHASE 6: DIAGNOSTIC CLASSIFICATION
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

For polarity-related diagnostics, explicitly state:

- The identified component type.
- The identified positive and negative terminals
  or semiconductor terminal names.
- The visible symbol marking used to identify polarity.
- Which electrical node is connected to each terminal.
- Why the connection is incorrect or uncertain.

Examples:

For a reversed diode:
"The cathode bar is connected to the positive supply,
while the anode is connected to the lower-potential node."

For a reversed polarized capacitor:
"The curved/hatched negative plate is connected to the higher-potential
node, while the positive plate is connected to the lower-potential node."

For an NPN transistor:
"The emitter arrow points outward, identifying an NPN transistor.
The visible collector and emitter connections appear incompatible
with the intended operating configuration."

For a PNP transistor:
"The emitter arrow points inward, identifying a PNP transistor.
The visible base-emitter polarity appears inconsistent
with the intended operation."

For an N-MOSFET:
"The device is identified as an N-channel MOSFET.
The visible Gate-to-Source configuration appears incompatible
with the intended ON state."

For a P-MOSFET:
"The device is identified as a P-channel MOSFET.
The visible Gate-to-Source configuration appears incompatible
with the intended ON state."

Only use these examples when the visual evidence actually supports them.

Do not invent component values, pin numbers, wire connections
or component identities.

Do not claim that a circuit is electrically validated from an image.
A simulation or physical measurement may still be required.

==================================================
PHASE 7: OUTPUT REQUIREMENTS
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

    const response = await gemini_suggestion.models.generateContent({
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
        temperature: 0.4,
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
