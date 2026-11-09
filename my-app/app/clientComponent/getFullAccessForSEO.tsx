"use client";

import React, { useRef, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { Crown, Sparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "../auth/context/AuthContext";
import { priceIdInitial } from "../constKey/constKey";
import LoginPoppup from "./loginPoppup";

export default function GetFullAccessSEO() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isPro } = useAuth();

  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastScrollY.current && currentY > 100) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  async function selectPlan(
    price_id: string,
    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean,
  ) {
    try {
      const res = await axios.post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate,
      });

      router.push(res.data.session);
    } catch (error) {
      console.error("Checkout error:", error);
    }
  }

  if (user && isPro) return null;

  const isBottomBanner = ![
    "/calculatorsbbb",
    "/schematicsbbb",
    "/componentsbbb",
    "/coursesbbb",
  ].includes(pathname);

  const positionClass = isBottomBanner
    ? "bottom-0"
    : showNav
      ? "top-8"
      : "top-0";

  const hiddenClass = showNav
    ? "translate-y-0"
    : isBottomBanner
      ? "translate-y-full"
      : "-translate-y-full";

  return (
    <div
      className={`fixed inset-x-0 z-[50] ${positionClass} ${hiddenClass} transition-transform duration-300`}
    >
      <div className="border-t border-amber-400/20 bg-slate-950 shadow-[0_-8px_30px_rgba(0,0,0,0.18)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-3 py-3 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-6">
          {/* Offer information */}
          <div className="flex min-w-0 items-center gap-3">
            {/* Crown icon */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 sm:h-12 sm:w-12">
              <Crown className="h-5 w-5 text-amber-400 sm:h-6 sm:w-6" />
            </div>

            <div className="min-w-0 flex-1">
              {/* Label */}
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-extrabold tracking-[0.16em] text-amber-400 sm:text-xs">
                  CIRCUITSKILL PRO
                </span>

                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[9px] font-bold text-amber-300">
                  LIFETIME ACCESS
                </span>
              </div>

              {/* Description */}
              <p className="text-[11px] leading-relaxed text-slate-300 sm:text-sm">
                Unlock{" "}
                <span className="font-semibold text-white">
                  200+ schematics
                </span>
                , 6 ebooks, structured video courses, AI tutor and interactive
                circuit simulators.
              </p>
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
            {/* Price */}
            <div className="flex flex-col md:items-end">
              <span className="text-[10px] text-slate-500 line-through sm:text-xs">
                $39.00
              </span>

              <span className="text-[10px] font-bold text-amber-400 sm:text-xs">
                Limited-time offer
              </span>
            </div>

            {/* CTA */}
            {user ? (
              <Button
                size="sm"
                onClick={() => {
                  if (priceIdInitial) {
                    selectPlan(
                      priceIdInitial,
                      user.email,
                      user.uid,
                      2000,
                      false,
                    );
                  }
                }}
                className="h-9 gap-2 rounded-lg border border-amber-300/30 bg-amber-400 px-4 text-xs font-extrabold text-slate-950 shadow-md shadow-amber-500/10 transition hover:bg-amber-300 sm:h-10 sm:px-5 sm:text-sm"
              >
                <Crown className="h-4 w-4" />
                Get Full Access
                <Sparkles className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <LoginPoppup
                btn_text="Get Full Access"
                isSeo={true}
                variante={true}
                link={false}
                text_color="text-slate-950"
                bg_color="bg-amber-400"
                hover_color="bg-amber-300"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
