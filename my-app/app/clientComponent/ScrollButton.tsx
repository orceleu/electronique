"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useI18n } from "../i18n/client";

/**
 * "Back to top" while the visitor scrolls up, "Go to bottom" while they scroll
 * down. It must not cover the text being read: on phones it is a
 * narrow tab inside the 24px page margin, on large screens a round button in the
 * margin. It is opposite the AI assistant and goes away as soon as the scrolling stops.
 */
export default function ScrollButton() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [direction, setDirection] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      const up = y < last;
      last = y;
      const screen = window.innerHeight;
      const left = document.documentElement.scrollHeight - screen - y;
      clearTimeout(timer);
      if (up ? y < screen : left < screen) return setDirection(null);
      setDirection(up ? "up" : "down");
      timer = setTimeout(() => setDirection(null), up ? 3000 : 2500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  // The simulators page has its own button.
  if (!direction || pathname === "/simulators") return null;

  const up = direction === "up";
  const label = up ? t("Back to top") : t("Go to bottom");
  const Icon = up ? ArrowUp : ArrowDown;

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() =>
        window.scrollTo({
          top: up ? 0 : document.documentElement.scrollHeight,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className="fixed bottom-24 start-0 z-40 flex h-12 w-6 items-center justify-center rounded-e-full border border-s-0 lg:start-3 lg:h-10 lg:w-10 lg:rounded-full lg:border-s border-slate-200 bg-white/90 text-emerald-700 shadow-md hover:bg-emerald-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  );
}
