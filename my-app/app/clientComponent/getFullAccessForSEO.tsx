"use client";
import React, { useRef, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "../auth/context/AuthContext";
import axios from "axios";
import { priceIdInitial } from "../constKey/constKey";
import LoginPoppup from "./loginPoppup";
import { MdWorkspacePremium } from "react-icons/md";
import { trackMetaEvent } from "../lib/meta-tracking";

// Pages où la bannière est affichée en HAUT. Partout ailleurs : en BAS.
// (Valeurs "bbb" conservées = comportement actuel : bannière en bas partout.
//  Remplace par "/calculators", etc. pour la mettre en haut sur ces pages.)
const TOP_PAGES = [
  "/calculatorsbbb",
  "/schematicsbbb",
  "/componentsbbb",
  "/coursesbbb",
];

export default function GetFullAccessSEO() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isPro } = useAuth();
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowNav(currentY <= lastScrollY.current); // bas = cacher, haut = montrer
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
      router.push(`${res.data.session}`);
    } catch (error) {
      console.log(error);
    }
  }

  // Utilisateur Pro : rien à afficher
  if (user && isPro) return null;

  const isTop = TOP_PAGES.includes(pathname);
  const position = isTop ? "top-8 border-b" : "bottom-0 border-t";
  const hiddenTransform = isTop ? "-translate-y-full" : "translate-y-full";

  // Bouton d'action (différent selon connecté / non connecté)
  const cta = !user ? (
    <div className="[&_button]:h-7 [&_button]:whitespace-nowrap [&_button]:rounded-md [&_button]:px-2.5 [&_button]:text-[11px] [&_button]:font-bold sm:[&_button]:h-8 sm:[&_button]:text-xs md:[&_button]:h-10 md:[&_button]:px-5 md:[&_button]:text-sm">
      <LoginPoppup
        btn_text="Get full access"
        isSeo={true}
        variante={true}
        link={false}
        text_color="text-white"
        bg_color="bg-emerald-600"
        hover_color="bg-emerald-500"
      />
    </div>
  ) : (
    <Button
      size="sm"
      className="h-7 whitespace-nowrap rounded-md bg-emerald-600 px-2.5 text-[11px] font-bold text-white hover:bg-emerald-500 sm:h-8 sm:text-xs md:h-10 md:px-5 md:text-sm"
      onClick={() => {
        if (priceIdInitial) {
          trackMetaEvent("InitiateCheckout");
          selectPlan(priceIdInitial, user.email, user.uid, 2000, false);
        } else {
          console.log("undefined");
        }
      }}
    >
      Get full access ({process.env.NEXT_PUBLIC_BUTTON_BUY_PRICE}$)
    </Button>
  );

  return (
    <div
      className={`fixed inset-x-0 z-50 w-full border-emerald-500/20 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-transform duration-300 ${position} ${
        showNav ? "translate-y-0" : hiddenTransform
      }`}
      style={{
        paddingBottom: isTop ? undefined : "env(safe-area-inset-bottom)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 sm:px-4 md:gap-6 ">
        {/* ── Gauche : icône + textes ── */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-500/10 sm:flex md:h-12 md:w-12">
            <MdWorkspacePremium className="h-5 w-5 text-yellow-500 md:h-6 md:w-6" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] underline font-extrabold uppercase tracking-wide text-gray-900 sm:text-xs md:text-sm">
              Lifetime access
            </p>
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-600 sm:text-xs md:text-sm">
              Unlock 200+{" "}
              <span className="font-semibold text-slate-900">schematics</span>,{" "}
              <span className="font-semibold text-slate-900">AI tutor</span>,{" "}
              <span className="font-semibold text-slate-900">simulators</span>,{" "}
              <span className="font-semibold text-slate-900">
                video courses
              </span>
              , <span className="font-semibold text-slate-900">eBooks</span>{" "}
              &amp;{" "}
              <span className="font-semibold text-slate-900">calculators</span>.
            </p>
          </div>
        </div>

        {/* ── Séparateur vertical (à gauche du bouton) ── */}
        <Separator
          orientation="vertical"
          className="h-12 shrink-0 bg-slate-300 md:h-14"
        />

        {/* ── Droite : prix barré / bouton / limited offer ── */}
        <div className="flex shrink-0 flex-col items-center gap-0.5 md:gap-1">
          <span
            data-nosnippet
            className="text-[10px] font-bold leading-none text-slate-500 line-through sm:text-xs md:text-sm"
          >
            Get full access $39
          </span>
          {cta}
          <span className="text-[9px] italic font-bold leading-none tracking-tight text-emerald-600 sm:text-[10px] md:text-xs">
            Limited time offer
          </span>
        </div>
      </div>
    </div>
  );
}
