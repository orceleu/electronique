"use client";

import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import {
  Bot,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Square,
  X,
  Paperclip,
  UploadCloud,
} from "lucide-react";

import { useUploadThing } from "@/app/lib/uploadthing";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string; // contenu brut (peut finir par <suggestions>[...]</suggestions>)
};

type Props = {
  schematicUrl: string;
  schematicName?: string;
  schematicDesc?: string;
  level?: "beginner" | "pro";
  lang?: string; // "fr" | "en" ... langue des suggestions initiales
  initialMessages?: ChatMessage[]; // historique chargé depuis Firestore
  /** Appelé quand une réponse est terminée : sauvegarde Firestore, crédits, etc. */
  onMessagesChange?: (messages: ChatMessage[]) => void;
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const TAG_OPEN = "<suggestions>";
const TAG_RE = /<suggestions>([\s\S]*?)<\/suggestions>/;

/** Sépare le texte affichable des suggestions de suivi (gère le streaming partiel). */
function splitSuggestions(raw: string): {
  text: string;
  suggestions: string[];
} {
  const start = raw.indexOf(TAG_OPEN);
  if (start === -1) {
    // balise en cours d'écriture, ex: "<sugg" → on la masque
    const lt = raw.lastIndexOf("<");
    if (lt !== -1 && TAG_OPEN.startsWith(raw.slice(lt))) {
      return { text: raw.slice(0, lt).trimEnd(), suggestions: [] };
    }
    return { text: raw, suggestions: [] };
  }
  const text = raw.slice(0, start).trimEnd();
  let suggestions: string[] = [];
  const m = raw.match(TAG_RE);
  if (m) {
    try {
      const arr = JSON.parse(m[1]);
      if (Array.isArray(arr)) {
        suggestions = arr
          .filter((s): s is string => typeof s === "string" && s.trim() !== "")
          .slice(0, 3);
      }
    } catch {
      /* JSON invalide : on ignore */
    }
  }
  return { text, suggestions };
}

/** Convertit \( \) et \[ \] en $ et $$ pour remark-math. */
function normalizeMath(s: string) {
  return s
    .replace(/\\\[([\s\S]*?)\\\]/g, (_, m) => `\n$$\n${m.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_, m) => `$${m.trim()}$`);
}

const FALLBACK_SUGGESTIONS: Record<string, string[]> = {
  fr: [
    "Explique le fonctionnement de ce circuit",
    "Quel est le rôle de chaque composant ?",
    "Comment calculer les valeurs importantes ?",
    "Quelles sont les applications de ce montage ?",
  ],
  en: [
    "Explain how this circuit works",
    "What is the role of each component?",
    "How do I calculate the key values?",
    "What are the practical uses of this circuit?",
  ],
};

/* ------------------------------------------------------------------ */
/* Rendu Markdown + LaTeX                                              */
/* ------------------------------------------------------------------ */

const Markdown = memo(function Markdown({ children }: { children: string }) {
  return (
    <div className="text-sm leading-relaxed text-slate-800 [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-1">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
        components={{
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          ul: ({ children }) => (
            <ul className="mb-2 list-disc space-y-1 pl-5 last:mb-0">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-2 list-decimal space-y-1 pl-5 last:mb-0">
              {children}
            </ol>
          ),
          h1: ({ children }) => (
            <h3 className="mb-1 mt-3 text-base font-semibold">{children}</h3>
          ),
          h2: ({ children }) => (
            <h3 className="mb-1 mt-3 text-base font-semibold">{children}</h3>
          ),
          h3: ({ children }) => (
            <h4 className="mb-1 mt-2 font-semibold">{children}</h4>
          ),
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {children}
            </a>
          ),
          pre: ({ children }) => (
            <pre className="my-2 overflow-x-auto rounded-md bg-slate-900 p-3 text-xs text-slate-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-slate-100">
              {children}
            </pre>
          ),
          code: ({ className, children }) => (
            <code
              className={
                className ??
                "rounded bg-slate-200 px-1 py-0.5 text-[0.85em] text-slate-800"
              }
            >
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="my-2 overflow-x-auto">
              <table className="min-w-full border-collapse text-xs">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-slate-300 bg-slate-200 px-2 py-1 text-left font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-slate-300 px-2 py-1">{children}</td>
          ),
        }}
      >
        {normalizeMath(children)}
      </ReactMarkdown>
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Composant principal                                                 */
/* ------------------------------------------------------------------ */

export default function SchematicChatbot({
  schematicUrl,
  schematicName,
  schematicDesc,
  level = "beginner",
  lang = "en",
  initialMessages,
  onMessagesChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialSuggestions, setInitialSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSchematicUrl, setActiveSchematicUrl] = useState(schematicUrl);

  const [activeSchematicName, setActiveSchematicName] = useState(
    schematicName?.trim() || "",
  );

  const uploadInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState(false);

  const [uploadError, setUploadError] = useState<string | null>(null);

  const { startUpload, isUploading } = useUploadThing("schematicUploader", {
    onClientUploadComplete: (files: any[]) => {
      const file = files[0];

      if (!file) return;

      const url = file.serverData?.url ?? file.url;
      const name = file.serverData?.name ?? file.name;

      if (!url) {
        setUploadError("Unable to retrieve the uploaded image.");
        return;
      }

      setActiveSchematicUrl(url);
      setActiveSchematicName(name);
      setUploadedFile(true);

      // Nouvelle conversation pour le nouveau schéma.
      setMessages([]);
      setInitialSuggestions([]);
      setError(null);
      setUploadError(null);

      onMessagesChange?.([]);
    },

    onUploadError: (error: { message: string }) => {
      setUploadError(error.message);
    },
  });
  const handleSchematicUpload = (file?: File) => {
    if (!file) return;

    setUploadError(null);

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Only JPG, PNG and WebP images are supported.");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError("Maximum file size is 4 MB.");
      return;
    }

    startUpload([file]);
  };
  // Historique chargé après coup (Firestore) : on ne l'applique que si la conversation est vide.
  useEffect(() => {
    if (initialMessages?.length) {
      setMessages((prev) => (prev.length === 0 ? initialMessages : prev));
    }
  }, [initialMessages]);

  // Suggestions initiales générées à partir du schéma (cache sessionStorage par URL).
  useEffect(() => {
    if (!open || !activeSchematicUrl || messages.length > 0) return;

    const cacheKey = `sugg:${lang}:${level}:${activeSchematicUrl}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        setInitialSuggestions(JSON.parse(cached));
        return;
      }
    } catch {
      /* ignore */
    }
    const ctrl = new AbortController();
    setLoadingSuggestions(true);
    fetch("/api/aichat/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        imageUrl: activeSchematicUrl,
        schematicName: activeSchematicName,
        schematicDesc,
        lang,
        level,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        const q: string[] = Array.isArray(d?.questions) ? d.questions : [];
        setInitialSuggestions(q);
        if (q.length) {
          try {
            sessionStorage.setItem(cacheKey, JSON.stringify(q));
          } catch {
            /* ignore */
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoadingSuggestions(false));
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeSchematicUrl, activeSchematicName, lang, level]);

  // Auto-scroll pendant le streaming.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  const send = useCallback(
    async (text: string, baseMessages?: ChatMessage[]) => {
      const content = text.trim();
      if (!content || isLoading || !activeSchematicUrl) return;

      setError(null);
      setInput("");
      const history = baseMessages ?? messages;
      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content,
      };
      const assistantId = crypto.randomUUID();
      const next = [...history, userMsg];

      setMessages([
        ...next,
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      let acc = "";

      try {
        const res = await fetch("/api/aichat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            // on retire la balise <suggestions> de l'historique envoyé
            messages: next.map(({ role, content }) => ({
              role,
              content:
                role === "assistant" ? splitSuggestions(content).text : content,
            })),
            imageUrl: activeSchematicUrl,
            schematicName: activeSchematicName,
            schematicDesc,
            level,
          }),
        });
        if (!res.ok || !res.body) {
          throw new Error(
            (await res.text().catch(() => "")) || `HTTP ${res.status}`,
          );
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: acc } : m,
            ),
          );
        }
        acc += decoder.decode();

        const finalMessages: ChatMessage[] = [
          ...next,
          { id: assistantId, role: "assistant", content: acc },
        ];
        setMessages(finalMessages);
        onMessagesChange?.(finalMessages);
      } catch (e: any) {
        if (e?.name === "AbortError") {
          // arrêt volontaire : on garde la réponse partielle si elle existe
          if (acc) {
            const partial: ChatMessage[] = [
              ...next,
              { id: assistantId, role: "assistant", content: acc },
            ];
            setMessages(partial);
            onMessagesChange?.(partial);
          } else {
            setMessages(next);
          }
        } else {
          setMessages(next); // retire la bulle vide, garde la question
          setError("Impossible d'obtenir une réponse. Réessaie.");
          console.error(e);
        }
      } finally {
        setIsLoading(false);
        abortRef.current = null;
      }
    },
    [
      isLoading,
      messages,
      activeSchematicUrl,
      activeSchematicName,
      schematicDesc,
      level,
      onMessagesChange,
    ],
  );
  useEffect(() => {
    if (!uploadedFile) {
      setActiveSchematicUrl(schematicUrl);
      setActiveSchematicName(schematicName?.trim() || "");
    }
  }, [schematicUrl, schematicName, uploadedFile]);
  const retry = () => {
    const idx = messages.map((m) => m.role).lastIndexOf("user");
    if (idx === -1) return;
    send(messages[idx].content, messages.slice(0, idx));
  };

  // Suggestions affichées : initiales (conversation vide) ou de suivi (dernière réponse).
  const chips = useMemo(() => {
    if (isLoading) return [];
    if (messages.length === 0) {
      return initialSuggestions.length
        ? initialSuggestions
        : loadingSuggestions
          ? []
          : (FALLBACK_SUGGESTIONS[lang] ?? FALLBACK_SUGGESTIONS.en);
    }
    const last = messages[messages.length - 1];
    return last.role === "assistant"
      ? splitSuggestions(last.content).suggestions
      : [];
  }, [messages, isLoading, initialSuggestions, loadingSuggestions, lang]);

  /* ------------------------------ UI ------------------------------ */

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        aria-label="Ask AI about this schematic"
      >
        <MessageCircle className="h-5 w-5" />
        Ask AI
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Schematic assistant"
      className="fixed bottom-4 right-4 z-50 flex h-[min(80vh,640px)] w-[min(94vw,420px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
    >
      {/* En-tête */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Bot className="h-5 w-5 shrink-0 text-blue-600" />
          <p className="truncate text-sm font-semibold text-slate-800">
            {activeSchematicName || schematicName || "AI Tutor"}
          </p>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="rounded p-1 text-slate-500 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Toujours monté : le bouton Paperclip peut donc ouvrir le sélecteur */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        disabled={isUploading || isLoading}
        onChange={(e) => {
          const file = e.currentTarget.files?.[0];
          if (file) handleSchematicUpload(file);
          e.currentTarget.value = "";
        }}
      />

      {/* Active schematic: visible uniquement pour les uploads */}
      {uploadedFile && (
        <div className="border-b border-slate-100 bg-white px-3 py-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
              <img
                src={activeSchematicUrl}
                alt={activeSchematicName}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                {activeSchematicName}
              </p>
              <p className="text-[10px] text-slate-500">
                Your uploaded schematic
              </p>
            </div>

            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              disabled={isUploading || isLoading}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isUploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" />
              )}
              {isUploading ? "Uploading..." : "Change"}
            </button>
          </div>
        </div>
      )}

      {uploadError && (
        <p className="border-b border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
          {uploadError}
        </p>
      )}

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-3 py-3"
      >
        {messages.length === 0 && (
          <p className="px-1 text-sm text-slate-500">
            Pose une question sur ce schéma, ou choisis une suggestion.
          </p>
        )}

        {messages.map((m, i) => {
          const isLast = i === messages.length - 1;
          if (m.role === "user") {
            return (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-blue-600 px-3 py-2 text-sm text-white">
                  {m.content}
                </div>
              </div>
            );
          }
          const { text } = splitSuggestions(m.content);
          return (
            <div key={m.id} className="flex justify-start">
              <div className="max-w-[95%] rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-2">
                {text ? (
                  <Markdown>{text}</Markdown>
                ) : (
                  isLast &&
                  isLoading && (
                    <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                  )
                )}
              </div>
            </div>
          );
        })}

        {error && (
          <div className="flex items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            <span>{error}</span>
            <button
              onClick={retry}
              className="flex shrink-0 items-center gap-1 rounded px-2 py-1 font-medium hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Réessayer
            </button>
          </div>
        )}

        {/* Suggestions */}
        {messages.length === 0 && loadingSuggestions && (
          <div className="flex flex-col gap-2" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-8 animate-pulse rounded-full bg-slate-100"
              />
            ))}
          </div>
        )}
        {chips.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {chips.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-left text-xs text-blue-800 transition hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Saisie */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-slate-200 p-3"
      >
        {" "}
        <button
          type="button"
          onClick={() => uploadInputRef.current?.click()}
          disabled={isUploading || isLoading}
          className="shrink-0 rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600 disabled:opacity-40"
          aria-label="Upload schematic"
          title="Upload your own schematic"
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Paperclip className="h-4 w-4" />
          )}
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this schematic..."
          maxLength={1000}
          className="min-w-0 flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        {isLoading ? (
          <button
            type="button"
            onClick={() => abortRef.current?.abort()}
            className="rounded-full bg-slate-800 p-2.5 text-white hover:bg-slate-700"
            aria-label="Stop"
          >
            <Square className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-full bg-blue-600 p-2.5 text-white hover:bg-blue-700 disabled:opacity-40"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        )}
      </form>
    </div>
  );
}
