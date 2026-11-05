"use client";

import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";
import { BrainCircuit, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PiOpenAiLogoBold } from "react-icons/pi";
type AttachmentType = "image" | "video" | "page";

type ContextualAiAssistantProps = {
  initialQuestion?: string;
  attachmentUrl?: string;
  attachmentType?: AttachmentType;
  pageTitle?: string;
};

export default function ContextualAiAssistant({
  initialQuestion = "",
  attachmentUrl,
  attachmentType = "page",
  pageTitle,
}: ContextualAiAssistantProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState(initialQuestion);

  const openChatGPT = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;

    const attachedUrl = attachmentUrl || `${window.location.origin}${pathname}`;
    const prompt = [
      trimmedQuestion,
      pageTitle ? `Page: ${pageTitle}` : "",
      `Attached ${attachmentType} URL: ${attachedUrl}`,
      `Current page URL: ${window.location.href}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    const chatUrl = `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
    window.open(chatUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <section
          aria-label="Ask ChatGPT"
          className="mb-3 flex w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          role="dialog"
          aria-modal="false"
        >
          <header className="flex items-center justify-between bg-emerald-700 px-4 py-3 text-white">
            <h2 className="flex items-center gap-2 font-semibold">
              <PiOpenAiLogoBold className="h-5 w-5" />
              Ask ChatGPT
            </h2>
            <Button
              aria-label="Close assistant"
              onClick={() => setIsOpen(false)}
              size="icon"
              variant="ghost"
              className="text-white hover:bg-emerald-600 hover:text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </header>

          {/*
         <p className="truncate border-b border-slate-100 px-4 py-2 text-xs text-slate-500">
            Attached {attachmentType}:{" "}
            {attachmentUrl || `${pathname} (current page)`}
          </p>
          */}
          <form onSubmit={openChatGPT} className="p-3">
            <label className="sr-only" htmlFor="contextual-ai-question">
              Your question
            </label>
            <textarea
              id="contextual-ai-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask your question…"
              rows={4}
              className="mb-2 w-full resize-y rounded-lg border border-slate-300 p-2 text-sm outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
            <Button
              type="submit"
              disabled={!question.trim()}
              className="w-full bg-emerald-700 hover:bg-emerald-800"
            >
              <Send className="mr-2 h-4 w-4" />
              Continue with ChatGPT
            </Button>
          </form>
        </section>
      )}

      <Button
        type="button"
        aria-label={isOpen ? "Close ChatGPT prompt" : "Ask ChatGPT"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="h-14 w-14 rounded-full bg-emerald-700 p-0 shadow-lg hover:bg-emerald-800"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <PiOpenAiLogoBold className="h-6 w-6" />
        )}
      </Button>
    </div>
  );
}
