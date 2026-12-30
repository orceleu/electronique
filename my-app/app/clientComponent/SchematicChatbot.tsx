"use client";

import { useI18n } from "@/app/i18n/client";
import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import {
  ArrowLeft,
  Bot,
  ExternalLink,
  History,
  Loader2,
  MessageCircle,
  Paperclip,
  RotateCcw,
  Send,
  Square,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

import { auth, db } from "@/app/auth/firebase/config";
import { useAuth } from "@/app/auth/context/AuthContext";
import { useUploadThing } from "@/app/lib/uploadthing";
import { useToast } from "@/components/hooks/use-toast";
import {
  AiCreditError,
  consumeAiCredits,
  refundAiCredits,
  subscribeToAiCredits,
} from "@/app/clientComponent/aiCredits";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string; // contenu brut (peut finir par <suggestions>[...]</suggestions>)
};

/** Image uploadée par l'utilisateur (document Firestore `userSchematics`). */
export type UploadItem = {
  id: string; // id du document Firestore
  url: string;
  key: string | null; // clé UploadThing (pour la suppression du fichier)
  name: string;
  size: number | null;
  createdAt: Date;
};

type Props = {
  schematicUrl: string;
  schematicName?: string;
  schematicDesc?: string;
  level?: "beginner" | "pro";
  lang?: string; // "fr" | "en" ... langue des suggestions initiales
  initialMessages?: ChatMessage[]; // historique chargé depuis Firestore
  /**
   * Appelé quand une réponse est terminée pour sauvegarder la conversation.
   * meta.isUpload = true si la conversation porte sur une image uploadée
   * (et non sur le schéma de la page).
   */
  onMessagesChange?: (
    messages: ChatMessage[],
    meta: { isUpload: boolean },
  ) => void;
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const UPLOADS_COLLECTION = "userSchematics";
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

function formatDate(d: Date) {
  return d.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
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
  const { t } = useI18n();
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
              className="text-emerald-600 underline"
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
/* Panneau « Historique d'upload »                                     */
/* ------------------------------------------------------------------ */

type HistoryPanelProps = {
  items: UploadItem[];
  loading: boolean;
  error: string | null;
  signedIn: boolean;
  activeId: string | null;
  busy: boolean; // une réponse IA est en cours : on bloque "Use" et "Delete"
  onClose: () => void;
  onRetry: () => void;
  onUse: (item: UploadItem) => void;
  onOpen: (item: UploadItem) => void;
  onDelete: (ids: string[]) => Promise<void>;
};

function UploadHistoryPanel({
  items,
  loading,
  error,
  signedIn,
  activeId,
  busy,
  onClose,
  onRetry,
  onUse,
  onOpen,
  onDelete,
}: HistoryPanelProps) {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const locked = busy || deleting;

  // Retire de la sélection les images qui n'existent plus.
  useEffect(() => {
    setSelected((prev) => {
      const ids = new Set(items.map((i) => i.id));
      const next = new Set(Array.from(prev).filter((id) => ids.has(id)));
      return next.size === prev.size ? prev : next;
    });
  }, [items]);

  const allSelected = items.length > 0 && selected.size === items.length;

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () =>
    setSelected(allSelected ? new Set() : new Set(items.map((i) => i.id)));

  const remove = async (ids: string[]) => {
    if (ids.length === 0) return;
    const msg =
      ids.length === 1
        ? "Delete this image permanently?"
        : `Delete ${ids.length} images permanently?`;
    if (!window.confirm(msg)) return;
    setDeleting(true);
    setActionError(null);
    try {
      await onDelete(ids);
    } catch {
      setActionError("Deletion failed. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-white">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-3">
        <button
          onClick={onClose}
          className="rounded p-1 text-slate-500 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          aria-label={t("Back to chat")}
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <p className="flex-1 text-sm font-semibold text-slate-800">
          {t("Upload history")}
          {items.length > 0 && (
            <span className="ml-1.5 font-normal text-slate-500">
              ({items.length})
            </span>
          )}
        </p>
      </div>

      {items.length > 0 && (
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3 py-2">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              className="h-4 w-4 accent-emerald-600"
              checked={allSelected}
              onChange={toggleAll}
              disabled={locked}
            />
            {t("Select all")}
          </label>
          <button
            onClick={() => remove(Array.from(selected))}
            disabled={locked || selected.size === 0}
            className="flex items-center gap-1.5 rounded-md bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {deleting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            {t("Delete")}
            {selected.size > 0 ? ` (${selected.size})` : ""}
          </button>
        </div>
      )}

      {actionError && (
        <p className="border-b border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
          {actionError}
        </p>
      )}

      <div className="flex-1 overflow-y-auto p-3">
        {!signedIn ? (
          <p className="py-10 text-center text-sm text-slate-500">
            {t("Sign in to see your uploaded schematics.")}
          </p>
        ) : loading ? (
          <div className="grid grid-cols-2 gap-2" aria-busy="true">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-lg bg-slate-100"
              />
            ))}
          </div>
        ) : error ? (
          <div className="py-10 text-center text-sm text-red-600">
            <p>{error}</p>
            <button
              onClick={onRetry}
              className="mt-2 inline-flex items-center gap-1 rounded px-2 py-1 font-medium hover:bg-red-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t("Retry")}
            </button>
          </div>
        ) : items.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            {t("No uploads yet. Use the paperclip to add a schematic.")}
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-2">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li
                  key={item.id}
                  className={`relative overflow-hidden rounded-lg border bg-white ${
                    isActive
                      ? "border-emerald-500 ring-1 ring-emerald-500"
                      : "border-slate-200"
                  }`}
                >
                  <label className="absolute left-2 top-2 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded bg-white/90 shadow">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-emerald-600"
                      checked={selected.has(item.id)}
                      onChange={() => toggle(item.id)}
                      disabled={locked}
                      aria-label={`Select ${item.name}`}
                    />
                  </label>
                  {isActive && (
                    <span className="absolute right-2 top-2 z-10 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-medium text-white">
                      {t("In context")}
                    </span>
                  )}
                  <div className="aspect-[4/3] bg-slate-50">
                    <img
                      src={item.url}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="space-y-1.5 p-2">
                    <p
                      className="truncate text-xs font-semibold text-slate-800"
                      title={item.name}
                    >
                      {item.name}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {formatDate(item.createdAt)}
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onUse(item)}
                        disabled={locked || isActive}
                        className="flex-1 rounded-md bg-emerald-600 px-2 py-1.5 text-[11px] font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {isActive ? "Active" : "Use as context"}
                      </button>
                      <button
                        onClick={() => onOpen(item)}
                        className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                        aria-label={`Open ${item.name} in its own page`}
                        title={t("Open in a page")}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => remove([item.id])}
                        disabled={locked}
                        className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label={`Delete ${item.name}`}
                        title={t("Delete")}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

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
  const { t } = useI18n();
  const router = useRouter();
  const { user, isPro } = useAuth();
  const { toast } = useToast();
  const uid: string | undefined = user?.uid;
  const uidRef = useRef<string | undefined>(uid);
  uidRef.current = uid;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [credits, setCredits] = useState(0);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialSuggestions, setInitialSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const sendLockRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  // Image uploadée actuellement utilisée comme contexte (null = schéma de la page)
  const [activeUpload, setActiveUpload] = useState<UploadItem | null>(null);
  const activeUrl = activeUpload?.url ?? schematicUrl;
  const activeName = activeUpload?.name ?? (schematicName?.trim() || "");

  useEffect(() => {
    if (!user?.email) {
      setCredits(0);
      return;
    }

    return subscribeToAiCredits(user.email, setCredits, (error) => {
      console.error("Could not subscribe to AI credits:", error);
    });
  }, [user?.email]);

  // Conversation du schéma de la page, mise de côté quand on passe sur un upload
  const originalConvRef = useRef<ChatMessage[] | null>(null);

  const [uploadError, setUploadError] = useState<string | null>(null);

  // Historique des uploads
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<UploadItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  /* ----------------------- Changement de schéma ---------------------- */

  const switchSchematic = (upload: UploadItem | null) => {
    if (isLoading) return;
    if ((upload?.id ?? null) === (activeUpload?.id ?? null)) return;
    if (!activeUpload && upload) originalConvRef.current = messages;
    setActiveUpload(upload);
    setMessages(
      upload ? [] : (originalConvRef.current ?? initialMessages ?? []),
    );
    setInitialSuggestions([]);
    setError(null);
    setUploadError(null);
  };
  const switchRef = useRef<(u: UploadItem | null) => void>(() => {});
  switchRef.current = switchSchematic;

  /* ------------------------------ Upload ----------------------------- */

  const { startUpload, isUploading } = useUploadThing("schematicUploader", {
    onClientUploadComplete: async (files: any[]) => {
      const file = files[0];
      if (!file) return;

      const url: string | undefined =
        file.ufsUrl ?? file.serverData?.url ?? file.url;
      const name: string = file.serverData?.name ?? file.name ?? "Schematic";
      const key: string | null = file.key ?? file.serverData?.key ?? null;
      const size: number | null = file.size ?? null;
      const currentUid = uidRef.current;

      if (!url) {
        setUploadError("Unable to retrieve the uploaded image.");
        return;
      }
      if (!currentUid) {
        setUploadError("Please sign in to upload schematics.");
        return;
      }

      try {
        // Enregistre l'image dans Firestore, associée à l'utilisateur.
        const ref = await addDoc(collection(db, UPLOADS_COLLECTION), {
          uid: currentUid,
          url,
          key,
          name,
          size,
          type: file.type ?? null,
          createdAt: serverTimestamp(),
        });

        const item: UploadItem = {
          id: ref.id,
          url,
          key,
          name,
          size,
          createdAt: new Date(),
        };
        setHistory((prev) => [item, ...prev]);
        setUploadError(null);
        switchRef.current(item);
      } catch (e) {
        console.error("Firestore save error:", e);
        setUploadError(
          "Image uploaded but could not be saved to your history.",
        );
      }
    },

    onUploadError: (err: { message: string }) => {
      setUploadError(err.message);
    },
  });

  const handleSchematicUpload = (file?: File) => {
    if (!file) return;
    setUploadError(null);

    if (!uidRef.current) {
      setUploadError("Please sign in to upload schematics.");
      return;
    }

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

  /* --------------------- Historique / suppression -------------------- */

  const loadHistory = useCallback(async () => {
    if (!uid) {
      setHistory([]);
      return;
    }
    setHistoryLoading(true);
    setHistoryError(null);
    try {
      // Pas d'orderBy : évite un index composite, le tri se fait côté client.
      const snap = await getDocs(
        query(collection(db, UPLOADS_COLLECTION), where("uid", "==", uid)),
      );
      const items: UploadItem[] = snap.docs
        .map((d) => {
          const x = d.data();
          return {
            id: d.id,
            url: x.url as string,
            key: (x.key as string | null) ?? null,
            name: (x.name as string) || "Schematic",
            size: (x.size as number | null) ?? null,
            createdAt: x.createdAt?.toDate?.() ?? new Date(),
          };
        })
        .filter((i) => !!i.url)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      setHistory(items);
    } catch (e) {
      console.error("History load error:", e);
      setHistoryError("Unable to load your uploads.");
    } finally {
      setHistoryLoading(false);
    }
  }, [uid]);

  useEffect(() => {
    if (showHistory) loadHistory();
  }, [showHistory, loadHistory]);

  /** Supprime les fichiers (UploadThing) + documents (Firestore) via l'API serveur. */
  const deleteUploads = async (ids: string[]) => {
    const token = await auth.currentUser?.getIdToken();
    if (!token) throw new Error("Not signed in");

    const res = await fetch("/api/uploads/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ids }),
    });
    if (!res.ok)
      throw new Error((await res.text().catch(() => "")) || "Delete failed");

    const { deleted } = (await res.json()) as { deleted: string[] };
    setHistory((prev) => prev.filter((i) => !deleted.includes(i.id)));
    if (activeUpload && deleted.includes(activeUpload.id))
      switchSchematic(null);
  };

  const deleteActiveUpload = async () => {
    if (!activeUpload || isLoading) return;
    if (!window.confirm("Delete this uploaded schematic permanently?")) return;
    try {
      await deleteUploads([activeUpload.id]);
    } catch {
      setUploadError("Unable to delete the image. Please try again.");
    }
  };

  /** Ouvre l'image dans la page schéma (/schematic/[id]?data=url). */
  const openInSchematicPage = (item: UploadItem) => {
    sessionStorage.setItem("transferredText", "Uploaded schematic");
    sessionStorage.setItem("transferredTextName", item.name);
    sessionStorage.removeItem("transferredCategory");
    router.push(`/schematic/${item.id}?data=${encodeURIComponent(item.url)}`);
  };

  /* ------------------------------ Effets ----------------------------- */

  // Historique chargé après coup (Firestore) : uniquement pour le schéma de la page.
  useEffect(() => {
    if (initialMessages?.length && !activeUpload) {
      setMessages((prev) => (prev.length === 0 ? initialMessages : prev));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessages]);

  // Suggestions initiales générées à partir du schéma (cache sessionStorage par URL).
  useEffect(() => {
    if (!open || !activeUrl || messages.length > 0) return;

    const cacheKey = `sugg:${lang}:${level}:${activeUrl}`;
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
    if (isPro) {
      fetch("/api/aichat/suggestions-no-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          imageUrl: activeUrl,
          schematicName: activeName,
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
    } else {
      setInitialSuggestions([
        "Explain how this circuit works",
        "What is the role of each component?",
        "How do I calculate the key values?",
        "What are the practical uses of this circuit?",
      ]);
    }
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeUrl, activeName, lang, level]);

  // Auto-scroll pendant le streaming.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  /* ------------------------------ Envoi ------------------------------ */

  const send = useCallback(
    async (text: string, baseMessages?: ChatMessage[]) => {
      const content = text.trim();
      if (!content || isLoading || sendLockRef.current) return;

      if (!isPro) {
        toast({
          title: t("Pro plan required"),
          description: t("Upgrade to Pro to use the schematic AI chatbot."),
        });
        return;
      }

      if (!user?.email) {
        toast({
          title: t("Sign in required"),
          description: t("Sign in to use the schematic AI chatbot."),
        });
        return;
      }

      if (!activeUrl) return;

      sendLockRef.current = true;
      let charged = false;
      try {
        await consumeAiCredits(user.email);
        charged = true;
      } catch (error) {
        if (error instanceof AiCreditError) {
          toast({
            title:
              error.code === "not-pro"
                ? "Pro plan required"
                : "Not enough credits",
            description:
              error.code === "not-pro"
                ? "Upgrade to Pro to use the schematic AI chatbot."
                : "You need at least 10 credits to send a message.",
          });
        } else {
          console.error("Could not reserve AI credits:", error);
          toast({
            title: t("Unable to use the schematic AI chatbot"),
            description: t("Your credits could not be verified. Please retry."),
          });
        }
        sendLockRef.current = false;
        return;
      }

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
      const meta = { isUpload: !!activeUpload };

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
            imageUrl: activeUrl,
            schematicName: activeName,
            schematicDesc: activeUpload ? undefined : schematicDesc,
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
        onMessagesChange?.(finalMessages, meta);
      } catch (e: any) {
        if (e?.name === "AbortError") {
          // arrêt volontaire : on garde la réponse partielle si elle existe
          if (acc) {
            const partial: ChatMessage[] = [
              ...next,
              { id: assistantId, role: "assistant", content: acc },
            ];
            setMessages(partial);
            onMessagesChange?.(partial, meta);
          } else {
            setMessages(next);
          }
        } else {
          setMessages(next); // retire la bulle vide, garde la question
          setError("Impossible d'obtenir une réponse. Réessaie.");
          console.error(e);
        }

        if (!acc && charged) {
          try {
            await refundAiCredits(user.email);
          } catch (refundError) {
            console.error("Could not refund AI credits:", refundError);
            toast({
              title: t("Credit refund failed"),
              description: t(
                "Please contact support if your balance is incorrect.",
              ),
            });
          }
        }
      } finally {
        setIsLoading(false);
        abortRef.current = null;
        sendLockRef.current = false;
      }
    },
    [
      isLoading,
      messages,
      activeUrl,
      activeName,
      activeUpload,
      schematicDesc,
      level,
      onMessagesChange,
      isPro,
      user,
      toast,
    ],
  );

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
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        aria-label={t("Ask AI about this schematic")}
      >
        <MessageCircle className="h-5 w-5" />
        {t("Ask AI")}
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label={t("Schematic assistant")}
      className="fixed bottom-4 right-4 z-50 flex h-[min(80vh,640px)] w-[min(94vw,420px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
    >
      {/* En-tête */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Bot className="h-5 w-5 shrink-0 text-emerald-600" />
          <p className="truncate text-sm font-semibold text-slate-800">
            {activeName || schematicName || "AI Tutor"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {user?.email && (
            <span className="mr-2 text-xs text-slate-500">
              {t("{credits} credits", { credits })}
            </span>
          )}
          {/*
        <button
            onClick={() => setShowHistory(true)}
            className="rounded p-1 text-slate-500 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            aria-label="Upload history"
            title="Upload history"
          >
            <History className="h-5 w-5" />
          </button>
        */}
          <button
            onClick={() => setOpen(false)}
            className="rounded p-1 text-slate-500 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            aria-label={t("Close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/*  <input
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
      /> */}

      {/* Schéma actif : visible uniquement pour les uploads */}
      {activeUpload && (
        <div className="border-b border-slate-100 bg-white px-3 py-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
              <img
                src={activeUpload.url}
                alt={activeUpload.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                {activeUpload.name}
              </p>
              <p className="text-[10px] text-slate-500">
                {t("Your uploaded schematic")}
                {schematicUrl && (
                  <>
                    {" · "}
                    <button
                      type="button"
                      onClick={() => switchSchematic(null)}
                      disabled={isLoading}
                      className="text-emerald-600 underline disabled:opacity-40"
                    >
                      {t("Back to original")}
                    </button>
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              disabled={isUploading || isLoading}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isUploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" />
              )}
              {isUploading ? "Uploading..." : "Change"}
            </button>

            <button
              type="button"
              onClick={deleteActiveUpload}
              disabled={isUploading || isLoading}
              className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label={t("Delete uploaded schematic")}
              title={t("Delete this upload")}
            >
              <Trash2 className="h-3.5 w-3.5" />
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
            {t(
              "Ask a question about this diagram, or choose a suggestion.",
            )}{" "}
          </p>
        )}

        {messages.map((m, i) => {
          const isLast = i === messages.length - 1;
          if (m.role === "user") {
            return (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-emerald-600 px-3 py-2 text-sm text-white">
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
              <RotateCcw className="h-3.5 w-3.5" /> {t("Retry")}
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
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-left text-xs text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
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
        {/*
<button
          type="button"
          onClick={() => uploadInputRef.current?.click()}
          disabled={isUploading || isLoading}
          className="shrink-0 rounded-full p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600 disabled:opacity-40"
          aria-label="Upload schematic"
          title="Upload your own schematic"
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Paperclip className="h-4 w-4" />
          )}
        </button>
        */}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("Ask about this schematic...")}
          maxLength={1000}
          className="min-w-0 flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
        {isLoading ? (
          <button
            type="button"
            onClick={() => abortRef.current?.abort()}
            className="rounded-full bg-slate-800 p-2.5 text-white hover:bg-slate-700"
            aria-label={t("Stop")}
          >
            <Square className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-full bg-emerald-600 p-2.5 text-white hover:bg-emerald-700 disabled:opacity-40"
            aria-label={t("Send")}
          >
            <Send className="h-4 w-4" />
          </button>
        )}
      </form>

      {/* 
        {showHistory && (
        <UploadHistoryPanel
          items={history}
          loading={historyLoading}
          error={historyError}
          signedIn={!!uid}
          activeId={activeUpload?.id ?? null}
          busy={isLoading || isUploading}
          onClose={() => setShowHistory(false)}
          onRetry={loadHistory}
          onUse={(item) => {
            switchSchematic(item);
            setShowHistory(false);
          }}
          onOpen={openInSchematicPage}
          onDelete={deleteUploads}
        />
      )}
      */}
    </div>
  );
}
