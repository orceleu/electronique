"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircleIcon } from "lucide-react";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import Image from "next/image";
import { useAuth } from "@/app/auth/context/AuthContext";
import { trackMetaEvent } from "@/app/lib/meta-tracking";

const REDIRECT_DELAY = 10_000;

export default function ThankYouPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [secondsLeft, setSecondsLeft] = useState(10);
  const [progress, setProgress] = useState(0);

  const purchaseTracked = useRef(false);

  // Countdown and progress bar
  useEffect(() => {
    const startTime = Date.now();
    let animationFrame: number;

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, REDIRECT_DELAY - elapsed);

      const currentProgress = Math.min(100, (elapsed / REDIRECT_DELAY) * 100);

      setProgress(currentProgress);
      setSecondsLeft(Math.ceil(remaining / 1000));

      if (remaining <= 0) {
        router.replace("/overview");
        return;
      }

      animationFrame = requestAnimationFrame(updateProgress);
    };

    animationFrame = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [router]);

  // Track Purchase event only once
  useEffect(() => {
    if (purchaseTracked.current) return;

    purchaseTracked.current = true;

    const rawPrice = process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE ?? "";

    const value = Number(rawPrice.replace(",", "."));

    if (!Number.isFinite(value) || value <= 0) {
      console.error("Invalid purchase price:", rawPrice);
      return;
    }

    trackMetaEvent("Purchase", {
      value,
      currency: "USD",
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      {/* Logo */}
      <div className="mb-8">
        <Image
          src={logo}
          alt="CircuitSkill Logo"
          className="size-12 rounded-full"
        />
      </div>

      {/* Success Icon */}
      <div className="bg-emerald-100 p-4 rounded-full mb-4">
        <CheckCircleIcon className="text-emerald-600 h-12 w-12" />
      </div>

      {/* Message */}
      <h1 className="text-2xl font-semibold text-emerald-600 mb-2">
        Thank you for your purchase!
      </h1>

      <p className="text-gray-600 mb-4">
        You will be redirected in{" "}
        <span className="font-bold tabular-nums">{secondsLeft}</span> seconds...
      </p>

      {/* Progress bar */}
      <div
        className="w-full max-w-xs h-2 bg-emerald-100 rounded-full overflow-hidden mt-2"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="bg-emerald-600 h-full rounded-full"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
