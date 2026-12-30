"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Upload,
  FileImage,
  FileText,
  Trash2,
  ScanSearch,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  Send,
  Lock,
  Info,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

/**
 * CircuitSkill — Upload Schematic + AI Q&A (UI Page)
 * -------------------------------------------------
 * This file focuses on a clean, production-grade UI.
 * You can wire it to:
 *  - Firebase Storage / Cloudinary for uploads
 *  - Your API route for analysis
 *  - Your AI chat endpoint for Q&A
 */

// ---------- Types

type UploadStatus = "idle" | "dragging" | "uploaded" | "error";

type AnalysisStatus = "idle" | "loading" | "ready" | "error";

type DetectedComponent = {
  id: string;
  label: string; // e.g. R1, Q1, C3
  value?: string; // e.g. 10k, 100uF
  kind?: string; // e.g. resistor, transistor, diode
};

type AnalysisResult = {
  circuitType: string;
  mainFunction: string;
  detectedComponents: DetectedComponent[];
  warnings?: string[];
};

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
};

// ---------- Helpers

function formatBytes(bytes: number) {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const val = bytes / Math.pow(k, i);
  return `${val.toFixed(val >= 10 || i === 0 ? 0 : 1)} ${sizes[i]}`;
}

function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

function isAllowedFile(file: File) {
  const allowed = ["image/png", "image/jpeg", "image/webp", "application/pdf"];
  return allowed.includes(file.type);
}

function isPdf(file: File) {
  return file.type === "application/pdf";
}

// ---------- Suggested questions

const SUGGESTED_QUESTIONS = [
  "What is the role of Q1 in this circuit?",
  "Explain the circuit step-by-step like a teacher.",
  "What happens if I increase R1?",
  "Is there any risk of short circuit or overheating?",
  "How can I improve stability / reduce noise?",
  "What is the expected output signal?",
];

// ---------- Main Page

export default function UploadSchematicPage() {
  // Upload state
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Preview state
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  // Analysis state
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>("idle");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // Limits (you can wire to your subscription later)
  const isPremium = true;
  const uploadsLeftThisMonth = 3;

  const inputRef = useRef<HTMLInputElement | null>(null);

  const canAnalyze = useMemo(() => {
    return (
      !!file && uploadStatus === "uploaded" && analysisStatus !== "loading"
    );
  }, [file, uploadStatus, analysisStatus]);

  const canChat = useMemo(() => {
    return analysisStatus === "ready" && !!analysis;
  }, [analysisStatus, analysis]);

  const onPickFile = useCallback(
    (picked: File) => {
      setUploadError(null);
      setAnalysisError(null);
      setAnalysis(null);
      setAnalysisStatus("idle");
      setMessages([]);

      if (!isAllowedFile(picked)) {
        setUploadStatus("error");
        setUploadError(
          "Unsupported file type. Please upload PNG, JPG, WEBP, or PDF.",
        );
        return;
      }

      // Basic size limit (you can tune this)
      const maxMb = isPremium ? 20 : 8;
      const maxBytes = maxMb * 1024 * 1024;

      if (picked.size > maxBytes) {
        setUploadStatus("error");
        setUploadError(`File too large. Max size is ${maxMb}MB.`);
        return;
      }

      setFile(picked);

      // Preview
      if (!isPdf(picked)) {
        const url = URL.createObjectURL(picked);
        setPreviewUrl(url);
      } else {
        setPreviewUrl(null);
      }

      setZoom(1);
      setRotation(0);
      setUploadStatus("uploaded");
    },
    [isPremium],
  );

  const onBrowse = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const onRemove = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setFile(null);
    setPreviewUrl(null);
    setUploadStatus("idle");
    setUploadError(null);

    setAnalysis(null);
    setAnalysisStatus("idle");
    setAnalysisError(null);

    setMessages([]);
    setChatInput("");
    setZoom(1);
    setRotation(0);
  }, [previewUrl]);

  // Drag & drop
  const onDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (uploadStatus !== "uploaded") setUploadStatus("dragging");
    },
    [uploadStatus],
  );

  const onDragLeave = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (uploadStatus !== "uploaded") setUploadStatus("idle");
    },
    [uploadStatus],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const f = e.dataTransfer.files?.[0];
      if (!f) return;
      onPickFile(f);
    },
    [onPickFile],
  );

  // Fake analysis (replace with your API)
  const runAnalysis = useCallback(async () => {
    if (!canAnalyze || !file) return;

    // Free plan limit example
    if (!isPremium && uploadsLeftThisMonth <= 0) {
      setAnalysisStatus("error");
      setAnalysisError(
        "You reached the monthly upload limit. Upgrade to Premium to continue.",
      );
      return;
    }

    setAnalysisStatus("loading");
    setAnalysisError(null);

    try {
      // TODO:
      // 1) Upload to Firebase Storage / Cloudinary
      // 2) Call /api/schematic/analyze with fileUrl (or send file)
      // 3) Receive structured JSON

      // Simulated delay
      await new Promise((r) => setTimeout(r, 1200));

      const mocked: AnalysisResult = {
        circuitType: "Transistor inverter",
        mainFunction:
          "This circuit uses a BJT transistor as a switch to invert the input signal and drive the output node.",
        detectedComponents: [
          { id: uid("c"), label: "Q1", kind: "NPN transistor" },
          { id: uid("c"), label: "R1", value: "10k", kind: "Resistor" },
          { id: uid("c"), label: "R2", value: "1k", kind: "Resistor" },
          { id: uid("c"), label: "C1", value: "100nF", kind: "Capacitor" },
          { id: uid("c"), label: "D1", kind: "Diode" },
        ],
        warnings: [
          "If the input is floating, the output may be unstable.",
          "Ensure the transistor base current is limited by R1.",
        ],
      };

      setAnalysis(mocked);
      setAnalysisStatus("ready");

      // Seed chat with a helpful assistant intro
      setMessages([
        {
          id: uid("m"),
          role: "assistant",
          content:
            "Analysis complete ✅\n\nAsk me anything about this schematic (function, components, expected behavior, troubleshooting, improvements…).",
          createdAt: Date.now(),
        },
      ]);
    } catch (err: any) {
      setAnalysisStatus("error");
      setAnalysisError(
        err?.message || "Could not analyze this schematic. Try again.",
      );
    }
  }, [canAnalyze, file, isPremium, uploadsLeftThisMonth]);

  // Fake chat (replace with your API)
  const sendMessage = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean || !canChat) return;

      const userMsg: ChatMessage = {
        id: uid("m"),
        role: "user",
        content: clean,
        createdAt: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setChatInput("");
      setChatLoading(true);

      try {
        // TODO:
        // POST /api/schematic/chat { analysisId, messages }
        // return assistant message

        await new Promise((r) => setTimeout(r, 900));

        const assistantMsg: ChatMessage = {
          id: uid("m"),
          role: "assistant",
          content:
            "Good question. In this schematic, Q1 is used as a switching stage. When the input drives the base through R1, Q1 saturates and pulls the output node low, producing an inverted output.\n\nIf you want, I can also explain the role of R2 and how it sets the output pull-up current.",
          createdAt: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } finally {
        setChatLoading(false);
      }
    },
    [canChat],
  );

  const onAskSuggested = useCallback(
    (q: string) => {
      if (!canChat) return;
      sendMessage(q);
    },
    [canChat, sendMessage],
  );

  const onResetChat = useCallback(() => {
    if (!analysis) return;
    setMessages([
      {
        id: uid("m"),
        role: "assistant",
        content: "Chat reset ♻️\n\nAsk me anything about this schematic.",
        createdAt: Date.now(),
      },
    ]);
  }, [analysis]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Upload a circuit schematic
          </h1>
          <div className="rounded-full bg-gray-200">Beta</div>
        </div>
        <p className="text-sm text-muted-foreground">
          Upload an image or PDF. CircuitSkill AI will identify components,
          explain the circuit, and answer your questions.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-full">{isPremium ? "Premium" : "Free"}</div>
          {!isPremium && (
            <div className="rounded-full">
              {uploadsLeftThisMonth} uploads left this month
            </div>
          )}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Left: Upload + Preview */}
        <div className="rounded-2xl border bg-background shadow-sm">
          {/* Header */}
          <div className="border-b px-6 py-4">
            <h2 className="text-base font-semibold">Schematic</h2>
          </div>

          {/* Content */}
          <div className="space-y-4 p-6">
            {/* Upload zone */}
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={cn(
                "relative flex min-h-[170px] flex-col items-center justify-center rounded-2xl border border-dashed p-4 transition",
                uploadStatus === "dragging" && "border-primary bg-primary/5",
                uploadStatus === "uploaded" && "border-muted",
                uploadStatus === "error" &&
                  "border-destructive bg-destructive/5",
              )}
            >
              <input
                ref={inputRef}
                type="file"
                className="hidden"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onPickFile(f);
                }}
              />

              {/* Empty state */}
              {uploadStatus !== "uploaded" ? (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-muted">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium">
                    Drag & drop your schematic here
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    PNG / JPG / WEBP / PDF • up to {isPremium ? "20MB" : "8MB"}
                  </p>
                  <div className="mt-3">
                    <button
                      onClick={onBrowse}
                      className="rounded-2xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      Browse file
                    </button>
                  </div>
                </div>
              ) : (
                /* Uploaded state */
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-muted">
                        {file && isPdf(file) ? (
                          <FileText className="h-5 w-5" />
                        ) : (
                          <FileImage className="h-5 w-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {file?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {file ? formatBytes(file.size) : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border hover:bg-muted"
                        onClick={onBrowse}
                        title="Replace file"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>

                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border hover:bg-muted"
                        onClick={onRemove}
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Upload error */}
            {uploadError && (
              <div className="flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-3">
                <Info className="mt-0.5 h-4 w-4 text-destructive" />
                <p className="text-xs text-destructive">{uploadError}</p>
              </div>
            )}

            {/* Preview */}
            {uploadStatus === "uploaded" &&
              file &&
              !isPdf(file) &&
              previewUrl && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">Preview</p>

                    <div className="flex items-center gap-2">
                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border hover:bg-muted"
                        onClick={() =>
                          setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2)))
                        }
                        title="Zoom out"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </button>

                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border hover:bg-muted"
                        onClick={() =>
                          setZoom((z) => Math.min(2.2, +(z + 0.1).toFixed(2)))
                        }
                        title="Zoom in"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>

                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border hover:bg-muted"
                        onClick={() => setRotation((r) => (r + 90) % 360)}
                        title="Rotate"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border bg-muted/30">
                    <div
                      className="relative mx-auto aspect-[16/10] w-full"
                      style={{
                        transform: `scale(${zoom}) rotate(${rotation}deg)`,
                        transformOrigin: "center",
                        transition: "transform 140ms ease",
                      }}
                    >
                      <Image
                        src={previewUrl}
                        alt="Schematic preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Tip: Upload a clear schematic (minimum 1000px width) for
                    best results.
                  </p>
                </div>
              )}

            {/* PDF notice */}
            {uploadStatus === "uploaded" && file && isPdf(file) && (
              <div className="rounded-2xl border bg-muted/30 p-4">
                <p className="text-sm font-medium">PDF uploaded</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  PDF preview is optional. You can still run analysis.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Analysis */}
        <div className="rounded-2xl border bg-background shadow-sm">
          {/* Header */}
          <div className="border-b px-6 py-4">
            <h2 className="text-base font-semibold">AI analysis</h2>
          </div>

          {/* Content */}
          <div className="space-y-4 p-6">
            {/* Analyze CTA */}
            <div className="flex flex-col gap-3">
              <button
                className={cn(
                  "flex h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90",
                  (!canAnalyze || analysisStatus === "loading") && "opacity-60",
                )}
                onClick={runAnalysis}
                disabled={!canAnalyze || analysisStatus === "loading"}
              >
                {analysisStatus === "loading" ? (
                  <>
                    <ScanSearch className="h-4 w-4 animate-pulse" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Analyze schematic
                  </>
                )}
              </button>

              {!isPremium && (
                <div className="flex items-start gap-2 rounded-2xl border bg-muted/30 p-3">
                  <Lock className="mt-0.5 h-4 w-4" />
                  <p className="text-xs text-muted-foreground">
                    Free plan includes limited uploads. Premium unlocks
                    unlimited analysis + chat.
                  </p>
                </div>
              )}

              {analysisError && (
                <div className="flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-3">
                  <Info className="mt-0.5 h-4 w-4 text-destructive" />
                  <p className="text-xs text-destructive">{analysisError}</p>
                </div>
              )}
            </div>

            <div className="h-px w-full bg-border" />

            {/* Analysis summary */}
            {analysisStatus === "ready" && analysis ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Circuit type
                  </p>
                  <p className="text-sm font-semibold">
                    {analysis.circuitType}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Main function
                  </p>
                  <p className="text-sm leading-relaxed">
                    {analysis.mainFunction}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Detected components
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.detectedComponents.map((c) => (
                      <span
                        key={c.id}
                        className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                      >
                        {c.label}
                        {c.value ? ` ${c.value}` : ""}
                      </span>
                    ))}
                  </div>
                </div>

                {analysis.warnings?.length ? (
                  <div className="space-y-2 rounded-2xl border bg-muted/30 p-3">
                    <p className="text-xs font-medium">Notes</p>
                    <ul className="list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                      {analysis.warnings.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
                      <button
                        key={q}
                        className="h-8 rounded-2xl border bg-background px-3 text-xs hover:bg-muted"
                        onClick={() => onAskSuggested(q)}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border bg-muted/20 p-4">
                <p className="text-sm font-medium">How it works</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
                  <li>Upload a schematic (image or PDF).</li>
                  <li>
                    Click <span className="font-medium">Analyze</span>.
                  </li>
                  <li>
                    Ask questions about components, function, or
                    troubleshooting.
                  </li>
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="mt-4 text-xs text-muted-foreground">
        CircuitSkill AI may be inaccurate. Always verify critical circuits
        before building.
      </div>
    </div>
  );
}
