"use client";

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
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import {
  ArrowLeft,
  Bot,
  Check,
  ChevronRight,
  FileImage,
  ImagePlus,
  Loader2,
  MessageCircle,
  Paperclip,
  Plus,
  Send,
  Square,
  Trash2,
  UploadCloud,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  BookOpen,
  Sparkles,
  Clock3,
  RefreshCw,
} from "lucide-react";

import { db } from "@/app/auth/firebase/config";
import { useAuth } from "@/app/auth/context/AuthContext";
import { useUploadThing } from "@/app/lib/uploadthing";
import { useToast } from "@/components/hooks/use-toast";
import {
  AiCreditError,
  consumeAiCredits,
  refundAiCredits,
  subscribeToAiCredits,
} from "@/app/clientComponent/aiCredits";
import { trackMetaEvent } from "@/app/lib/meta-tracking";

/* -------------------------------------------------------
   TYPES
------------------------------------------------------- */

type UploadItem = {
  id: string;
  url: string;
  key: string | null;
  name: string;
  size: number | null;
  createdAt: Date;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  id: string;
  uid: string;
  schematicId: string;
  schematicName: string;
  imageUrl: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
};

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

type CircuitStatus = "likely_ok" | "issues_detected" | "uncertain";

type Analysis = {
  suggestions: string[];
  diagnostics: Diagnostic[];
  summary: string;
  status: CircuitStatus;
};

const UPLOADS_COLLECTION = "userSchematics";
const CONVERSATIONS_COLLECTION = "aiConversations";
const BATCH_SIZE = 400; // limite Firestore : 500 opérations par batch

/* -------------------------------------------------------
   HELPERS
------------------------------------------------------- */

function normalizeMath(value: string) {
  return value
    .replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => `\n$$\n${math.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => `$${math.trim()}$`);
}

function splitSuggestions(raw: string) {
  const start = raw.indexOf("<suggestions>");

  if (start === -1) {
    const lastLt = raw.lastIndexOf("<");

    if (lastLt !== -1 && "<suggestions>".startsWith(raw.slice(lastLt))) {
      return {
        text: raw.slice(0, lastLt).trimEnd(),
        suggestions: [] as string[],
      };
    }

    return { text: raw, suggestions: [] as string[] };
  }

  const text = raw.slice(0, start).trimEnd();
  const match = raw.match(/<suggestions>([\s\S]*?)<\/suggestions>/);

  let suggestions: string[] = [];

  if (match) {
    try {
      const parsed = JSON.parse(match[1]);

      if (Array.isArray(parsed)) {
        suggestions = parsed
          .filter(
            (item): item is string =>
              typeof item === "string" && item.trim().length > 0,
          )
          .slice(0, 4);
      }
    } catch {
      // Ignore invalid suggestions.
    }
  }

  return { text, suggestions };
}

function formatDate(date: Date) {
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatSize(bytes: number | null) {
  if (!bytes) return "";

  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Cache de l'analyse (sessionStorage) : évite de rappeler Gemini à chaque ouverture. */
const analysisCacheKey = (url: string) => `analysis:v1:${url}`;

function readAnalysisCache(url: string): Analysis | null {
  try {
    const raw = sessionStorage.getItem(analysisCacheKey(url));
    return raw ? (JSON.parse(raw) as Analysis) : null;
  } catch {
    return null;
  }
}

function writeAnalysisCache(url: string, analysis: Analysis) {
  try {
    sessionStorage.setItem(analysisCacheKey(url), JSON.stringify(analysis));
  } catch {
    // Quota plein ou stockage indisponible : on ignore.
  }
}

/* -------------------------------------------------------
   MARKDOWN
------------------------------------------------------- */

const Markdown = memo(function Markdown({ children }: { children: string }) {
  return (
    <div className="text-[13px] leading-7 text-slate-700 [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-2">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
        components={{
          p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
          h1: ({ children }) => (
            <h2 className="mb-2 mt-5 text-lg font-bold text-slate-900">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="mb-2 mt-5 text-base font-bold text-slate-900">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="mb-2 mt-4 font-semibold text-slate-900">
              {children}
            </h4>
          ),
          ul: ({ children }) => (
            <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-3 list-decimal space-y-1 pl-5">{children}</ol>
          ),
          li: ({ children }) => <li>{children}</li>,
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
          blockquote: ({ children }) => (
            <blockquote className="my-3 border-l-4 border-emerald-300 bg-emerald-50 px-3 py-2 text-slate-700">
              {children}
            </blockquote>
          ),
          pre: ({ children }) => (
            <pre className="my-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
              {children}
            </pre>
          ),
          code: ({ children, className }) => (
            <code
              className={
                className ??
                "rounded bg-slate-100 px-1.5 py-0.5 text-xs text-emerald-700"
              }
            >
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full text-xs">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b bg-slate-50 px-3 py-2 text-left font-semibold">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b px-3 py-2">{children}</td>
          ),
        }}
      >
        {normalizeMath(children)}
      </ReactMarkdown>
    </div>
  );
});

/* -------------------------------------------------------
   MAIN PAGE
------------------------------------------------------- */

export default function SchematicAnalyzerPage() {
  const router = useRouter();
  const { user, isPro } = useAuth();
  const { toast } = useToast();
  const uid = user?.uid;

  const uidRef = useRef<string | undefined>(uid);
  uidRef.current = uid;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const sendLockRef = useRef(false);

  // Id de la conversation active (ref = toujours à jour dans les callbacks async)
  const activeConversationIdRef = useRef<string | null>(null);
  // Jeton pour ignorer les chargements de conversation obsolètes
  const openTokenRef = useRef(0);

  /* ---------------- State ---------------- */

  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [activeUpload, setActiveUpload] = useState<UploadItem | null>(null);

  const [loadingHistory, setLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [credits, setCredits] = useState(0);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [openingConversation, setOpeningConversation] = useState(false);
  const [deletingAllConversations, setDeletingAllConversations] =
    useState(false);

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([]);
  const [circuitSummary, setCircuitSummary] = useState("");
  const [circuitStatus, setCircuitStatus] =
    useState<CircuitStatus>("uncertain");
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);
  const [showImageFullscreen, setShowImageFullscreen] = useState(false);

  const activeUrl = activeUpload?.url ?? null;
  const activeName = activeUpload?.name ?? "";
  const isEmptyChat = messages.length === 0;

  useEffect(() => {
    if (!user?.email) {
      setCredits(0);
      return;
    }

    return subscribeToAiCredits(user.email, setCredits, (error) => {
      console.error("Could not subscribe to AI credits:", error);
    });
  }, [user?.email]);

  /* ---------------- Small state helpers ---------------- */

  const setConversationId = (id: string | null) => {
    activeConversationIdRef.current = id;
    setActiveConversationId(id);
  };

  const resetAnalysis = () => {
    setSuggestions([]);
    setDiagnostics([]);
    setCircuitSummary("");
    setCircuitStatus("uncertain");
    setAnalysisError(null);
  };

  const applyAnalysis = (analysis: Analysis) => {
    setSuggestions(analysis.suggestions);
    setDiagnostics(analysis.diagnostics);
    setCircuitSummary(analysis.summary);
    setCircuitStatus(analysis.status);
    setAnalysisError(null);
  };

  /** Nombre de conversations par schéma (badge dans la bibliothèque). */
  const conversationCountBySchematic = useMemo(() => {
    const map = new Map<string, number>();
    conversations.forEach((c) =>
      map.set(c.schematicId, (map.get(c.schematicId) ?? 0) + 1),
    );
    return map;
  }, [conversations]);

  /* -------------------------------------------------------
     FIRESTORE : CONVERSATIONS
  ------------------------------------------------------- */

  const loadConversations = useCallback(async () => {
    if (!uid) {
      setConversations([]);
      return;
    }

    setLoadingConversations(true);

    try {
      // Pas d'orderBy : évite un index composite, le tri se fait côté client.
      const snapshot = await getDocs(
        query(
          collection(db, CONVERSATIONS_COLLECTION),
          where("uid", "==", uid),
        ),
      );

      const items: Conversation[] = snapshot.docs
        .map((item) => {
          const data = item.data();

          return {
            id: item.id,
            uid: data.uid as string,
            schematicId: data.schematicId as string,
            schematicName: (data.schematicName as string) || "Schematic",
            imageUrl: data.imageUrl as string,
            title:
              (data.title as string) ||
              (data.schematicName as string) ||
              "Conversation",
            createdAt: data.createdAt?.toDate?.() ?? new Date(),
            updatedAt: data.updatedAt?.toDate?.() ?? new Date(),
          };
        })
        .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

      setConversations(items);
    } catch (error) {
      console.error("Load conversations error:", error);
    } finally {
      setLoadingConversations(false);
    }
  }, [uid]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  /** Crée la conversation (liée au schéma) à l'envoi du premier message. */
  const createConversation = async (
    upload: UploadItem,
    firstMessage: string,
  ) => {
    if (!uid) throw new Error("User not signed in.");

    const title =
      firstMessage.length > 60
        ? `${firstMessage.slice(0, 57)}...`
        : firstMessage;

    const ref = await addDoc(collection(db, CONVERSATIONS_COLLECTION), {
      uid,
      schematicId: upload.id,
      schematicName: upload.name,
      imageUrl: upload.url,
      title,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const now = new Date();

    setConversations((previous) => [
      {
        id: ref.id,
        uid,
        schematicId: upload.id,
        schematicName: upload.name,
        imageUrl: upload.url,
        title,
        createdAt: now,
        updatedAt: now,
      },
      ...previous,
    ]);
    setConversationId(ref.id);

    return ref.id;
  };

  /** Enregistre (ou met à jour) un message. L'id stable rend l'écriture idempotente. */
  const saveMessage = async (conversationId: string, message: ChatMessage) => {
    const conversationRef = doc(db, CONVERSATIONS_COLLECTION, conversationId);

    await setDoc(doc(conversationRef, "messages", message.id), {
      role: message.role,
      content: message.content,
      createdAtMs: Date.now(),
      createdAt: serverTimestamp(),
    });

    await setDoc(
      conversationRef,
      { updatedAt: serverTimestamp() },
      { merge: true },
    );

    // Remonte la conversation en tête de liste sans relire Firestore.
    setConversations((previous) =>
      previous
        .map((c) =>
          c.id === conversationId ? { ...c, updatedAt: new Date() } : c,
        )
        .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()),
    );
  };

  /** Supprime les messages (sous-collection) puis le document de conversation. */
  const deleteConversationCascade = async (conversationId: string) => {
    const messagesSnapshot = await getDocs(
      collection(db, CONVERSATIONS_COLLECTION, conversationId, "messages"),
    );
    const messageDocs = messagesSnapshot.docs;

    for (let i = 0; i < messageDocs.length; i += BATCH_SIZE) {
      const batch = writeBatch(db);
      messageDocs.slice(i, i + BATCH_SIZE).forEach((m) => batch.delete(m.ref));
      await batch.commit();
    }

    await deleteDoc(doc(db, CONVERSATIONS_COLLECTION, conversationId));
  };

  const clearActiveChat = () => {
    openTokenRef.current += 1;
    setConversationId(null);
    setMessages([]);
    setChatError(null);
    setInput("");
    setOpeningConversation(false);
  };

  const deleteConversation = async (conversation: Conversation) => {
    if (!uid || isLoading) return;

    if (!window.confirm(`Delete the conversation "${conversation.title}"?`)) {
      return;
    }

    try {
      await deleteConversationCascade(conversation.id);

      setConversations((previous) =>
        previous.filter((c) => c.id !== conversation.id),
      );

      if (activeConversationIdRef.current === conversation.id) {
        clearActiveChat();
      }
    } catch (error) {
      console.error("Delete conversation error:", error);
      alert("Unable to delete this conversation. Please try again.");
    }
  };

  const deleteAllConversations = async () => {
    if (!uid || deletingAllConversations || isLoading) return;
    if (conversations.length === 0) return;

    const confirmed = window.confirm(
      `Delete all ${conversations.length} conversations permanently? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingAllConversations(true);

    try {
      for (const conversation of conversations) {
        await deleteConversationCascade(conversation.id);
      }

      setConversations([]);
      clearActiveChat();
    } catch (error) {
      console.error("Delete all conversations error:", error);
      alert("Unable to delete all conversations. Please try again.");
      await loadConversations();
    } finally {
      setDeletingAllConversations(false);
    }
  };

  /** Ouvre une conversation : sélectionne son schéma et recharge les messages. */
  const openConversation = async (
    conversation: Conversation,
    uploadOverride?: UploadItem,
  ) => {
    if (isLoading) return;

    const token = ++openTokenRef.current;

    const upload: UploadItem = uploadOverride ??
      uploads.find((item) => item.id === conversation.schematicId) ?? {
        id: conversation.schematicId,
        url: conversation.imageUrl,
        key: null,
        name: conversation.schematicName,
        size: null,
        createdAt: conversation.createdAt,
      };

    setActiveUpload(upload);
    setConversationId(conversation.id);
    setMessages([]);
    resetAnalysis();
    setChatError(null);
    setInput("");
    setZoom(100);
    setOpeningConversation(true);

    try {
      const snapshot = await getDocs(
        collection(db, CONVERSATIONS_COLLECTION, conversation.id, "messages"),
      );

      if (token !== openTokenRef.current) return;

      const restored = snapshot.docs
        .map((item) => {
          const data = item.data();

          return {
            id: item.id,
            role: data.role as "user" | "assistant",
            content: (data.content as string) ?? "",
            order:
              (data.createdAtMs as number | undefined) ??
              data.createdAt?.toMillis?.() ??
              0,
          };
        })
        .sort((a, b) => a.order - b.order)
        .map(({ order: _order, ...message }) => message as ChatMessage);

      setMessages(restored);
    } catch (error) {
      console.error("Open conversation error:", error);
      if (token === openTokenRef.current) {
        setChatError("Unable to load this conversation.");
      }
    } finally {
      if (token === openTokenRef.current) setOpeningConversation(false);
    }
  };

  /* -------------------------------------------------------
     LOAD UPLOAD HISTORY
  ------------------------------------------------------- */

  const loadHistory = useCallback(async () => {
    if (!uid) {
      setUploads([]);
      setActiveUpload(null);
      return;
    }

    setLoadingHistory(true);
    setHistoryError(null);

    try {
      const snapshot = await getDocs(
        query(collection(db, UPLOADS_COLLECTION), where("uid", "==", uid)),
      );

      const items: UploadItem[] = snapshot.docs
        .map((item) => {
          const data = item.data();

          return {
            id: item.id,
            url: data.url as string,
            key: (data.key as string | null) ?? null,
            name: (data.name as string) || "Schematic",
            size: (data.size as number | null) ?? null,
            createdAt: data.createdAt?.toDate?.() ?? new Date(),
          };
        })
        .filter((item) => Boolean(item.url))
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

      setUploads(items);

      setActiveUpload((current) => {
        if (!current) return null;
        return items.find((item) => item.id === current.id) ?? null;
      });
    } catch (error) {
      console.error("History error:", error);
      setHistoryError("Unable to load your schematics.");
    } finally {
      setLoadingHistory(false);
    }
  }, [uid]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  /* -------------------------------------------------------
     UPLOADTHING
  ------------------------------------------------------- */

  const { startUpload, isUploading } = useUploadThing("schematicUploader", {
    onClientUploadComplete: async (files: any[]) => {
      const file = files?.[0];

      if (!file) return;

      const currentUid = uidRef.current;
      const url = file.ufsUrl ?? file.serverData?.url ?? file.url;
      const name = file.serverData?.name ?? file.name ?? "Schematic";
      const key = file.key ?? file.serverData?.key ?? null;

      if (!url) {
        setUploadError("Unable to retrieve the uploaded image.");
        return;
      }

      if (!currentUid) {
        setUploadError("Please sign in to save your schematics.");
        return;
      }

      try {
        const ref = await addDoc(collection(db, UPLOADS_COLLECTION), {
          uid: currentUid,
          url,
          key,
          name,
          size: file.size ?? null,
          type: file.type ?? null,
          createdAt: serverTimestamp(),
        });

        const newItem: UploadItem = {
          id: ref.id,
          url,
          key,
          name,
          size: file.size ?? null,
          createdAt: new Date(),
        };

        openTokenRef.current += 1;
        setOpeningConversation(false);
        setUploads((previous) => [newItem, ...previous]);
        setActiveUpload(newItem);
        setConversationId(null);
        setMessages([]);
        resetAnalysis();
        setChatError(null);
        setUploadError(null);
        setZoom(100);
      } catch (error) {
        console.error("Firestore error:", error);
        setUploadError(
          "Image uploaded, but it could not be saved to your library.",
        );
      }
    },

    onUploadError: (error: { message: string }) => {
      setUploadError(error.message);
    },
  });

  const handleUpload = (file?: File) => {
    if (!file) return;

    setUploadError(null);

    if (!uidRef.current) {
      setUploadError("Please sign in before uploading a schematic.");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Only JPG, PNG and WebP images are supported.");
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError("Maximum image size is 4 MB.");
      return;
    }

    startUpload([file]);
  };

  /* -------------------------------------------------------
     SELECT SCHEMATIC
     Recharge automatiquement sa dernière conversation, s'il y en a une.
  ------------------------------------------------------- */

  const selectSchematic = (item: UploadItem) => {
    if (isLoading) return;
    if (activeUpload?.id === item.id) return;

    // `conversations` est trié par updatedAt décroissant : la première est la plus récente.
    const latest = conversations.find((c) => c.schematicId === item.id);

    if (latest) {
      openConversation(latest, item);
      return;
    }

    openTokenRef.current += 1;
    setOpeningConversation(false);
    setActiveUpload(item);
    setConversationId(null);
    setMessages([]);
    resetAnalysis();
    setChatError(null);
    setInput("");
    setZoom(100);
  };

  useEffect(() => {
    trackMetaEvent("ViewContent");
  }, []);

  /** Démarre une nouvelle conversation sur le schéma actif. */
  const startNewChat = () => {
    if (!activeUpload || isLoading) return;
    clearActiveChat();
  };

  /* -------------------------------------------------------
     DELETE SCHEMATIC (+ ses conversations)
  ------------------------------------------------------- */

  const deleteSchematic = async (item: UploadItem) => {
    if (!uid || isLoading || isUploading) return;

    const chatCount = conversationCountBySchematic.get(item.id) ?? 0;

    const confirmed = window.confirm(
      chatCount > 0
        ? `Delete "${item.name}" and its ${chatCount} conversation${
            chatCount > 1 ? "s" : ""
          } permanently?`
        : `Delete "${item.name}" permanently?`,
    );

    if (!confirmed) return;

    try {
      // 1. Supprime le fichier chez UploadThing
      if (item.key) {
        const response = await fetch("/api/schematics/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ uid, fileKey: item.key }),
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(result.error || "UploadThing deletion failed");
        }
      }

      // 2. Supprime toutes les conversations liées à ce schéma (messages inclus)
      const linked = await getDocs(
        query(
          collection(db, CONVERSATIONS_COLLECTION),
          where("uid", "==", uid),
          where("schematicId", "==", item.id),
        ),
      );

      for (const conversationDoc of linked.docs) {
        await deleteConversationCascade(conversationDoc.id);
      }

      // 3. Supprime le document du schéma
      await deleteDoc(doc(db, UPLOADS_COLLECTION, item.id));

      // 4. Met à jour l'interface
      setUploads((previous) => previous.filter((u) => u.id !== item.id));
      setConversations((previous) =>
        previous.filter((c) => c.schematicId !== item.id),
      );

      try {
        sessionStorage.removeItem(analysisCacheKey(item.url));
      } catch {
        /* ignore */
      }

      if (activeUpload?.id === item.id) {
        openTokenRef.current += 1;
        setOpeningConversation(false);
        setActiveUpload(null);
        setConversationId(null);
        setMessages([]);
        resetAnalysis();
        setChatError(null);
      }
    } catch (error) {
      console.error("Delete error:", error);

      setUploadError(
        error instanceof Error
          ? error.message
          : "Unable to delete this schematic.",
      );
    }
  };

  /* -------------------------------------------------------
     CIRCUIT ANALYSIS + SUGGESTED QUESTIONS
     Uniquement quand un schéma est actif et que le chat est vide.
  ------------------------------------------------------- */

  useEffect(() => {
    if (!activeUrl) {
      resetAnalysis();
      setLoadingSuggestions(false);
      return;
    }

    // Conversation en cours / en chargement : pas d'analyse.
    if (!isEmptyChat || openingConversation) return;

    const cached = readAnalysisCache(activeUrl);

    if (cached) {
      applyAnalysis(cached);
      setLoadingSuggestions(false);
      return;
    }

    const controller = new AbortController();

    resetAnalysis();
    setLoadingSuggestions(true);

    fetch("/api/aichat/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        imageUrl: activeUrl,
        schematicName: activeName,
        lang: "en",
        level: "beginner",
      }),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => null);
        console.log(data);
        if (!response.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              `Analysis failed: HTTP ${response.status}`,
          );
        }

        return data;
      })
      .then((data) => {
        if (controller.signal.aborted) return;

        const analysis: Analysis = {
          suggestions: Array.isArray(data.questions) ? data.questions : [],
          diagnostics: Array.isArray(data.diagnostics) ? data.diagnostics : [],
          summary: data.summary ?? "",
          status: data.circuitStatus ?? "uncertain",
        };

        applyAnalysis(analysis);
        writeAnalysisCache(activeUrl, analysis);
      })
      .catch((error) => {
        if (error?.name === "AbortError") return;

        console.error("Analysis request failed:", error);

        setSuggestions([]);
        setDiagnostics([]);
        setCircuitStatus("uncertain");
        setAnalysisError(error?.message || "Unable to analyze this schematic.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingSuggestions(false);
      });

    return () => {
      controller.abort();
      setLoadingSuggestions(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeUrl, activeName, isEmptyChat, openingConversation]);

  /* -------------------------------------------------------
     CHAT
  ------------------------------------------------------- */

  const sendMessage = useCallback(
    async (text: string, options?: { existingUser?: ChatMessage }) => {
      const content = text.trim();

      if (!content || isLoading || sendLockRef.current) return;

      if (!isPro) {
        toast({
          title: "Pro plan required",
          description: "Upgrade to Pro to use the AI Tutor.",
        });
        return;
      }

      if (!user?.email) {
        toast({
          title: "Sign in required",
          description: "Sign in to use the AI Tutor.",
        });
        return;
      }

      if (!activeUpload || !activeUrl) return;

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
                ? "Upgrade to Pro to use the AI Tutor."
                : "You need at least 10 credits to send a message.",
          });
        } else {
          console.error("Could not reserve AI credits:", error);
          toast({
            title: "Unable to use the AI Tutor",
            description: "Your credits could not be verified. Please retry.",
          });
        }
        sendLockRef.current = false;
        return;
      }

      setInput("");
      setChatError(null);
      setSuggestions([]);

      const isRetry = Boolean(options?.existingUser);

      const userMessage: ChatMessage = options?.existingUser ?? {
        id: crypto.randomUUID(),
        role: "user",
        content,
      };

      const assistantId = crypto.randomUUID();

      // En cas de retry, le message utilisateur est déjà en fin de liste.
      const history = isRetry ? messages.slice(0, -1) : messages;
      const nextMessages = [...history, userMessage];

      setMessages([
        ...nextMessages,
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setIsLoading(true);

      // 1. Conversation + message utilisateur dans Firestore
      let conversationId = activeConversationIdRef.current;

      try {
        if (!conversationId) {
          conversationId = await createConversation(activeUpload, content);
        }
        await saveMessage(conversationId, userMessage);
      } catch (error) {
        console.error("Unable to save user message:", error);
      }

      // 2. Appel IA en streaming
      const controller = new AbortController();
      abortRef.current = controller;

      let accumulated = "";

      const persistAssistant = async (finalContent: string) => {
        if (!conversationId || !finalContent.trim()) return;

        try {
          await saveMessage(conversationId, {
            id: assistantId,
            role: "assistant",
            content: finalContent,
          });
        } catch (error) {
          console.error("Unable to save assistant message:", error);
        }
      };

      try {
        const response = await fetch("/api/aichat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages: nextMessages.map(({ role, content }) => ({
              role,
              content:
                role === "assistant" ? splitSuggestions(content).text : content,
            })),
            imageUrl: activeUrl,
            schematicName: activeName,
            level: "beginner",
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error(
            (await response.text().catch(() => "")) ||
              `HTTP ${response.status}`,
          );
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();

          if (done) break;

          accumulated += decoder.decode(value, { stream: true });

          setMessages((previous) =>
            previous.map((message) =>
              message.id === assistantId
                ? { ...message, content: accumulated }
                : message,
            ),
          );
        }

        accumulated += decoder.decode();

        setMessages([
          ...nextMessages,
          { id: assistantId, role: "assistant", content: accumulated },
        ]);

        // Sauvegarde UNE seule fois, quand la réponse est terminée.
        await persistAssistant(accumulated);
      } catch (error: any) {
        if (error?.name === "AbortError") {
          if (accumulated) {
            setMessages([
              ...nextMessages,
              { id: assistantId, role: "assistant", content: accumulated },
            ]);
            await persistAssistant(accumulated);
          } else {
            setMessages(nextMessages);
          }
        } else {
          console.error("AI chat error:", error);
          setMessages(nextMessages);
          setChatError("Unable to get an answer. Please try again.");
        }

        if (!accumulated && charged) {
          try {
            await refundAiCredits(user.email);
          } catch (refundError) {
            console.error("Could not refund AI credits:", refundError);
            toast({
              title: "Credit refund failed",
              description:
                "Please contact support if your balance is incorrect.",
            });
          }
        }
      } finally {
        setIsLoading(false);
        abortRef.current = null;
        sendLockRef.current = false;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      messages,
      activeUpload,
      activeUrl,
      activeName,
      isLoading,
      uid,
      isPro,
      user,
      toast,
    ],
  );

  const retryLastMessage = () => {
    const last = messages[messages.length - 1];

    if (last?.role === "user") {
      sendMessage(last.content, { existingUser: last });
    }
  };

  const stopGeneration = () => {
    abortRef.current?.abort();
  };

  /* -------------------------------------------------------
     SUGGESTION CHIPS
  ------------------------------------------------------- */

  const chips = useMemo(() => {
    if (!activeUpload || isLoading || openingConversation) return [];

    if (messages.length === 0) return suggestions;

    const lastMessage = messages[messages.length - 1];

    if (lastMessage?.role === "assistant") {
      return splitSuggestions(lastMessage.content).suggestions;
    }

    return [];
  }, [activeUpload, messages, isLoading, openingConversation, suggestions]);

  /* -------------------------------------------------------
     AUTO SCROLL
  ------------------------------------------------------- */

  useEffect(() => {
    chatScrollRef.current?.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loadingSuggestions]);

  /* -------------------------------------------------------
     UI
  ------------------------------------------------------- */

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* HEADER */}

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <BookOpen className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-bold sm:text-base">
                Schematic Analyzer
              </h1>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                Interactive electronics learning lab
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              AI Learning Assistant
            </span>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading || isLoading}
              className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50 sm:px-4 sm:text-sm"
            >
              {isUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UploadCloud className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Upload schematic</span>
              <span className="sm:hidden">Upload</span>
            </button>
          </div>
        </div>
      </header>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        disabled={isUploading || isLoading}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];

          if (file) handleUpload(file);

          event.currentTarget.value = "";
        }}
      />

      {/* PAGE CONTENT */}

      <div className="mx-auto max-w-[1800px] p-3 sm:p-5 lg:p-6">
        {uploadError && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>{uploadError}</p>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              aria-label="Close error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {!uid && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Sign in to upload and save your schematics.
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[270px_minmax(0,1fr)_390px]">
          {/* LEFT: SCHEMATIC LIBRARY + CHAT HISTORY */}

          <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div>
                <h2 className="text-sm font-bold">My schematics</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {uploads.length} saved images
                </p>
              </div>

              <FileImage className="h-5 w-5 text-slate-400" />
            </div>

            <div className="p-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={!uid || isUploading || isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50 px-3 py-3 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ImagePlus className="h-4 w-4" />
                )}
                {isUploading ? "Uploading..." : "Add a schematic"}
              </button>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Your library
                </p>

                <button
                  type="button"
                  onClick={() => {
                    loadHistory();
                    loadConversations();
                  }}
                  disabled={loadingHistory}
                  className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  title="Refresh library"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      loadingHistory ? "animate-spin" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="mt-3 max-h-[420px] space-y-2 overflow-y-auto pr-1">
                {loadingHistory && uploads.length === 0 ? (
                  [1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-24 animate-pulse rounded-xl bg-slate-100"
                    />
                  ))
                ) : historyError ? (
                  <div className="rounded-xl bg-red-50 p-3 text-xs text-red-600">
                    {historyError}
                    <button
                      type="button"
                      onClick={loadHistory}
                      className="mt-2 block font-semibold underline"
                    >
                      Try again
                    </button>
                  </div>
                ) : uploads.length === 0 ? (
                  <div className="px-3 py-8 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                      <FileImage className="h-5 w-5 text-slate-400" />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-slate-700">
                      No schematics yet
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Upload a circuit image to start learning.
                    </p>
                  </div>
                ) : (
                  uploads.map((item) => {
                    const active = activeUpload?.id === item.id;
                    const chatCount =
                      conversationCountBySchematic.get(item.id) ?? 0;

                    return (
                      <div
                        key={item.id}
                        className={`group overflow-hidden rounded-xl border transition ${
                          active
                            ? "border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => selectSchematic(item)}
                          disabled={isLoading}
                          className="block w-full text-left disabled:opacity-60"
                        >
                          <div className="relative flex h-24 items-center justify-center bg-slate-50 p-2">
                            <img
                              src={item.url}
                              alt={item.name}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />

                            {active && (
                              <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-1 text-[9px] font-semibold text-white">
                                <Check className="h-3 w-3" />
                                Active
                              </span>
                            )}
                          </div>

                          <div className="px-3 py-2.5">
                            <p className="truncate text-xs font-semibold text-slate-800">
                              {item.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                              <Clock3 className="h-3 w-3" />
                              {formatDate(item.createdAt)}
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2">
                          <span className="flex items-center gap-2 text-[10px] text-slate-400">
                            {formatSize(item.size)}
                            {chatCount > 0 && (
                              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 font-medium text-emerald-600">
                                <MessageCircle className="h-2.5 w-2.5" />
                                {chatCount}
                              </span>
                            )}
                          </span>

                          <button
                            type="button"
                            onClick={() => deleteSchematic(item)}
                            disabled={isLoading || isUploading}
                            className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                            title="Delete schematic and its conversations"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* CHAT HISTORY */}

              <div className="mt-5 border-t border-slate-100 pt-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800">
                      Chat history
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      {conversations.length} conversation
                      {conversations.length === 1 ? "" : "s"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={deleteAllConversations}
                    disabled={
                      conversations.length === 0 ||
                      deletingAllConversations ||
                      isLoading
                    }
                    className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                    title="Delete all conversations"
                  >
                    {deletingAllConversations ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Trash2 className="h-3 w-3" />
                    )}
                    Delete all
                  </button>
                </div>

                {loadingConversations && conversations.length === 0 ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="h-12 animate-pulse rounded-lg bg-slate-100"
                      />
                    ))}
                  </div>
                ) : conversations.length === 0 ? (
                  <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-[11px] text-slate-400">
                    Your conversations will appear here.
                  </p>
                ) : (
                  <div className="max-h-[300px] space-y-1 overflow-y-auto pr-1">
                    {conversations.map((conversation) => {
                      const isActiveConversation =
                        activeConversationId === conversation.id;

                      return (
                        <div
                          key={conversation.id}
                          className={`flex items-center gap-1 rounded-lg border transition ${
                            isActiveConversation
                              ? "border-emerald-300 bg-emerald-50"
                              : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => openConversation(conversation)}
                            disabled={isLoading}
                            className="min-w-0 flex-1 px-3 py-2.5 text-left disabled:opacity-60"
                          >
                            <div className="flex items-center gap-2">
                              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span className="truncate text-[11px] font-semibold text-slate-700">
                                {conversation.title}
                              </span>
                            </div>

                            <p className="mt-1 truncate pl-5 text-[10px] text-slate-400">
                              {conversation.schematicName} ·{" "}
                              {formatDate(conversation.updatedAt)}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteConversation(conversation)}
                            disabled={isLoading}
                            className="mr-1 shrink-0 rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                            title="Delete conversation"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* CENTER: SCHEMATIC VIEWER */}

          <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <h2 className="text-sm font-bold">Schematic workspace</h2>
                </div>

                <p className="mt-1 truncate text-xs text-slate-500">
                  {activeUpload ? activeName : "Upload a schematic to begin"}
                </p>
              </div>

              {activeUpload && (
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setZoom((value) => Math.max(25, value - 25))}
                    className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
                    title="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>

                  <span className="min-w-12 text-center text-xs font-semibold text-slate-600">
                    {zoom}%
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setZoom((value) => Math.min(200, value + 25))
                    }
                    className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
                    title="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setZoom(100)}
                    className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
                    title="Reset zoom"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowImageFullscreen(true)}
                    className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
                    title="Fullscreen"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="relative flex min-h-[420px] items-center justify-center overflow-auto bg-[#f8fafc] p-4 sm:min-h-[560px] lg:min-h-[680px]">
              {activeUpload ? (
                <div className="flex min-h-[380px] w-full items-center justify-center overflow-auto">
                  <img
                    src={activeUpload.url}
                    alt={activeUpload.name}
                    className="max-h-[75vh] max-w-full object-contain transition-transform duration-200"
                    style={{
                      transform: `scale(${zoom / 100})`,
                      transformOrigin: "center center",
                    }}
                  />
                </div>
              ) : (
                <div className="mx-auto max-w-sm px-5 py-14 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-100 bg-emerald-50">
                    <UploadCloud className="h-9 w-9 text-emerald-700" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    Start with a circuit schematic
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Upload an electronic circuit diagram. The AI Tutor will help
                    you understand its components, operation, calculations and
                    practical applications.
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!uid || isUploading}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <ImagePlus className="h-4 w-4" />
                    Upload your first schematic
                  </button>

                  <p className="mt-3 text-[11px] text-slate-400">
                    JPG, PNG or WebP · Maximum 4 MB
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-white px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                <span>
                  {activeUpload
                    ? "Schematic ready for AI analysis"
                    : "Your learning workspace is ready"}
                </span>
              </div>

              {activeUpload && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-700">
                  Image loaded
                </span>
              )}
            </div>
          </section>

          {/* RIGHT: AI TUTOR */}

          <section className="flex min-h-[650px] min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:sticky xl:top-20 xl:h-[calc(100vh-104px)] xl:min-h-[650px]">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Bot className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-bold">AI Electronics Tutor</h2>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Learn step by step · {credits} credits
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {activeUpload && (
                  <button
                    type="button"
                    onClick={startNewChat}
                    disabled={
                      isLoading || (isEmptyChat && !activeConversationId)
                    }
                    className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                    title="Start a new conversation on this schematic"
                  >
                    <Plus className="h-3 w-3" />
                    New chat
                  </button>
                )}

                <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>
            </div>

            {/* ACTIVE SCHEMATIC CONTEXT */}

            {activeUpload && (
              <div className="border-b border-emerald-100 bg-emerald-50/60 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-emerald-100 bg-white">
                    <img
                      src={activeUpload.url}
                      alt={activeName}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                      Analyzing
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-800">
                      {activeName}
                    </p>
                  </div>

                  <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                </div>
              </div>
            )}

            {/* CHAT MESSAGES */}

            <div
              ref={chatScrollRef}
              className="flex-1 space-y-4 overflow-y-auto p-4"
            >
              {!activeUpload ? (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center px-5 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
                    <MessageCircle className="h-7 w-7 text-emerald-500" />
                  </div>

                  <h3 className="mt-5 text-sm font-bold text-slate-800">
                    Your AI Tutor is ready
                  </h3>

                  <p className="mt-2 max-w-[260px] text-xs leading-6 text-slate-500">
                    Upload a schematic first. You will then be able to ask
                    questions and receive explanations based on your actual
                    circuit.
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!uid || isUploading}
                    className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                  >
                    <Paperclip className="h-4 w-4" />
                    Add a schematic
                  </button>
                </div>
              ) : (
                <>
                  {openingConversation && (
                    <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-400">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading conversation...
                    </div>
                  )}

                  {messages.length === 0 && !openingConversation && (
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <Bot className="h-4 w-4" />
                      </div>

                      <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-slate-50 px-3 py-3">
                        <p className="text-xs leading-6 text-slate-700">
                          Hello! I can help you understand this circuit. Ask me
                          about its components, how it works, calculations or
                          practical applications.
                        </p>
                      </div>
                    </div>
                  )}

                  {messages.map((message, index) => {
                    const isLast = index === messages.length - 1;

                    if (message.role === "user") {
                      return (
                        <div key={message.id} className="flex justify-end">
                          <div className="max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-emerald-600 px-3.5 py-2.5 text-xs leading-6 text-white">
                            {message.content}
                          </div>
                        </div>
                      );
                    }

                    const parsed = splitSuggestions(message.content);

                    return (
                      <div
                        key={message.id}
                        className="flex items-start gap-2.5"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                          <Bot className="h-4 w-4" />
                        </div>

                        <div className="min-w-0 max-w-[92%] rounded-2xl rounded-tl-sm bg-slate-50 px-3.5 py-3">
                          {parsed.text ? (
                            <Markdown>{parsed.text}</Markdown>
                          ) : isLast && isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                          ) : null}
                        </div>
                      </div>
                    );
                  })}

                  {chatError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                      <p>{chatError}</p>
                      {messages[messages.length - 1]?.role === "user" && (
                        <button
                          type="button"
                          onClick={retryLastMessage}
                          className="mt-2 font-semibold underline"
                        >
                          Try again
                        </button>
                      )}
                    </div>
                  )}

                  {/* CIRCUIT DIAGNOSTICS */}

                  {messages.length === 0 &&
                    !loadingSuggestions &&
                    !openingConversation && (
                      <div className="space-y-3 pl-10">
                        {/* Analysis error */}
                        {analysisError && (
                          <div className="rounded-xl border border-red-200 bg-red-50 p-3">
                            <p className="text-xs font-semibold text-red-700">
                              Analysis failed
                            </p>
                            <p className="mt-1 text-xs text-red-600">
                              {analysisError}
                            </p>
                          </div>
                        )}

                        {/* Analysis summary */}
                        {!analysisError && circuitSummary && (
                          <div
                            className={`rounded-xl border p-3 ${
                              circuitStatus === "issues_detected"
                                ? "border-red-200 bg-red-50"
                                : circuitStatus === "likely_ok"
                                  ? "border-emerald-200 bg-emerald-50"
                                  : "border-amber-200 bg-amber-50"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-slate-800">
                                Circuit analysis
                              </p>

                              <span
                                className={`rounded-full px-2 py-1 text-[9px] font-bold uppercase ${
                                  circuitStatus === "issues_detected"
                                    ? "bg-red-100 text-red-700"
                                    : circuitStatus === "likely_ok"
                                      ? "bg-emerald-100 text-emerald-700"
                                      : "bg-amber-100 text-amber-700"
                                }`}
                              >
                                {circuitStatus === "issues_detected"
                                  ? "Issues detected"
                                  : circuitStatus === "likely_ok"
                                    ? "No visible issues"
                                    : "Needs verification"}
                              </span>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-slate-700">
                              {circuitSummary}
                            </p>
                          </div>
                        )}

                        {/* Detected issues */}
                        {diagnostics.length > 0 && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                Detected problems
                              </p>

                              <span className="rounded-full bg-red-100 px-2 py-1 text-[10px] font-bold text-red-700">
                                {diagnostics.length} found
                              </span>
                            </div>

                            {diagnostics.map((item, index) => (
                              <div
                                key={`${item.title}-${index}`}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                              >
                                <div className="border-b border-slate-100 p-3">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span
                                      className={`rounded-md px-2 py-1 text-[9px] font-bold uppercase ${
                                        item.severity === "high"
                                          ? "bg-red-100 text-red-700"
                                          : item.severity === "medium"
                                            ? "bg-amber-100 text-amber-700"
                                            : "bg-slate-100 text-slate-600"
                                      }`}
                                    >
                                      {item.severity} severity
                                    </span>

                                    <span className="rounded-md bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
                                      {item.category}
                                    </span>

                                    <span
                                      className={`rounded-md px-2 py-1 text-[9px] font-semibold ${
                                        item.status === "confirmed"
                                          ? "bg-red-50 text-red-700"
                                          : item.status === "potential"
                                            ? "bg-amber-50 text-amber-700"
                                            : "bg-slate-100 text-slate-600"
                                      }`}
                                    >
                                      {item.status.replace(/_/g, " ")}
                                    </span>
                                  </div>

                                  <h4 className="mt-2 text-xs font-bold leading-5 text-slate-900">
                                    {index + 1}. {item.title}
                                  </h4>

                                  <p className="mt-1 text-[10px] text-slate-500">
                                    Location: {item.location}
                                  </p>
                                </div>

                                <div className="space-y-3 p-3">
                                  <div>
                                    <p className="text-[10px] font-bold uppercase text-slate-400">
                                      Visual evidence
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-700">
                                      {item.evidence}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-[10px] font-bold uppercase text-slate-400">
                                      Why it matters
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-700">
                                      {item.explanation}
                                    </p>
                                  </div>

                                  <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-2.5">
                                    <p className="text-[10px] font-bold uppercase text-emerald-800">
                                      Suggested correction
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-emerald-900">
                                      {item.suggestedFix}
                                    </p>
                                  </div>

                                  <p className="text-[10px] text-slate-400">
                                    Confidence: {item.confidence}
                                  </p>

                                  {item.question && (
                                    <button
                                      type="button"
                                      onClick={() => sendMessage(item.question)}
                                      disabled={isLoading}
                                      className="w-full rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-left text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                                    >
                                      Investigate this issue →
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* No visible problems */}
                        {!analysisError &&
                          circuitStatus === "likely_ok" &&
                          diagnostics.length === 0 && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                              <p className="text-xs font-semibold text-emerald-800">
                                No visible design issues detected
                              </p>
                              <p className="mt-1 text-[11px] leading-5 text-emerald-700">
                                This does not guarantee that the circuit will
                                work. Simulation and physical testing may still
                                be necessary.
                              </p>
                            </div>
                          )}
                      </div>
                    )}

                  {/* INITIAL SUGGESTIONS LOADING */}

                  {messages.length === 0 && loadingSuggestions && (
                    <div className="space-y-2 pl-10">
                      {[1, 2, 3].map((item) => (
                        <div
                          key={item}
                          className="h-8 animate-pulse rounded-full bg-slate-100"
                        />
                      ))}
                    </div>
                  )}

                  {chips.length > 0 && (
                    <div className="pl-10">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Suggested questions
                      </p>

                      <div className="flex flex-col gap-2">
                        {chips.map((question) => (
                          <button
                            key={question}
                            type="button"
                            onClick={() => sendMessage(question)}
                            disabled={isLoading}
                            className="group flex items-center justify-between gap-2 rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-left text-[11px] leading-5 text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-50"
                          >
                            <span>{question}</span>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-emerald-400 transition group-hover:translate-x-0.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* CHAT INPUT */}

            <div className="border-t border-slate-100 bg-white p-3 sm:p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-end gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-emerald-300 focus-within:ring-2 focus-within:ring-emerald-50"
              >
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder={
                    activeUpload
                      ? "Ask about this circuit..."
                      : "Upload a schematic to start..."
                  }
                  disabled={!activeUpload || isLoading || openingConversation}
                  rows={2}
                  maxLength={1000}
                  className="max-h-28 min-h-[42px] min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-xs leading-5 text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
                />

                {isLoading ? (
                  <button
                    type="button"
                    onClick={stopGeneration}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-white transition hover:bg-slate-700"
                    title="Stop generating"
                  >
                    <Square className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={
                      !activeUpload || !input.trim() || openingConversation
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                    title="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </form>

              <p className="mt-2 text-center text-[10px] text-slate-400">
                AI-generated explanations may contain errors. Verify important
                circuit calculations.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* FULLSCREEN IMAGE */}

      {showImageFullscreen && activeUpload && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-3 sm:p-8"
          onClick={() => setShowImageFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setShowImageFullscreen(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close fullscreen"
          >
            <X className="h-5 w-5" />
          </button>

          <img
            src={activeUpload.url}
            alt={activeUpload.name}
            onClick={(event) => event.stopPropagation()}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </main>
  );
}
